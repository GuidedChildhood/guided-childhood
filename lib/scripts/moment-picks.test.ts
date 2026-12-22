import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MOMENT_PICKS, MOMENT_STAGES, MOMENT_TILES, ageNote, firstOpenable, isMomentTile, picksFor } from './moment-picks'
import { openingWords } from './chunks'

test('every tile has one to three picks at every stage', () => {
  for (const tile of MOMENT_TILES) for (const stage of MOMENT_STAGES) {
    const picks = MOMENT_PICKS[tile][stage]
    assert.ok(picks?.length >= 1 && picks.length <= 3, `${tile} at ${stage}`)
    assert.equal(new Set(picks).size, picks.length, `${tile} at ${stage} repeats a pick`)
  }
})

test('every tile on the sheet has picks, and Something else has none', () => {
  const sheet = readFileSync('components/rightnow/RightNowButton.tsx', 'utf8')
  const keys = [...sheet.matchAll(/\{ key: '([a-z-]+)',/g)].map(m => m[1])
  assert.ok(keys.length >= 8, 'the tiles were not found, so this proved nothing')
  assert.deepEqual(keys.filter(k => !isMomentTile(k)), ['something-else'])
  assert.deepEqual(MOMENT_TILES.filter(t => !keys.includes(t)), [])
})

test('the best pick wins whatever order the rows arrive in, and nothing openable is null', () => {
  const rows = [{ sort_order: 2 }, { sort_order: 1302 }]
  assert.equal(firstOpenable([1302, 2], rows)?.sort_order, 1302)
  assert.equal(firstOpenable([1302, 2], [{ sort_order: 2 }])?.sort_order, 2)
  assert.equal(firstOpenable([1346], []), null)
})

test('another age is said, the same age is not', () => {
  assert.equal(ageNote('explorer', 'explorer'), null)
  assert.equal(ageNote('explorer', 'builder'), 'Written for ages 8 to 10. The words may still help.')
  assert.equal(ageNote(null, 'builder'), 'Written for ages 8 to 10. The words may still help.')
  assert.deepEqual(picksFor('bedtime', undefined), MOMENT_PICKS.bedtime.builder)
})

test('opening words are whole sentences and nothing is lost', () => {
  const long = 'Stop, both of you. The tablet sits on the side while we sort this out. It is one turn each, ten minutes, and the timer decides when, not the loudest voice. Who was mid turn?'
  const o = openingWords(long)
  assert.deepEqual(o.first, ['Stop, both of you.', 'The tablet sits on the side while we sort this out.'])
  assert.equal([...o.first, ...o.rest].join(' '), long)
  const oneLong = `${'word '.repeat(40)}end. Then this.`
  assert.equal(openingWords(oneLong).first.length, 1)
  assert.deepEqual(openingWords('Phone down, shoes on. We can talk tonight.').rest, [])
})

test('a tile tap never calls a model', () => {
  const route = readFileSync('app/api/rightnow/route.ts', 'utf8')
  assert.doesNotMatch(route, /anthropic|DIGI_MODEL/i)
})
