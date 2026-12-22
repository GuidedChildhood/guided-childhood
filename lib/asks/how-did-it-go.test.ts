import test from 'node:test'
import assert from 'node:assert/strict'
import { howToken, howLinkValid, howDue } from './how-did-it-go'
import { verdictFor, statusAfter } from '../concerns/verdict'

const u = '11111111-1111-4111-8111-111111111111', c = '22222222-2222-4222-8222-222222222222'
const now = Date.parse('2027-01-05T08:00:00Z'), d = '2027-01-05'
const link = { u, c, d, k: howToken(u, c, d) }

test('a link we made opens, and nothing else does', () => {
  assert.equal(howLinkValid(link, now), true)
  assert.equal(howLinkValid({ ...link, c: u }, now), false)
  assert.equal(howLinkValid({ ...link, u: c }, now), false)
  assert.equal(howLinkValid({ ...link, d: '2027-01-04' }, now), false)
  assert.equal(howLinkValid({ ...link, k: 'x'.repeat(32) }, now), false)
  assert.equal(howLinkValid(null, now), false)
})
test('a link runs out', () => assert.equal(howLinkValid(link, now + 12 * 86400000), false))
test('asked after an evening has passed, not before and not a week later', () => {
  assert.equal(howDue('2027-01-04T19:00:00Z', now), true)
  assert.equal(howDue('2027-01-05T00:30:00Z', now), false)
  assert.equal(howDue('2027-01-05T07:00:00Z', now), false)
  assert.equal(howDue('2027-01-01T07:00:00Z', now), false)
})
test('the verdict moves on the word, not the number', () => {
  assert.equal(verdictFor(4, 2), 'better')
  assert.equal(verdictFor(4, 3), 'same')
  assert.equal(verdictFor(2, 6), 'hard')
  assert.equal(verdictFor(6, null), 'same')
  assert.equal(verdictFor(10, null), 'better')
  assert.equal(statusAfter('better', 'open'), 'improving')
  assert.equal(statusAfter('better', 'improving'), 'resolved')
  assert.equal(statusAfter('hard', 'improving'), 'open')
})
