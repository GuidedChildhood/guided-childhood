import { test, mock, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const state: { told: boolean; mailOk: boolean; mails: { html: string; subject: string }[]; rows: unknown[] } = { told: false, mailOk: true, mails: [], rows: [] }
const query: Record<string, unknown> = {}
for (const k of ['select', 'eq', 'gte']) query[k] = () => query
query.limit = async () => ({ data: state.told ? [{ id: 1 }] : [] })
query.insert = async (row: unknown) => { state.rows.push(row); return { error: null } }
mock.module('@/lib/supabase/admin', { namedExports: { createAdminClient: () => ({ from: () => query }) } })
mock.module('@/lib/email', { namedExports: { sendEmail: async (m: { html: string; subject: string }) => { state.mails.push(m); return { ok: state.mailOk } } } })
const { refusalReason, warnDigiRefused } = await import('./digi-refused')

const limit = { status: 400, message: '400 You have reached your specified API usage limits. You will regain access on 2027-02-01.' }
beforeEach(() => { state.told = false; state.mailOk = true; state.mails = []; state.rows = [] })

test('the limit, no credit and a refused key warn; a busy spell does not', () => {
  assert.match(refusalReason(limit)!, /limit/)
  assert.match(refusalReason({ status: 400, message: 'Your credit balance is too low' })!, /credit/)
  assert.ok(refusalReason({ status: 401, message: 'invalid x-api-key' }))
  for (const e of [{ status: 429, message: 'rate limit' }, { status: 529, message: 'overloaded' }, { status: 400, message: 'bad image' }, new Error('timeout'), null]) assert.equal(refusalReason(e), null)
})

test('one email, then quiet', async () => {
  assert.equal(await warnDigiRefused(limit), true)
  assert.equal(state.mails.length, 1)
  assert.equal(state.rows.length, 1)
  state.told = true
  assert.equal(await warnDigiRefused(limit), false)
  assert.equal(state.mails.length, 1)
})

test('a failed email is not remembered as sent', async () => {
  state.mailOk = false
  assert.equal(await warnDigiRefused(limit), false)
  assert.equal(state.rows.length, 0)
})

test('the chat calls it after the reply, and parents are told nothing of limits or money', () => {
  const route = readFileSync(new URL('../../app/api/digi/route.ts', import.meta.url), 'utf8')
  assert.match(route, /after\(\(\) => warnDigiRefused\(err\)\)/)
  for (const line of route.match(/const (WARM|BUSY)_ERROR = .*/g) ?? []) assert.doesNotMatch(line, /limit|credit|budget|billing|down/i)
})
