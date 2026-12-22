// The app page to stage check handoff. Run: npm run app-handoff-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { APPS } from './apps'
import { WORRIES } from '../onboarding/worries'
import { WORRY_FOR_APP, appHandoff, checkHref, deviceWalkHref, walkHref } from './handoff'
import { DEVICE_PAGES } from '../device-setup/pages'
import { WALK_CLIPS } from '../setup-with-me/clips'
import { existsSync } from 'node:fs'
import { safeStarterNext } from '../auth/safe-next'
import { WALK_KEYS } from '../setup-with-me/keys'

const CATEGORY_WORRY: Record<string, string | null> = { social: 'social_media', video: 'endless_youtube', gaming: 'game_chat', messaging: 'group_chats', ai: 'ai_chatbots', creative: null, music: null }
const q = (s: string) => new URLSearchParams(s)

test('every app in the guide is in the table, with the worry its category gives', () => {
  for (const a of APPS) assert.equal(WORRY_FOR_APP[a.slug], CATEGORY_WORRY[a.category], a.slug)
  assert.equal(Object.keys(WORRY_FOR_APP).length, APPS.length)
})

test('every worry named is one the stage check offers', () => {
  const ids = new Set(WORRIES.map(w => w.id))
  for (const w of Object.values(WORRY_FOR_APP)) if (w) assert.ok(ids.has(w), w)
})

test('age and app are read, and only valid ones', () => {
  assert.deepEqual(appHandoff(q('age=12&app=tiktok')), { age: 12, worry: 'social_media', worries: ['social_media'], tapped: false })
  assert.deepEqual(appHandoff(q('age=3&app=nope')), { age: null, worry: null, worries: [], tapped: false })
  assert.deepEqual(appHandoff(q('age=17')), { age: null, worry: null, worries: [], tapped: false })
  assert.deepEqual(appHandoff(q('age=12abc&app=__proto__')), { age: null, worry: null, worries: [], tapped: false })
  assert.equal(appHandoff(q('')).age, null)
  // Only a real tapped worry skips question two; the app's own guess never does.
  assert.equal(appHandoff(q('age=12&app=tiktok&worry=bedtime_screens')).tapped, true)
  assert.equal(appHandoff(q('age=12&app=tiktok&worry=nope')).tapped, false)
})

test('the worry a parent tapped on the page leads, and only a real one', () => {
  assert.deepEqual(appHandoff(q('age=12&app=tiktok&worry=bedtime_screens')).worries, ['bedtime_screens', 'social_media'])
  assert.deepEqual(appHandoff(q('age=12&app=tiktok&worry=social_media')).worries, ['social_media'])
  assert.deepEqual(appHandoff(q('app=tiktok&worry=__proto__')).worries, ['social_media'])
  assert.deepEqual(appHandoff(q('app=spotify&worry=bedtime_screens')).worries, ['bedtime_screens'])
  assert.equal(checkHref('tiktok', 12, 'bedtime_screens'), '/starter-pack?age=12&app=tiktok&worry=bedtime_screens')
  assert.equal(checkHref('tiktok', 12, 'nope'), '/starter-pack?age=12&app=tiktok')
})

test('every worry a page offers is one the stage check takes', async () => {
  const { WORRIES_FOR_CATEGORY } = await import('./page-help')
  const ids = new Set(WORRIES.map(w => w.id))
  for (const list of Object.values(WORRIES_FOR_CATEGORY)) for (const w of list) {
    assert.ok(ids.has(w.id), w.id)
    assert.ok(checkHref('tiktok', 12, w.id).includes(`worry=${w.id}`), w.id)
  }
})

test('the link carries the age only on an age page', () => {
  assert.equal(checkHref('roblox', 9), '/starter-pack?age=9&app=roblox')
  assert.equal(checkHref('roblox'), '/starter-pack?app=roblox')
})

test('an app with a walk links into it through the starter pack, and no other app does', () => {
  assert.equal(walkHref('tiktok', 13), '/starter-pack?age=13&app=tiktok&next=%2Fdashboard%2Fdevices%2Fsetup%2Ftiktok')
  assert.equal(walkHref('roblox'), '/starter-pack?app=roblox&next=%2Fdashboard%2Fdevices%2Fsetup%2Froblox')
  // YouTube Kids is the one app with no walk (the walks for the rest merged
  // 7 December 2026, PR 1925).
  assert.equal(walkHref('youtube-kids', 5), null)
  // A device key is a walk but not an app page, so it gets no link from here.
  assert.equal(walkHref('iphone', 13), null)
  assert.equal(walkHref('__proto__', 13), null)
  let withWalk = 0
  for (const slug of Object.keys(WORRY_FOR_APP)) {
    const href = walkHref(slug, 12)
    assert.equal(href !== null, WALK_KEYS.has(slug), slug)
    if (!href) continue
    withWalk++
    const next = new URLSearchParams(href.split('?')[1]).get('next')
    assert.equal(safeStarterNext(next), `/dashboard/devices/setup/${slug}`, `the starter pack accepts ${slug}`)
    assert.deepEqual(appHandoff(new URLSearchParams(href.split('?')[1])).age, 12)
  }
  assert.ok(withWalk >= 4, 'Roblox, TikTok, Snapchat and YouTube have walks')
})

test('every device setup page links into its walk through the starter pack', () => {
  assert.equal(deviceWalkHref('home_broadband'), '/starter-pack?next=%2Fdashboard%2Fdevices%2Fsetup%2Fhome_broadband')
  assert.equal(deviceWalkHref('toaster'), null)
  assert.equal(deviceWalkHref('__proto__'), null)
  for (const page of DEVICE_PAGES) {
    const href = deviceWalkHref(page.platform)
    assert.ok(href, `${page.slug} has a walk`)
    const next = new URLSearchParams(href.split('?')[1]).get('next')
    assert.equal(safeStarterNext(next), `/dashboard/devices/setup/${page.platform}`, `the starter pack accepts ${page.slug}`)
  }
})

test('every clip a page offers is a walk and is on disk, the film and its still', () => {
  for (const key of WALK_CLIPS) {
    assert.ok(WALK_KEYS.has(key), `${key} is a walk`)
    for (const ext of ['mp4', 'webp']) assert.ok(existsSync(`public/walk-clips/${key}.${ext}`), `public/walk-clips/${key}.${ext}`)
  }
})
