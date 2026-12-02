// The minimum age table at /app-age-limits. Run: npm run seo-titles
//
// Holds the four promises the page makes: it fits a search result, it carries
// no dash (non negotiable 4), every row is an app in apps.ts and nothing else,
// and every fact links to an https source. And the not confirmed flags stay
// tied to the uncertain lines they came from.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { APPS, appBySlug } from './apps'
import {
  AGE_TABLE_DESCRIPTION, AGE_TABLE_PATH, AGE_TABLE_TITLE, AT_THIRTEEN, FAQ_APPS, UNCONFIRMED,
  ageFaqs, ageRows, disagreeExamples, openingAnswer,
} from './age-table'
import { DESC_MAX, TITLE_MAX, fitDescription, shownTitle } from '../seo/meta'

// Any dash a reader would see: hyphen between words, en, em, figure, minus.
const DASH = /[‒–—―−]|\s-\s|\w-\s|\s-\w/

test('the title and description fit a search result and carry no dash', () => {
  const shown = shownTitle(AGE_TABLE_TITLE)
  assert.ok(shown.length <= TITLE_MAX, `${shown.length}: ${shown}`)
  assert.ok(AGE_TABLE_DESCRIPTION.length <= DESC_MAX, String(AGE_TABLE_DESCRIPTION.length))
  assert.equal(fitDescription(AGE_TABLE_DESCRIPTION), AGE_TABLE_DESCRIPTION, 'shown exactly as written')
  for (const t of [AGE_TABLE_TITLE, AGE_TABLE_DESCRIPTION]) {
    assert.doesNotMatch(t, DASH, t)
    assert.doesNotMatch(t, /-/, `no hyphen at all: ${t}`)
  }
})

test('the path is a static folder the app page catch all cannot take', () => {
  assert.equal(AGE_TABLE_PATH, '/app-age-limits')
  assert.doesNotMatch(AGE_TABLE_PATH.slice(1), /^is-.*-safe/)
  const page = readFileSync(new URL('../../app/(marketing)/app-age-limits/page.tsx', import.meta.url), 'utf8')
  assert.match(page, /AGE_TABLE_PATH/)
})

test('one row for every app in apps.ts, and nothing that is not there', () => {
  const rows = ageRows()
  assert.equal(rows.length, APPS.length)
  assert.deepEqual(new Set(rows.map(r => r.slug)), new Set(APPS.map(a => a.slug)))
  for (const r of rows) {
    const app = appBySlug(r.slug)!
    assert.equal(r.name, app.name)
    assert.equal(r.href, `/is-${app.slug}-safe`)
    assert.equal(r.sourceUrl, app.minAge.sourceUrl)
    assert.equal(r.sourceName, app.minAge.sourceName)
    assert.equal(r.checked, app.checked)
    // The age shown is the label in apps.ts, or not confirmed; never anything else.
    if (app.minAge.checked) assert.equal(r.age.text, app.minAge.label, r.slug)
    else {
      assert.equal(r.age.text, 'Not confirmed', r.slug)
      assert.ok(r.age.unconfirmed, r.slug)
    }
    if (r.age.detail) assert.equal(r.age.detail, app.minAge.rule, r.slug)
    // A rating not checked at its source is never shown as a value.
    for (const [cell, src] of [[r.appStore, app.ratings.appStore], [r.googlePlay, app.ratings.googlePlay], [r.pegi, app.ratings.pegi]] as const) {
      if (!src.checked || !src.value) assert.equal(cell.text, 'Not confirmed', r.slug)
      else assert.ok(src.value.toLowerCase().startsWith(cell.text.toLowerCase()) || ['Not listed in the UK', 'No PEGI entry', 'Not rated'].includes(cell.text), `${r.slug}: ${cell.text} from ${src.value}`)
    }
  }
})

test('every source link is https', () => {
  for (const r of ageRows()) {
    assert.match(r.sourceUrl, /^https:\/\//, r.slug)
    for (const c of [r.age, r.appStore, r.googlePlay, r.pegi]) if (c.url) assert.match(c.url, /^https:\/\//, `${r.slug}: ${c.url}`)
  }
})

test('every not confirmed flag quotes a real uncertain line in apps.ts', () => {
  for (const u of UNCONFIRMED) {
    const app = appBySlug(u.slug)
    assert.ok(app, `no app ${u.slug}`)
    assert.ok(app.uncertain.some(l => l.includes(u.line)), `${u.slug}: "${u.line}" is no longer in its uncertain list; drop the flag or update it`)
    assert.doesNotMatch(u.says, DASH, u.says)
  }
  const flagged = ageRows().filter(r => r.age.unconfirmed).map(r => r.slug).sort()
  assert.deepEqual(flagged, ['brawl-stars', 'capcut', 'clash-royale', 'kick', 'pokemon-go', 'yubo'])
})

test('the opening answer, the examples and the questions say only what apps.ts says', () => {
  const opening = openingAnswer()
  assert.ok(opening.split(/\s+/).indexOf('13,') < 50, 'the answer lands in the first fifty words')
  for (const slug of AT_THIRTEEN) {
    const app = appBySlug(slug)!
    assert.equal(app.minAge.value, 13, slug)
    assert.ok(opening.includes(app.name), slug)
  }
  assert.equal(appBySlug('character-ai')!.minAge.value, 16)
  assert.equal(appBySlug('telegram')!.minAge.value, 18)
  assert.equal(appBySlug('minecraft')!.minAge.value, null)
  assert.equal(appBySlug('fortnite')!.minAge.value, null)
  assert.match(disagreeExamples(), /Roblox allows accounts from 5 but is 13\+ on the App Store; Reddit sets 13 but is 18\+ on the App Store\./)

  const qa = ageFaqs()
  assert.equal(qa.length, FAQ_APPS.length)
  for (const [i, slug] of FAQ_APPS.entries()) {
    const app = appBySlug(slug)!
    assert.equal(qa[i].q, `How old do you have to be to use ${app.name}?`)
    assert.ok(qa[i].a.includes(app.minAge.sourceName), slug)
  }
  for (const t of [opening, disagreeExamples(), ...qa.flatMap(f => [f.q, f.a])]) assert.doesNotMatch(t, DASH, t)
})
