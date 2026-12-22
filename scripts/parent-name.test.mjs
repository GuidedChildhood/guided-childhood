// WHAT NEVER GREETS A PARENT (22 December 2026).
//
// A password typed into the first name box on the last sign up screen was saved
// as a name and shown on every card. The box is gone, and this holds both ends.
//
//   node --experimental-strip-types --test scripts/parent-name.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parentFirstName } from '../lib/email/parent-name.ts'

test('a real first name is used, whatever alphabet it is in', () => {
  for (const [full, first] of [['Priya Shah', 'Priya'], ['Zoë', 'Zoë'], ["D'Arcy Lee", "D'Arcy"], ['Mary-Jane Fox', 'Mary-Jane'], ['Łukasz', 'Łukasz']]) assert.equal(parentFirstName(full, 'x@y.com'), first)
})
test('anything that could be a password or an address is never shown', () => {
  for (const bad of ['sunny@42', 'Hunter2', 'Tr0ub4dor', 'pass!word', 'a_b', 'jo+1234', 'jo@home.com', '', '   ']) assert.equal(parentFirstName(bad, 'x@y.com'), null, bad)
})
test('the start of their email is not a name', () => assert.equal(parentFirstName('jsmith', 'jsmith@y.com'), null))
test('the password screen has one box, with a label', () => {
  const page = readFileSync(new URL('../app/(marketing)/starter-pack/page.tsx', import.meta.url), 'utf8')
  assert.ok(page.includes('htmlFor="save-password"'))
  assert.ok(!/given-name|Your first name|setItem\('gc_starter_name'/.test(page))
})
test('no screen greets with the raw column', () => {
  for (const f of ['app/(dashboard)/dashboard/daily/page.tsx', 'app/(dashboard)/dashboard/page.tsx', 'app/api/quests/lessons/route.ts', 'app/api/cron/weekly-review/route.ts', 'app/api/email/cron/route.ts', 'app/api/referrals/route.ts'])
    assert.ok(!/full_name[^\n]*split\(/.test(readFileSync(new URL('../' + f, import.meta.url), 'utf8')), f)
})
