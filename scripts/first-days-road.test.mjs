// THE ROAD A NEW PARENT IS SHOWN, RUN FOR REAL (22 December 2026).
//
// getTodayLoop against a database that is empty except for the one stamp that
// says the first words were given. Day one opens on those words, ticked, and
// asks how it went last. From the next day the check in leads and set up is
// second, whatever else is on the road.
//
//   node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs --test scripts/first-days-road.test.mjs

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

// The few reads made with our own key go nowhere and come back empty.
process.env.NEXT_PUBLIC_SUPABASE_URL = 'http://127.0.0.1:9'
process.env.SUPABASE_SERVICE_ROLE_KEY = 'test'
globalThis.fetch = async () => new Response('[]', { status: 200, headers: { 'content-type': 'application/json' } })

// One of the libraries it reads imports a type from a component. No screen is
// drawn here, so a component file is an empty module.
registerHooks({ load: (url, ctx, next) => url.endsWith('.tsx') ? { format: 'module', source: 'export default null; export const withOrigin = x => x', shortCircuit: true } : next(url, ctx) })
const { getTodayLoop } = await import('../lib/pathway/daily-tasks.ts')

function db(confirmedAt) {
  const answer = (table, one) => ({ data: table === 'profiles' ? { concerns_confirmed_at: confirmedAt } : one ? null : [], count: 0, error: null })
  const from = table => {
    let one = false
    const q = new Proxy({}, { get: (_t, k) => {
      if (k === 'then') return (ok, bad) => Promise.resolve(answer(table, one)).then(ok, bad)
      if (k === 'maybeSingle' || k === 'single') return () => { one = true; return q }
      return () => q
    } })
    return q
  }
  return { from, rpc: () => from('rpc') }
}
const road = async (confirmedAt, firstCheckIn, setup) =>
  (await getTodayLoop(db(confirmedAt), 'u', 'builder', null, true, firstCheckIn, setup, { id: 'c', name: 'Teo', age_band: '8-10' }))
const keys = tasks => tasks.map(t => t.key)

test('day one opens on the words, ticked, and asks how it went last', async () => {
  const tasks = await road(new Date().toISOString(), null, 'agreement')
  assert.equal(tasks[0].key, 'script')
  assert.equal(tasks[0].done, true)
  assert.equal(tasks[0].label, 'Tonight’s words')
  assert.equal(tasks[1].key, 'setup')
  assert.deepEqual(keys(tasks).slice(-2), ['checkin', 'done'])
  assert.equal(tasks.at(-2).label, 'How did it go?')
  // The words are read, not used yet. Nothing may say today counts before the
  // evening answer: that card stood over a new parent's first look at Home.
  assert.equal(tasks.find(t => t.lead).key, 'checkin')
  assert.equal(tasks.find(t => t.lead).done, false)
})

test('the next day the check in leads and set up is second', async () => {
  const tasks = await road(new Date(Date.now() - 36 * 36e5).toISOString(), null, 'agreement')
  assert.deepEqual(keys(tasks).slice(0, 2), ['checkin', 'setup'])
  assert.equal(tasks[0].label, 'How did it go?')
  assert.equal(tasks[0].lead, true)
})

test('a parent never given words is asked first, not last', async () => {
  assert.equal(keys(await road(null, null, null))[0], 'checkin')
})

test('one of each rung, and one lead', async () => {
  for (const args of [[new Date().toISOString(), null, 'agreement'], [null, '2026-12-01T20:00:00Z', null], [null, '2026-12-01T20:00:00Z', 'agreement']]) {
    const tasks = await road(...args)
    assert.equal(new Set(keys(tasks)).size, tasks.length, keys(tasks).join(','))
    assert.equal(tasks.filter(t => t.lead).length, 1)
  }
})
