import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ageBands } from './age-bands'
import { AGE_KEEPERS, ageRedirects, agesCoveredBy, isKeptAge, keptAges, pathForAge } from './age-keepers'
import { APPS } from './apps'
import { AGES } from './types'

// The kept age pages (10 December 2026) stay in step with the bands the page
// shows, and no redirect ever lands on another redirect.

test('every app has its bands here, matching the bands the page shows', () => {
  assert.deepEqual(Object.keys(AGE_KEEPERS).sort(), APPS.map(a => a.slug).sort())
  for (const app of APPS) {
    const shown = ageBands(app).filter(b => b.ages.length).map(b => b.ages)
    assert.deepEqual(AGE_KEEPERS[app.slug].map(b => b.ages), shown, `${app.slug}: bands moved, add the new band and keep the old keepers`)
  }
})

test('every band keeps exactly one of its own ages, or none when the app is one band', () => {
  for (const [slug, bands] of Object.entries(AGE_KEEPERS)) {
    assert.deepEqual(bands.flatMap(b => b.ages), [...AGES], `${slug} covers every age once`)
    for (const b of bands) {
      if (b.keep === null) assert.equal(bands.length, 1, `${slug}: only a one band app sends its ages to the hub`)
      else assert.ok(b.ages.includes(b.keep), `${slug}: keeper ${b.keep} is outside its band ${b.ages.join(',')}`)
    }
  }
})

test('no redirect lands on a redirect, and every kept page is a destination or itself', () => {
  const redirects = ageRedirects()
  const sources = new Set(redirects.map(r => r.source))
  for (const r of redirects) assert.ok(!sources.has(r.destination), `${r.source} chains through ${r.destination}`)
  assert.equal(redirects.length + Object.keys(AGE_KEEPERS).reduce((n, s) => n + keptAges(s).length, 0), APPS.length * AGES.length)
})

test('links go straight to the page that answers', () => {
  assert.equal(pathForAge('roblox', 9), '/is-roblox-safe-for-9-year-old')
  assert.equal(pathForAge('roblox', 11), '/is-roblox-safe-for-9-year-old')
  assert.equal(pathForAge('netflix', 11), '/is-netflix-safe')
  assert.ok(isKeptAge('tiktok', 12) && !isKeptAge('tiktok', 11))
  assert.deepEqual(agesCoveredBy('roblox', 9), [10, 11, 12])
  assert.deepEqual(agesCoveredBy('roblox', 10), [])
  for (const app of APPS) for (const age of AGES) {
    const p = pathForAge(app.slug, age)
    assert.ok(p === `/is-${app.slug}-safe` || keptAges(app.slug).some(k => p === `/is-${app.slug}-safe-for-${k}-year-old`), `${app.slug} ${age} links to ${p}`)
  }
})
