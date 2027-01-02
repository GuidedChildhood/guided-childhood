// The ten tonight sheets (2 January 2027). Each is its guide's own answer, has
// its evidence with a source and a limit, and prints nothing we said we would
// not. Run: npm run tonight-sheet-test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { problemSheet, sheetGuide, sheetFilename, SHEET_SLUGS } from './sheets'
import { sheetPreview } from './list'
import { SCIENCE } from './science'

const SCRIPT = { sayThis: "It's nearly time.", notThis: 'Off. "Now."' }
const DASH = /[\u2010-\u2015]|\s-\s|\w-\w/
// Claims the evidence pass ruled out on every sheet.
const NEVER = /dopamine|rewire|hijack|traumatised for life|blue light|every child|proven to|guarantee/i

const strings = (v: unknown): string[] =>
  typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []

test('ten sheets, each with a guide, a script to read and a picture', () => {
  assert.equal(new Set(SHEET_SLUGS).size, 10)
  assert.deepEqual(Object.keys(SCIENCE).sort(), [...SHEET_SLUGS].sort())
  for (const slug of SHEET_SLUGS) {
    assert.ok(sheetGuide(slug)?.script?.id, `${slug}: its guide has no script`)
    assert.ok(existsSync(`public${sheetPreview(slug)}`), `${slug}: no picture, run scripts/tonight-sheet-previews.tsx`)
    assert.match(sheetFilename(slug), /^guided-childhood-[a-z-]+\.pdf$/)
  }
})

test('a sheet is its guide: five steps, three things to avoid, three ages', () => {
  for (const slug of SHEET_SLUGS) {
    const sheet = problemSheet(slug, SCRIPT)
    assert.ok(sheet, slug)
    assert.equal(sheet.steps.length, 5, `${slug}: page one is set for five steps`)
    assert.equal(sheet.avoid.length, 3, slug)
    assert.equal(sheet.byAge.length, 3, slug)
    assert.deepEqual(sheet.steps.map(x => x.title.replace(/\u2019/g, "'").replace(/\u00a0/g, ' ')), sheetGuide(slug)!.steps!.items.map(x => x.title))
  }
})

test('no words to say, no sheet, and only the ten exist', () => {
  assert.equal(problemSheet(SHEET_SLUGS[0], null), null)
  assert.equal(problemSheet('not-a-sheet', SCRIPT), null)
  assert.equal(sheetGuide('constructor'), null)
})

test('every claim has a source, every sheet says what is not shown', () => {
  for (const slug of SHEET_SLUGS) {
    const x = SCIENCE[slug]
    for (const k of ['why', 'whySource', 'figureLine', 'figureSource', 'works', 'worksSource', 'limit'] as const) assert.ok(x[k].length > 10, `${slug}: ${k}`)
    assert.match(x.figureSource, /20\d\d$/, `${slug}: the figure needs its year`)
    if (x.figure.kind === 'people') assert.ok(x.figure.lit > 0 && x.figure.lit < x.figure.of, slug)
  }
})

test('no dashes and none of the claims we ruled out', () => {
  for (const slug of SHEET_SLUGS) {
    const { slug: _s, friend: _f, ...printed } = problemSheet(slug, SCRIPT)!
    for (const t of strings(printed)) {
      assert.doesNotMatch(t, DASH, `${slug}: dash in "${t}"`)
      assert.doesNotMatch(t, NEVER, `${slug}: "${t}"`)
    }
  }
})

test('the four sheets that can turn serious print where to go tonight', () => {
  for (const slug of ['stranger-messaged-my-child', 'group-chat-turned-nasty', 'child-talks-to-ai-chatbot-like-a-friend', 'child-saw-something-upsetting-online']) {
    const help = SCIENCE[slug].help!.map(h => `${h.when} ${h.go}`).join(' ')
    assert.match(help, /999/, slug)
    assert.match(help, /0800 1111/, slug)
  }
  // Advice to screenshot is never given without the line about sexual images.
  for (const slug of SHEET_SLUGS) for (const st of sheetGuide(slug)!.steps!.items) {
    if (/screenshot/i.test(st.title)) assert.match(st.body, /[Nn]ever screenshot, save or forward a sexual image|[Nn]ever screenshot or forward a sexual image/, `${slug}: ${st.title}`)
  }
})
