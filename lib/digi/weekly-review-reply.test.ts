import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readReviewReply, REVIEW_MAX_TOKENS } from './weekly-review-reply'

const text = (t: string) => ({ type: 'text', text: t })

test('a reply that spent its whole allowance thinking says so', () => {
  assert.throws(() => readReviewReply({ stop_reason: 'max_tokens', content: [{ type: 'thinking' }] }), /token cap before writing a word/)
  assert.throws(() => readReviewReply({ stop_reason: 'max_tokens', content: [text('{"summary":"Good we')] }), /part way through/)
})

test('an unusable reply is named without quoting it', () => {
  assert.throws(() => readReviewReply({ stop_reason: 'end_turn', content: [text('{Ada had a good week}')] }), (e: Error) => !/Ada/.test(e.message))
  assert.throws(() => readReviewReply({ stop_reason: 'end_turn', content: [text('{"summary":""}')] }), /no summary/)
})

test('a real review reads through, thinking block first', () => {
  const r = readReviewReply({ stop_reason: 'end_turn', content: [{ type: 'thinking' }, text('Here: {"summary":"Good week.","watch_for":null}')] })
  assert.equal(r.summary, 'Good week.')
})

test('the cap leaves room to think', () => {
  assert.ok(REVIEW_MAX_TOKENS >= 4000)
})
