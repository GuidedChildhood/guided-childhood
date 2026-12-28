// Tests for the review board's book keeper (scripts/review-board.mjs).
// Run: node --test scripts/review-board.test.mjs
//
// Every test works in its own temporary folder (REVIEW_BOARD_DIR) on a fixed
// day (REVIEW_BOARD_TODAY), so nothing touches plans/review-board.

import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import {
  LENSES, ingest, alerts, answer, addTask, renderDashboard, loadState, saveState, addDays, daysBetween,
  recordAnswer, readAnswers, closeWhatMainClosed, shortTitle, HEADINGS, headingScore, learnings, mergedTaskIds, sinceStartOfDay, notWorking, justinTodo, pulseLine, pulseFromRows, stageCheckLine, firstWeekLine, renderReport,
} from './review-board.mjs'

const SCRIPT = new URL('./review-board.mjs', import.meta.url).pathname

beforeEach(() => {
  process.env.REVIEW_BOARD_DIR = mkdtempSync(join(tmpdir(), 'review-board-'))
  process.env.REVIEW_BOARD_TODAY = '2026-10-16'
})

const card = (lens, score, extra = {}) => ({
  lens, score, previous: null, headline: `${lens} headline`, moved_because: 'first run',
  strengths: [], gaps: [{ fix: `${lens} gap`, owner: 'claude', size: 'small', points: 1, proof: 'x' }],
  questions_for_justin: [], sources: [], ...extra,
})

function sampleRun(date = '2026-10-16', over = {}) {
  return {
    date,
    report: `plans/review-board/runs/${date}.md`,
    scorecards: LENSES.filter(l => l.id !== 'business-running').map((l, i) => card(l.id, i === 0 ? 10 : 6)),
    skeptic: [],
    chief: {
      scorecard: card('business-running', 7),
      roundup: 'A quiet week.',
      one_thing: 'Get the first paying family.',
      tasks: [
        { id: 'ico-registration', title: 'Register with the ICO', owner: 'justin', size: 'small', priority: 1, due: '2026-10-20', lenses: ['business-running'] },
        { id: 'paywall-copy', title: 'Name what a chatbot cannot do on the paywall', owner: 'claude', size: 'small', priority: 1, lenses: ['will-pay'] },
      ],
      completed: [],
      declined: [],
    },
    ...over,
  }
}

test('dates add and count across a month', () => {
  assert.equal(addDays('2026-10-30', 3), '2026-11-02')
  assert.equal(daysBetween('2026-10-13', '2026-10-20'), 7)
})

test('alerts on an empty board say it has not run, in one line', () => {
  const out = alerts(loadState())
  assert.match(out, /has never run/)
  assert.equal(out.split('\n').length, 1)
})

test('ingest writes twelve scores and the tasks, with default due dates', () => {
  const state = loadState()
  const summary = ingest(state, sampleRun())
  assert.equal(summary.lenses, 12)
  assert.equal(summary.added, 2)
  const run = state.board.runs[0]
  assert.equal(run.scores['value-above-ai'], 10)
  assert.equal(run.scores['business-running'], 7)
  assert.equal(run.top_gap['marketing'], 'marketing gap')
  const claude = state.tasks.tasks.find(t => t.id === 'paywall-copy')
  assert.equal(claude.due, '2026-10-23', 'a small claude task gets seven days')
  assert.equal(claude.status, 'open')
})

test('ingest refuses an unknown lens or a score out of range', () => {
  assert.throws(() => ingest(loadState(), sampleRun('2026-10-16', { scorecards: [card('vibes', 5)] })), /unknown lens/)
  assert.throws(() => ingest(loadState(), sampleRun('2026-10-16', { scorecards: [card('marketing', 11)] })), /whole number/)
})

test('the skeptic only ever lowers a score, and its reason is kept', () => {
  const state = loadState()
  const run = sampleRun()
  run.skeptic = [
    { lens: 'value-above-ai', verdict: 'lowered', score: 8, reason: 'no proof for the marketing line' },
    { lens: 'marketing', verdict: 'lowered', score: 9, reason: 'cannot raise' },
  ]
  const summary = ingest(state, run)
  assert.equal(state.board.runs[0].scores['value-above-ai'], 8)
  assert.equal(state.board.runs[0].scores['marketing'], 6, 'a lowered verdict above the score changes nothing')
  assert.deepEqual(summary.lowered, ['value-above-ai 10 to 8'])
  assert.equal(state.board.runs[0].skeptic['value-above-ai'].from, 10)
})

test('a second run carries tasks forward by id and closes completed ones', () => {
  const state = loadState()
  ingest(state, sampleRun('2026-10-09'))
  const second = sampleRun('2026-10-16')
  second.chief.tasks = [{ id: 'paywall-copy', title: 'Reworded', owner: 'claude', size: 'small', priority: 2 }]
  second.chief.completed = [{ id: 'ico-registration', proof: 'decision 15 October' }]
  const summary = ingest(state, second)
  assert.equal(summary.added, 0)
  assert.equal(summary.updated, 1)
  assert.equal(summary.closed, 1)
  assert.equal(state.tasks.tasks.length, 2)
  assert.equal(state.tasks.tasks.find(t => t.id === 'paywall-copy').title, 'Reworded')
  assert.equal(state.tasks.tasks.find(t => t.id === 'ico-registration').status, 'done')
  assert.equal(state.board.runs.length, 2)
})

test('rerunning the same date replaces that run rather than adding a second', () => {
  const state = loadState()
  ingest(state, sampleRun())
  ingest(state, sampleRun())
  assert.equal(state.board.runs.length, 1)
})

test('alerts ask about Justin tasks once a day, and go quiet once asked', () => {
  const state = loadState()
  ingest(state, sampleRun())
  let out = alerts(state)
  assert.match(out, /AskUserQuestion/)
  assert.match(out, /\[ico-registration\]/)
  assert.doesNotMatch(out, /\[paywall-copy\]/, 'Claude tasks are never put to Justin')
  answer(state, 'asked', 'ico-registration')
  out = alerts(state)
  assert.doesNotMatch(out, /AskUserQuestion/)
  assert.match(out, /What you need to do: 1 task for Justin, all asked about today\./)
  assert.match(out, /^Not working: nothing\.$/m)
})

test('a past due Justin task turns the alert red, and a snooze hides it', () => {
  process.env.REVIEW_BOARD_TODAY = '2026-10-22'
  const state = loadState()
  ingest(state, sampleRun('2026-10-16'))
  let out = alerts(state)
  assert.match(out, /^REVIEW BOARD\. What you need to do: 1 task for Justin, 1 late\./)
  assert.match(out, /2 days late/)
  answer(state, 'snooze', 'ico-registration', '7')
  out = alerts(state)
  assert.equal(out, 'REVIEW BOARD. Nothing for Justin to do, nothing broken.')
})

test('a stale board is amber, and the alert stays short', () => {
  process.env.REVIEW_BOARD_TODAY = '2026-11-01'
  const state = loadState()
  ingest(state, sampleRun('2026-10-16'))
  for (let i = 0; i < 9; i++) addTask(state, { owner: 'justin', title: `Thing ${i}` })
  const out = alerts(state)
  assert.match(out, /has not run for 16 days/)
  assert.ok(out.split('\n').length <= 5, `alerts printed ${out.split('\n').length} lines`)
  assert.equal((out.match(/\[[a-z0-9-]+\] [A-Z]/g) || []).length, 4, 'at most four questions, the AskUserQuestion limit')
})

test('done, drop and add record the answer', () => {
  const state = loadState()
  ingest(state, sampleRun())
  answer(state, 'done', 'ico-registration', 'registered')
  assert.equal(state.tasks.tasks.find(t => t.id === 'ico-registration').status, 'done')
  answer(state, 'drop', 'paywall-copy', 'not needed')
  assert.equal(state.tasks.tasks.find(t => t.id === 'paywall-copy').status, 'dropped')
  const t = addTask(state, { owner: 'justin', title: 'Film the Saturday clips' })
  assert.equal(t.id, 'film-the-saturday-clips')
  assert.equal(t.due, '2026-10-23')
  assert.throws(() => answer(state, 'done', 'nope'), /no task with id/)
})

test('the dashboard draws every lens, escapes text, and has no dashes in its copy', () => {
  const state = loadState()
  const run = sampleRun()
  run.chief.one_thing = 'Fix <script>alert(1)</script> the paywall'
  ingest(state, run)
  const html = renderDashboard(state)
  for (const l of LENSES) assert.ok(html.includes(`id="lens-${l.id}"`), `missing ${l.id}`)
  assert.ok(!html.includes('<script>alert'), 'text must be escaped')
  const text = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script>[\s\S]*?<\/script>/, '').replace(/<[^>]+>/g, ' ')
  assert.ok(!/[–—]/.test(text), 'no en or em dashes in the copy')
  assert.ok(!/\s-\s/.test(text), 'no spaced hyphens used as dashes in the copy')
})

test('the dashboard leads with Justin\'s tasks and what is not working, and folds the rest', () => {
  process.env.REVIEW_BOARD_TODAY = '2026-10-22'
  const state = loadState()
  ingest(state, sampleRun('2026-10-16'))
  const html = renderDashboard(state)
  const todo = html.slice(html.indexOf('id="todo-h"'), html.indexOf('id="broken-h"'))
  assert.match(todo, /data-id="ico-registration"/)
  assert.match(todo, /data-verb="done">Done</)
  assert.match(todo, /data-verb="notyet">Not yet</)
  assert.match(todo, /2 days late/)
  assert.doesNotMatch(todo, /paywall-copy|chatbot/, 'Claude\'s tasks are not his to do')
  assert.match(html, /Nothing is broken\./)
  const fold = html.indexOf('<details class="fold"')
  assert.ok(fold > html.indexOf('id="broken-h"'), 'everything else sits below the two headings')
  assert.ok(html.indexOf('id="lens-value-above-ai"') > fold, 'the scores are folded away')
  assert.match(html, /npm run review-board -- ' \+ btn\.dataset\.verb/, 'the buttons give the command answers are recorded with')
})

test('not working names only real breakages: a stale board, a lens that dropped, Claude\'s late top fix', () => {
  const state = loadState()
  ingest(state, sampleRun('2026-10-16'))
  assert.deepEqual(notWorking(state), [], 'scores below ten are not breakages, and nothing is late yet')
  const second = sampleRun('2026-10-16')
  second.scorecards.find(c => c.lens === 'marketing').score = 4
  second.scorecards.find(c => c.lens === 'ux-expert').score = 9
  process.env.REVIEW_BOARD_TODAY = '2026-11-01'
  const fresh = loadState()
  ingest(fresh, sampleRun('2026-10-09'))
  ingest(fresh, second)
  const out = notWorking(fresh)
  assert.match(out[0], /has not run for 16 days/)
  assert.ok(out.some(l => l === 'Marketing dropped from 6 to 4 at the last run.'))
  assert.ok(!out.some(l => /UX expert/.test(l)), 'a rise is not news')
  assert.ok(out.some(l => /^Claude's top fix is \d+ days late: name what a chatbot cannot do on the paywall\.$/.test(l)))
  const alert = alerts(fresh)
  assert.ok(alert.split('\n').length <= 5)
  assert.match(alert, /^Not working: The Friday board/m)
})

test('a long task title becomes one plain line that leads with the action', () => {
  assert.equal(shortTitle('Step to ten for solves problem: the advice is already proactive in code (flashpoint heads ups, the week brief), but nobody has been seen using it, so sit beside one real parent for their first day and note where they stop, so we know it helps.'),
    'Sit beside one real parent for their first day and note where they stop')
  assert.equal(shortTitle('Run the Fable 5.2 compare button, and if it passes switch DIGI_MODEL.'), 'Run the Fable 5.2 compare button')
  assert.equal(shortTitle('Step to ten for x: the 13 November run saved nothing, so make the routine write a stub.', 100, 'problem'), 'The 13 November run saved nothing')
  const long = shortTitle('Post '.padEnd(300, 'word '))
  assert.ok(long.length <= 101 && long.endsWith('…'))
})

test('Justin\'s list is late first, then priority, and leaves out snoozed and Claude tasks', () => {
  process.env.REVIEW_BOARD_TODAY = '2026-10-22'
  const state = loadState()
  ingest(state, sampleRun('2026-10-16'))
  addTask(state, { owner: 'justin', title: 'Urgent but not late', priority: '1' })
  addTask(state, { owner: 'justin', title: 'Snoozed one' })
  answer(state, 'snooze', 'snoozed-one', '3')
  assert.deepEqual(justinTodo(state).map(t => t.id), ['ico-registration', 'urgent-but-not-late'])
})

test('the CLI alerts command never fails, even on a broken file', () => {
  const dir = process.env.REVIEW_BOARD_DIR
  saveState({ board: { runs: [] }, tasks: { tasks: [] } })
  // Corrupt the tasks file.
  writeFileSync(join(dir, 'tasks.json'), '{ not json')
  const r = spawnSync(process.execPath, [SCRIPT, 'alerts'], { env: process.env, encoding: 'utf8' })
  assert.equal(r.status, 0)
  assert.match(r.stdout, /could not read the board/)
})

test('the CLI ingest round trip writes the dashboard file', () => {
  const dir = process.env.REVIEW_BOARD_DIR
  const runFile = join(dir, 'run.json')
  writeFileSync(runFile, JSON.stringify(sampleRun()))
  const r = spawnSync(process.execPath, [SCRIPT, 'ingest', runFile], { env: process.env, encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
  assert.match(r.stdout, /ingested run 2026-10-16: 12 lenses/)
  assert.match(readFileSync(join(dir, 'dashboard.html'), 'utf8'), /<title>Review Board<\/title>/)
  const report = readFileSync(join(dir, 'runs', '2026-10-16.md'), 'utf8')
  assert.match(report, /# Review board, 2026-10-16/)
  assert.match(report, /## 4\. Will pay over AI: 6 out of 10/)
  assert.match(report, /Register with the ICO/)
  assert.ok(!/[\u2013\u2014]/.test(report), 'no en or em dashes in the report')
})

test('an answer is its own file, survives a reload, and the weekly ingest folds it in', () => {
  const dir = process.env.REVIEW_BOARD_DIR
  let state = loadState()
  ingest(state, sampleRun('2026-10-09'))
  saveState(state)
  recordAnswer(loadState(), 'done', 'ico-registration', 'registered on the 14th')
  recordAnswer(loadState(), 'notyet', 'ico-registration')
  assert.equal(readAnswers().length, 1, 'an answer that changes nothing writes no file')
  // The same late not yet can still arrive as a file, merged from another branch.
  writeFileSync(join(dir, 'answers', 'other-branch.json'), JSON.stringify({ id: 'ico-registration', verb: 'notyet', arg: null, date: '2026-10-16', at: '2099-01-01T00:00:00.000Z' }))
  assert.equal(readAnswers().length, 2)
  state = loadState()
  const t = state.tasks.tasks.find(x => x.id === 'ico-registration')
  assert.equal(t.status, 'done', 'a later not yet cannot reopen a done task')
  const onDisk = JSON.parse(readFileSync(join(dir, 'tasks.json'), 'utf8'))
  assert.equal(onDisk.tasks.find(x => x.id === 'ico-registration').status, 'open', 'tasks.json itself is untouched')
  const runFile = join(dir, 'run.json')
  writeFileSync(runFile, JSON.stringify(sampleRun('2026-10-16')))
  const r = spawnSync(process.execPath, [SCRIPT, 'ingest', runFile], { env: process.env, encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
  assert.equal(readAnswers().length, 0, 'answers folded and cleared')
  const folded = JSON.parse(readFileSync(join(dir, 'tasks.json'), 'utf8'))
  assert.equal(folded.tasks.find(x => x.id === 'ico-registration').status, 'done')
})

test('an answer about a task this branch has not seen yet waits quietly', () => {
  const dir = process.env.REVIEW_BOARD_DIR
  fs.mkdirSync(join(dir, 'answers'), { recursive: true })
  writeFileSync(join(dir, 'answers', '2026-10-16-ghost-done.json'), JSON.stringify({ id: 'ghost', verb: 'done', date: '2026-10-16', at: 'x' }))
  assert.doesNotThrow(() => loadState())
})

// ── real behaviour from the product pulse (board-reads-real-numbers) ─────────

const pulseRows = () => ({
  generatedAt: '2026-10-16T05:00:00Z',
  today: '2026-10-16',
  families: ['a', 'b', 'c', 'd'],
  sessions: [
    { user_id: 'a', session_date: '2026-10-05' }, { user_id: 'a', session_date: '2026-10-15' },
    { user_id: 'b', session_date: '2026-10-06' },
    { user_id: 'c', session_date: '2026-10-14' },
  ],
  signals: {
    memory: ['a', 'b', 'c', 'z'], childLink: ['a', 'c'], secondCheckIn: ['a'],
    scriptVerdict: ['c'], followUpAnswered: ['c'],
  },
})

test('the rows become the line the product pulse would give, through the product own functions', async () => {
  const pulse = await pulseFromRows(pulseRows())
  assert.ok(pulse, 'the .ts functions load')
  assert.equal(pulse.habit.dayDoneRate7d, 67)
  assert.equal(pulse.habit.returnedD7, 50)
  assert.equal(pulse.valueSignals.secondCheckInFamilies, 1)
  assert.equal(pulse.valueSignals.reachedThree, 2, 'a has three, c has four, b only one, z is not a family')
  const line = pulseLine(pulse)
  assert.match(line, /day done rate 67%/)
  assert.match(line, /seven day return 50%/)
  assert.match(line, /second check in 1;/)
  assert.match(line, /three of the five value signals 2 of 4 families\./)
  assert.doesNotMatch(line, /[–—]|\s-\s/, 'no dashes')
})

test('first week, three felt, counts only the families past their first week', async () => {
  const pulse = await pulseFromRows({ ...pulseRows(), firstWeekFamilies: ['a', 'b'] })
  assert.match(pulseLine(pulse), /First week, three felt: 1 of 2 families past their first week\./, 'a has three signals, b one')
  assert.match(firstWeekLine({ families: 0, reachedThree: 0 }), /no family finished a first week/)
  assert.match(pulseLine(await pulseFromRows(pulseRows())), /First week, three felt: unknown\./, 'an older rows file is unknown, not zero')
})

test('the weekly stage check number per channel rides on the pulse line', async () => {
  const pulse = await pulseFromRows({ ...pulseRows(), stageChecksWeek: [{ channel: 'linkedin', n: 2 }, { channel: 'facebook', n: 1 }] })
  assert.match(pulseLine(pulse), /by channel: 3 \(linkedin 2, facebook 1\)\.$/)
  assert.match(stageCheckLine([]), /none through a link/)
  assert.match(stageCheckLine(undefined), /by channel: unknown\./, 'an older rows file is unknown, not zero')
  assert.match(pulseLine(await pulseFromRows(pulseRows())), /by channel: unknown\./)
})

test('anything the pulse cannot give prints unknown, never zero', async () => {
  assert.match(pulseLine(null), /unknown \(the product pulse was not read this run\)/)
  assert.match(pulseLine({ generatedAt: 'soon' }), /has no date/)
  assert.match(pulseLine({ generatedAt: '2026-10-01T00:00:00Z', habit: {}, valueSignals: null }), /too old/)
  const half = pulseLine({ generatedAt: '2026-10-16T05:00:00Z', habit: { dayDoneRate7d: null, returnedD7: 0 }, valueSignals: null })
  assert.match(half, /day done rate unknown/)
  assert.match(half, /seven day return 0%/, 'a real zero stays a zero')
  assert.match(half, /second check in unknown/)
  assert.match(half, /value signals unknown\./)
  assert.equal(await pulseFromRows({ today: '2026-10-16', families: [] }), null, 'rows missing a part are not guessed at')
  assert.equal(await pulseFromRows('nonsense'), null)
})

test('the pulse command reads a rows file, and a missing file prints unknown', () => {
  const dir = process.env.REVIEW_BOARD_DIR
  const rows = join(dir, 'rows.json')
  writeFileSync(rows, JSON.stringify(pulseRows()))
  const ok = spawnSync(process.execPath, [SCRIPT, 'pulse', '--rows', rows], { env: process.env, encoding: 'utf8' })
  assert.equal(ok.status, 0, ok.stderr)
  assert.match(ok.stdout, /day done rate 67%/)
  const none = spawnSync(process.execPath, [SCRIPT, 'pulse', '--rows', join(dir, 'nope.json')], { env: process.env, encoding: 'utf8' })
  assert.equal(none.status, 0)
  assert.match(none.stdout, /Real behaviour: unknown/)
  const bare = spawnSync(process.execPath, [SCRIPT, 'pulse'], { env: process.env, encoding: 'utf8' })
  assert.match(bare.stdout, /Real behaviour: unknown/)
})

test('the report carries the line the run gave it, or says unknown', () => {
  const state = loadState()
  const withLine = sampleRun('2026-10-16', { pulse_line: 'Real behaviour, from the product pulse of 2026-10-16: day done rate 67%.' })
  ingest(state, withLine)
  assert.match(renderReport(withLine, state), /## Real behaviour this week\n\nReal behaviour, from the product pulse of 2026-10-16: day done rate 67%\./)
  const without = sampleRun('2026-10-16')
  assert.match(renderReport(without, state), /## Real behaviour this week\n\nReal behaviour: unknown/)
  const report = renderReport(withLine, state)
  assert.ok(report.indexOf('## Real behaviour this week') < report.indexOf('| # | Lens |'), 'real behaviour leads, before the scores')
})

// ── the board learns (30 November 2026) ─────────────────────────────────────

test('the five headings cover every lens once, and a heading is ten only when all its lenses are', () => {
  const all = HEADINGS.flatMap(h => h.lenses)
  assert.deepEqual([...all].sort(), LENSES.map(l => l.id).sort())
  assert.equal(new Set(all).size, all.length)
  const worth = HEADINGS.find(h => h.id === 'worth')
  assert.equal(headingScore({ 'value-above-ai': 10, 'will-pay': 10, 'solves-problem': 9 }, worth), 9)
  assert.equal(headingScore({ 'value-above-ai': 10, 'will-pay': 10, 'solves-problem': 10 }, worth), 10)
  assert.equal(headingScore({}, worth), null)
})

test('ingest keeps what the board did, its lessons, and whether closed fixes moved their lenses', () => {
  const state = loadState()
  ingest(state, sampleRun('2026-10-09'))
  answer(state, 'done', 'paywall-copy', 'PR 99', '2026-10-12')
  const second = sampleRun('2026-10-16', { did: ['Read 14 merges', 'Checked the paywall'] })
  second.scorecards.find(c => c.lens === 'will-pay').score = 8
  second.chief.lessons = ['A copy fix moved will pay by two', 'two', 'three', 'four is dropped']
  ingest(state, second)
  const run = state.board.runs[1]
  assert.deepEqual(run.did, ['Read 14 merges', 'Checked the paywall'])
  assert.equal(run.lessons.length, 3)
  assert.deepEqual(run.fix_outcomes, [{ id: 'paywall-copy', moved: { 'will-pay': 2 } }])
  const text = learnings(state)
  assert.match(text, /A copy fix moved will pay by two/)
  assert.match(text, /paywall-copy: Will pay over AI up 2/)
})

test('learnings lists what Justin dropped so it is never suggested again', () => {
  const state = loadState()
  ingest(state, sampleRun())
  answer(state, 'drop', 'ico-registration', 'not needed')
  assert.match(learnings(state), /never suggest them again[\s\S]*ico-registration: Register with the ICO \(not needed\)/)
})

test('a merge that names a task id closes it, and a longer id is not mistaken for it', () => {
  const state = loadState()
  ingest(state, sampleRun())
  addTask(state, { owner: 'claude', title: 'paywall copy two' })
  const log = 'abc123456789\tMerge pull request #5 from x/claude/paywall-copy\tName what a chatbot cannot do (paywall-copy)\n'
    + 'def\tMerge pull request #6\tunrelated'
  assert.deepEqual(mergedTaskIds(state, log).map(h => h.id), ['paywall-copy'])
  assert.match(mergedTaskIds(state, log)[0].proof, /^merge abc12345/)
})

test('the closer reads the whole day of the last run, so a merge made that morning still closes its task', () => {
  // Git reads a bare date as that day at the current time of day. A full
  // timestamp is the only form that means the start of the day.
  assert.equal(sinceStartOfDay('2026-12-01'), '2026-12-01 00:00:00')
  // Proven against git itself: a commit dated one second after midnight today
  // is inside the window whatever time the test runs (UTC on both sides).
  const day = new Date().toISOString().slice(0, 10)
  const dir = mkdtempSync(join(tmpdir(), 'board-since-'))
  const git = (...args) => spawnSync('git', args, {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, TZ: 'UTC', GIT_AUTHOR_DATE: `${day}T00:00:01`, GIT_COMMITTER_DATE: `${day}T00:00:01` },
  })
  git('init', '-q')
  git('-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', 'commit', '-q', '--allow-empty', '-m', 'made this morning')
  const seen = git('log', `--since=${sinceStartOfDay(day)}`, '--format=%s').stdout.trim()
  fs.rmSync(dir, { recursive: true, force: true })
  assert.equal(seen, 'made this morning')
})

test('the dashboard shows the five headings and what the board did, with the twelve folded under them', () => {
  const state = loadState()
  ingest(state, sampleRun('2026-10-09'))
  ingest(state, sampleRun('2026-10-16', { did: ['Read the week of merges'] }))
  const html = renderDashboard(state)
  const board = html.slice(html.indexOf('id="board-h"'), html.indexOf('<details class="fold"'))
  for (const h of HEADINGS) assert.ok(board.includes(h.name), `missing ${h.name}`)
  assert.match(board, /I checked 12 things; none moved since 9 Oct\./)
  assert.match(board, /Read the week of merges/)
  for (const l of LENSES) assert.ok(html.indexOf(`id="lens-${l.id}"`) > html.indexOf('<details class="fold"'))
})

const oneTask = (over = {}) => ({ id: 'ask-justin', title: 'Tell a session the name', owner: 'justin', size: 'small', priority: 2, lenses: [], proof: '', due: '2026-10-10', status: 'open', created: '2026-10-01', asked: null, snooze_until: null, closed: null, note: '', ...over })
const boardWith = (...tasks) => ({ board: { dashboard_url: null, runs: [] }, tasks: { tasks } })

test('a drop is final: a late not yet neither reopens it nor writes over the reason', () => {
  const state = boardWith(oneTask())
  answer(state, 'drop', 'ask-justin', 'not doing this', '2026-10-12')
  for (const verb of ['notyet', 'snooze', 'done', 'drop']) {
    const { task, file } = recordAnswer(state, verb, 'ask-justin', verb === 'snooze' ? '7' : 'later answer')
    assert.equal(file, null)
    assert.equal(task.status, 'dropped')
    assert.equal(task.note, 'not doing this')
    assert.equal(task.asked, '2026-10-12')
  }
  assert.equal(readAnswers().length, 0)
})

test('a done task ignores not yet but can still be dropped, and an open one takes the newest answer', () => {
  const state = boardWith(oneTask())
  answer(state, 'notyet', 'ask-justin', 'first', '2026-10-12')
  answer(state, 'notyet', 'ask-justin', 'second', '2026-10-13')
  assert.equal(state.tasks.tasks[0].note, 'second')
  answer(state, 'done', 'ask-justin', 'sent', '2026-10-14')
  answer(state, 'notyet', 'ask-justin', 'old session', '2026-10-15')
  assert.equal(state.tasks.tasks[0].status, 'done')
  assert.equal(state.tasks.tasks[0].note, 'sent')
  answer(state, 'drop', 'ask-justin', 'never again', '2026-10-15')
  assert.equal(state.tasks.tasks[0].status, 'dropped')
})

test('dropping a task closes the Claude tasks that wait on it, and only those', () => {
  const state = boardWith(oneTask(),
    oneTask({ id: 'waits', owner: 'claude', waits_on: 'ask-justin' }),
    oneTask({ id: 'waits-on-waits', owner: 'claude', waits_on: 'waits' }),
    oneTask({ id: 'free', owner: 'claude' }))
  answer(state, 'drop', 'ask-justin')
  const status = Object.fromEntries(state.tasks.tasks.map(t => [t.id, t.status]))
  assert.deepEqual(status, { 'ask-justin': 'dropped', waits: 'dropped', 'waits-on-waits': 'dropped', free: 'open' })
  assert.match(state.tasks.tasks[1].note, /ask-justin/)
})

test('ingest keeps what a task waits on', () => {
  const state = loadState()
  const run = sampleRun()
  run.chief.tasks[1].waits_on = 'ico-registration'
  ingest(state, run)
  assert.equal(state.tasks.tasks.find(t => t.id === 'paywall-copy').waits_on, 'ico-registration')
})

test('an old checkout does not ask about a task main has closed, in tasks.json or in an answer file', () => {
  const state = boardWith(oneTask(), oneTask({ id: 'answered' }), oneTask({ id: 'still-open' }), oneTask({ id: 'only-here' }))
  state.board.runs.push({ date: '2026-10-16', scores: {} })
  closeWhatMainClosed(state, {
    tasks: [oneTask({ status: 'dropped', closed: '2026-10-08', note: 'dropped on main' }), oneTask({ id: 'answered' }), oneTask({ id: 'still-open' })],
    answers: [{ id: 'answered', verb: 'done', arg: 'sent', date: '2026-10-09', at: '2026-10-09T08:00:00Z' }],
  })
  const out = alerts(state)
  assert.match(out, /2 tasks for Justin/)
  assert.match(out, /\[still-open\]/)
  assert.doesNotMatch(out, /\[ask-justin\]|\[answered\]/)
  assert.equal(state.tasks.tasks[0].note, 'dropped on main')
})

test('with no copy of main to read, the board stays as it is', () => {
  const state = boardWith(oneTask())
  assert.equal(closeWhatMainClosed(state).tasks.tasks[0].status, 'open')
})
