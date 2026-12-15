// Tests for the ban question on the app pages. Run: npm run app-safety-test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { APPS } from './apps'
import { banAnswer, banStatus } from './ban-2027'

const EXPECTED = 'Instagram,YouTube,TikTok,Snapchat,Facebook,X,Reddit,Threads,Twitch,Discord,Pinterest'.split(',')

test('every platform the government expects is matched to an app page', () => {
  const inScope = APPS.filter(a => banStatus(a, EXPECTED) === 'expected-in').map(a => a.slug).sort()
  assert.deepEqual(inScope, ['discord', 'facebook', 'instagram', 'pinterest', 'reddit', 'snapchat', 'threads', 'tiktok', 'twitch', 'x-twitter', 'youtube'])
})

test('YouTube Kids is not swept in with YouTube, and Spotify is named as carrying on', () => {
  const kids = APPS.find(a => a.slug === 'youtube-kids')!
  const spotify = APPS.find(a => a.slug === 'spotify')!
  assert.equal(banStatus(kids, EXPECTED), 'not-named')
  assert.equal(banStatus(spotify, EXPECTED), 'named-out')
})

test('every answer: no dashes, the date, Ofcom, and never a verdict on the child', () => {
  for (const app of APPS) {
    const a = banAnswer(app, EXPECTED)
    assert.ok(!/[–—]| - /.test(a), `${app.slug}: a dash in the copy`)
    assert.ok(a.includes('26 May 2027'), `${app.slug}: no date`)
    assert.ok(a.includes('Ofcom'), `${app.slug}: no Ofcom line`)
    assert.ok(/Parliament|both Houses/.test(a), `${app.slug}: no approval caveat, the regulations are draft until both Houses approve them`)
    assert.ok(!/\blaw\b|in force/i.test(a), `${app.slug}: calls the ban law or in force`)
    assert.ok(!/\b(safe to|allowed to|not allowed|should not have|must not have)\b/i.test(a), `${app.slug}: an allow or deny`)
    assert.ok(!/\b(vpn|get round|work ?around)\b/i.test(a), `${app.slug}: circumvention`)
  }
})
