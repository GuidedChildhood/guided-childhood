import test from 'node:test'
import assert from 'node:assert/strict'
import { syncConfig, tagMember, stopMember, stopsForUs } from './mailchimp-sync'

const c = syncConfig({ MAILCHIMP_API_KEY: 'x-us8', MAILCHIMP_SCHOOLS_AUDIENCE_ID: 'l' })!
const fake = (answers: { status: number; body?: unknown }[]) => {
  const calls: { url: string; init?: RequestInit }[] = []
  const get = (async (url: string, init?: RequestInit) => {
    calls.push({ url: String(url), init })
    const a = answers.shift()!
    return new Response(JSON.stringify(a.body ?? {}), { status: a.status })
  }) as unknown as typeof fetch
  return { get, calls }
}

test('off until both settings are there', () => {
  assert.equal(syncConfig({}), null)
  assert.equal(syncConfig({ MAILCHIMP_API_KEY: 'x-us8' }), null)
})
test('a parent Mailchimp does not know stays unknown, and no address is sent', async () => {
  const f = fake([{ status: 404 }])
  assert.equal(await tagMember(c, 'Parent@Example.com', f.get), 'unknown')
  assert.ok(!JSON.stringify(f.calls).toLowerCase().includes('parent@example'))
})
test('a stop moves only a subscribed contact', async () => {
  const already = fake([{ status: 200, body: { status: 'unsubscribed' } }])
  assert.equal(await stopMember(c, 'a@b.co', already.get), 'unknown')
  assert.equal(already.calls.length, 1)
  const live = fake([{ status: 200, body: { status: 'subscribed' } }, { status: 200 }])
  assert.equal(await stopMember(c, 'a@b.co', live.get), 'done')
  assert.equal(live.calls[1].init?.method, 'PATCH')
})
test('a Mailchimp stop counts only for someone who was already ours', () => {
  const joined = new Map([['a@b.co', '2027-01-01T00:00:00Z'], ['b@b.co', '2027-01-09T00:00:00Z'], ['c@b.co', '2027-01-01T00:00:00Z']])
  const at = '2027-01-05T00:00:00Z'
  assert.deepEqual(stopsForUs(['a', 'b', 'c', 'd'].map(x => ({ email: `${x}@b.co`, at })), joined, new Set(['c@b.co'])), ['a@b.co'])
})
