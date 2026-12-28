import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bodyReportsFailure, errorFrom, modelRefusal, reviewFailure } from './heartbeat-checks'

// The 18 December 2026 reply: the model refused, nothing was written, and the
// board showed it green.
const refused = 'model: 400 {"message":"You have reached your specified API usage limits."}'

test('a refused model with nothing written is a failed run, with its reason', () => {
  const error = modelRefusal(['unread insight waiting', refused], 0)
  assert.equal(error, refused)
  assert.equal(bodyReportsFailure({ ok: false, error }), true)
  assert.equal(errorFrom({ ok: false, error }), refused)
})

test('one refused family among others that worked is not', () => {
  assert.equal(modelRefusal([refused], 2), null)
  assert.equal(modelRefusal([refused, 'quiet: nothing new'], 0), null)
})

test('an ordinary quiet run is not', () => {
  assert.equal(modelRefusal([], 0), null)
  assert.equal(modelRefusal(['unread insight waiting', 'model returned nothing usable', 'quiet: nothing new'], 0), null)
})

// The 21 December 2026 Monday review: no model, no findings, and a green board.
test('a review with no model behind it is a failed run, with its reason', () => {
  const error = reviewFailure(null, '400 You have reached your specified API usage limits.')
  assert.equal(error, 'model: 400 You have reached your specified API usage limits.')
  assert.equal(bodyReportsFailure({ ok: false, error }), true)
  assert.equal(reviewFailure(null, null), 'model: no usable review came back')
})

test('a review a model wrote is not', () => {
  assert.equal(reviewFailure('some-model', 'the first model failed, the next one wrote it'), null)
})

// The hold on scheduled model calls (lib/ops/ai-hold.ts, 26 December 2026).
test('every scheduled model job goes through the heartbeat gate, and nothing else is gated', async () => {
  const { aiJobName, aiJobListed, aiJobGated, AI_JOBS } = await import('./ai-hold')
  const { readFileSync } = await import('node:fs')
  for (const name of Object.keys(AI_JOBS)) {
    assert.equal(aiJobName(`/api/cron/${name}`), name)
    assert.equal(aiJobListed(`/api/cron/${name}`, undefined), false, `${name} not opened by default`)
    assert.equal(aiJobListed(`/api/cron/${name}`, `x, ${name.toUpperCase()} `), true, `${name} opened when listed`)
    assert.equal(aiJobListed(`/api/cron/${name}`, 'all'), true)
    const route = readFileSync(new URL(`../../app/api/cron/${name}/route.ts`, import.meta.url), 'utf8')
    assert.match(route, new RegExp(`withHeartbeat\\('/api/cron/${name}'`), `${name} goes through the heartbeat, where the gate lives`)
  }
  for (const name of ['weekly-review', 'digi-word', 'digi-step-in']) {
    assert.equal(aiJobGated(`/api/cron/${name}`), false, `${name} reaches families and is never held`)
  }
  assert.equal(aiJobGated('/api/cron/digi-insights'), true, 'a behind the scenes job is held')
  const gate = readFileSync(new URL('./ai-gate.ts', import.meta.url), 'utf8')
  assert.match(gate, /if \(!aiJobGated\(job\)\) return \{ held: false \}/, 'the gate lets family jobs straight through')
  assert.equal(aiJobName('/api/cron/digi-live-flags'), null, 'a job with no model call is never gated')
  assert.equal(aiJobName('/api/cron/mrr-check'), null, 'the revenue check itself makes no model call')
  assert.equal(aiJobName('/api/cron/digi-word?user=1'), 'digi-word', 'a query string does not change the name')
  const heartbeat = readFileSync(new URL('./heartbeat.ts', import.meta.url), 'utf8')
  assert.match(heartbeat, /const gate = await aiGate\(name, admin\(\)\)\s+if \(gate\.held\)/)
})

test('held until £5,000 MRR, then at most once a month; a stale or missing reading holds', async () => {
  const { gateVerdict } = await import('./ai-hold')
  const now = new Date('2027-03-10T07:00:00Z')
  const day = (n: number) => new Date(now.getTime() - n * 86_400_000).toISOString()
  const v = (f: Partial<Parameters<typeof gateVerdict>[0]>) => gateVerdict({ listed: false, mrr: null, lastRealRun: null, now, ...f }).held
  assert.equal(v({}), true, 'no reading yet')
  assert.equal(v({ mrr: { unlocked: false, at: day(0) } }), true, 'under the line')
  assert.equal(v({ mrr: { unlocked: true, at: day(0) } }), false, 'over the line, never ran')
  assert.equal(v({ mrr: { unlocked: true, at: day(5) } }), true, 'a five day old reading is not trusted')
  assert.equal(v({ mrr: { unlocked: true, at: day(0) }, lastRealRun: day(10) }), true, 'ran ten days ago')
  assert.equal(v({ mrr: { unlocked: true, at: day(0) }, lastRealRun: day(28) }), false, 'ran last month')
  assert.equal(v({ listed: true }), false, 'opened by hand before the revenue')
  assert.equal(v({ listed: true, lastRealRun: day(3) }), true, 'opened by hand still runs once a month')
})

test('MRR counts paying subscriptions in pounds, per month', async () => {
  const { monthlyRevenue } = await import('./mrr')
  const sub = (status: string, amount: number, interval: string, currency = 'gbp', quantity = 1) =>
    ({ status, items: { data: [{ quantity, price: { unit_amount: amount, currency, recurring: { interval } } }] } })
  const r = monthlyRevenue([
    sub('active', 799, 'month'), sub('active', 9900, 'year'), sub('past_due', 1299, 'month'),
    sub('trialing', 1299, 'month'), sub('canceled', 1299, 'month'), sub('active', 1000, 'month', 'usd'),
  ])
  assert.equal(r.pence, 799 + 825 + 1299, 'monthly, annual over twelve, past due counted, trial and cancelled not')
  assert.equal(r.paying, 3)
  assert.equal(r.otherCurrency, 1, 'another currency is left out and counted')
})
