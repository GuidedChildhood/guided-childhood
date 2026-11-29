// The age question pages hold their own rules. Run: npm run seo-titles
//
// Titles fit with the brand, descriptions fit a search result, every page is
// its own (never the number swapped), the first sentence answers as a pathway
// and never as a yes or no, every link it makes points at something real, and
// no copy carries a dash (non negotiable 4).

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { appBySlug } from '../app-safety/apps'
import { DEVICE_ISSUES } from '../content/device-issues'
import { GUIDES } from '../content/guides'
import { BRAND_SUFFIX, DESC_MAX, TITLE_MAX, shownTitle } from '../seo/meta'
import { PHONE_HUB, SCREEN_HUB } from './hubs'
import { PHONE_AGES, SCREEN_AGES, parseAgeQuestion, phonePath, phoneTitle, screenPath, screenTitle } from './paths'
import { PHONE_NOTES, phoneFaqs } from './phone'
import { SCREEN_NOTES, guidanceLine, screenFaqs } from './screen-time'
import { SCRIPTS } from './shared'

const DASH = /[‐-―−]|\S +- +\S/

function words(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(words)
  if (value && typeof value === 'object') return Object.values(value).flatMap(words)
  return []
}

test('every title fits with the brand, every description fits a result', () => {
  for (const age of PHONE_AGES) {
    assert.ok(shownTitle(phoneTitle(age)).endsWith(BRAND_SUFFIX), phoneTitle(age))
    assert.ok(shownTitle(phoneTitle(age)).length <= TITLE_MAX, phoneTitle(age))
    assert.ok(PHONE_NOTES[age].description.length <= DESC_MAX, `${age}: ${PHONE_NOTES[age].description.length}`)
  }
  for (const age of SCREEN_AGES) {
    assert.ok(shownTitle(screenTitle(age)).endsWith(BRAND_SUFFIX), screenTitle(age))
    assert.ok(shownTitle(screenTitle(age)).length <= TITLE_MAX, screenTitle(age))
    assert.ok(SCREEN_NOTES[age].description.length <= DESC_MAX, `${age}: ${SCREEN_NOTES[age].description.length}`)
  }
  for (const hub of [PHONE_HUB, SCREEN_HUB]) {
    assert.ok(shownTitle(hub.metaTitle).length <= TITLE_MAX, hub.metaTitle)
    assert.ok(hub.description.length <= DESC_MAX, hub.description)
  }
})

test('the addresses parse back, and nothing else does', () => {
  for (const age of PHONE_AGES) assert.deepEqual(parseAgeQuestion(phonePath(age).slice(1)), { kind: 'phone', age })
  for (const age of SCREEN_AGES) assert.deepEqual(parseAgeQuestion(screenPath(age).slice(1)), { kind: 'screen', age })
  assert.equal(screenPath(8), '/how-much-screen-time-for-an-8-year-old')
  assert.equal(screenPath(9), '/how-much-screen-time-for-a-9-year-old')
  for (const bad of ['should-my-7-year-old-have-a-phone', 'should-my-15-year-old-have-a-phone', 'how-much-screen-time-for-a-8-year-old', 'how-much-screen-time-for-a-3-year-old', 'how-much-screen-time-for-a-16-year-old', 'is-tiktok-safe']) {
    assert.equal(parseAgeQuestion(bad), null, bad)
  }
})

test('the first sentence answers the question as a pathway, never a yes or a no', () => {
  for (const age of PHONE_AGES) {
    const a = PHONE_NOTES[age].answer
    assert.ok(a.startsWith(`At ${age}, `), a)
    assert.doesNotMatch(a, /^(yes|no)\s*[,.!:]/i)
    assert.match(a, /ready (for|to)/)
  }
  for (const age of SCREEN_AGES) {
    const a = SCREEN_NOTES[age].answer
    assert.doesNotMatch(a, /^(yes|no)\s*[,.!:]/i)
    // Honest about the guidance in the first sentence: the hour for four and
    // five, the absence of any UK number after that. Never an invented figure.
    if (age <= 5) assert.match(a, /one hour a day/)
    else assert.match(a, /^No UK guidance sets a daily number of minutes/)
    if (age > 5) assert.doesNotMatch(`${a} ${guidanceLine(age)}`, /\b\d+ (hours?|minutes?) a day\b/)
  }
})

test('every page is its own, not the number swapped', () => {
  const unique = (vals: string[], what: string) => assert.equal(new Set(vals).size, vals.length, `${what} repeats`)
  for (const field of ['answer', 'description', 'hubLabel', 'readyFor', 'agreement', 'sleeps', 'everyone', 'next'] as const) {
    unique(PHONE_AGES.map(a => PHONE_NOTES[a][field].replace(String(a), 'N')), `phone ${field}`)
  }
  for (const field of ['answer', 'description', 'hubLabel', 'doing', 'ending', 'sleep', 'next'] as const) {
    unique(SCREEN_AGES.map(a => SCREEN_NOTES[a][field].replace(new RegExp(`\\b${a}\\b`, 'g'), 'N')), `screen ${field}`)
  }
  unique(SCREEN_AGES.map(a => SCREEN_NOTES[a].matters.title), 'screen matters title')
})

test('every link points at something real', () => {
  const guideSlugs = new Set(GUIDES.map(g => g.slug))
  const issueKeys = new Set(DEVICE_ISSUES.map(i => i.key))
  for (const age of PHONE_AGES) {
    const n = PHONE_NOTES[age]
    for (const s of n.apps) assert.ok(appBySlug(s), `phone ${age}: app ${s}`)
    for (const g of n.guides) assert.ok(guideSlugs.has(g), `phone ${age}: guide ${g}`)
    for (const k of n.scripts) assert.ok(SCRIPTS[k], `phone ${age}: script ${k}`)
  }
  for (const age of SCREEN_AGES) {
    const n = SCREEN_NOTES[age]
    for (const s of n.apps) assert.ok(appBySlug(s), `screen ${age}: app ${s}`)
    for (const g of n.guides) assert.ok(guideSlugs.has(g), `screen ${age}: guide ${g}`)
    for (const k of n.issues) assert.ok(issueKeys.has(k), `screen ${age}: issue ${k}`)
    for (const k of n.scripts) assert.ok(SCRIPTS[k], `screen ${age}: script ${k}`)
  }
})

test('every page carries FAQPage questions, the first one the page question', () => {
  for (const age of PHONE_AGES) assert.equal(phoneFaqs(age)[0].q, phoneTitle(age))
  for (const age of SCREEN_AGES) assert.equal(screenFaqs(age)[0].q, screenTitle(age))
})

test('no copy carries a dash', () => {
  const all = [
    ...words(PHONE_NOTES), ...words(SCREEN_NOTES), ...words(PHONE_HUB), ...words(SCREEN_HUB),
    ...PHONE_AGES.flatMap(a => words(phoneFaqs(a))), ...SCREEN_AGES.flatMap(a => words(screenFaqs(a))),
  ].filter(w => !/^[a-z0-9-]+$/.test(w))
  for (const w of all) assert.doesNotMatch(w, DASH, w)
})
