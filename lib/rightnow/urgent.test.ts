import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { urgentHelpFor, urgentHelpForIncident, CRISIS_ROUTES } from './urgent'
import { hasCrisisLanguage } from '../digi/safety-words'
import { INCIDENT_KEYS } from '../digi/incident'
import { canOpenScript, scriptsOpenTo } from '../scripts/openable'
import { worryPath } from '../email/worry-script'

const SERIOUS = [
  'someone is blackmailing him with a naked picture',
  'a man online is threatening to post her photos',
  'they say pay them or they send the video to his school',
  'she sent a nude to a boy in her class',
  'he got a dick pic from someone on snapchat',
  'an adult online has been messaging my daughter',
  'I think she is being groomed on Roblox',
  'someone asked her for a photo in her underwear',
  'someone is pressuring him to send photos of himself',
]
const CRISIS = [
  'she has been cutting herself again',
  'he says he wants to die',
  'she said we would be better off if she was dead, better off dead',
  "he doesn't want to be alive",
]
const ORDINARY = [
  'She is screaming because I took the iPad at dinner',
  'he will not come off the xbox and called me a name',
  'refusing homework and threw the pencil case',
  'they are fighting over the tablet',
  'he wants a photo of his tea before he will eat it',
]

test('serious lines get fixed help with 999 and a route, no model needed', () => {
  for (const line of SERIOUS) {
    const h = urgentHelpFor(line)
    assert.ok(h, line)
    assert.ok(h.steps.length >= 4 && h.routes.some(r => r.href === 'tel:999') && h.routes.length >= 3, line)
  }
})
test('crisis lines are caught first, with numbers to ring', () => {
  for (const line of CRISIS) assert.equal(hasCrisisLanguage(line), true, line)
  assert.deepEqual(CRISIS_ROUTES.map(r => r.label).slice(0, 3), ['999', '116 123', '0800 1111'])
})
test('an ordinary hard evening still gets words', () => {
  for (const line of ORDINARY) assert.ok(!urgentHelpFor(line) && !hasCrisisLanguage(line), line)
})
test('no dash reaches the screen', () => {
  for (const k of INCIDENT_KEYS) assert.doesNotMatch(JSON.stringify(urgentHelpForIncident(k)), /[—–]| - /, k)
})
test('the route checks both before it calls the model', () => {
  const src = readFileSync(new URL('../../app/api/rightnow/custom/route.ts', import.meta.url), 'utf8')
  const post = src.slice(src.indexOf('export async function POST'))
  assert.ok(post.indexOf('hasCrisisLanguage(detail)') > 0)
  assert.ok(post.indexOf('urgentHelpFor(detail)') > post.indexOf('hasCrisisLanguage(detail)'))
  assert.ok(post.indexOf('generate(prompt)') > post.indexOf('urgentHelpFor(detail)'))
})

const now = new Date('2026-12-22T12:00:00Z')
test('what a parent can open mirrors the database rules', () => {
  const live = '2026-12-24T00:00:00Z', past = '2026-12-01T00:00:00Z'
  assert.equal(scriptsOpenTo({ subscription_status: 'active', trial_ends_at: null }, now), 'all')
  assert.equal(scriptsOpenTo({ subscription_status: 'past_due', trial_ends_at: past }, now), 'all')
  assert.equal(scriptsOpenTo({ subscription_status: 'active', trial_ends_at: live }, now), 'starter')
  assert.equal(scriptsOpenTo({ subscription_status: 'free', trial_ends_at: live }, now), 'starter')
  assert.equal(scriptsOpenTo({ subscription_status: 'free', trial_ends_at: past }, now), 'none')
  assert.equal(scriptsOpenTo(null, now), 'none')
  assert.equal(canOpenScript('starter', { starter_set: false }), false)
})
test('an email never links a trial parent to a script they cannot open', () => {
  const w = { worry: 'x', title: 'y', sayThis: 'z', sortOrder: 9, id: 'abc', starterSet: false }
  assert.equal(worryPath(w, 'starter').path, '/say/abc')
  assert.equal(worryPath(w, 'none').path, '/say/abc')
  assert.equal(worryPath(w, 'all').path, '/dashboard/scripts/9')
  assert.equal(worryPath({ ...w, starterSet: true }, 'starter').inApp, true)
})
