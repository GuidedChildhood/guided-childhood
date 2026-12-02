// The public device setup pages. Run: npm run seo-titles
//
// What a page may say is held to the verified walks: every step it shows is a
// step in lib/setup-with-me/verified.ts, read at the maker's own help page,
// and nothing else. Titles and descriptions fit a search result as written,
// and no word a parent reads carries a dash (CLAUDE.md non negotiable 4).

import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  CONSOLE_PAGES_FOR_APP, DEVICE_PAGES, HUB, INDEX_DESCRIPTION, INDEX_TITLE, NOT_YET,
  bandNotes, bandsLabel, deviceFaqs, devicePage, devicePath, platformFor, stepGroups,
} from './pages'
import { VERIFIED_PLATFORMS } from '../setup-with-me/verified'
import { GUIDES } from '../content/guides'
import { appBySlug } from '../app-safety/apps'
import { DESC_MAX, TITLE_MAX, fitDescription, shownTitle } from '../seo/meta'

const DASH = /[‐-―−]|\s-\s/

test('every title and description fits a search result as written, with no dash', () => {
  for (const p of DEVICE_PAGES) {
    assert.ok(shownTitle(p.title).length <= TITLE_MAX, `${p.slug} title ${shownTitle(p.title).length}: ${p.title}`)
    assert.ok(p.description.length <= DESC_MAX, `${p.slug} description ${p.description.length}`)
    assert.equal(fitDescription(p.description), p.description, `${p.slug} description would be cut`)
    assert.doesNotMatch(p.title + p.description + p.h1, DASH, p.slug)
    assert.match(p.h1, /^How to set up parental controls on /, p.slug)
  }
  assert.ok(shownTitle(INDEX_TITLE).length <= TITLE_MAX, INDEX_TITLE)
  assert.ok(INDEX_DESCRIPTION.length <= DESC_MAX, `hub description ${INDEX_DESCRIPTION.length}`)
  assert.doesNotMatch(INDEX_TITLE + INDEX_DESCRIPTION + NOT_YET, DASH)
})

test('the direct answer comes inside the first 50 words', () => {
  for (const p of DEVICE_PAGES) {
    const words = p.answer.trim().split(/\s+/).length
    assert.ok(words <= 50, `${p.slug} answer is ${words} words`)
  }
})

test('every step shown is a verified step, from the maker\'s own help page', () => {
  for (const p of DEVICE_PAGES) {
    const platform = platformFor(p)
    assert.ok(VERIFIED_PLATFORMS.includes(platform), `${p.slug} reads a walk outside verified.ts`)
    const shown = stepGroups(platform).flatMap(g => g.steps)
    assert.ok(shown.length >= 2, p.slug)
    // The same objects, in the verified order: a page cannot add, reword or
    // reorder a step, only show the ones verified.ts holds.
    assert.deepEqual(shown.map(s => s.id).sort(), platform.steps.map(s => s.id).sort(), `${p.slug} shows every verified step and only those`)
    for (const s of shown) {
      assert.ok(platform.steps.includes(s), `${p.slug}/${s.id} is not a verified step`)
      const url = new URL(s.sourceUrl)
      assert.equal(url.protocol, 'https:', `${p.slug}/${s.id}`)
      assert.ok(platform.sourceHosts.includes(url.host), `${p.slug}/${s.id} source ${url.host} is not the maker's site`)
      assert.match(s.checked, /^\d{4}-\d\d-\d\d$/, `${p.slug}/${s.id}`)
      assert.ok(s.path.length >= 1, `${p.slug}/${s.id} has no menu path`)
    }
  }
})

test('no dash in anything a parent reads on a device page', () => {
  for (const p of DEVICE_PAGES) {
    const platform = platformFor(p)
    const steps = stepGroups(platform).flatMap(g => g.steps)
    const text = [
      p.device, p.answer, p.note ?? '', platform.youNeed, platform.limits,
      ...deviceFaqs(p, platform).flatMap(f => [f.q, f.a]),
      ...stepGroups(platform).map(g => g.name ?? ''),
      ...steps.flatMap(s => [s.title, s.detail, ...s.path, ...(s.bands ? [bandsLabel(s.bands)] : []), ...bandNotes(s).flatMap(n => [n.label, n.text])]),
    ]
    for (const t of text) assert.doesNotMatch(t, DASH, `${p.slug}: ${t}`)
  }
})

test('age bands read as words, and an age note keeps the verified choice', () => {
  assert.equal(bandsLabel(['4-7', '8-10']), 'Ages 4 to 10')
  assert.equal(bandsLabel(['11-13', '13-15', '16+']), 'Ages 11 and over')
  assert.equal(bandsLabel(['8-10', '11-13', '13-15']), 'Ages 8 to 15')
  const contacts = VERIFIED_PLATFORMS.find(p => p.key === 'iphone')!.steps.find(s => s.id === 'ios_contacts')!
  assert.deepEqual(bandNotes(contacts), [{ label: 'Ages 4 to 10', text: 'Contacts Only.' }])
  for (const p of VERIFIED_PLATFORMS) {
    for (const s of p.steps) {
      for (const n of bandNotes(s)) {
        const original = Object.values(s.byBand ?? {})
        assert.ok(original.some(o => o.toLowerCase().endsWith(n.text.toLowerCase())), `${s.id}: "${n.text}" is not the verified wording`)
      }
    }
  }
})

test('every phase 1 device has a page, and each address is unique', () => {
  const slugs = DEVICE_PAGES.map(p => p.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const s of ['iphone', 'ipad', 'android', 'nintendo-switch', 'xbox', 'playstation', 'home-broadband']) assert.ok(devicePage(s), s)
  assert.equal(devicePath('xbox'), `${HUB}/xbox`)
})

test('every link to a device page lands on a real page', () => {
  const pageHrefs = new Set(DEVICE_PAGES.map(p => devicePath(p.slug)))
  const fromGuides = GUIDES.flatMap(g => (g.links ?? []).map(l => l.href)).filter(h => h.startsWith(`${HUB}/`))
  assert.ok(fromGuides.length >= 6, 'the Christmas guides link the device pages')
  for (const h of fromGuides) assert.ok(pageHrefs.has(h), h)
  for (const [app, slugs] of Object.entries(CONSOLE_PAGES_FOR_APP)) {
    assert.ok(appBySlug(app), `${app} is an app safety page`)
    for (const s of slugs) assert.ok(devicePage(s), `${app} links ${s}`)
  }
})

// The sitemap itself imports JSON, which this runner cannot load, so the test
// reads its source: the hub written out (the sitemap guard needs the literal)
// and the device pages spread from DEVICE_PAGES, so a new page is listed the
// day it ships.
test('the sitemap lists the hub and every device page', async () => {
  const { readFileSync } = await import('node:fs')
  const src = readFileSync(new URL('../../app/sitemap.ts', import.meta.url), 'utf8')
  assert.ok(src.includes(`path: '${HUB}'`), 'the hub is written out')
  assert.match(src, /\.\.\.DEVICE_PAGES\.map\(p => \(\{ path: devicePath\(p\.slug\)/)
})
