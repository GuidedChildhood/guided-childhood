// AN EMAIL OR AN ALERT MAY ONLY SAY WHAT THE APP WILL THEN DO.
//
// 22 December 2026, from three reviews of the win back track. Every one of
// these had gone out to a real family: the founder rate promised to parents the
// upgrade page refuses, "ends tomorrow" on the day the door shut, stamps and
// check ins praised for a parent who had none, a daily alert that opened a
// paywall, and a free week that landed a new parent on a screen they had never
// used.
//
// Usage: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-true-messages.mjs

import { readFileSync } from 'node:fs'
import { founderStillOffered } from '../lib/access.ts'
import { trialEndsWord } from '../lib/email/lifecycle.ts'
import { winBackEmail, winBackUnusedEmail, winBackLastEmail, trialEndingEmail } from '../lib/email/templates.ts'
import { REENGAGE_MESSAGES } from '../lib/content/reengage-messages.ts'

let failures = 0
const check = (name, ok, detail = '') => { if (!ok) failures++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`) }
const code = p => readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
const u = 'https://x/unsub'

// ── The founder rate is only mentioned where it is on offer ─────────────────
check('a no card family is offered it, before and after the lapse', founderStillOffered({ subscription_status: 'free' }) === true)
check('a paying family is not', founderStillOffered({ subscription_status: 'active' }) === false && founderStillOffered({ subscription_status: 'past_due' }) === false)
check('a family who has not chosen still is', founderStillOffered({ subscription_status: null }) === true)
check('the upgrade page and the messages read one rule', ['app/(dashboard)/dashboard/upgrade/page.tsx', 'app/api/cron/trial-pushes/route.ts', 'app/api/email/cron/route.ts'].every(p => /founderStillOffered\(/.test(code(p))))
for (const comebackUrl of ['https://x/c', null]) {
  const m = winBackLastEmail({ childName: 'Teo', remaining: null, comebackUrl, unsubscribe: u })
  check(`win back 3 says nothing of founders once places are gone (${comebackUrl ? 'week open' : 'week used'})`, !/founding|founder (rate|place)|7\.99/i.test(m.subject + m.html))
}

// ── When it ends, by the UK date ────────────────────────────────────────────
const at = s => new Date(s)
check('tonight is today', trialEndsWord('2026-12-24T23:33:00Z', at('2026-12-24T08:30:00Z')) === 'today')
check('early tomorrow is tomorrow', trialEndsWord('2026-12-25T07:00:00Z', at('2026-12-24T08:30:00Z')) === 'tomorrow')
check('summer time is read in London', trialEndsWord('2026-07-01T23:30:00Z', at('2026-07-01T08:00:00Z')) === 'tomorrow')
check('two days out says so', trialEndingEmail({ childName: 'Teo', when: trialEndsWord('2026-12-26T09:00:00Z', at('2026-12-24T08:00:00Z')), unsubscribe: u }).subject.endsWith('in 2 days'))

// ── Nothing is praised that may not exist ───────────────────────────────────
const wb = [winBackEmail({ childName: 'Teo', askUrl: '#', comebackUrl: '#', unsubscribe: u }), winBackUnusedEmail({ childName: 'Teo', stageName: 'Builder', comebackUrl: '#', unsubscribe: u }), winBackLastEmail({ childName: 'Teo', remaining: 40, comebackUrl: '#', unsubscribe: u })].map(m => m.html).join(' ')
for (const [what, re] of [['parents told us', /parents tell me/i], ['still free', /still free/i], ['stamps earned', /every stamp/i], ['opens everything', /opens everything/i]]) check(`no "${what}" to a family who may have done nothing`, !re.test(wb))
check('a comeback alert claims nothing it did not do', REENGAGE_MESSAGES.every(m => !/I read something|streak|agreement/i.test(m.title + m.body)))

// ── A shut app is not advertised daily ──────────────────────────────────────
const push = code('app/api/push/cron/route.ts')
check('both daily alerts leave out families whose app is shut', (push.match(/closed\.has\(/g) ?? []).length === 2 && (push.match(/closedFamilies\(profilesRes\.data\)/g) ?? []).length === 2)
check('a school pass family is kept', /!r\.school_link/.test(push))
check('late onboarding emails stop at the lapse', /days <= 200 && state !== 'lapsed'/.test(code('app/api/email/cron/route.ts')))
check('and so does the weekly count of what they did', /lifecycleState\(p\) !== 'lapsed'/.test(code('app/api/email/digest/route.ts')))

// ── The free week back ──────────────────────────────────────────────────────
check('a family who never started lands on the first five minutes', /neverStarted\(u\)/.test(code('app/api/comeback/route.ts')) && /'\/dashboard\/setup'/.test(code('app/api/comeback/route.ts')))
check('seven days is seven days at the offer and at Stripe', ['app/(gate)/dashboard/choose/page.tsx', 'app/api/stripe/checkout/route.ts'].every(p => /onComeback \? COMEBACK_DAYS/.test(code(p))))

// ── The one question after the first words ──────────────────────────────────
check('the evening question follows the words, before any price', /assign\('\/dashboard\/evening'\)/.test(code('components/setup/FirstFive.tsx')) && !/dashboard\/evening/.test(code('components/setup/FirstFive.tsx').split("beat === 'ask' && (")[1] ?? ''))

if (failures) { console.error(`\n${failures} failed`); process.exit(1) }
console.log('\ncheck-true-messages ok')
