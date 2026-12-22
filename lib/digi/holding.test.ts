import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cardHolds } from './holding'

const now = new Date('2026-12-23T06:20:00Z')
const ago = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString()

test('a card from the last seven days still keeps DiGi quiet', () => {
  assert.equal(cardHolds({ created_at: ago(0), source: 'Ofcom' }, now), true)
  assert.equal(cardHolds({ created_at: ago(6.9), source: null }, now), true)
})

test('a card nobody opened for more than a week does not', () => {
  assert.equal(cardHolds({ created_at: ago(7.1), source: 'Ofcom' }, now), false)
  assert.equal(cardHolds({ created_at: '2026-11-30T11:00:08Z', source: 'Meta newsroom' }, now), false)
})

test('the weekly fridge chart never does, however new', () => {
  assert.equal(cardHolds({ created_at: ago(0.1), source: 'fridge-chart:2026-12-28' }, now), false)
})
