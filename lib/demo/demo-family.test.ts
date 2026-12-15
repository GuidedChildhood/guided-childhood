import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DEMO_STEPS, DEMO_SLUG, demoIds, demoSeedSql, demoRemoveSql, isUuid } from './demo-family'
import { starsFor } from '@/lib/concerns/sorted'
import { SITUATION_KEYS } from '@/lib/kid/ask-before-tap'

const userId = '11111111-1111-4111-8111-111111111111'
const childId = '22222222-2222-4222-8222-222222222222'
const now = new Date('2026-12-15T10:00:00Z')

test('the story is the one the product claims: two stars, then four, then five', () => {
  const scored = DEMO_STEPS.filter(s => typeof s.score === 'number').map(s => starsFor(s.score))
  assert.deepEqual(scored, [2, 2, 4, 5])
  assert.equal(DEMO_STEPS.at(-1)?.event, 'resolved', 'the tap that sorts it is logged as the resolution, as the check in does')
  assert.ok(DEMO_STEPS.some(s => s.event === 'tried'), 'something was tried before it improved')
  const days = DEMO_STEPS.map(s => s.daysAgo)
  assert.deepEqual(days, [...days].sort((a, b) => b - a), 'oldest first')
})

test('ids are stable, real uuids, and differ per child', () => {
  const a = demoIds(userId, childId)
  assert.deepEqual(a, demoIds(userId, childId))
  for (const id of [a.concern, a.alert, ...a.events]) assert.ok(isUuid(id), id)
  assert.notEqual(a.concern, demoIds(userId, userId).concern)
  assert.equal(new Set([a.concern, a.alert, ...a.events]).size, 2 + DEMO_STEPS.length)
})

test('seed refuses the wrong family and a real worry, and is safe to run twice', () => {
  const sql = demoSeedSql({ userId, childId, stageNum: 3, now })
  assert.match(sql, /does not belong to that account/)
  assert.match(sql, /already has a real/)
  assert.equal((sql.match(/on conflict/g) ?? []).length, 4)
  assert.match(sql, new RegExp(`'${DEMO_SLUG}'`))
  assert.match(sql, /^begin;/m)
  assert.match(sql, /^commit;/m)
  assert.ok(SITUATION_KEYS.includes('photo'))
  // Every value the tables check for is one they accept.
  assert.doesNotMatch(sql, /undefined|NaN/)
})

test('the stamp is the page before the child\'s own, and page one gets none', () => {
  assert.match(demoSeedSql({ userId, childId, stageNum: 3, now }), /passport_pages[\s\S]*, 2, /)
  assert.doesNotMatch(demoSeedSql({ userId, childId, stageNum: 1, now }), /passport_pages/)
})

test('remove takes back only what seed wrote', () => {
  const ids = demoIds(userId, childId)
  const sql = demoRemoveSql({ userId, childId })
  assert.match(sql, new RegExp(`delete from concerns where id = '${ids.concern}'`))
  assert.match(sql, /passport_pages[^;]*created_at = '2000-01-01/)
  for (const line of sql.split('\n').filter(l => l.startsWith('delete'))) assert.match(line, new RegExp(userId), line)
})

test('bad ids never reach the SQL', () => {
  assert.throws(() => demoSeedSql({ userId: "x'; drop table concerns; --", childId, stageNum: 2, now }))
  assert.throws(() => demoSeedSql({ userId, childId, stageNum: 9, now }))
  assert.throws(() => demoRemoveSql({ userId, childId: 'nope' }))
})
