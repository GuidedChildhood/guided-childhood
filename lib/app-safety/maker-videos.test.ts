// Tests for the makers' own films linked beside a setup step. Run: npm run app-safety-test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { APPS } from './apps'
import { MAKER_VIDEOS, videoForStep } from './maker-videos'

test('every film belongs to an app on the site', () => {
  for (const slug of Object.keys(MAKER_VIDEOS)) {
    assert.ok(APPS.find(a => a.slug === slug), `${slug} is not an app`)
  }
})

test('every step film lands on exactly one step', () => {
  for (const [slug, entry] of Object.entries(MAKER_VIDEOS)) {
    const steps = APPS.find(a => a.slug === slug)!.setupSteps.steps
    for (const v of entry.steps) {
      const hits = steps.filter(s => s.includes(v.match))
      assert.equal(hits.length, 1, `${slug}: "${v.match}" matches ${hits.length} steps`)
      assert.equal(videoForStep(slug, hits[0])?.url, v.url)
    }
    for (const s of steps) {
      const n = entry.steps.filter(v => s.includes(v.match)).length
      assert.ok(n <= 1, `${slug}: a step has ${n} films`)
    }
  }
})

test('films are the maker\'s own, on a secure address, with no dash in our words', () => {
  const makers: Record<string, RegExp> = {
    roblox: /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/,
    snapchat: /^https:\/\/(parents\.snapchat\.com|www\.snap\.com)\//,
  }
  for (const [slug, entry] of Object.entries(MAKER_VIDEOS)) {
    assert.ok(makers[slug], `${slug} has no address rule`)
    for (const v of entry.steps) assert.match(v.url, makers[slug])
    if (entry.page) {
      assert.match(entry.page.url, makers[slug])
      assert.doesNotMatch(entry.page.line + entry.page.label, /[‐-―-]/)
    }
    assert.match(entry.checked, /^\d{4}-\d{2}-\d{2}$/)
  }
})

test('an app with no films gives none', () => {
  assert.equal(videoForStep('tiktok', 'Tap Family Pairing'), null)
})
