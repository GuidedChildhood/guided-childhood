import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  PLATFORMS, stepsFor, walkSummary, finishStatus, agreementLine, recheckDue,
  inferSetupAsk, setupBlock, followupForWalk, offerForNewDevice, setupHref, longDate,
} from './walk'
import { MAJOR_UPDATES } from './verified'
import { appBySlug } from '../app-safety/apps'
import type { AgeBand } from '../content/stages'

const BANDS: AgeBand[] = ['4-7', '8-10', '11-13', '13-15', '16+']
const DASH = /[—–]|\s-\s/

test('every step carries the maker\'s own help page and the day it was read', () => {
  for (const p of PLATFORMS) {
    assert.ok(p.steps.length >= 2, p.key)
    for (const s of p.steps) {
      const url = new URL(s.sourceUrl)
      assert.equal(url.protocol, 'https:', `${p.key}/${s.id}`)
      assert.ok(p.sourceHosts.includes(url.host), `${p.key}/${s.id} source ${url.host} is not the maker's site`)
      assert.match(s.checked, /^2026-\d\d-\d\d$/, `${p.key}/${s.id}`)
      assert.ok(s.path.length >= 1, `${p.key}/${s.id} has no menu path`)
    }
  }
})

test('step ids are unique, because progress rows store them', () => {
  const ids = PLATFORMS.flatMap(p => p.steps.map(s => s.id))
  assert.equal(new Set(ids).size, ids.length)
})

test('no dashes in anything a parent reads', () => {
  for (const p of PLATFORMS) {
    for (const text of [p.name, p.youNeed, p.limits, ...p.steps.flatMap(s => [s.title, s.detail, ...s.path, ...Object.values(s.byBand ?? {})])]) {
      assert.doesNotMatch(text, DASH, `${p.key}: ${text}`)
    }
  }
})

test('walks built on the app safety guide never name a menu the guide does not', () => {
  for (const p of PLATFORMS.filter(x => x.fromGuide)) {
    const slugs = p.key === 'youtube' ? ['youtube', 'youtube-kids'] : [p.fromGuide!]
    const text = slugs.map(slug => {
      const app = appBySlug(slug)!
      return [...app.setupSteps.steps, ...app.controls.map(c => `${c.name} ${c.what}`)].join(' ')
    }).join(' ').toLowerCase().replace(/[’]/g, "'")
    for (const s of p.steps) {
      for (const label of s.path) assert.ok(text.includes(label.toLowerCase()), `${p.key}/${s.id}: "${label}" is not in the guide`)
      // The entry's own day, or later when a step was read again on its own.
      assert.ok(slugs.some(slug => s.checked >= appBySlug(slug)!.checked), `${p.key}/${s.id} check date`)
    }
  }
})

test('every band gets a walk with a first step, and the stepped pathway differs by age', () => {
  for (const p of PLATFORMS) {
    const variants = p.variants?.map(v => v.key) ?? [null]
    for (const v of variants) {
      for (const band of BANDS) {
        const steps = stepsFor(p, band, v)
        // TikTok and Snapchat set 13; the walk page says the age rule instead.
        if (['tiktok', 'snapchat'].includes(p.key) && ['4-7', '8-10'].includes(band)) continue
        assert.ok(steps.length >= 1, `${p.key} ${v ?? ''} ${band}`)
        assert.ok(steps[0].first, `${p.key} ${v ?? ''} ${band} should open on the linking step, got ${steps[0].id}`)
      }
    }
  }
  const ios6 = stepsFor(PLATFORMS.find(p => p.key === 'iphone')!, '4-7').map(s => s.id)
  const ios16 = stepsFor(PLATFORMS.find(p => p.key === 'iphone')!, '16+').map(s => s.id)
  assert.ok(ios6.includes('ios_manage_contacts') && !ios16.includes('ios_manage_contacts'))
})

test('the summary counts done and not for us yet, and a walk of only skips is agreed, never done', () => {
  const steps = stepsFor(PLATFORMS.find(p => p.key === 'android')!, '8-10')
  assert.equal(walkSummary(steps, null).next, 0)
  const half = walkSummary(steps, { steps_done: [steps[0].id], steps_skipped: [steps[1].id], finished_at: null })
  assert.equal(half.next, 2)
  assert.equal(half.finished, false)
  assert.equal(finishStatus(half), null)
  const all = walkSummary(steps, { steps_done: [steps[0].id], steps_skipped: steps.slice(1).map(s => s.id), finished_at: null })
  assert.equal(finishStatus(all), 'done')
  const skips = walkSummary(steps, { steps_done: [], steps_skipped: steps.map(s => s.id), finished_at: null })
  assert.equal(finishStatus(skips), 'agreed')
})

test('the agreement is quoted in the family\'s own words, or not at all', () => {
  assert.equal(agreementLine('bedtime', { bedroom_rule_time: '8pm' }), 'Screens off by 8pm')
  assert.equal(agreementLine('bedtime', { bedroom_rule_time: '' }), null)
  assert.equal(agreementLine('spending', { extra_agreements: 'We play together on Saturdays. No buying Robux without asking.' }), 'No buying Robux without asking.')
  assert.equal(agreementLine('contact', { extra_agreements: 'Homework first.' }), null)
  assert.equal(agreementLine(undefined, { bedroom_rule_time: '8pm' }), null)
})

test('a recheck is offered only after a listed big update shipped', () => {
  assert.ok(MAJOR_UPDATES.every(u => u.sourceUrl.startsWith('https://')))
  assert.equal(recheckDue('iphone', '2026-08-01T10:00:00Z', new Date('2026-11-30'))?.name, 'iOS 27')
  assert.equal(recheckDue('iphone', '2026-10-01T10:00:00Z', new Date('2026-11-30')), null)
  assert.equal(recheckDue('iphone', null), null)
  assert.equal(recheckDue('switch', '2020-01-01T00:00:00Z', new Date('2026-11-30')), null)
})

test('DiGi spots a set up ask and gets only verified paths with the walk link', () => {
  assert.equal(inferSetupAsk('How do I set up parental controls on her iPad?')?.key, 'iphone')
  assert.equal(inferSetupAsk('can you help me set up family link')?.key, 'android')
  assert.equal(inferSetupAsk('How do I turn on Family Pairing on TikTok')?.key, 'tiktok')
  assert.equal(inferSetupAsk('He was on the iPad for three hours'), null)
  for (const p of PLATFORMS) {
    const href = setupHref(p.key, { child: 'c1' })
    const b = setupBlock(p, '8-10', href)
    assert.ok(b.includes(`(${href})`), p.key)
    assert.match(b, /never add a setting or a menu that is not listed/, p.key)
    assert.doesNotMatch(b, /[—–]/, p.key)
  }
})

test('the check back and the new device offer read warmly and point at the walk', () => {
  const p = PLATFORMS.find(x => x.key === 'switch') ?? PLATFORMS[0]
  const f = followupForWalk({ platform: p, deviceLabel: 'Ella\'s Switch', childName: 'Ella' })
  assert.equal(f.days, 21)
  assert.match(f.question, /Ella/)
  const o = offerForNewDevice({ platform: p, deviceLabel: 'Ella\'s Switch', deviceId: 'd1', childId: 'c1' })
  assert.equal(o.href, `/dashboard/devices/setup/${p.key}?device=d1&child=c1`)
  assert.equal(o.source, 'setup_walk:d1')
  assert.doesNotMatch(o.title + o.body + f.question, DASH)
  assert.equal(longDate('2026-11-30'), '30 November 2026')
})

test('the client side list of walks matches the catalogue', async () => {
  const { WALK_KEYS } = await import('./keys')
  assert.deepEqual([...WALK_KEYS].sort(), PLATFORMS.map(p => p.key).sort())
})
