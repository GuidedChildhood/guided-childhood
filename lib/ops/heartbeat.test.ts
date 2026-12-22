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
