// The jobs worth adding next (12 December 2026). Run: npm run job-suggestions-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { suggestJobs } from './job-suggestions'

const ok = test

ok('empty board gets the top three for the age', () => {
  const s = suggestJobs({ ageBand: '4-7', titles: [] })
  assert.equal(s.length, 3)
  assert.equal(s[0].title, 'Teeth brushed, no reminders')
})
ok('a same topic job is never offered twice', () => {
  const s = suggestJobs({ ageBand: '4-7', titles: ['Brush teeth', 'Get dressed'] })
  assert.ok(!s.some(j => /teeth|dressed/i.test(j.title)))
})
ok('the missing kinds lead, with the gap named', () => {
  const s = suggestJobs({ ageBand: '8-10', titles: ['Homework before screens', 'Room tidy before bed'] })
  assert.equal(s[0].kind, 'play')
  assert.match(s[0].reason, /outside yet/)
  assert.equal(s[1].kind, 'routine')
})
ok('a full board offers nothing it already has', () => {
  const titles = ['One hour of outside play', 'School bag packed tonight', 'Device on charge downstairs', 'Help a brother or sister']
  const s = suggestJobs({ ageBand: '8-10', titles })
  for (const j of s) assert.ok(!titles.includes(j.title))
  assert.ok(s.every(j => !/outside yet|routine on the list|screens in their place|kind on the list/.test(j.reason)))
})
ok('no two suggestions share a topic', () => {
  const s = suggestJobs({ ageBand: '8-10', titles: ['Feed the cat'] , max: 6 })
  const outside = s.filter(j => /outside|bike/i.test(j.title))
  assert.ok(outside.length <= 1)
})
