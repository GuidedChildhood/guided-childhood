import { test } from 'node:test'
import assert from 'node:assert/strict'
import { INCIDENTS, INCIDENT_KEYS, incidentOpener, incidentShape, inferIncident, incidentFollowups, isIncidentKey } from './incident'
import { UK_ROUTES } from './uk-routes'
import { incidentPlaybookOnly } from './incident'
import { safetyFloorReply, FLOOR_CLOSE } from './safety-floor'
import { IMAGE_GATE_REPLY } from './image-input'

// An em or en dash, or a spaced hyphen inside a line. A '- ' at the start
// of a line is a markdown bullet, not a dash.
const DASH = /[—–]| - /

test('every route is an official https address, a phone line or a text line, and was checked', () => {
  for (const r of Object.values(UK_ROUTES)) {
    assert.match(r.href, /^(https:\/\/|tel:\d+$|sms:)/, r.key)
    assert.ok(r.checkedAt.length > 10, `${r.key} says where it was checked`)
    assert.doesNotMatch(`${r.does} ${r.use}`, DASH, r.key)
  }
})

test('the closed Papyrus line is named nowhere a parent can see', () => {
  const all = JSON.stringify(UK_ROUTES) + INCIDENT_KEYS.map(incidentOpener).join('') + IMAGE_GATE_REPLY
  assert.doesNotMatch(all.replace(/NOT HERE[\s\S]*?none\./, ''), /papyrus|hopeline|068 4141/i)
})

test('every playbook keeps the official advice: calm, keep evidence, no confronting, a route', () => {
  for (const k of INCIDENT_KEYS) {
    const o = incidentOpener(k)
    assert.match(o, /Breathe first/, k)
    assert.match(o, /next ten minutes/, k)
    assert.doesNotMatch(o, DASH, k)
    assert.ok(INCIDENTS[k].routes.length > 0 && INCIDENTS[k].routes.length <= 4, `${k} has one to four routes`)
    if (k !== 'explicit') {
      assert.match(o, /(Delete nothing|Keep everything|Keep the evidence|Keep the messages)/, k)
      assert.match(o, /(do not confront|Do not reply or confront|Stop all contact)/i, k)
    }
  }
  assert.match(incidentOpener('sextortion'), /Do not pay/)
  assert.match(incidentOpener('sextortion'), /not their fault/)
  assert.match(incidentOpener('explicit'), /do not save or screenshot it/)
  assert.match(incidentOpener('photos'), /ceop\.police\.uk/)
})

test('the image gate links the same routes as the playbooks', () => {
  assert.ok(IMAGE_GATE_REPLY.includes(UK_ROUTES.reportRemove.href))
  assert.ok(IMAGE_GATE_REPLY.includes(UK_ROUTES.ceop.href))
})

test('typed words find the playbook, most urgent first', () => {
  assert.equal(inferIncident('Someone is threatening to share photos of my son unless he pays'), 'sextortion')
  assert.equal(inferIncident('he is being blackmailed over a picture'), 'sextortion')
  assert.equal(inferIncident('a man asked my daughter for photos on Snapchat'), 'photos')
  assert.equal(inferIncident('my 9 year old saw porn at a friends house'), 'explicit')
  assert.equal(inferIncident('my son is being bullied online by his old friends'), 'bullying')
  assert.equal(inferIncident('an adult has been messaging my daughter in Roblox'), 'stranger')
  assert.equal(inferIncident('How much screen time is right for a 7 year old?'), null)
})

test('the shape never repeats the steps and books two check ins, tomorrow and three days on', () => {
  for (const k of INCIDENT_KEYS) {
    assert.match(incidentShape(k), /Do not repeat the steps/)
    const f = incidentFollowups(k, 'Alma')
    assert.deepEqual(f.map(x => x.days), [1, 3])
    assert.ok(f.every(x => x.question.includes('Alma')))
  }
  assert.equal(isIncidentKey('sextortion'), true)
  assert.equal(isIncidentKey('nope'), false)
})

test('the safety floor: a parent out of chats still gets the fixed words, and only those', () => {
  // The openers live in lib/digi/safety.ts, which cannot load without an
  // install, so the shape they share is stood in for here.
  const crisisOpener = 'This needs a real person. If anyone is in immediate danger, call 999. Samaritans are on 116 123. What follows is the words around that.\n\n'
  const safeguardingOpener = 'Report it to CEOP at ceop.police.uk. What follows is the words for your child.\n\n'
  const base = { crisis: false, crisisOpener, safeguarding: false, safeguardingOpener, incident: null }
  for (const k of INCIDENT_KEYS) {
    const floor = safetyFloorReply({ ...base, incident: k })
    assert.equal(floor, incidentPlaybookOnly(k), k)
    assert.match(floor ?? '', /Breathe first/, k)
    assert.match(floor ?? '', /Where to report/, k)
    assert.match(floor ?? '', /call 999/, k)
    assert.doesNotMatch(floor ?? '', /Below are the words|What follows/, `${k} promises nothing that is not coming`)
    assert.doesNotMatch(floor ?? '', DASH, k)
  }
  const crisis = safetyFloorReply({ ...base, crisis: true, incident: 'bullying' })
  assert.match(crisis ?? '', /Samaritans/, 'crisis comes before a playbook')
  assert.doesNotMatch(crisis ?? '', /What follows|Breathe first/)
  assert.ok((crisis ?? '').endsWith(FLOOR_CLOSE))
  const ceop = safetyFloorReply({ ...base, safeguarding: true })
  assert.match(ceop ?? '', /CEOP/)
  assert.doesNotMatch(ceop ?? '', /What follows/)
  assert.equal(safetyFloorReply(base), null, 'an ordinary question still meets the limit')
})
