// NO PARENT CAN MARK THEMSELVES AS PAID.
//
// Locked by migration 175, undone by 205 ten days later, locked again by 440.
// This reads every migration in order and fails if the last word on the
// trigger is that it is gone, or if a column that decides access is missing
// from it.
//
// Usage: node scripts/check-paid-columns.mjs

import { readFileSync, readdirSync } from 'node:fs'

const COLUMNS = ['id', 'created_at', 'subscription_status', 'subscription_tier', 'is_founder', 'trial_ends_at', 'trial_started_at', 'open_access_until', 'plan_choice', 'plan_choice_at', 'school_link', 'stripe_customer_id']
let failures = 0
const check = (name, ok, detail = '') => { if (!ok) failures++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`) }

const dir = 'supabase/migrations'
let body = '', on = false
for (const f of readdirSync(dir).filter(f => f.endsWith('.sql')).sort((a, b) => parseInt(a) - parseInt(b))) {
  const sql = readFileSync(`${dir}/${f}`, 'utf8').replace(/--.*$/gm, '')
  const fn = sql.match(/function public\.guard_paid_columns\(\)[\s\S]*?\$\$([\s\S]*?)\$\$/i)
  if (fn) body = fn[0]
  for (const m of sql.matchAll(/(drop|create) trigger (?:if exists )?guard_paid_columns|disable trigger (?:all|guard_paid_columns|user)/gi)) on = /^create/i.test(m[0])
}
check('the lock is on', on)
check('it runs as the caller, so it can tell a parent from us', /security invoker/i.test(body) && /current_user in \('authenticated', 'anon'\)/.test(body))
for (const c of COLUMNS) check(`${c} is locked`, body.includes(`new.${c} is distinct from old.${c}`))

if (failures) { console.error(`\n${failures} failed`); process.exit(1) }
console.log('\ncheck-paid-columns ok')
