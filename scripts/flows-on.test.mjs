// THREE THINGS THAT HAVE TO CARRY ON BY THEMSELVES (22 December 2026).
//
// Justin, walking his own sign up on his phone: a used script should be tracked
// until it is marked solved, a finished step should come back to a flashing next
// one, and the first visit to Jobs should end with the code for the child's app.
//
//   node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs --test scripts/flows-on.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { matchScripts } from '../lib/checkin/script-in-play.ts'
import { worryScriptTitles } from '../lib/pathway/tonight.ts'
import { categoryForConcern } from '../lib/content/signal-map.ts'

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
const worry = { id: 'w', slug: 'wont-put-down', label: 'Coming off screens' }
const named = worryScriptTitles('wont-put-down')[0]
const shelf = categoryForConcern('wont-put-down')
const open = (n, extra = {}) => ({ script_sort_order: n, worked: null, status: 'opened', ...extra })
const scripts = [
  { sort_order: 1, title: named, category: 'elsewhere' },
  { sort_order: 2, title: 'Another one from the shelf', category: shelf },
  { sort_order: 3, title: 'Nothing to do with it', category: 'elsewhere' },
]

test('the script named for the worry wins, then the newest from its shelf', () => {
  assert.ok(named && shelf)
  assert.equal(matchScripts([worry], [open(2), open(1)], scripts).get('w').sortOrder, 1)
  assert.equal(matchScripts([worry], [open(3), open(2)], scripts).get('w').sortOrder, 2)
})
test('an unrelated script is never pinned to a worry', () => assert.equal(matchScripts([worry], [open(3)], scripts).size, 0))
test('one set aside as not needed is not in play', () => assert.equal(matchScripts([worry], [open(1, { status: 'not_needed' })], scripts).size, 0))
test('a yes is remembered, so it is shown and not asked again', () => {
  assert.equal(matchScripts([worry], [open(1, { worked: 'yes' })], scripts).get('w').worked, 'yes')
  assert.match(read('components/daily/ConcernCheckIn.tsx'), /c\.script\.worked !== 'yes'/)
  assert.match(read('components/daily/ConcernCheckIn.tsx'), /Mark as solved/)
})
test('the words given on day one are recorded as opened', () => {
  assert.match(read('components/setup/FirstFive.tsx'), /api\/completions/)
  assert.match(read('app/(dashboard)/dashboard/setup/page.tsx'), /script=\{firstFive\.sortOrder/)
})
test('the next stone flashes for as long as there is one, and Home goes to it', () => {
  const path = read('components/daily/TodayPathBig.tsx')
  assert.match(path, /isCurrent && \(\s*<span className="todaypathbig-throb"/)
  assert.match(path, /isCurrent && \(\s*<>\s*<span aria-hidden className="todaypathbig-pulse-ring"/)
  assert.match(path, /gc_todaypath_next/)
  assert.match(path, /scrollIntoView/)
})
test('the first visit to Jobs is only for a child with no name, no app and nothing ticked', () => {
  const page = read('app/(dashboard)/dashboard/quests/page.tsx')
  const gate = page.slice(page.indexOf('const first = (kids'), page.indexOf('return <JobsStart'))
  for (const need of ["'Your child'", 'links', 'quest_ticks', 'count === 0']) assert.ok(gate.includes(need), need)
})
test('it ends in the code from eleven, and the fridge chart leads below that', () => {
  const start = read('components/quests/JobsStart.tsx')
  assert.match(start, /ownPhone \? 'phone' : 'paper'/)
  assert.match(start, /Use a family tablet instead/)
  const page = read('app/(dashboard)/dashboard/quests/page.tsx')
  assert.equal(page.match(/\['4-7', '8-10'\]\.includes/g).length, 2)
  assert.match(start, /ShareQrButton/)
  assert.match(start, /JOBS_ALERTS/)
})
test('DiGi is told the smartphone advice is advice, and never that phones are banned', () => {
  const say = read('shared/phone-guidance.ts')
  for (const need of ['It is not a law', 'has done nothing wrong', 'Never say phones are banned']) assert.ok(say.includes(need), need)
  assert.match(read('lib/digi/system.ts'), /phoneContextForDigi\]/)
})
