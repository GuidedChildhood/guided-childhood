// The family phone plan's words (2 January 2027). Every line comes from the
// stage content, nothing is printed twice, nothing has a dash, and the name
// box can only ever put a first name on the sheet.
// Run: npm run phone-plan-test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { phonePlanFor, cleanChildName, splitGaps, isStageId, phonePlanFilename } from './content'
import { STAGES } from '../content/stages'
import { STAGE_OUTCOMES } from '../content/stage-outcomes'
import { PHONE_PLAN_CONSENT } from './consent'

const IDS = [1, 2, 3, 4, 5] as const
const DASH = /[\u2010-\u2015]|\s-\s|\w-\w/

function strings(v: unknown): string[] {
  if (typeof v === 'string') return [v]
  if (Array.isArray(v)) return v.flatMap(strings)
  // moduleId is a file key, never printed on the sheet.
  if (v && typeof v === 'object') return Object.entries(v).filter(([k]) => k !== 'moduleId').flatMap(([, x]) => strings(x))
  return []
}

test('every stage builds, from the stage content and nothing else', () => {
  for (const id of IDS) {
    const stage = STAGES.find(s => s.id === id)!
    const plan = phonePlanFor(id)
    assert.equal(plan.agree.sayThis, stage.script.sayThis)
    assert.equal(plan.agree.notThis, stage.script.notThis)
    assert.equal(plan.agree.tonight, stage.action)
    assert.equal(plan.sleep.yourPhone, stage.yourPhone)
    assert.deepEqual(plan.notice, stage.warningSigns)
    assert.deepEqual(plan.next.lessons, STAGE_OUTCOMES[id])
    if (id < 5) assert.equal(plan.next.stage?.scriptTitle, STAGES.find(s => s.id === id + 1)!.script.title)
    else assert.equal(plan.next.stage, null)
  }
})

test('no line is printed twice on one plan', () => {
  for (const id of IDS) {
    const plan = phonePlanFor(id)
    const all = [plan.agree.sayThis, plan.agree.tonight, plan.sleep.doThis, plan.sleep.sayThis].filter(Boolean)
    assert.equal(new Set(all).size, all.length, `stage ${id} repeats a line`)
    assert.ok(plan.sleep.doThis || plan.sleep.sayThis, `stage ${id} says nothing about where phones sleep`)
  }
})

test('no dashes anywhere on any plan, or in the consent words', () => {
  for (const id of IDS) {
    for (const s of strings(phonePlanFor(id, 'Ava'))) assert.ok(!DASH.test(s), `stage ${id}: "${s}"`)
  }
  for (const w of Object.values(PHONE_PLAN_CONSENT)) assert.ok(!DASH.test(w), w)
  for (const id of IDS) assert.ok(!/\s/.test(phonePlanFilename(id)))
})

test('the name box prints a first name and nothing else', () => {
  assert.equal(cleanChildName('  Ava '), 'Ava')
  assert.equal(cleanChildName("Mary-Jane O'Neil"), 'Mary Jane O\u2019Neil')
  assert.equal(cleanChildName('Zoë'), 'Zoë')
  assert.equal(cleanChildName('<a href="x">hi</a>'), 'a hrefxhia')
  assert.equal(cleanChildName('visit evil.com now'), 'visit evilcom now')
  assert.equal(cleanChildName('x'.repeat(60))!.length, 24)
  assert.equal(cleanChildName(''), null)
  assert.equal(cleanChildName('123 !!'), null)
  assert.equal(cleanChildName(42), null)
  assert.equal(phonePlanFor(2).title, 'Your family phone plan')
  assert.equal(phonePlanFor(2, 'Ava').title, 'Ava\u2019s family phone plan')
})

test('gaps split out of a script', () => {
  assert.deepEqual(splitGaps('You love [their thing], ok'), [
    { text: 'You love ', gap: false }, { text: 'their thing', gap: true }, { text: ', ok', gap: false },
  ])
  assert.deepEqual(splitGaps('plain'), [{ text: 'plain', gap: false }])
})

test('stage ids', () => {
  assert.ok(isStageId(3))
  assert.ok(!isStageId(6))
  assert.ok(!isStageId('3'))
})
