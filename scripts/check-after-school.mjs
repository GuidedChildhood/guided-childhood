// The After school list's pure rules, checked (30 November 2026).
// Run: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-after-school.mjs
import assert from 'node:assert/strict'
import { listFor, onList, proposeTicks, parseChartRead, weekdayDates, chartDays, chartSectionsFor, starsNeeded, weekDates, photoStreak } from '../lib/quests/after-school.ts'
import { objectiveTitleSet, isRealChartJob } from '../lib/quests/chart-jobs.ts'

const A = 'child-a', B = 'child-b'
const quests = [
  { id: 'q1', title: 'Reading record', child_id: A, band: 'after_school', blocks_screens: true, schedule: 'weekdays', created_at: '1' },
  { id: 'q2', title: 'Homework before screens', child_id: A, band: null, blocks_screens: true, schedule: 'weekdays', created_at: '2' },
  { id: 'q3', title: 'Feed the dog', child_id: A, band: 'evening', blocks_screens: false, schedule: 'daily', created_at: '3' },
  { id: 'q4', title: 'School: count in sixes', child_id: A, band: 'after_school', blocks_screens: false, schedule: 'once', created_at: '4' },
  { id: 'q5', title: 'Spelling', child_id: B, band: 'after_school', blocks_screens: true, schedule: 'weekdays', created_at: '5' },
]
assert.deepEqual(listFor(quests, A).map(q => q.id), ['q1', 'q2'], 'list is the after school band plus before screens, never one offs or other children')
assert.equal(onList(quests, A, '  reading  RECORD '), true, 'case and spacing never double a job')
assert.equal(onList(quests, A, 'Spelling'), false, 'another child\'s job is not on this list')

assert.deepEqual(weekdayDates('2026-11-30'), ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'])

const read = parseChartRead('Sure: {"readable": true, "rows": [{"row": 2, "title": "Reading record", "days": [true, true, true, false, false]}, {"row": 9, "title": "Nonsense", "days": [true,true,true,true,true]}]}')
const ticks = proposeTicks(read, [{ id: 'q1', title: 'Reading record' }, { id: 'q2', title: 'Homework before screens' }],
  weekdayDates('2026-11-30'), '2026-12-01', new Set(['q1|2026-11-30']))
assert.deepEqual(ticks.map(t => `${t.quest_id}|${t.date}`), ['q1|2026-12-01'], 'matched by title, no future days, nothing already approved, unknown rows dropped')
assert.equal(parseChartRead('no json here').readable, false)
assert.equal(parseChartRead('{"readable": false, "rows": []}').readable, false)

const objectives = objectiveTitleSet([
  'round any whole number to a required degree of accuracy',
  'read, write, order and compare numbers up to 10,000,000 and determine the value of each digit',
])
assert.equal(isRealChartJob({ title: 'round any whole number to a required degree of accuracy', schedule: 'once' }, objectives), false)
assert.equal(isRealChartJob({ title: 'round any whole number to a required degree of accuracy', schedule: 'weekdays' }, objectives), false, 'the objective is caught even on a repeating job')
assert.equal(isRealChartJob({ title: 'read, write, order and compare numbers up to 10,000,000', schedule: 'once' }, objectives), false)
assert.equal(isRealChartJob({ title: 'read, write, order and compare numbers up to 10,000,000', schedule: 'weekdays' }, objectives), false, 'the shortened job title form is caught too')
assert.equal(isRealChartJob({ title: 'School: count in sixes', schedule: 'weekdays' }, objectives), false)
assert.equal(isRealChartJob({ title: 'Feed the dog', schedule: 'daily' }, objectives), true)
assert.equal(isRealChartJob({ title: 'Reading record', schedule: 'weekdays' }, objectives), true)
// The one chart: After school first, every other recurring job next, one offs
// and School: records never, a bonus row last, days Monday first.
assert.deepEqual(chartDays('weekdays'), [true, true, true, true, true, false, false])
assert.deepEqual(chartDays('weekend'), [false, false, false, false, false, true, true])
assert.deepEqual(chartDays('daily', [1, 3]), [true, false, true, false, false, false, false], 'chosen days win, Sunday is 0')
const sections = chartSectionsFor(quests, A)
assert.deepEqual(sections.map(s => s.key), ['after', 'other', 'bonus'])
assert.deepEqual(sections[0].rows.map(r => r.id), ['q1', 'q2'])
assert.deepEqual(sections[1].rows.map(r => r.id), ['q3'], 'the other jobs, never the one off School: record')
// The cut out stars: one per box the week needs, by day; bonus counted apart.
const need = starsNeeded(sections)
assert.deepEqual(need.perDay, [3, 3, 3, 3, 3, 1, 1], 'two weekday list jobs plus one daily job, Monday first')
assert.equal(need.bonus, 7, 'the bonus row is a gold star every day')
// The whole week from a photo: seven columns, Saturday and Sunday included,
// never a day after today.
const week = weekDates('2026-11-30')
assert.equal(week[6], '2026-12-06')
const read7 = parseChartRead('{"readable": true, "rows": [{"row": 1, "title": "Feed the dog", "days": [true, false, false, false, false, true, true]}]}')
const t7 = proposeTicks(read7, [{ id: 'q3', title: 'Feed the dog' }], week, '2026-12-05', new Set())
assert.deepEqual(t7.map(t => `${t.day}|${t.date}`), ['Monday|2026-11-30', 'Saturday|2026-12-05'], 'Saturday counts, Sunday is still to come')
// The photo streak: consecutive weeks, this week a grace week, a gap restarts.
assert.equal(photoStreak(['2026-11-16', '2026-11-23', '2026-11-30'], '2026-11-30'), 3)
assert.equal(photoStreak(['2026-11-16', '2026-11-23'], '2026-11-30'), 2, 'no photo yet this week does not break it')
assert.equal(photoStreak(['2026-11-09', '2026-11-23'], '2026-11-30'), 1, 'a missed week restarts the count')
assert.equal(photoStreak([], '2026-11-30'), 0)
console.log('after school list rules: ok')
