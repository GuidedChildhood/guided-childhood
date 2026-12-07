// The Google Play app sells nothing. Does the code still say so?
//
// app-stores/play-billing.md: Play forbids an app leading a UK user to any
// payment but Google's own, and closed test uploads are reviewed too. The
// whole answer is lib/play/app.ts, and it is easy to break by accident: a new
// selling page nobody adds to the list, or a price written into a dashboard
// card. This fails the push when either happens. No database, no browser.
//
// Run: node --experimental-strip-types scripts/check-play-consumption.mjs

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { isPlayPayPath, isPlayPayApi, isPlayRequest, PLAY_BOOT, PLAY_PLAN_PATH, PLAY_PLAN_LINE } from '../lib/play/app.ts'

const ROOT = process.cwd()
let failed = 0
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
  if (!ok) failed += 1
}
const read = p => readFileSync(join(ROOT, p), 'utf8')

// ── A. The list closes what it must and nothing it must not ──
for (const p of ['/dashboard/upgrade', '/dashboard/upgrade/thanks', '/pricing', '/join']) check(`${p} is a selling page`, isPlayPayPath(p))
for (const p of ['/dashboard', '/dashboard/choose', '/dashboard/settings', '/starter-pack', '/login', '/joinery', PLAY_PLAN_PATH]) check(`${p} stays open`, !isPlayPayPath(p))
for (const p of ['/api/stripe/checkout', '/api/stripe/portal']) check(`${p} refuses`, isPlayPayApi(p))
check('the Stripe webhook is never refused', !isPlayPayApi('/api/stripe/webhook'))
check('the marker is the query or the cookie', isPlayRequest(new URLSearchParams('source=play'), undefined) && isPlayRequest(new URLSearchParams(''), '1') && !isPlayRequest(new URLSearchParams('source=web'), undefined))

// ── B. The note has no price and no link ──
const note = read('app/app-plan/page.tsx')
check('the note carries no price', !/£|\bper month\b|a month/.test(note + PLAY_PLAN_LINE))
check('the note links nowhere but the app', [...note.matchAll(/href="([^"]+)"/g)].every(m => m[1] === '/dashboard'))
check('the note is outside /dashboard, or the membership check would loop', !PLAY_PLAN_PATH.startsWith('/dashboard'))

// ── C. The three places that make it work are still wired ──
const mw = read('middleware.ts')
check('the middleware closes selling pages', /isPlayPayPath\(pathname\)/.test(mw) && /isPlayPayApi\(pathname\)/.test(mw))
check('the root layout runs the marker before paint', /PLAY_BOOT/.test(read('app/layout.tsx')))
check('the marker lives in the tab, with the cookie as its shadow', /sessionStorage/.test(PLAY_BOOT) && /max-age=0/.test(PLAY_BOOT))
const css = read('app/globals.css')
check('one rule hides links to selling pages and data-pay', /html\[data-play\] a\[href\^="\/dashboard\/upgrade"\]/.test(css) && /html\[data-play\] \[data-pay\]/.test(css))
check('the choose screen has a one door version', /isPlayCookie/.test(read('app/(gate)/dashboard/choose/page.tsx')))

// ── D. No price inside the app that the rule cannot hide ──
// A file under the signed in app that states one of our prices must mark it
// data-pay. The selling pages themselves are closed by the middleware, so
// they are exempt, as are comments.
const EXEMPT = new Set([
  'app/(dashboard)/dashboard/upgrade/page.tsx',
  'components/upgrade/PlanChooser.tsx',
  'components/access/TwoDoors.tsx',
])
const PRICE = /£\s?(7\.99|12\.99|99\b)/
const walk = dir => readdirSync(join(ROOT, dir)).flatMap(name => {
  const p = join(dir, name)
  return statSync(join(ROOT, p)).isDirectory() ? walk(p) : /\.tsx$/.test(name) ? [p] : []
})
const inApp = [...walk('app/(dashboard)'), ...walk('app/(gate)'), ...walk('app/onboarding'), ...walk('components')]
  .map(p => relative(ROOT, join(ROOT, p)))
  .filter(p => !/^components\/(marketing|starter|home|landing|seo|join|pricing)\//.test(p) && !EXEMPT.has(p))
const unmarked = inApp.filter(p => {
  const lines = read(p).split('\n').filter(l => !/^\s*(\/\/|\*|\{\/\*|\/\*)/.test(l))
  return lines.some(l => PRICE.test(l)) && !/data-pay/.test(read(p))
})
check('every price inside the app is marked data-pay', unmarked.length === 0, unmarked.join(', '))

if (failed) { console.error(`\n${failed} failed`); process.exit(1) }
console.log('\nall passed')
