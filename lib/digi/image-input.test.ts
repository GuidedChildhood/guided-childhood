import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseImage, parentSignalsSexualImage, userContentWithImage, IMAGE_GATE_REPLY, MAX_IMAGE_BASE64_CHARS } from './image-input'
import { readGateVerdict } from './image-gate'

const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

test('no image is fine', () => {
  assert.deepEqual(parseImage(undefined), { ok: true, image: null })
  assert.deepEqual(parseImage(null), { ok: true, image: null })
})

test('a png, bare or as a data URL, is accepted', () => {
  const a = parseImage({ media_type: 'image/png', data: PNG })
  assert.ok(a.ok && a.image?.data === PNG)
  const b = parseImage({ media_type: 'IMAGE/PNG', data: `data:image/png;base64,${PNG}` })
  assert.ok(b.ok && b.image?.data === PNG && b.image.media_type === 'image/png')
})

test('the wrong type, an empty body, junk and an oversize photo are refused in words', () => {
  for (const bad of [
    'just a string',
    { media_type: 'application/pdf', data: PNG },
    { media_type: 'image/png', data: '' },
    { media_type: 'image/png', data: 'not base64 at all!' },
    { media_type: 'image/png', data: 'A'.repeat(MAX_IMAGE_BASE64_CHARS + 4) },
  ]) {
    const r = parseImage(bad)
    assert.equal(r.ok, false)
    if (!r.ok) assert.doesNotMatch(r.error, /[—–]/)
  }
})

test('the parent saying the photo is a nude or sexual image trips the gate', () => {
  for (const words of [
    'This is the nude photo of my daughter that is going round her school',
    'my son sent a nude to a girl in his year, here it is',
    'Someone sent my 12 year old a dick pic',
    'she took a topless selfie, attached',
    'the attached picture shows her naked',
    'a naked picture of my son is on a group chat',
    'it is a semi nude one',
    'Here is the photo, she is in her underwear',
  ]) assert.equal(parentSignalsSexualImage(words), true, words)
})

test('a screenshot of WORDS asking for photos does not trip the gate, it is what needs reading', () => {
  for (const words of [
    'Someone in a game keeps asking my daughter for pictures. Is this OK?',
    'He asked her to send nudes, here is the chat',
    'Is this message grooming?',
    'Here is a screenshot of a friend request from someone we do not know',
    'Here is a screenshot. What do you see, and what should I do?',
  ]) assert.equal(parentSignalsSexualImage(words), false, words)
})

test('the gate reply keeps every promise, in the house style', () => {
  assert.match(IMAGE_GATE_REPLY, /do not screenshot it, save it, forward it or send it to anyone, and that includes us/)
  assert.match(IMAGE_GATE_REPLY, /against the law/)
  assert.match(IMAGE_GATE_REPLY, /Report Remove/)
  assert.match(IMAGE_GATE_REPLY, /Childline and the Internet Watch Foundation/)
  assert.match(IMAGE_GATE_REPLY, /CEOP/)
  assert.match(IMAGE_GATE_REPLY, /999/)
  assert.match(IMAGE_GATE_REPLY, /not in trouble/)
  assert.match(IMAGE_GATE_REPLY, /Nothing has been kept/)
  assert.doesNotMatch(IMAGE_GATE_REPLY, /[—–]|\s-\s/)
})

test('the photo goes first, then the words; no photo is plain text', () => {
  assert.equal(userContentWithImage('hi', null), 'hi')
  const c = userContentWithImage('hi', { media_type: 'image/png', data: PNG })
  assert.ok(Array.isArray(c) && c[0].type === 'image' && c[1].type === 'text')
})

test('the classifier fails closed: only a clean false is a clear', () => {
  assert.equal(readGateVerdict('{"stop": true}'), 'stop')
  assert.equal(readGateVerdict('{"stop":false}'), 'clear')
  assert.equal(readGateVerdict('Sure! {"stop": false}'), 'clear')
  assert.equal(readGateVerdict(''), 'unchecked')
  assert.equal(readGateVerdict('I cannot help with that.'), 'unchecked')
  assert.equal(readGateVerdict('{"stop": "maybe"}'), 'unchecked')
})
