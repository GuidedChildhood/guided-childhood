import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bodyReportsFailure, errorFrom, modelRefusal } from './heartbeat-checks'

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

// The hold on scheduled model calls (lib/ops/ai-hold.ts, 26 December 2026).
test('every scheduled model job is held until it is switched back on, and nothing else is', async () => {
  const { aiJobHeld, AI_JOBS } = await import('./ai-hold')
  const { readFileSync } = await import('node:fs')
  for (const name of Object.keys(AI_JOBS)) {
    assert.equal(aiJobHeld(`/api/cron/${name}`, undefined), true, `${name} held by default`)
    assert.equal(aiJobHeld(`/api/cron/${name}`, `x, ${name.toUpperCase()} `), false, `${name} on when listed`)
    assert.equal(aiJobHeld(`/api/cron/${name}`, 'all'), false, `${name} on with all`)
    const route = readFileSync(new URL(`../../app/api/cron/${name}/route.ts`, import.meta.url), 'utf8')
    assert.match(route, new RegExp(`withHeartbeat\\('/api/cron/${name}'`), `${name} goes through the heartbeat, where the hold lives`)
  }
  assert.equal(aiJobHeld('/api/cron/digi-live-flags', undefined), false, 'a job with no model call is never held')
  assert.equal(aiJobHeld('/api/email/digest', undefined), false)
  assert.equal(aiJobHeld('/api/cron/digi-word?user=1', 'digi-word'), false, 'a query string does not change the name')
  const heartbeat = readFileSync(new URL('./heartbeat.ts', import.meta.url), 'utf8')
  assert.match(heartbeat, /if \(aiJobHeld\(name, process\.env\.AI_JOBS_ON\)\)/)
})
