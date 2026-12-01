import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  schoolTokens, applies, buildChecklist, statusChip, dateLine, longDate, concernWords, outwardCode,
  looksLikePostcode, schoolKindWords, type Requirement,
} from './schools-checker'

const school = (o: Partial<Parameters<typeof schoolTokens>[0]>) => schoolTokens({
  phase: null, establishment_type: null, has_sixth_form: null, statutory_low_age: null, statutory_high_age: null, ...o,
})

const req = (o: Partial<Requirement>): Requirement => ({
  id: 'X-01', topic: 'rshe', requirement: 'A line', applies_to: ['all'], applies_to_note: null,
  status: 'statutory_guidance', effective_date: '2026-09-01', effective_note: null, ofsted_looks_at: null,
  evidence_to_show: 'Something', source_title: 'Source', source_url: 'https://www.gov.uk/x',
  last_checked: '2026-11-30', last_verified: null, sort_order: 10, ...o,
})

test('a primary answers to primary, never to secondary or sixth form', () => {
  const t = school({ phase: 'Primary', establishment_type: 'Academy Converter', statutory_low_age: 4, statutory_high_age: 11 })
  assert.ok(t.has('primary') && t.has('academy') && t.has('eyfs'))
  assert.ok(!t.has('secondary') && !t.has('sixth_form'))
  assert.equal(applies(['secondary'], t), 'no')
  assert.equal(applies(['sixth_form'], t), 'no')
  assert.equal(applies(['primary', 'secondary'], t), 'yes')
})

test('a secondary with a sixth form answers to sixth form items', () => {
  const t = school({ phase: 'Secondary', establishment_type: 'Academy Converter', has_sixth_form: true, statutory_low_age: 11, statutory_high_age: 18 })
  assert.equal(applies(['sixth_form'], t), 'yes')
  assert.equal(applies(['primary'], t), 'no')
})

test('a secondary taking four year olds is all through', () => {
  const t = school({ phase: 'Secondary', statutory_low_age: 4, statutory_high_age: 18 })
  assert.ok(t.has('all_through') && t.has('primary') && t.has('secondary'))
  assert.equal(schoolKindWords(t), 'an all through school')
})

test('special schools and alternative provision follow the ages they take', () => {
  const sp = school({ phase: 'Special', establishment_type: 'Community Special School', statutory_low_age: 11, statutory_high_age: 16 })
  assert.ok(sp.has('special') && sp.has('secondary') && !sp.has('primary') && sp.has('maintained'))
  const ap = school({ phase: 'Alternative provision', establishment_type: 'Pupil Referral Unit' })
  assert.ok(ap.has('ap') && ap.has('primary') && ap.has('secondary'))
})

test('a nursery school gets safeguarding lines but not RSHE', () => {
  const t = school({ phase: 'Nursery', establishment_type: 'LA Nursery School', statutory_low_age: 2, statutory_high_age: 5 })
  assert.equal(applies(['all'], t), 'yes')
  assert.equal(applies(['primary'], t), 'no')
  assert.equal(schoolKindWords(t), 'a nursery school')
})

test('context lines and unknown tokens are never silently dropped', () => {
  const t = school({ phase: 'Primary' })
  assert.equal(applies(['context'], t), 'context')
  assert.equal(applies(['madeup'], t), 'check')
  assert.equal(applies([], t), 'yes')
})

test('academies only lines skip a maintained school', () => {
  const t = school({ phase: 'Primary', establishment_type: 'Voluntary Aided School' })
  assert.equal(applies(['academy', 'free_school'], t), 'no')
  assert.equal(applies(['maintained'], t), 'yes')
})

test('the checklist groups in topic order and returns what does not apply', () => {
  const t = school({ phase: 'Primary' })
  const out = buildChecklist([
    req({ id: 'B', topic: 'phones', sort_order: 20 }),
    req({ id: 'A', topic: 'online_safety', sort_order: 30 }),
    req({ id: 'C', topic: 'rshe', applies_to: ['secondary'], sort_order: 10 }),
  ], t)
  assert.deepEqual(out.groups.map(g => g.topic), ['online_safety', 'phones'])
  assert.deepEqual(out.notForYou.map(r => r.id), ['C'])
})

test('status chips say it in words, with the date when it is still to come', () => {
  const today = '2026-12-01'
  assert.equal(statusChip(req({ status: 'in_force_from', effective_date: '2027-01-31' }), today).label, 'In force from 31 January 2027')
  assert.equal(statusChip(req({ status: 'in_force_from', effective_date: null }), today).label, 'Passed, start date not set')
  assert.equal(statusChip(req({ status: 'announced_not_law' }), today).label, 'Announced, not yet in force')
  assert.equal(statusChip(req({ status: 'statutory_guidance' }), today).label, 'Statutory guidance')
  assert.equal(dateLine(req({ effective_date: '2026-09-01' }), today), 'Since 1 September 2026')
  assert.equal(dateLine(req({ status: 'in_force_from', effective_date: '2027-01-31' }), today), '')
  assert.equal(dateLine(req({ effective_date: null }), today), 'No fixed date')
  assert.equal(dateLine(req({ effective_note: 'Expected spring 2027' }), today), 'Expected spring 2027')
})

test('small helpers', () => {
  assert.equal(longDate('2026-09-01'), '1 September 2026')
  assert.equal(concernWords('SM'), 'Special measures')
  assert.equal(concernWords('NULL'), null)
  assert.equal(outwardCode('bs48 3ab'), 'BS48')
  assert.ok(looksLikePostcode('BS48') && looksLikePostcode('bs4 8') && !looksLikePostcode('Backwell'))
})
