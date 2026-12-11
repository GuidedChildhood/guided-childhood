// Run: npm run checker-source-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkerSource, checkerSourceNote, hasSource } from './source'

test('keeps the Featured link values', () => {
  const s = checkerSource(new URLSearchParams('utm_source=linkedin&utm_medium=profile&utm_campaign=featured-checker'))
  assert.equal(checkerSourceNote('checker page', s), 'checker page, source linkedin / profile / featured-checker')
})

test('no values leaves the note as it was', () => {
  const s = checkerSource(new URLSearchParams(''))
  assert.equal(hasSource(s), false)
  assert.equal(checkerSourceNote('checker page', s), 'checker page')
})

test('an email address in a link never reaches the note', () => {
  const s = checkerSource({ utm_campaign: 'head@school.sch.uk', src: 'li-featured' })
  assert.equal(checkerSourceNote('checker page', s), 'checker page, source li-featured')
})
