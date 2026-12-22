// The weekly note (22 December 2026): who gets which note, when it stops, and
// what every note must carry. Run: npm run tasters-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { NOTES } from './note-content'
import { askedForSomethingElse, FINDINGS_PER_PARENT, isNoteKey, noteDue, noteFacts, noteKey, notesFor, isFinding, noteForGuide } from './note-plan'

const NOW = Date.UTC(2027, 0, 20, 8)
const ago = (days: number) => new Date(NOW - days * 86400000).toISOString()
const WORRIES = [null, 'wont_put_down', 'game_spending', 'asking_for_phone', 'bedtime_screens', 'group_chats', 'ai_chatbots', 'endless_youtube', 'something_else', 'toString']

test('every parent gets four different findings, then the last note, then nothing', () => {
  for (const stage of [null, 1, 2, 3, 4, 5]) for (const worry of WORRIES) {
    assert.equal(new Set(notesFor(stage, worry)).size, FINDINGS_PER_PARENT, `${stage} ${worry}`)
    const sent: string[] = []
    for (let i = 0; i < 9; i++) {
      const due = noteDue({ stage, worry, sent, saidYesAt: ago(10), now: NOW })
      if (due) sent.push(noteKey(due))
    }
    assert.equal(sent.length, 5)
    assert.equal(sent[4], 'note-last')
  }
})

test('their own worry leads, and the preschool study never leads for a teenager', () => {
  assert.equal(notesFor(2, 'ai_chatbots')[0], 'ai')
  assert.equal(notesFor(1, 'game_spending')[0], 'spending')
  assert.notEqual(notesFor(4, 'wont_put_down')[0], 'endings')
  assert.ok(!notesFor(1, null).includes('group-chat'))
})

test('a page can choose the first note and the series is still five', () => {
  const sent = [noteKey(noteForGuide('ai_friend'))]
  assert.deepEqual(sent, ['note-ai'])
  for (let i = 0; i < 6; i++) {
    const due = noteDue({ stage: null, worry: null, sent, saidYesAt: ago(3), now: NOW })
    if (due) sent.push(noteKey(due))
  }
  assert.equal(sent.length, 5)
  assert.ok(!isFinding('last') && isFinding('ai'))
})

test('a changed answer halfway through cannot make the series longer', () => {
  const sent = notesFor(1, null).map(noteKey)
  assert.equal(noteDue({ stage: 4, worry: 'ai_chatbots', sent, saidYesAt: ago(40), now: NOW }), 'last')
})

test('it starts the day after a yes, never on an old one, and always finishes', () => {
  const at = (saidYesAt: string, sent: string[] = []) => noteDue({ stage: null, worry: null, sent, saidYesAt, now: NOW })
  assert.equal(at(ago(0.5)), null)
  assert.ok(at(ago(1)))
  assert.equal(at(ago(200)), null)
  assert.equal(at('not a date'), null)
  assert.ok(at(ago(200), ['note-endings']))
})

test('people who said yes to something else are left alone', () => {
  assert.ok(askedForSomethingElse({ taster_at: ago(3) }))
  assert.ok(askedForSomethingElse({ answers: { turnsFour: '2027-03' } }))
  assert.ok(!askedForSomethingElse({ answers: null }))
  assert.deepEqual(noteFacts({ stage_id: '3', answers: { concerns: ['group_chats'] } }), { stage: 3, worry: 'group_chats' })
  assert.deepEqual(noteFacts({ stage_id: 'x' }), { stage: null, worry: null })
})

test('only our own keys pass into a link', () => {
  for (const id of Object.keys(NOTES)) assert.ok(isNoteKey(`note-${id}`))
  for (const bad of ['note-', 'note-a&b=c', 'other', null, 'note-x y']) assert.ok(!isNoteKey(bad))
})

test('every note has its source, one thing to do and the words, and no dashes', () => {
  for (const [id, n] of Object.entries(NOTES)) {
    const all = [n.subject, n.preview, ...n.paragraphs, n.tryThis, n.say, n.inApp].filter(Boolean).join(' ')
    assert.ok(!/[\u2010-\u2015-]/.test(all), `${id} has a dash`)
    if (id === 'last') continue
    assert.ok(n.sources.length > 0 && n.sources.every(s => s.url.startsWith('https://')), id)
    assert.ok(n.tryThis && n.say, id)
  }
})
