import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { SupabaseClient } from '@supabase/supabase-js'
import { readMoment } from './moment'

// The real reader, on a small pretend database, taking the app alert path so
// no model is called. Needs the packages installed, so it runs in the
// typecheck job (npm run step-in-gate-test), not with the guards.

type Row = Record<string, unknown>
const now = new Date('2026-12-23T06:20:00Z')
const ago = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString()

function db(prompts: Row[]) {
  const tables: Record<string, Row[]> = {
    digi_prompts: prompts.map(p => ({ user_id: 'u', status: 'pending', kind: 'new_research', source: null, reason: null, ...p })),
    children: [{ id: 'kid', parent_id: 'u', name: 'Your child', age_band: '11-13', date_of_birth: null, is_primary: true }],
    child_apps: [{ user_id: 'u', child_id: 'kid', app_slug: 'whatsapp', answer: 'uses', age_band: '11-13', answered_at: ago(4) }],
  }
  const from = (name: string) => {
    let rows = [...(tables[name] ?? [])]
    const like = (v: unknown, pattern: string) => typeof v === 'string' && v.startsWith(pattern.replace(/%$/, ''))
    const q: Record<string, unknown> = {
      select: () => q, order: () => q, or: () => q, limit: () => q,
      eq: (k: string, v: unknown) => { rows = rows.filter(r => r[k] === v); return q },
      neq: (k: string, v: unknown) => { rows = rows.filter(r => r[k] !== v); return q },
      is: (k: string, v: unknown) => { rows = rows.filter(r => (r[k] ?? null) === v); return q },
      not: (k: string) => { rows = rows.filter(r => r[k] != null); return q },
      like: (k: string, p: string) => { rows = rows.filter(r => like(r[k], p)); return q },
      gte: (k: string, v: string) => { rows = rows.filter(r => String(r[k]) >= v); return q },
      in: (k: string, vs: unknown[]) => { rows = rows.filter(r => vs.includes(r[k])); return q },
      insert: (row: Row) => { tables[name].push({ id: 'new', status: 'pending', ...row }); rows = [tables[name].at(-1)!]; return q },
      single: async () => ({ data: rows[0] ?? null, error: null }),
      maybeSingle: async () => ({ data: rows[0] ?? null, error: null }),
      then: (done: (r: unknown) => unknown) => Promise.resolve({ data: rows, error: null, count: rows.length }).then(done),
    }
    return q
  }
  return { client: { from } as unknown as SupabaseClient, tables }
}
const look = async (prompts: Row[]) => {
  const { client, tables } = db(prompts)
  const result = await readMoment(client, 'u', { now, appsOnly: true })
  return { result, alerts: tables.digi_prompts.filter(p => String(p.source).startsWith('app_settings:')) }
}

test('a research card from three weeks ago no longer silences DiGi', async () => {
  const { result, alerts } = await look([{ created_at: '2026-11-30T11:00:08.000Z', source: 'Ofcom' }])
  assert.equal(result.ok, true)
  assert.equal(alerts.length, 1)
})

test('this week’s card still does', async () => {
  const { result, alerts } = await look([{ created_at: ago(2), source: 'Ofcom' }])
  assert.deepEqual(result, { ok: false, reason: 'pending' })
  assert.equal(alerts.length, 0)
})

test('Sunday’s fridge chart does not', async () => {
  const { result } = await look([{ created_at: ago(2.5), kind: 'reminder', source: 'fridge-chart:2026-12-21' }])
  assert.equal(result.ok, true)
})

test('the cap still holds: twice this week is enough, whatever is waiting', async () => {
  const spoke = { status: 'acted', kind: 'tip', title: 'x', reason: 'step_in: something' }
  const { result, alerts } = await look([{ ...spoke, created_at: ago(3) }, { ...spoke, created_at: ago(5) }, { created_at: ago(22), source: 'Ofcom' }])
  assert.deepEqual(result, { ok: false, reason: 'cap' })
  assert.equal(alerts.length, 0)
})

test('never the day after DiGi last spoke', async () => {
  const { result } = await look([{ status: 'acted', kind: 'tip', title: 'x', reason: 'step_in: something', created_at: ago(1) }])
  assert.deepEqual(result, { ok: false, reason: 'consecutive' })
})
