// Tests for what each app does at each age. Run: npm run app-safety-test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { APPS } from './apps'
import { AGE_RULES, ageRuleFor, nextChangeLine } from './age-rules'
import { AGES } from './types'

const sourcesOf = (slug: string): Set<string> => {
  const app = APPS.find(a => a.slug === slug)
  assert.ok(app, `${slug} is an app we have`)
  return new Set([app.minAge.sourceUrl, app.underAge.sourceUrl, app.setupSteps.sourceUrl, ...app.risks.map(r => r.sourceUrl), ...app.controls.map(c => c.sourceUrl)])
}

test('every rule is sourced from a link already on that app entry', () => {
  for (const [slug, rules] of Object.entries(AGE_RULES)) {
    const known = sourcesOf(slug)
    for (const r of rules) assert.ok(known.has(r.sourceUrl), `${slug} ${r.from} to ${r.to} cites ${r.sourceUrl}, which the entry does not`)
  }
})

test('rules do not overlap and cover every age page', () => {
  for (const [slug, rules] of Object.entries(AGE_RULES)) {
    for (const age of AGES) assert.equal(rules.filter(r => age >= r.from && age <= r.to).length, 1, `${slug} at ${age} has exactly one rule`)
  }
})

test('every age page rule says what to set, and only past 15 may not', () => {
  for (const [slug, rules] of Object.entries(AGE_RULES)) {
    for (const r of rules) {
      if (r.from <= 15) assert.ok(r.set.length >= 3, `${slug} ${r.from} to ${r.to} has what to set`)
    }
  }
})

test('no dashes and no verdicts in any rule', () => {
  for (const rules of Object.values(AGE_RULES)) {
    for (const r of rules) {
      for (const text of [r.does, r.name, ...r.set]) {
        assert.doesNotMatch(text, /[‐-―]|\s-\s/, `no dash: ${text}`)
        assert.doesNotMatch(text, /\bis (?:safe|unsafe)\b|\bnot allowed\b/i, `no verdict: ${text}`)
      }
    }
  }
})

test('neighbouring ages read differently: the next change counts down', () => {
  const roblox = { slug: 'roblox', name: 'Roblox' }
  assert.equal(ageRuleFor('roblox', 8)?.name, 'Roblox Kids')
  assert.equal(ageRuleFor('roblox', 9)?.name, 'Roblox Select')
  assert.match(nextChangeLine(roblox, 8) ?? '', /^Coming up next birthday: At 9/)
  assert.match(nextChangeLine(roblox, 10) ?? '', /^Coming up in 3 years: At 13/)
  assert.match(nextChangeLine(roblox, 15) ?? '', /At 16/)
  assert.equal(ageRuleFor('pinterest', 10), null)
})
