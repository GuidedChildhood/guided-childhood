// Tests for which guides each app page links to. Run: npm run app-safety-test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { GUIDES } from '../content/guides'
import { APPS } from './apps'
import { banFaq } from './ban-2027'
import { SEASONAL_GUIDES, guidesForApp } from './page-guides'

const BAN = 'uk-social-media-ban-2027'

test('every app page links to three guides, none twice, and the ban guide when it answers the ban question', () => {
  for (const app of APPS) {
    const slugs = guidesForApp(app.slug).map(g => g.slug)
    assert.equal(new Set(slugs).size, slugs.length, `${app.slug} repeats a guide`)
    assert.equal(slugs.filter(s => s !== BAN).length, 3, `${app.slug} has three guides`)
    assert.equal(slugs.includes(BAN), banFaq(app) !== null, `${app.slug} and the ban guide`)
  }
})

test('every guide that is not a Christmas one is linked from an app page', () => {
  const linked = new Set(APPS.flatMap(a => guidesForApp(a.slug).map(g => g.slug)))
  for (const g of GUIDES) if (!SEASONAL_GUIDES.has(g.slug) && (g.slug !== BAN || banFaq(APPS[0]))) assert.ok(linked.has(g.slug), `${g.slug} has no app page linking to it`)
})
