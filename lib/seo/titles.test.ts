// Titles that fit in a search result. Run: npm run seo-titles
//
// The Ahrefs audit of 23 November 2026 found 281 public titles past 60
// characters, cut off mid question in Google. lib/seo/meta.ts now drops the
// brand before a title would pass 60; this holds the line for the 220 app
// pages and the rule itself.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { APPS } from '../app-safety/apps'
import { appPageTitle } from '../app-safety/content'
import { AGES } from '../app-safety/types'
import { BRAND_SUFFIX, TITLE_MAX, fitTitle, pageMetadata, shownTitle } from './meta'

test('every app page title fits with the brand', () => {
  for (const app of APPS) {
    for (const age of [null, ...AGES]) {
      const shown = shownTitle(appPageTitle(app, age))
      assert.ok(shown.length <= TITLE_MAX, `${shown.length}: ${shown}`)
      assert.ok(shown.endsWith(BRAND_SUFFIX), `keeps the brand: ${shown}`)
    }
  }
})

test('a title that would pass 60 with the brand drops the brand, never the words', () => {
  const short = pageMetadata({ title: 'Guides', description: 'd', path: '/guides' })
  assert.equal(short.title, 'Guides')
  const long = pageMetadata({ title: 'How do I stop the screen time argument every night?', description: 'd', path: '/x' })
  assert.deepEqual(long.title, { absolute: 'How do I stop the screen time argument every night?' })
})

test('fitTitle takes the first candidate that fits, else the shortest', () => {
  assert.equal(fitTitle('The Star Reward Chart: free printable', 'The Star Reward Chart'), 'The Star Reward Chart: free printable')
  assert.equal(fitTitle('The Guided Times, Issue 2: New Year, New Deal: free printable', 'The Guided Times, Issue 2: New Year, New Deal'), 'The Guided Times, Issue 2: New Year, New Deal')
})

// Descriptions that fit (27 November 2026): 115 of 276 sitemap pages ran past
// 155 characters and were cut mid sentence in Google.
import { fitDescription, DESC_MAX } from './meta'

test('a description that fits is left exactly as written', () => {
  assert.equal(fitDescription('Short and complete.'), 'Short and complete.')
})

test('a long description ends on a whole word and a full stop, within the limit', () => {
  const long = 'Word '.repeat(60).trim() + '.'
  const fit = fitDescription(long)
  assert.ok(fit.length <= DESC_MAX, String(fit.length))
  assert.match(fit, /[a-z]\.$/i)
  assert.doesNotMatch(fit, /\s\.$/)
})

test('it prefers the last whole sentence that fits', () => {
  const two = 'This first sentence is long enough to stand on its own in a search result, easily over eighty. ' + 'And this second one runs on far past the limit so it cannot fit in the space left over at all.'
  assert.equal(fitDescription(two), 'This first sentence is long enough to stand on its own in a search result, easily over eighty.')
})

test('with no whole sentence long enough, it ends at a clause', () => {
  const t = 'Roblox sets its own minimum age at 13. Whether it suits your child depends on their age and on what is in place before they start: Linked accounts, chat set to friends only, and a spending limit.'
  assert.equal(fitDescription(t), 'Roblox sets its own minimum age at 13. Whether it suits your child depends on their age and on what is in place before they start.')
})

// The Christmas set (28 November 2026): a moment guide carries a checklist,
// and its question doubles as the title, so it has to fit whole, and its own
// description has to fit without fitDescription cutting it.
import { GUIDES } from '../content/guides'

test('every moment guide title and description fits as written', () => {
  for (const g of GUIDES.filter(g => g.steps)) {
    assert.ok(g.question.length <= TITLE_MAX, `${g.question.length}: ${g.question}`)
    assert.ok(g.description.length <= DESC_MAX, `${g.description.length}: ${g.slug}`)
  }
})

test('the search snippets (ten apps) fit a search result and carry no dashes', async () => {
  const { searchSnippet } = await import('../app-safety/snippets')
  let count = 0
  for (const app of APPS) {
    for (const age of [null, ...AGES]) {
      const s = searchSnippet(app, age)
      if (!s) continue
      count++
      assert.ok(s.title.length <= TITLE_MAX, `${s.title.length}: ${s.title}`)
      assert.ok(s.description.length <= 155, `${s.description.length}: ${s.description}`)
      assert.ok(!/[–—]| - /.test(s.title + s.description), `no dashes: ${s.title} ${s.description}`)
    }
  }
  assert.ok(count >= 110, 'ten apps have a snippet for the hub and every age')
})

// 7 December 2026: parents searching "spotify age rating" and "whatsapp age
// limit" were shown a title with no age in it. Both apps now say the age the
// app sets, in the title and in the first sentence of the description, on the
// hub and on every age page.
test('the Spotify and WhatsApp results name the minimum age the app sets', async () => {
  const { searchSnippet } = await import('../app-safety/snippets')
  for (const slug of ['spotify', 'whatsapp']) {
    const app = APPS.find(a => a.slug === slug)!
    assert.equal(app.minAge.value, 13, `${slug}: the snippet says 13, so apps.ts must too`)
    assert.equal(app.minAge.checked, true)
    for (const age of [null, ...AGES]) {
      const s = searchSnippet(app, age)!
      assert.match(s.title, /Age 13/, s.title)
      assert.match(s.description.split('. ')[0], /13/, s.description)
    }
  }
})

// 21 December 2026: a crawl of the live sitemap found Stumble Guys with one
// description on five pages, and Brawl Stars and Clash Royale with one on
// three each. The cut for length removed the only words that named the age.
test('no two pages of one app share a description', async () => {
  const { appDescription } = await import('../app-safety/description')
  const { searchSnippet } = await import('../app-safety/snippets')
  for (const app of APPS) {
    const seen = new Map<string, number | null>()
    for (const age of [null, ...AGES]) {
      const shown = fitDescription(searchSnippet(app, age)?.description ?? appDescription(app, age))
      assert.ok(!seen.has(shown), `${app.slug}: ${age} and ${seen.get(shown)} share "${shown}"`)
      seen.set(shown, age)
      assert.ok(!/[–—]| - /.test(shown), `no dashes: ${shown}`)
    }
  }
})
