// The stage check's first question on the guides and age pages. Run: npm run app-handoff-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { GUIDES } from '../content/guides'
import { WORRIES } from '../onboarding/worries'
import { appHandoff, HANDOFF_WORRIES } from '../app-safety/handoff'
import { PHONE_AGES, SCREEN_AGES } from '../age-questions/paths'
import { TRACK_LABEL } from '../analytics/posthog-policy'
import { START_AGES, START_LABELS, WORRY_FOR_ISSUE, startHref, worriesForAgePage } from './stage-start'

const ids = new Set(WORRIES.map(w => w.id))

test('the ages are the stage check\'s own, 4 to 16', () => {
  assert.deepEqual(START_AGES, [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16])
})

test('every guide carries a worry the stage check offers and takes', () => {
  for (const g of GUIDES) {
    const w = WORRY_FOR_ISSUE[g.issueKey]
    assert.ok(w, `${g.slug} (${g.issueKey}) has no worry`)
    assert.ok(ids.has(w) && HANDOFF_WORRIES.has(w), `${g.slug}: ${w}`)
  }
})

test('every age page offers four worries the check takes, led by its own question', () => {
  for (const a of PHONE_AGES) {
    const ws = worriesForAgePage('phone', a)
    assert.equal(ws.length, 4)
    assert.equal(ws[0], 'asking_for_phone')
    for (const w of ws) assert.ok(ids.has(w) && HANDOFF_WORRIES.has(w), w)
  }
  for (const a of SCREEN_AGES) {
    const ws = worriesForAgePage('screen', a)
    assert.equal(ws.length, 4)
    assert.equal(ws[0], 'wont_put_down')
    for (const w of ws) assert.ok(ids.has(w) && HANDOFF_WORRIES.has(w), w)
  }
})

test('a tap reaches the check with the age and the worry, read back exactly', () => {
  for (const a of START_AGES) {
    const href = startHref(a, 'bedtime_screens')
    assert.equal(href, `/starter-pack?age=${a}&worry=bedtime_screens`)
    const back = appHandoff(new URLSearchParams(href.split('?')[1]))
    assert.equal(back.age, a)
    assert.deepEqual(back.worries, ['bedtime_screens'])
  }
})

test('nothing odd gets into the link', () => {
  assert.equal(startHref(3, 'nope'), '/starter-pack')
  assert.equal(startHref(17, null), '/starter-pack')
  assert.equal(startHref(null, 'game_chat'), '/starter-pack?worry=game_chat')
})

test('each button group has one plain data-track label', () => {
  for (const l of Object.values(START_LABELS)) assert.ok(TRACK_LABEL.test(l) && l.length <= 40, l)
})
