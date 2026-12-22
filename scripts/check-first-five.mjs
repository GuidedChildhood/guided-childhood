// A NEW PARENT IS ASKED ONCE, THEN SHOWN THE OFFER.
//
// From 15 November to 22 December 2026 no new family could reach the offer on
// day one: it waited for a first score, and the day one check in page takes no
// score by design. Two sound rules, written two months apart, that together
// switched the paywall off, and every test passed. This holds the join.
//
// Usage: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-first-five.mjs

import { readFileSync } from 'node:fs'
import { firstConcern, owedFirstFive, wordsForTonight } from '../lib/setup/first-five.ts'
import { firstDaysLine } from '../lib/working/first-days.ts'
import { needsPlanChoice } from '../lib/access.ts'

let failures = 0
const check = (name, ok, detail = '') => {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
}
const code = p => readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')

// ── Who sees it, and that it hands over to the offer ────────────────────────
const fresh = { subscription_status: 'free', trial_ends_at: new Date(Date.now() + 4 * 864e5).toISOString(), onboarding_complete: true, first_checkin_at: null, plan_choice: null }
check('a new parent is owed the first five minutes', owedFirstFive(fresh))
check('and is not asked to pay before it', needsPlanChoice(fresh) === false)
const scored = { ...fresh, first_checkin_at: new Date().toISOString() }
check('one score ends it', owedFirstFive(scored) === false)
check('and that same score is what brings the offer', needsPlanChoice(scored) === true)
check('a parent who already chose is not taken back', owedFirstFive({ ...fresh, plan_choice: 'free' }) === false)
check('an unread profile is a no', owedFirstFive(null) === false)

// ── Which worry ─────────────────────────────────────────────────────────────
const rows = [
  { id: '1', slug: 'bedtime-screens', label: 'Bedtime screens', status: 'open' },
  { id: '2', slug: 'wont-put-down', label: 'Coming off screens', status: 'open' },
]
check('the first worry they ticked leads', firstConcern(rows, { challenges: ['wont_put_down', 'bedtime_screens'] })?.id === '2')
check('a worry in their own words still gets a question', firstConcern([{ id: '9', slug: null, label: 'Biting', status: 'open' }], { challenges: ['other'] })?.id === '9')
check('nothing named means the setup page as before', firstConcern([], {}) === null)

// ── The words are never cut mid sentence ────────────────────────────────────
const long = 'One two three. '.repeat(40)
check('long words stop at a sentence', wordsForTonight(long).endsWith('.') && wordsForTonight(long).length <= 260)
check('a single long sentence is kept whole', wordsForTonight('word '.repeat(80).trim()).length > 260)

// ── Day one against now ─────────────────────────────────────────────────────
const m = (a, b, extra = {}) => ({ label: 'Coming off screens', childName: null, points: [{ at: '2026-12-22T20:00:00Z', score: a }, { at: '2026-12-25T20:00:00Z', score: b }], ...extra })
check('a rise reads in their words', firstDaysLine([m(2, 8)]) === 'Coming off screens: really tough on day one, getting there at your last check in.')
check('a slip is said too', /up and down on day one, hard going/.test(firstDaysLine([m(6, 4)]) ?? ''))
check('no change says still', /still hard going/.test(firstDaysLine([m(4, 4)]) ?? ''))
check('one tap is not a comparison', firstDaysLine([m(2, 8, { points: [{ at: '2026-12-22T20:00:00Z', score: 2 }] })]) === null)
check('two taps on one day are not either', firstDaysLine([m(2, 8, { points: [{ at: '2026-12-22T08:00:00Z', score: 2 }, { at: '2026-12-22T20:00:00Z', score: 8 }] })]) === null)

// ── The wiring that a typecheck cannot see ──────────────────────────────────
const page = code('app/(dashboard)/dashboard/setup/page.tsx')
check('sign up lands on the page that shows it', /SETUP_HREF = '\/dashboard\/setup'/.test(code('lib/starter/next.ts')))
check('the setup page returns it before the setup list', page.indexOf('<FirstFive') > 0 && page.indexOf('<FirstFive') < page.indexOf('<SetupQuest'))
check('the rows are seeded before they are read', page.indexOf('getTodayCheckIn(supabase') < page.indexOf("from('concerns')"))
const card = code('components/setup/FirstFive.tsx')
check('the tap posts a real score', /\/api\/daily\/concern-check/.test(card))
check('and leads to the offer', /\/dashboard\/choose\?from=/.test(card))
check('one worry, never the list', !/concerns\.map/.test(card))
check('no dashes in the copy', !/[\u2010-\u2015\u2212]/.test(readFileSync('components/setup/FirstFive.tsx', 'utf8')))

if (failures) { console.error(`\n${failures} failed`); process.exit(1) }
console.log('\ncheck-first-five ok')
