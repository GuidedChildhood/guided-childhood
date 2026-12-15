import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sentences, sayThisParts, notThisParts, whyParts } from './chunks'

test('keeps a quoted line whole', () => {
    assert.deepEqual(sentences('Tomorrow, say only "That was the deal. Well done." Nothing else.'), [
      'Tomorrow, say only "That was the deal. Well done."', 'Nothing else.',
    ])
  })
test('takes the stage direction off the front of say this', () => {
    const r = sayThisParts("(Not at the screen. At the weekend.) The hard bit is the stopping. What ends it?")
    assert.equal(r.when, 'Not at the screen. At the weekend.')
    assert.deepEqual(r.lines, ['The hard bit is the stopping.', 'What ends it?'])
  })
test('leaves say this alone when there is no direction', () => {
    assert.deepEqual(sayThisParts('Who are you playing with? Tell me about them.'), { when: null, lines: ['Who are you playing with?', 'Tell me about them.'] })
  })
test('splits the two versions of not this', () => {
    assert.deepEqual(notThisParts('Off, now. Or: fine, one more.'), ['Off, now.', 'fine, one more.'])
  })
test('leads why it works with one sentence and loses no words', () => {
    const text = 'The money arrives before the phone. Half of them spend.\n\nThe games will not help you.'
    const r = whyParts(text)
    assert.equal(r.lead, 'The money arrives before the phone.')
    assert.deepEqual(r.rest, ['Half of them spend.', 'The games will not help you.'])
  })
