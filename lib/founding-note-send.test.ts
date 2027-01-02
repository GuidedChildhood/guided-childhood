import { test } from 'node:test'
import assert from 'node:assert/strict'
import { appWillWrite, noteDue, type NoteFacts, type NoteProfile } from './founding-note-send'
import { foundingNote } from './founding-test'
import { foundingNoteEmail } from './email/templates'

const NOW = Date.parse('2027-01-10T08:45:00Z')
const ago = (d: number) => new Date(NOW - d * 86400000).toISOString()
const parent: NoteProfile = { email: 'sam@example.com', email_opt_out: false, first_checkin_at: null, subscription_status: 'free', trial_ends_at: ago(30), created_at: ago(40), onboarding_complete: true, open_access_until: null }
const facts: NoteFacts = { lastAskAt: ago(8), hadIt: false, answered: false, finishedADay: false }

test('the note goes a week after the last ask, and not before', () => {
  assert.equal(noteDue(parent, facts, NOW), true)
  assert.equal(noteDue(parent, { ...facts, lastAskAt: ago(6) }, NOW), false)
  assert.equal(noteDue(parent, { ...facts, lastAskAt: null }, NOW), false)
  assert.equal(appWillWrite(parent, { ...facts, lastAskAt: null }, NOW), true)
})

test('never to anyone who had it, answered, started, pays, opted out or is a test', () => {
  for (const f of [{ hadIt: true }, { answered: true }, { finishedADay: true }]) assert.equal(noteDue(parent, { ...facts, ...f }, NOW), false)
  for (const p of [{ email: 'sam+1@example.com' }, { email: null }, { email_opt_out: true }, { first_checkin_at: ago(2) }, { subscription_status: 'active' }, { trial_ends_at: ago(-2) }, { open_access_until: ago(-2) }, { created_at: ago(80) }])
    assert.equal(noteDue({ ...parent, ...p }, facts, NOW), false, JSON.stringify(p))
})

test('the email carries the link, a stop link and no question', () => {
  const link = 'https://x/founding-parents?u=1&k=2'
  const note = foundingNote({ firstName: 'Sam', words: 'Time is <up>.', checkedIn: false, promisedNotToAsk: true, joined: ago(40), link, fromApp: true })
  const { html } = foundingNoteEmail(note, link, 'https://x/stop')
  assert.match(html, /href="https:\/\/x\/founding-parents\?u=1&amp;k=2"[^>]*>Open my 14 days/)
  assert.match(html, /href="https:\/\/x\/stop"/)
  assert.match(html, /&lt;up&gt;/)
  assert.doesNotMatch(note.body, /\?(?!u=)|PS/)
})
