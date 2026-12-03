// The After school list's pure rules, checked (30 November 2026).
// Run: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-after-school.mjs
import assert from 'node:assert/strict'
import { listFor, onList, proposeTicks, parseChartRead, weekdayDates, chartDays, chartSectionsFor, chartSlot, chartSizing, byChartOrder, starsNeeded, weekDates, photoStreak, jobSections, BONUS_PLACEHOLDER_ID } from '../lib/quests/after-school.ts'
import { decorForWeek, chartTip, STARTER_JOBS, countdownForWeek, chartMonth, themeForWeek } from '../lib/quests/chart-extras.ts'
import { STAGE_OUTCOMES } from '../lib/content/stage-outcomes.ts'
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
assert.deepEqual(sections.map(s => s.key), ['after', 'evening', 'bonus'], 'sections run in the order of the day, empty ones left out')
assert.deepEqual(sections[0].rows.map(r => r.id), ['q1', 'q2'])
assert.deepEqual(sections[1].rows.map(r => r.id), ['q3'], 'the before bed job, never the one off School: record')
// Time of day: the band decides; a job with no band that holds screens is
// after school; anything else is any time.
assert.equal(chartSlot({ band: 'morning', blocks_screens: true }), 'morning')
assert.equal(chartSlot({ band: null, blocks_screens: true }), 'after')
assert.equal(chartSlot({ band: null, blocks_screens: false }), 'other')
// The parent's order wins, then the date added; unset sorts after any number.
const ordered = [{ id: 'a', created_at: '1' }, { id: 'b', created_at: '2', sort_order: 0 }, { id: 'c', created_at: '0' }].sort(byChartOrder)
assert.deepEqual(ordered.map(q => q.id), ['b', 'c', 'a'])
const reordered = chartSectionsFor(quests.map(q => q.id === 'q2' ? { ...q, sort_order: 0 } : q.id === 'q1' ? { ...q, sort_order: 1 } : q), A)
assert.deepEqual(reordered[0].rows.map(r => r.id), ['q2', 'q1'], 'a saved order changes the rows on every surface')
// A long chart keeps readable rows by giving up the bubble, never the page.
const many = (n, key) => ({ key, title: key, rows: Array.from({ length: n }, (_, i) => ({ id: `${key}${i}`, title: 'x', days: [] })) })
assert.equal(chartSizing([many(2, 'after'), many(1, 'bonus')]).compact, false)
assert.equal(chartSizing([many(4, 'morning'), many(4, 'after'), many(2, 'evening'), many(2, 'other'), many(1, 'bonus')]).compact, true)
// One text size for the whole chart: a long name widens the name column for
// every row, it never shrinks its own text, and a star box fits its column.
{
  const short = chartSizing([{ key: 'after', title: 'After school', rows: [{ id: 'a', title: 'Homework', emoji: '', days: [true, true, true, true, true, false, false] }] }])
  const long = chartSizing([{ key: 'after', title: 'After school', rows: Array.from({ length: 12 }, (_, i) => ({ id: 'r' + i, title: i === 0 ? 'Help clear the table after dinner' : 'Homework', emoji: '', days: [true, true, true, true, true, false, false] })) }])
  assert.ok(short.labelCol >= 30 && short.labelCol < long.labelCol, 'a short name leaves the room to the stars')
  assert.ok(long.labelCol <= 52, 'a long name widens the column, to a limit')
  // As large as the row allows (1 December 2026): fewer jobs never means
  // smaller words or smaller stars than more jobs.
  const sized = [6, 9, 12, 15].map(n => chartSizing([{ key: 'after', title: 'After school', rows: Array.from({ length: n }, (_, i) => ({ id: 's' + i, title: i === 0 ? 'Shoes, coat and bag away' : 'Homework', emoji: '', days: [true, true, true, true, true, false, false] })) }]))
  for (let i = 1; i < sized.length; i++) {
    assert.ok(sized[i - 1].font >= sized[i].font - 0.11, 'fewer jobs, words at least as big')
    assert.ok(sized[i - 1].box >= Math.min(sized[i].box, 6.4), 'fewer jobs, stars at least as big, up to the size a star aims for')
  }
  assert.ok(sized[0].font >= 3 && sized[0].box >= 6, 'a six job chart has big words and big stars')
  assert.ok(long.font >= 2, 'and the text stays readable')
  assert.ok(long.box <= (91 * (100 - long.labelCol) / 100 - 5.6) / 7 && short.box <= (91 * (100 - short.labelCol) / 100 - 5.6) / 7, 'a star box fits its column')
}

// The bonus band holds real jobs. A bonus job leaves its time of day section,
// keeps its own id (so a tick on it is a tick on the job), and replaces the
// stand in row; with none, the stand in prints and is never a job.
{
  const base = { child_id: 'c', schedule: 'daily', blocks_screens: false }
  const withBonus = chartSectionsFor([
    { ...base, id: 'hw', title: 'Homework', band: 'after_school', blocks_screens: true },
    { ...base, id: 'out', title: 'An hour outside', is_bonus: true },
  ], 'c')
  const bonus = withBonus.find(s => s.key === 'bonus')
  assert.deepEqual(bonus.rows.map(r => r.id), ['out'], 'the bonus job is the bonus row, under its own id')
  assert.ok(!withBonus.some(s => s.key !== 'bonus' && s.rows.some(r => r.id === 'out')), 'and it is in no other section')
  assert.deepEqual(jobSections(withBonus).flatMap(s => s.rows.map(r => r.id)), ['hw', 'out'], 'both are jobs the apps can tick')
  const none = chartSectionsFor([{ ...base, id: 'hw', title: 'Homework', band: 'after_school', blocks_screens: true }], 'c')
  assert.deepEqual(none.find(s => s.key === 'bonus').rows.map(r => r.id), [BONUS_PLACEHOLDER_ID])
  assert.deepEqual(jobSections(none).flatMap(s => s.rows.map(r => r.id)), ['hw'], 'the stand in row is never a job')
}

// The month's decoration and the weekly bubble.
assert.deepEqual(decorForWeek('2026-12-07'), ['snowflake', 'tree', 'bauble'])
assert.deepEqual(decorForWeek('2026-11-30'), ['snowflake', 'tree', 'bauble'], 'a week that is mostly December is a December sheet')
assert.notDeepEqual(decorForWeek('2026-11-23'), ['snowflake', 'tree', 'bauble'])
// The print pass: signed, ids only, half an hour, fails closed.
process.env.CHART_PRINT_SECRET = 'test-secret'
const { printPass, readPrintPass, PRINT_PASS_TTL_SECONDS } = await import('../lib/quests/print-pass.ts')
const U = '11111111-1111-4111-8111-111111111111', C = '22222222-2222-4222-8222-222222222222'
const pass = printPass(U, C, true, 1_000_000)
assert.deepEqual(readPrintPass(pass, 1_000_000), { userId: U, childId: C, stars: true })
assert.deepEqual(readPrintPass(printPass(U, null, false, 1_000_000), 1_000_000), { userId: U, childId: null, stars: false })
assert.equal(readPrintPass(pass, 1_000_000 + (PRINT_PASS_TTL_SECONDS + 1) * 1000), null, 'a pass runs out')
assert.equal(readPrintPass(pass.replace(U, '33333333-3333-4333-8333-333333333333'), 1_000_000), null, 'another family cannot be swapped in')
assert.equal(readPrintPass('nonsense'), null)
assert.equal(printPass('not-an-id', null, true), null)
assert.equal(/Teo|name/i.test(pass), false, 'no name in the link')
assert.equal(decorForWeek('2026-07-06').includes('sun'), true)

// The countdown: sleeps left on each day of the week, only when it is close.
assert.deepEqual(countdownForWeek('2026-11-30')?.days, [25, 24, 23, 22, 21, 20, 19], 'Monday 30 November is 25 sleeps from Christmas')
assert.deepEqual(countdownForWeek('2026-12-21')?.days, [4, 3, 2, 1, 0, null, null], 'Christmas Day is 0, the days after are blank')
assert.equal(countdownForWeek('2026-12-28'), null)
assert.equal(countdownForWeek('2026-10-26')?.label, 'Sleeps to Halloween')
assert.equal(countdownForWeek('2026-06-01'), null)
assert.equal(chartMonth('2026-11-30'), 11)
// Every month has a theme of its own: a name, three motifs, title colours.
{
  const seen = new Set()
  for (let m = 0; m < 12; m++) {
    const t = themeForWeek(`2026-${String(m + 1).padStart(2, '0')}-15`.replace(/-15$/, '-10'))
    assert.equal(t.motifs.length, 3)
    assert.ok(t.title.length >= 3)
    seen.add(t.name + t.motifs.join() + t.title.join())
  }
  assert.equal(seen.size, 12, 'no two months wear the same theme')
  assert.equal(themeForWeek('2026-11-30').name, 'December')
}
// A countdown week still fits the sheet: the row takes its room from the jobs.
assert.ok(chartSizing([many(4, 'after'), many(1, 'bonus')], true).rowH <= chartSizing([many(4, 'after'), many(1, 'bonus')]).rowH)
// A birthday is counted down to like any other day, by month and day only,
// and the soonest day wins.
assert.deepEqual(countdownForWeek('2026-06-01', '2015-06-05')?.days, [4, 3, 2, 1, 0, null, null])
assert.equal(countdownForWeek('2026-06-01', '2015-06-05')?.label, 'Sleeps to your birthday')
assert.equal(countdownForWeek('2026-12-07', '2015-12-10')?.label, 'Sleeps to your birthday')
assert.equal(countdownForWeek('2026-12-14', '2015-12-10')?.label, 'Sleeps to Christmas')
assert.equal(countdownForWeek('2026-12-28', '2015-01-15')?.label, 'Sleeps to your birthday', 'a January birthday is counted from late December')
const tipA = chartTip('4-7', '2026-12-07'), tipB = chartTip('4-7', '2026-12-14')
assert.equal(tipA.friend, 'Pebble')
assert.ok(STAGE_OUTCOMES[1].some(o => o.outcome === tipA.line), 'the bubble quotes a lesson outcome word for word')
assert.notEqual(tipA.line, tipB.line, 'a new line each week')
assert.equal(chartTip(null, '2026-12-07').friend, 'Bloop', 'no age set falls back to the middle of primary')
assert.equal(STARTER_JOBS.filter(j => j.blocks_screens).every(j => j.band === 'after_school'), true)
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
// The big picture chart (1 December 2026): on a six job chart the drawing is
// clearly bigger than the standard chart's and the words no smaller, the stars
// keep nearly half the sheet, and the standard chart is untouched.
{
  const six = [{ key: 'after', title: 'After school', rows: Array.from({ length: 6 }, (_, i) => ({ id: 'p' + i, title: i === 0 ? 'Shoes, coat and bag away' : 'Phonics', emoji: '', days: [true, true, true, true, true, false, false] })) }]
  const std = chartSizing(six)
  const pic = chartSizing(six, false, false, true)
  assert.ok(pic.icon >= std.icon * 1.3, 'the job drawing is clearly bigger')
  assert.ok(pic.font >= std.font, 'and the words are never smaller')
  assert.ok(pic.labelCol <= 52, 'the stars keep nearly half the sheet')
  assert.equal(pic.compact, true, 'no bubble to read on a picture chart')
  assert.deepEqual(chartSizing(six, false, false, false), std, 'the standard chart is unchanged')
}
console.log('after school list rules: ok')

// ── The day sheet (3 December 2026) ──────────────────────────────────────
{
  const { dueLabel, daySizing, dayRowFont, DAY_SHEET_H } = await import('../lib/quests/after-school.ts')
  // A day sheet's done circles are ticks for today and for no other day.
  const dayRead = parseChartRead('{"readable": true, "layout": "day", "rows": [{"row": 1, "title": "Feed the dog", "done": true}, {"row": 2, "title": "Reading record", "done": false}]}', 3)
  assert.deepEqual(dayRead.rows[0].days, [false, false, false, true, false, false, false])
  assert.equal(dayRead.rows[1].days.some(Boolean), false)
  const wk = weekDates('2026-11-30')
  const dayTicks = proposeTicks(dayRead, [{ id: 'q3', title: 'Feed the dog' }, { id: 'q1', title: 'Reading record' }], wk, '2026-12-03', new Set())
  assert.deepEqual(dayTicks.map(t => `${t.quest_id}|${t.date}`), ['q3|2026-12-03'], 'the day sheet ticks today only')
  assert.equal(proposeTicks(dayRead, [{ id: 'q3', title: 'Feed the dog' }], wk, '2026-12-03', new Set(['q3|2026-12-03'])).length, 0, 'a second photo the same day changes nothing')
  assert.equal(parseChartRead('{"readable": true, "layout": "day", "rows": [{"row": 1, "title": "x", "done": true}]}').readable, false, 'a day sheet with no known today is never guessed')
  // The weekly chart reads as before, with or without the layout word.
  assert.deepEqual(parseChartRead('{"readable": true, "layout": "week", "rows": [{"row": 1, "title": "x", "days": [true]}]}', 3).rows[0].days, [true])
  assert.equal(dueLabel([true, true, true, true, true, true, true]), null)
  assert.equal(dueLabel([true, true, true, true, true, false, false]), 'School days')
  assert.equal(dueLabel([false, false, false, false, false, true, true]), 'Weekends')
  assert.equal(dueLabel([true, false, true, false, true, false, true]), 'Mon Wed Fri Sun')
  // Fewer jobs, bigger rows; the sheet never asks for more than its height.
  const mk = n => chartSectionsFor(Array.from({ length: n }, (_, i) => ({ id: `d${i}`, title: `Job number ${i}`, child_id: A, band: ['morning', 'after_school', 'evening'][i % 3], blocks_screens: false, schedule: 'daily', created_at: String(i) })), A)
  const few = daySizing(mk(5)), many = daySizing(mk(14))
  assert.ok(few.rowH > many.rowH && few.cap >= many.cap, 'fewer jobs print bigger')
  assert.ok(many.rowH * 14.8 + 29 + 5 * 1.6 <= DAY_SHEET_H + 0.01, 'fourteen jobs still fit one sheet')
  assert.ok(dayRowFont('Shoes, coat and bag away', false, many).font >= 2.6, 'a full day sheet is still readable')
  const long = dayRowFont('Dirty clothes in the wash basket', false, few), short = dayRowFont('Reading', false, few)
  assert.equal(short.font, few.cap, 'a short name prints at the cap')
  assert.ok(long.lines === 2 && long.font * 2.25 <= few.rowH, 'a long name wraps and still fits its row')
  assert.ok(dayRowFont('Uniform ready for tomorrow', true, few).font * 2.25 + 2.4 <= few.rowH, 'two lines and a tag fit the row')
}
