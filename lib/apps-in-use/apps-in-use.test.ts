import test from 'node:test'
import assert from 'node:assert/strict'
import { APPS } from '@/lib/app-safety/apps'
import { platformByKey, stepsFor } from '@/lib/setup-with-me/walk'
import {
  APP_ALERT_SOURCE, appStatus, dueAlert, notYetStillHolds, pickerApps, unanswered, walkKeyFor,
  type ChildAppRow, type WalkRow,
} from './apps-in-use'

const NOW = new Date('2026-12-22T07:00:00Z')
const ago = (days: number) => new Date(NOW.getTime() - days * 86_400_000).toISOString()
const ella = { id: 'c1', name: 'Ella', age_band: '11-13', date_of_birth: null as string | null }
const uses = (app_slug: string, days = 10, age_band = '11-13'): ChildAppRow => ({ app_slug, answer: 'uses', age_band, answered_at: ago(days) })
const ids = (key: string, band: '4-7' | '8-10' | '11-13' | '13-15' | '16+') => stepsFor(platformByKey(key)!, band).map(s => s.id)
const walk = (platform_key: string, steps_done: string[], finished_at: string | null, days = 1): WalkRow => ({ platform_key, steps_done, steps_skipped: [], finished_at, updated_at: ago(days) })
const due = (o: Partial<Parameters<typeof dueAlert>[0]>) => dueAlert({ child: ella, rows: [], walks: [], checks: [], said: [], now: NOW, ...o })

test('every app has a walk, and the picker holds each one once at every age', () => {
  for (const a of APPS) assert.ok(walkKeyFor(a.slug), a.slug)
  for (const band of ['4-7', '8-10', '11-13', '13-15', '16+', null] as const) {
    const list = pickerApps(band)
    assert.equal(list.length, APPS.length)
    assert.equal(new Set(list.map(a => a.slug)).size, APPS.length)
    assert.equal(list.filter(a => a.first).length, 12)
  }
})

test('status follows the walk: to do, half, set, agreed', () => {
  const all = ids('whatsapp', '11-13')
  assert.equal(appStatus(uses('whatsapp'), ella, null, NOW)!.state, 'todo')
  assert.equal(appStatus(uses('whatsapp'), ella, walk('whatsapp', all.slice(0, 2), null), NOW)!.state, 'half')
  assert.equal(appStatus(uses('whatsapp'), ella, walk('whatsapp', all, ago(1)), NOW)!.state, 'set')
  assert.equal(appStatus(uses('whatsapp'), ella, { ...walk('whatsapp', [], ago(1)), steps_skipped: all }, NOW)!.state, 'agreed')
})

test('an older age with a step the walk never covered reads as something new', () => {
  const short = ids('youtube', '11-13').slice(1)
  assert.equal(appStatus(uses('youtube'), ella, walk('youtube', short, ago(200)), NOW)!.state, 'new_age')
})

test('YouTube Kids is set up inside the YouTube walk', () => {
  assert.equal(walkKeyFor('youtube-kids'), 'youtube')
  const kid = { ...ella, age_band: '4-7' }
  assert.equal(appStatus(uses('youtube-kids', 5, '4-7'), kid, walk('youtube', ids('youtube', '4-7'), ago(2)), NOW)!.state, 'set')
})

test('an app its maker sets above their age gets the age rule and a way forward, never a settings push', () => {
  const nine = { ...ella, age_band: '8-10' }
  const s = appStatus(uses('tiktok', 5, '8-10'), nine, null, NOW)!
  assert.equal(s.state, 'under_age')
  assert.match(s.note, /13/)
  const a = due({ child: nine, rows: [uses('tiktok', 5, '8-10')] })!
  assert.match(a.source, /:tiktok:under_age$/)
  // YouTube has a supervised way in for younger children, so it is settings.
  assert.equal(appStatus(uses('youtube', 5, '8-10'), nine, null, NOW)!.state, 'todo')
})

test('a new tick is left alone for three days, then raised once', () => {
  assert.equal(due({ rows: [uses('roblox', 1)] }), null)
  const a = due({ rows: [uses('roblox', 4)] })!
  assert.ok(a.source.startsWith(`${APP_ALERT_SOURCE}c1:roblox:todo`))
  assert.match(a.href, /setup\/roblox\?.*child=c1/)
  assert.equal(due({ rows: [uses('roblox', 4)], said: [a.source] }), null)
})

test('a finished walk with nothing new is silent', () => {
  assert.equal(due({ rows: [uses('whatsapp', 90)], walks: [walk('whatsapp', ids('whatsapp', '11-13'), ago(60))] }), null)
})

test('one app at a time, and where strangers can reach them comes first', () => {
  assert.match(due({ rows: [uses('spotify', 9), uses('minecraft', 9), uses('snapchat', 9)] })!.source, /:snapchat:/)
})

test('reaching the maker’s minimum age is said once, and only with a birthday', () => {
  const rows = [uses('snapchat', 60)]
  const turned = { ...ella, date_of_birth: '2013-12-10' }
  const a = due({ child: turned, rows })!
  assert.match(a.source, /:snapchat:birthday:13$/)
  assert.match(a.title, /Ella is 13/)
  assert.doesNotMatch(due({ rows })!.source, /birthday/)
  assert.doesNotMatch(due({ child: turned, rows, said: [a.source] })?.source ?? '', /birthday/)
})

test('an app asked about is a question a week later, never a claim, and it goes stale', () => {
  const checks = (d: number) => [{ app_slug: 'discord', checked_at: ago(d) }]
  assert.equal(due({ checks: checks(2) }), null)
  assert.match(due({ checks: checks(9) })!.title, /^Does Ella have Discord now\?$/)
  assert.equal(due({ checks: checks(90) }), null)
})

test('not yet holds until the next age, then the question may come back', () => {
  const no: ChildAppRow = { app_slug: 'discord', answer: 'not_yet', age_band: '11-13', answered_at: ago(30) }
  assert.ok(notYetStillHolds(no, '11-13'))
  const checks = [{ app_slug: 'discord', checked_at: ago(20) }]
  assert.equal(unanswered(checks, [no], '11-13').length, 0)
  assert.equal(unanswered(checks, [no], '13-15').length, 1)
  assert.equal(due({ rows: [no], checks }), null)
})

test('no dashes, and no word that says we watched', () => {
  const said: string[] = []
  const seen: string[] = []
  for (const band of ['4-7', '8-10', '11-13', '13-15', '16+'] as const) {
    for (const app of APPS) {
      for (const name of ['Ella', null]) {
        const child = { ...ella, name, age_band: band }
        const key = walkKeyFor(app.slug)!
        for (const w of [null, walk(key, ids(key, band).slice(0, 1), null, 9), walk(key, ids(key, band).slice(1), ago(100))]) {
          const a = due({ child, rows: [uses(app.slug, 9, band)], walks: w ? [w] : [], said })
          if (a) seen.push(`${a.title} ${a.body} ${a.cta}`)
          const s = appStatus(uses(app.slug, 9, band), child, w, NOW)
          if (s) seen.push(`${s.note} ${s.cta}`)
        }
      }
    }
  }
  assert.ok(seen.length > 400)
  for (const t of seen) {
    assert.doesNotMatch(t, /[–—]| - /, t)
    assert.doesNotMatch(t, /detected|noticed|we saw|we can see|\.\./i, t)
  }
})
