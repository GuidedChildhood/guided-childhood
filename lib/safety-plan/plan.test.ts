import { test } from 'node:test'
import assert from 'node:assert/strict'
import { nextStep, isEmptyPlan, stageStates, type PlanInput } from './plan'

const base: PlanInput = {
  childName: 'Alma', childId: 'c1', devices: [], accounts: [], apps: [], scripts: [],
  lessons: { done: 0, total: 6, nextTitle: null, href: '/dashboard/lessons/path?child=c1', recent: [] },
  agreement: { exists: false, signed: false }, stamped: [], stage: 2,
}
const ipad = { id: 'd1', label: 'Alma\'s iPad', walkKey: 'iphone', status: null, walkDone: 0, walkTotal: 13, recheck: null } as const

test('an empty plan is empty, and its one step is to add a screen', () => {
  assert.equal(isEmptyPlan(base), true)
  const s = nextStep(base)
  assert.match(s.title, /Add the screen Alma uses most/)
  assert.equal(s.href, '/dashboard/devices?child=c1')
})

test('the next step walks the order: a half done walk, an unset screen, a recheck, the agreement, a lesson, the words', () => {
  assert.match(nextStep({ ...base, devices: [{ ...ipad, walkDone: 4 }] }).why, /4 of 13/)
  assert.equal(nextStep({ ...base, devices: [ipad] }).href, '/dashboard/devices/setup/iphone?device=d1&child=c1')
  const set = { ...ipad, status: 'done' as const }
  assert.match(nextStep({ ...base, devices: [{ ...set, recheck: 'iOS 27' }] }).title, /Recheck Alma's iPad after iOS 27/)
  assert.match(nextStep({ ...base, devices: [set] }).title, /family agreement/)
  const agreed = { exists: true, signed: true }
  assert.match(nextStep({ ...base, devices: [set], agreement: agreed, lessons: { ...base.lessons, nextTitle: 'Who is online?' } }).title, /Who is online/)
  assert.match(nextStep({ ...base, devices: [set], agreement: agreed }).title, /hard conversations/)
  assert.match(nextStep({ ...base, devices: [set], agreement: agreed, scripts: [{ title: 'x', usedAt: '2026-11-01' }] }).title, /Ask DiGi/)
})

test('an agreed screen counts as decided, never as a gap', () => {
  const s = nextStep({ ...base, devices: [{ ...ipad, status: 'agreed' }] })
  assert.doesNotMatch(s.title, /Set up/)
})

test('the way to sixteen never claims a stamp that was not earned', () => {
  assert.deepEqual(stageStates({ stamped: [], stage: 3 }), ['earlier', 'earlier', 'here', 'ahead', 'ahead'])
  assert.deepEqual(stageStates({ stamped: [1], stage: 2 }), ['stamped', 'here', 'ahead', 'ahead', 'ahead'])
})

test('no step carries a dash or a score', () => {
  const inputs = [base, { ...base, devices: [ipad] }, { ...base, devices: [{ ...ipad, walkDone: 2 }] }]
  for (const i of inputs) {
    const s = nextStep(i)
    for (const t of [s.title, s.why, s.cta]) {
      assert.doesNotMatch(t, /[—–]|\s-\s/)
      assert.doesNotMatch(t, /%|score|out of/i)
    }
  }
})

test('an app they use with settings to put in place comes before the agreement, and one for older children does not', () => {
  const devices = [{ id: 'd1', label: 'iPhone', walkKey: 'iphone', status: 'done' as const, walkDone: 9, walkTotal: 9, recheck: null }]
  const app = (state: 'todo' | 'under_age' | 'set') => ({ slug: 'roblox', name: 'Roblox', state, note: 'About 10 minutes, side by side', cta: 'Set it up', href: '/dashboard/devices/setup/roblox?child=c1', done: 0, total: 5 })
  const home = { ...base, devices }
  assert.match(nextStep({ ...home, appsInUse: [app('todo')] }).title, /Roblox/)
  assert.match(nextStep({ ...home, appsInUse: [app('under_age')] }).title, /agreement/)
  const signed = { ...home, agreement: { exists: true, signed: true } }
  assert.match(nextStep({ ...signed, appsInUse: [] }).title, /which apps/)
  // Before migration 443 the plan reads exactly as it did.
  assert.doesNotMatch(nextStep(signed).title, /which apps/)
})
