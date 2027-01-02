import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FOUNDING_TEST_DAYS, familyGroup, foundingNote, foundingTestToken, foundingTestTokenValid, foundingTestState, mayAskToTest, startFoundingTest } from './founding-test'
import { comebackToken } from './comeback'
import { hasFullAccess, hasOpenAccess, inStarterTrial } from './access'
import { canOpenScript, scriptsOpenTo } from './scripts/openable'

const id = '11111111-2222-3333-4444-555555555555'
const DAY = 86400000
const NOW = Date.now()
const at = (days: number) => new Date(NOW + days * DAY).toISOString()

function fake(status: string | null = 'free', failWrite = false) {
  const claims = new Set<string>()
  const s = { until: null as string | null, claims }
  return { s, db: {
    async profile() { return status === 'gone' ? null : { subscription_status: status } },
    async used(u: string) { return claims.has(u) },
    async claim(u: string) { if (claims.has(u)) return false; claims.add(u); return true },
    async open(_u: string, iso: string) { if (failWrite) return false; s.until = iso; return true },
    async unclaim(u: string) { claims.delete(u) },
  } }
}

test('one tap opens fourteen days, once', async () => {
  const { db, s } = fake()
  assert.equal(await foundingTestState(db, id), 'offer')
  assert.equal(await startFoundingTest(db, id, NOW), 'started')
  assert.equal(Date.parse(s.until!), NOW + FOUNDING_TEST_DAYS * DAY)
  assert.equal(await startFoundingTest(db, id, NOW), 'used')
})

test('two taps at once start one test', async () => {
  const { db } = fake()
  const out = await Promise.all([startFoundingTest(db, id, NOW), startFoundingTest(db, id, NOW)])
  assert.deepEqual(out.sort(), ['started', 'used'])
})

test('a failed write gives the chance back', async () => {
  const { db, s } = fake('free', true)
  assert.equal(await startFoundingTest(db, id, NOW), 'failed')
  assert.equal(s.claims.size, 0)
})

test('never for a paying member or a missing account', async () => {
  for (const p of ['active', 'past_due', 'trialing']) assert.equal(await startFoundingTest(fake(p).db, id, NOW), 'paying')
  assert.equal(await startFoundingTest(fake('gone').db, id, NOW), 'missing')
})

test('the link is its own, and no other link opens it', () => {
  assert.equal(foundingTestTokenValid(id, foundingTestToken(id)), true)
  assert.equal(foundingTestTokenValid(id, comebackToken(id)), false)
  assert.equal(foundingTestTokenValid('nope', foundingTestToken('nope')), false)
})

test('while it runs the app is open with no limits, and after it the family is lapsed', () => {
  const on = { subscription_status: 'free', trial_ends_at: at(10), open_access_until: at(10) }
  assert.equal(hasFullAccess(on), true)
  assert.equal(inStarterTrial(on), false)
  assert.equal(canOpenScript(scriptsOpenTo(on), { starter_set: false }), true)
  const over = { subscription_status: 'free', trial_ends_at: at(-1), open_access_until: at(-1) }
  assert.equal(hasFullAccess(over), false)
  assert.equal(hasOpenAccess(over), false)
  assert.equal(scriptsOpenTo(over), 'none')
})

test('an ordinary trial keeps its limits', () => {
  const p = { subscription_status: 'free', trial_ends_at: at(3), open_access_until: null }
  assert.equal(inStarterTrial(p), true)
  assert.equal(scriptsOpenTo(p), 'starter')
})

test('every family is in the group its own record says', () => {
  const base = { subscription_status: 'free', trial_ends_at: at(-3), created_at: at(-10), onboarding_complete: true }
  assert.equal(familyGroup({ ...base, subscription_status: 'active' }, NOW), 'paying')
  assert.equal(familyGroup({ ...base, trial_ends_at: at(5), open_access_until: at(5) }, NOW), 'testing')
  assert.equal(familyGroup({ ...base, trial_ends_at: at(2) }, NOW), 'trying')
  assert.equal(familyGroup({ ...base, onboarding_complete: false }, NOW), 'setup')
  assert.equal(familyGroup(base, NOW), 'drifted')
  assert.equal(mayAskToTest(base, NOW), true)
  assert.equal(mayAskToTest({ ...base, created_at: at(-6) }, NOW), false)
})

test('the note gives first, asks one thing, and keeps the promise not to ask again', () => {
  const base = { firstName: 'Sam', words: 'Time is still up.', checkedIn: true, promisedNotToAsk: false, joined: '2026-12-20T23:33:00Z', link: 'https://x' }
  const full = foundingNote(base)
  assert.match(full.body, /^Hi Sam,\n/)
  assert.match(full.body, /account in December\./)
  assert.match(full.body, /“Time is still up\.”/)
  const bare = foundingNote({ ...base, firstName: null, words: null, checkedIn: false })
  assert.match(bare.body, /^Hi,\n/)
  const kept = foundingNote({ ...base, promisedNotToAsk: true })
  const keptBare = foundingNote({ ...base, words: null, promisedNotToAsk: true })
  for (const n of [full, bare]) assert.equal(n.body.replace(base.link, '').split('?').length - 1, 2, 'one thing asked')
  for (const n of [kept, keptBare]) assert.doesNotMatch(n.subject + n.body, /\?/)
  for (const n of [full, bare, kept, keptBare]) {
    assert.match(n.body, /https:\/\/x\n/)
    assert.match(n.body, /I won't write again/)
    assert.doesNotMatch(n.subject + n.body, /[–—]|undefined|null|\n\n\n|twenty minutes|three times/)
    assert.ok(n.body.split(/\s+/).length < 150, 'short')
  }
})
