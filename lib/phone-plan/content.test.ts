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
  // moduleId and cutout are file paths, never printed on the sheet.
  if (v && typeof v === 'object') return Object.entries(v).filter(([k]) => k !== 'moduleId' && k !== 'cutout').flatMap(([, x]) => strings(x))
  return []
}

// The printed sheet sets quotes and apostrophes properly; compare the words.
const plain = (t: string | null | undefined) => t == null ? t : t.replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'")

test('every stage builds, from the stage content and nothing else', () => {
  for (const id of IDS) {
    const stage = STAGES.find(s => s.id === id)!
    const plan = phonePlanFor(id)
    assert.equal(plain(plan.agree.sayThis), plain(stage.script.sayThis))
    assert.equal(plain(plan.agree.notThis), plain(stage.script.notThis))
    assert.equal(plain(plan.agree.tonight), plain(id === 1 ? stage.challengeActions.screens_takeover : id === 3 ? stage.challengeActions.start_conversation : stage.action))
    for (const w of plan.notice) assert.ok(stage.warningSigns.map(plain).includes(plain(w)))
    assert.ok(plan.friend.cutout.startsWith('/digi-squad/friends/'))
    assert.equal(plain(plan.sleep.yourPhone), plain(stage.yourPhone))
    assert.deepEqual(plan.next.lessons, STAGE_OUTCOMES[id])
    if (id < 5) assert.equal(plain(plan.next.stage?.scriptTitle), plain(STAGES.find(s => s.id === id + 1)!.script.title))
    else assert.equal(plan.next.stage, null)
  }
})

test('from 13 the sleep spot is chosen together, and the eight year old script goes', () => {
  for (const id of IDS) {
    const plan = phonePlanFor(id)
    assert.equal(plan.sleep.chooseTogether, id >= 4)
    if (id >= 4) assert.equal(plan.sleep.sayThis, null)
  }
  assert.ok(!phonePlanFor(1).notice.some(w => /tantrum/i.test(w)))
  assert.ok(!phonePlanFor(4).notice.some(w => /more real than offline/i.test(w)))
})

test('no line is printed twice on one plan', () => {
  for (const id of IDS) {
    const plan = phonePlanFor(id)
    const all = [plan.agree.sayThis, plan.agree.tonight, plan.sleep.rule, plan.sleep.sayThis].filter(Boolean)
    assert.equal(new Set(all).size, all.length, `stage ${id} repeats a line`)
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
