import { test } from 'node:test'
import assert from 'node:assert/strict'
import { catchupPlan, needsCatchupPlan } from './catchup-plan'
import { pageCount, pageCountLine, pageLeft } from './page-count'
import { stagePace, paceLine } from './pace'

const now = new Date('2026-12-15T08:20:00Z')

test('the count and the left figure are one number', () => {
  // The test account's page: 10 lessons, 69 talks, the big check.
  const c = pageCount({ lessonsDone: 0, lessonsTotal: 10, scriptsDone: 0, scriptsTotal: 69 }, false)
  assert.equal(pageCountLine(c), '0 of 80 done')
  assert.equal(pageLeft(c), 80)
  const line = paceLine(stagePace(2, pageLeft(c), new Date('2015-12-01'), now), 'Alma', 2)
  assert.match(line, /^80 left on Alma's page/)
})

test('only the check left reads as one left, never a full page', () => {
  const c = pageCount({ lessonsDone: 10, lessonsTotal: 10, scriptsDone: 69, scriptsTotal: 69 }, false)
  assert.equal(pageLeft(c), 1)
  assert.equal(stagePace(2, pageLeft(c), null, now).kind, 'few')
  assert.equal(pageLeft(pageCount({ lessonsDone: 10, lessonsTotal: 10, scriptsDone: 69, scriptsTotal: 69 }, true)), 0)
})

test('a page on track gets no plan', () => {
  // Year 3 child, seven left, years to go.
  const pace = stagePace(2, 7, new Date('2018-10-01'), now)
  assert.equal(pace.kind, 'month')
  assert.equal(needsCatchupPlan(pace), false)
  assert.equal(catchupPlan({ kid: 'Sam', count: pageCount({ lessonsDone: 6, lessonsTotal: 10, scriptsDone: 66, scriptsTotal: 69 }, false), pace, together: false }), null)
})

test('a long page past its birthday gets the week, the shortcut, the weeks and the why', () => {
  const c = pageCount({ lessonsDone: 0, lessonsTotal: 10, scriptsDone: 0, scriptsTotal: 69 }, false)
  const pace = stagePace(2, pageLeft(c), new Date('2015-12-01'), now)
  assert.equal(pace.kind, 'past')
  const plan = catchupPlan({ kid: 'Alma', count: c, pace, together: false })
  assert.ok(plan)
  assert.equal(plan.heading, "A calm way through Alma's page")
  assert.match(plan.week, /two small things/)
  assert.match(plan.week, /One lesson for Alma/)
  assert.match(plan.talks ?? '', /^69 talks are left/)
  assert.match(plan.talks ?? '', /set it aside in one tap/)
  assert.equal(plan.lessons, 'At one lesson a week, the 10 lessons are done in 10 weeks.')
  assert.match(plan.why, /never a cliff edge/)
})

test('a long page with no clock gets one, a short one does not', () => {
  assert.equal(needsCatchupPlan(stagePace(5, 41, null, now)), true)
  assert.equal(needsCatchupPlan(stagePace(2, 30, null, now)), true)
  assert.equal(needsCatchupPlan(stagePace(2, 12, null, now)), false)
})

test('the youngest do the lesson together, and a page with only talks left says one thing', () => {
  const c = pageCount({ lessonsDone: 7, lessonsTotal: 7, scriptsDone: 5, scriptsTotal: 55 }, false)
  const pace = stagePace(1, pageLeft(c), null, now)
  const plan = catchupPlan({ kid: 'Teo', count: c, pace, together: true })
  assert.ok(plan)
  assert.match(plan.week, /one small thing\. One talk for you/)
  assert.equal(plan.lessons, null)
  const both = catchupPlan({ kid: 'Teo', count: pageCount({ lessonsDone: 0, lessonsTotal: 7, scriptsDone: 0, scriptsTotal: 55 }, false), pace: stagePace(1, 63, null, now), together: true })
  assert.match(both?.week ?? '', /One lesson together with Teo/)
})

test('no dashes in any line', () => {
  const c = pageCount({ lessonsDone: 0, lessonsTotal: 10, scriptsDone: 0, scriptsTotal: 69 }, false)
  const plan = catchupPlan({ kid: 'Alma', count: c, pace: stagePace(2, 80, new Date('2015-12-01'), now), together: false })
  assert.ok(plan)
  for (const l of [plan.heading, plan.week, plan.talks, plan.lessons, plan.why]) assert.doesNotMatch(l ?? '', /[–—]| - /)
})
