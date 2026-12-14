import assert from 'node:assert/strict'
import { test } from 'node:test'

import { GUIDES } from '../content/guides'
import { APPS } from './apps'
import { GUIDES_WITHOUT_APPS, HOME_APPS } from './home-apps'

// The internal links to the app pages (10 December 2026) cannot quietly rot:
// a renamed app, or a new guide shipped with no app named, fails here.

const SLUGS = new Set(APPS.map(a => a.slug))

test('the homepage links to ten real app pages, each once', () => {
  assert.equal(HOME_APPS.length, 10)
  assert.equal(new Set(HOME_APPS).size, 10)
  for (const s of HOME_APPS) assert.ok(SLUGS.has(s), `${s} is not an app page`)
})

test('every guide names at least one real app, unless exempt with a reason', () => {
  const guides = new Set(GUIDES.map(g => g.slug))
  for (const slug of Object.keys(GUIDES_WITHOUT_APPS)) assert.ok(guides.has(slug), `${slug} is exempt but is no longer a guide`)
  for (const g of GUIDES) {
    const apps = g.apps ?? []
    for (const a of apps) assert.ok(SLUGS.has(a), `${g.slug} names ${a}, which is not an app page`)
    if (GUIDES_WITHOUT_APPS[g.slug]) continue
    assert.ok(apps.length > 0, `${g.slug} names no app: add the apps it comes up with, or exempt it in home-apps.ts with the reason`)
  }
})
