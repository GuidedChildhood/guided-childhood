// Run: npm run ai-visibility-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readAnswer, summarise, compare, estimate } from './ai-visibility.mjs'

const brand = { names: ['Guided Childhood'], domains: ['guidedchildhood.com'] }

test('named in the words, cited in the sources', () => {
  const r = readAnswer({ text: 'Try Guided Childhood for a plan.', urls: ['https://www.guidedchildhood.com/guides/x', 'https://www.nspcc.org.uk/a'] }, brand)
  assert.deepEqual(r, { named: true, cited: true, instead: ['nspcc.org.uk'] })
})

test('a subdomain counts as ours', () => {
  assert.equal(readAnswer({ text: '', urls: ['https://schools.guidedchildhood.com/'] }, brand).cited, true)
})

test('not named, others ranked by how often they are cited', () => {
  const r = readAnswer({ text: 'Use Qustodio or Family Link.', urls: ['https://qustodio.com/a', 'https://qustodio.com/b', 'https://bark.us/'] }, brand)
  assert.deepEqual(r, { named: false, cited: false, instead: ['qustodio.com', 'bark.us'] })
})

test('a broken url is skipped, not thrown', () => {
  assert.deepEqual(readAnswer({ text: '', urls: ['not a url'] }, brand).instead, [])
})

test('errors are counted and never scored as a miss', () => {
  const s = summarise([
    { engine: 'claude', id: 'r1', named: true, cited: false, instead: ['a.com'] },
    { engine: 'claude', id: 'r2', error: 'timeout' },
  ])
  assert.deepEqual(s.byEngine.claude, { asked: 1, named: 1, cited: 0, errors: 1 })
  assert.deepEqual(s.topInstead, [['a.com', 1]])
})

test('compare finds what was gained and lost since last time', () => {
  const prev = { date: '2026-11-14', results: [
    { engine: 'claude', id: 'r1', named: false, cited: false },
    { engine: 'claude', id: 'r2', named: true, cited: false },
  ] }
  const cur = { date: '2026-12-14', results: [
    { engine: 'claude', id: 'r1', named: true, cited: true },
    { engine: 'claude', id: 'r2', named: false, cited: false },
  ] }
  const c = compare(prev, cur)
  assert.deepEqual(c.gained, ['claude:r1'])
  assert.deepEqual(c.lost, ['claude:r2'])
  assert.deepEqual(c.engines.claude.named, [1, 1])
})

test('the first run has nothing to compare with', () => {
  const c = compare(null, { date: 'x', results: [{ engine: 'gemini', id: 'r1', named: false, cited: false }] })
  assert.equal(c.since, null)
  assert.deepEqual(c.engines.gemini.named, [null, 0])
})

test('the estimate is calls times the price per call', () => {
  const e = estimate({ a: { usdPerCall: 0.03 }, b: { usdPerCall: 0.01 } }, 20)
  assert.equal(e.usd, 0.8)
})
