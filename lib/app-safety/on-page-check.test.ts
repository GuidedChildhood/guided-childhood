import { test } from 'node:test'
import assert from 'node:assert/strict'

import { DEVICE_ISSUES } from '../content/device-issues'
import { WORRIES } from '../onboarding/worries'
import { appHandoff, HANDOFF_WORRIES } from './handoff'
import { CHECK_AGES, PAGE_WORRIES, WORRY_FOR_ISSUE, chipHref } from './on-page-check'

const q = (href: string) => new URLSearchParams(href.split('?')[1] ?? '')

test('the ages run from the youngest the check offers to sixteen', () => {
  assert.equal(CHECK_AGES[0], 4)
  assert.equal(CHECK_AGES.at(-1), 16)
})

test('every chip link is read back by the stage check exactly', () => {
  for (const age of CHECK_AGES) assert.equal(appHandoff(q(chipHref(age))).age, age)
  for (const w of [...PAGE_WORRIES.phone, ...PAGE_WORRIES.screen]) {
    assert.deepEqual(appHandoff(q(chipHref(9, w))).worries, [w])
  }
})

test('odd input never reaches the link', () => {
  assert.equal(chipHref(3), '/starter-pack')
  assert.equal(chipHref(17, 'nope'), '/starter-pack')
  assert.equal(chipHref(null, 'bedtime_screens'), '/starter-pack?worry=bedtime_screens')
})

test('every mapped issue exists and every worry is one the check accepts and labels', () => {
  const keys = new Set(DEVICE_ISSUES.map(i => i.key))
  const labelled = new Set(WORRIES.map(w => w.id))
  for (const [issue, worry] of Object.entries(WORRY_FOR_ISSUE)) {
    assert.ok(keys.has(issue), `no device issue ${issue}`)
    assert.ok(HANDOFF_WORRIES.has(worry), `${worry} is not a handoff worry`)
  }
  for (const w of [...PAGE_WORRIES.phone, ...PAGE_WORRIES.screen, ...Object.values(WORRY_FOR_ISSUE)]) {
    assert.ok(labelled.has(w) && HANDOFF_WORRIES.has(w), `${w} has no label or is not accepted`)
  }
})
