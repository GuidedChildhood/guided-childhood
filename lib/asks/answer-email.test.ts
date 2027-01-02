import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answerEmail } from './answer-email'

const base = { lead: false, name: 'Sam', email: 'sam@example.com', joined: '2026-12-20T12:00:00Z', latest: 'why', answers: [{ question: 'stopped', answer: 'No time that week' }, { question: 'why', answer: 'Rows <b>every</b> night' }] }

test('the newest answer comes first, with everything else they said', () => {
  const { html } = answerEmail(base)
  assert.ok(html.indexOf('every') < html.indexOf('No time that week'))
  assert.match(html, /What stopped you carrying on\?/)
  assert.match(html, /Joined: 20 December/)
})

test('what a parent types is shown as words, never as code, and cannot break the subject', () => {
  assert.match(answerEmail(base).html, /&lt;b&gt;every&lt;\/b&gt;/)
  assert.doesNotMatch(answerEmail({ ...base, name: 'Sam\r\nBcc: x' }).subject, /[\r\n]/)
})

test('one subject per parent, and our own tests say so', () => {
  assert.equal(answerEmail(base).subject, answerEmail({ ...base, latest: 'stopped' }).subject)
  assert.match(answerEmail({ ...base, email: 'me+1@example.com' }).subject, /^Test account: /)
})

test('a visitor with no account reads right', () => {
  const m = answerEmail({ ...base, lead: true, name: null, latest: 'stopped', answers: [{ question: 'stopped', answer: 'No time just then' }] })
  assert.match(m.subject, /^A stage check visitor/)
  assert.match(m.html, /What stopped you saving the pathway\?/)
})
