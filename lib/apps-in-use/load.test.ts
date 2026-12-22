import test from 'node:test'
import assert from 'node:assert/strict'
import { findAppAlert, loadAppsInUse } from './load'

// The reads, over a small stand in for the database: a table that is not there
// yet, and what was said before.
type Table = { data: unknown[] | null; error: { message: string } | null }
function db(tables: Record<string, Table>) {
  return {
    from(name: string) {
      const answer = tables[name] ?? { data: [], error: null }
      const chain: Record<string, unknown> = { then: (ok: (v: Table) => unknown) => Promise.resolve(answer).then(ok) }
      for (const m of ['select', 'eq', 'is', 'or', 'like', 'order', 'limit']) chain[m] = () => chain
      return chain
    },
  } as unknown as Parameters<typeof findAppAlert>[0]
}
const missing: Table = { data: null, error: { message: 'relation "child_apps" does not exist' } }
const ella = { id: 'c1', name: 'Ella', age_band: '11-13' }
const old = { data: [{ app_slug: 'roblox', answer: 'uses', age_band: '11-13', answered_at: '2026-12-01T00:00:00Z' }], error: null }
const now = new Date('2026-12-22T07:00:00Z')

test('before migration 443 nothing is offered and nothing is said', async () => {
  const checks = { data: [{ app_slug: 'discord', checked_at: '2026-12-10T00:00:00Z' }], error: null }
  const d = db({ child_apps: missing, child_app_checks: checks })
  assert.deepEqual(await loadAppsInUse(d, 'u1', ella), { ready: false, uses: [], ask: [] })
  assert.equal(await findAppAlert(d, 'u1', ella, now), null)
})

test('an alert is found once, and not knowing what was said means staying quiet', async () => {
  const first = await findAppAlert(db({ child_apps: old }), 'u1', ella, now)
  assert.match(first!.title, /Roblox/)
  assert.equal(await findAppAlert(db({ child_apps: old, digi_prompts: { data: [{ source: first!.source }], error: null } }), 'u1', ella, now), null)
  assert.equal(await findAppAlert(db({ child_apps: old, digi_prompts: { data: null, error: { message: 'x' } } }), 'u1', ella, now), null)
})

test('the child’s own walk counts before one done for the whole house', async () => {
  const walks = { data: [
    { platform_key: 'roblox', child_id: null, steps_done: [], steps_skipped: [], finished_at: null, updated_at: '2026-12-01T00:00:00Z' },
    { platform_key: 'roblox', child_id: 'c1', steps_done: ['x'], steps_skipped: [], finished_at: null, updated_at: '2026-12-01T00:00:00Z' },
  ], error: null }
  const got = await loadAppsInUse(db({ child_apps: old, device_setup_walks: walks }), 'u1', ella)
  assert.equal(got.ready, true)
  assert.equal(got.uses.length, 1)
})
