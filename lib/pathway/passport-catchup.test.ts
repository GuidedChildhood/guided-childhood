import test from 'node:test'
import assert from 'node:assert/strict'
import { isStageStamped } from './stamped'
import { passportNext } from './passport-next'
import { pageCount } from './page-count'

// THE CATCH UP CHECK (Justin, 1 December 2026): an earlier page is stamped by
// its big check alone. The child's own page still needs everything.

const none = { contentComplete: false }
const all = { contentComplete: true }

test('an earlier page is stamped by its check alone', () => {
  assert.equal(isStageStamped(none, new Set([1]), 1, null, 2), true)
})

test('an earlier page with no check passed is not stamped', () => {
  assert.equal(isStageStamped(none, new Set(), 1, null, 2), false)
})

test('the child\'s own page still needs its lessons and talks as well as the check', () => {
  assert.equal(isStageStamped(none, new Set([2]), 2, null, 2), false)
  assert.equal(isStageStamped(all, new Set([2]), 2, null, 2), true)
})

test('without the current stage the old rule holds, so no caller stamps early by accident', () => {
  assert.equal(isStageStamped(none, new Set([1]), 1), false)
})

test('a stored stamp never comes off', () => {
  assert.equal(isStageStamped(none, new Set(), 1, new Set([1]), 3), true)
})

const base = {
  kid: 'Teo', childId: 'c1', stageNum: 2, page: 'Good habits',
  count: pageCount({ lessonsDone: 4, lessonsTotal: 14, scriptsDone: 8, scriptsTotal: 8 }, false),
  stamped: false, opensOn: 'Thursday', script: null, lastPass: null,
  catchup: { stageNum: 1, page: 'First steps', friend: 'Pebble' },
}

test('this week\'s lesson comes before a catch up check', () => {
  const s = passportNext({ ...base, lesson: { id: 'l1', title: 'How apps keep you watching', heavyWaiting: false }, weekOpen: true })
  assert.equal(s.key, 'lesson')
})

test('a week with nothing to do offers the oldest catch up check, with its stage in the link', () => {
  const s = passportNext({ ...base, lesson: { id: 'l1', title: 'How apps keep you watching', heavyWaiting: false }, weekOpen: false })
  assert.equal(s.key, 'catchup')
  assert.match(s.button?.href ?? '', /check\?stage=1&child=c1/)
  assert.match(s.how ?? '', /four right/)
})

test('no catch up page, and the quiet week says so as before', () => {
  const s = passportNext({ ...base, catchup: null, lesson: { id: 'l1', title: 'How apps keep you watching', heavyWaiting: false }, weekOpen: false })
  assert.equal(s.key, 'week')
})
