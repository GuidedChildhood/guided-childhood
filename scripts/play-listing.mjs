#!/usr/bin/env node
// PLAY LISTING (22 December 2026). Justin: "build the Play listing workflow".
//
// Sends the Google Play store listing text in app-stores/listing-copy.md to
// Play, so a listing change is a pull request here instead of a paste into
// Play Console. Run by .github/workflows/play-listing.yml, by hand only.
//
// Why a GitHub secret and not a Claude session: Google wants a short lived
// token signed with the service account's private key, so the key file has
// to be somewhere a program can read it. A GitHub Actions secret is that
// place; the key never sits in a chat, a session or the repo.
//
// What it does, in Play's own terms: open an edit, read the listing that is
// live now, print old against new, then either throw the edit away (a dry
// run, the default) or write the listing (and, if asked, the feature
// graphic) and commit the edit. A committed listing change goes to Google
// for review like any change made in Play Console.
//
//   node scripts/play-listing.mjs --parse-only      check the copy, no network
//   node scripts/play-listing.mjs                   dry run against Play
//   node scripts/play-listing.mjs --send [--graphic] [--language en-GB]
//
// Needs PLAY_SERVICE_ACCOUNT_JSON (the whole JSON key) unless --parse-only.
import { readFileSync } from 'node:fs'
import { createSign } from 'node:crypto'

const PACKAGE = 'com.guidedchildhood.app' // app-stores/android/twa-manifest.json
const COPY = 'app-stores/listing-copy.md'
const GRAPHIC = 'app-stores/screenshots/play-feature-graphic.png'
const API = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PACKAGE}`
const UPLOAD = `https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/${PACKAGE}`

const args = process.argv.slice(2)
const flag = f => args.includes(f)
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 && args[i + 1] ? args[i + 1] : d }

// The copy file: the Google Play section, each field under its bold label.
// Throws rather than guessing if the layout ever changes.
export function parseListing(md) {
  const play = md.split(/^## Google Play\s*$/m)[1]?.split(/^## /m)[0]
  if (!play) throw new Error(`No "## Google Play" section in ${COPY}`)
  const field = (label, next) => {
    const re = new RegExp(`^\\*\\*${label}\\*\\*[^\\n]*\\n([\\s\\S]*?)^\\*\\*${next}\\*\\*`, 'm')
    const m = play.match(re)
    if (!m) throw new Error(`Could not find "${label}" before "${next}" in ${COPY}`)
    return m[1].trim()
  }
  return {
    title: field('App name', 'Short description'),
    shortDescription: field('Short description', 'Full description'),
    fullDescription: field('Full description', 'Category'),
  }
}

// Play's limits, and the house rule of no dashes in copy (CLAUDE.md).
export function checkListing(l) {
  const problems = []
  if (l.title.length > 30) problems.push(`App name is ${l.title.length} characters, Play allows 30`)
  if (l.shortDescription.length > 80) problems.push(`Short description is ${l.shortDescription.length} characters, Play allows 80`)
  if (l.fullDescription.length > 4000) problems.push(`Full description is ${l.fullDescription.length} characters, Play allows 4,000`)
  for (const [k, v] of Object.entries(l)) {
    if (/[\u2013\u2014]|\s-\s/.test(v)) problems.push(`${k} contains a dash`)
    if (!v) problems.push(`${k} is empty`)
  }
  return problems
}

async function token(key) {
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url')
  const now = Math.floor(Date.now() / 1000)
  const body = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: key.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  })}`
  const jwt = `${body}.${createSign('RSA-SHA256').update(body).sign(key.private_key, 'base64url')}`
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  })
  const j = await r.json()
  if (!r.ok) throw new Error(`Google refused the service account key: ${j.error_description || j.error || r.status}`)
  return j.access_token
}

async function main() {
  const listing = parseListing(readFileSync(COPY, 'utf8'))
  const problems = checkListing(listing)
  console.log(`App name (${listing.title.length}/30): ${listing.title}`)
  console.log(`Short description (${listing.shortDescription.length}/80): ${listing.shortDescription}`)
  console.log(`Full description: ${listing.fullDescription.length}/4000 characters`)
  if (problems.length) { console.error('\nNot sent:\n- ' + problems.join('\n- ')); process.exit(1) }
  if (flag('--parse-only')) { console.log('\nCopy is within Play limits.'); return }

  const raw = process.env.PLAY_SERVICE_ACCOUNT_JSON
  if (!raw) throw new Error('PLAY_SERVICE_ACCOUNT_JSON is not set (add it under the repo Settings, Secrets and variables, Actions)')
  const auth = { authorization: `Bearer ${await token(JSON.parse(raw))}` }
  const call = async (method, url, body, headers = {}) => {
    const r = await fetch(url, { method, headers: { ...auth, ...headers }, body })
    const text = await r.text()
    if (!r.ok) {
      const hint = r.status === 403 ? ' (the service account may not have store listing access in Play Console yet; it can take a day to start working)' : ''
      throw new Error(`${method} ${url.replace(API, '').replace(UPLOAD, '')} failed: ${r.status} ${text.slice(0, 400)}${hint}`)
    }
    return text ? JSON.parse(text) : {}
  }
  const json = { 'content-type': 'application/json' }

  const edit = await call('POST', `${API}/edits`, '{}', json)
  const base = `${API}/edits/${edit.id}`
  let committed = false
  try {
    const { listings = [] } = await call('GET', `${base}/listings`)
    const languages = listings.map(l => l.language)
    console.log(`\nLanguages on Play now: ${languages.join(', ') || 'none'}`)
    const language = opt('--language', languages.length === 1 ? languages[0] : 'en-GB')
    if (!/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(language)) throw new Error(`"${language}" is not a language code like en-GB`)
    const live = listings.find(l => l.language === language) || {}
    console.log(`Language this run writes: ${language}${live.language ? '' : ' (new, no listing there yet)'}`)

    for (const k of ['title', 'shortDescription', 'fullDescription']) {
      const same = (live[k] || '').trim() === listing[k]
      console.log(`\n${k}: ${same ? 'unchanged' : 'CHANGES'}`)
      if (!same) {
        if (k === 'fullDescription') {
          const a = (live[k] || '').split('\n'), b = listing[k].split('\n')
          a.filter(x => !b.includes(x)).forEach(x => x.trim() && console.log(`  - ${x}`))
          b.filter(x => !a.includes(x)).forEach(x => x.trim() && console.log(`  + ${x}`))
        } else {
          console.log(`  was: ${live[k] || '(empty)'}\n  now: ${listing[k]}`)
        }
      }
    }

    if (!flag('--send')) { console.log('\nDry run: nothing was sent. Run again with send ticked to write it.'); return }

    await call('PUT', `${base}/listings/${language}`, JSON.stringify({ language, ...listing }), json)
    if (flag('--graphic')) {
      await call('DELETE', `${base}/listings/${language}/featureGraphic`)
      await call('POST', `${UPLOAD}/edits/${edit.id}/listings/${language}/featureGraphic?uploadType=media`,
        readFileSync(GRAPHIC), { 'content-type': 'image/png' })
      console.log(`Feature graphic uploaded from ${GRAPHIC}`)
    }
    await call('POST', `${base}:commit`)
    committed = true
    console.log('\nSent. Google reviews listing changes before they show on the store.')
  } finally {
    if (!committed) await call('DELETE', base).catch(() => {})
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(e => { console.error(e.message); process.exit(1) })
}
