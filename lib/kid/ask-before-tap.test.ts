import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  SITUATION_KEYS, STAGE_SLUGS, PHOTO_RULE_KEYS, PARENT_DIGI_LINE, PARENT_LINE,
  needsPhotoRule, missingPhotoRule, answerText, stepsWithRule, helpLinesFor, parentPush,
  isSituationKey, type SituationKey,
} from './ask-before-tap'
import { recordAskAlert, type AlertDb } from './ask-before-tap-alert'
import { inferIncident } from '../digi/incident'
import { UK_ROUTES } from '../digi/uk-routes'

// "Ask before you tap" (DiGi feature F). Three things are held here: the
// alert keeps only the key and the time and reaches the parent, every stage
// has a reviewed answer for all six situations, and the photo rule holds on
// every photo, stranger and mean answer.

const DASH = /[—–]| - /

// ── The seeded answers, read from the migration itself ─────────────────────
type Seed = { stage: string; key: string; label: string; headline: string; steps: string[]; tell_hint: string }
function seeds(): Seed[] {
  const sql = readFileSync(new URL('../../supabase/migrations/412_ask_before_you_tap.sql', import.meta.url), 'utf8')
  const re = /select '([a-z]+)', '([a-z]+)', '((?:[^']|'')*)', '(?:[^']|'')*',\s*'((?:[^']|'')*)',\s*'((?:[^']|'')*)'::jsonb,\s*'((?:[^']|'')*)', \d+/g
  const un = (s: string) => s.replace(/''/g, "'")
  return [...sql.matchAll(re)].map(m => ({
    stage: m[1], key: m[2], label: un(m[3]), headline: un(m[4]), steps: JSON.parse(un(m[5])) as string[], tell_hint: un(m[6]),
  }))
}

test('every stage has a reviewed answer for each of the six situations, and no more', () => {
  const all = seeds()
  assert.equal(all.length, STAGE_SLUGS.length * SITUATION_KEYS.length)
  for (const stage of STAGE_SLUGS) {
    const keys = all.filter(s => s.stage === stage).map(s => s.key).sort()
    assert.deepEqual(keys, [...SITUATION_KEYS].sort(), `${stage} is missing a situation`)
  }
})

test('the answers are pitched by age: shortest for the youngest, never a wall of text', () => {
  const all = seeds()
  const words = (s: Seed) => answerText(s).split(/\s+/).length
  for (const s of all) {
    assert.ok(s.steps.length >= 3 && s.steps.length <= 5, `${s.stage}/${s.key} has ${s.steps.length} steps`)
    assert.ok(words(s) <= 90, `${s.stage}/${s.key} is ${words(s)} words`)
    if (s.stage === 'foundation') {
      for (const step of s.steps) assert.ok(step.split(/\s+/).length <= 14, `foundation step too long: ${step}`)
    }
  }
  const avg = (st: string) => { const r = all.filter(s => s.stage === st); return r.reduce((n, s) => n + words(s), 0) / r.length }
  assert.ok(avg('foundation') < avg('explorer'), 'Foundation should be shorter than Explorer')
})

test('no dashes, no shame, no scare, and never a flat allow or deny', () => {
  for (const s of seeds()) {
    const t = [s.label, answerText(s), s.tell_hint].join(' ')
    assert.ok(!DASH.test(t), `${s.stage}/${s.key} has a dash`)
    assert.ok(!/should have known|your fault for|stupid|naughty|you will be punished|banned/i.test(t), `${s.stage}/${s.key} shames`)
    assert.ok(!/\b(you can download it|you cannot have it|not allowed|it is fine to)\b/i.test(t), `${s.stage}/${s.key} allows or denies`)
  }
})

test('THE PHOTO RULE: every photo, stranger and mean answer at every stage says all five lines', () => {
  assert.deepEqual([...PHOTO_RULE_KEYS].sort(), ['mean', 'photo', 'stranger'])
  for (const s of seeds().filter(x => needsPhotoRule(x.key as SituationKey))) {
    assert.deepEqual(missingPhotoRule(answerText(s)), [], `${s.stage}/${s.key} breaks the photo rule`)
    assert.match(s.steps[0], /^You are not in trouble/, `${s.stage}/${s.key} must open with "You are not in trouble"`)
  }
})

test('THE PHOTO RULE: a row that loses a line gets it back from code, first', () => {
  const broken = { situation_key: 'photo', headline: 'Thanks for asking.', steps: ['Stop replying.', 'Tell a grown up now.'] }
  const shown = stepsWithRule(broken)
  assert.equal(shown[0], 'You are not in trouble.')
  assert.deepEqual(missingPhotoRule(shown.join(' ')), [])
  // A situation outside the rule is shown exactly as written.
  const scam = { situation_key: 'scam', headline: 'Good thinking.', steps: ['Do not tap it.'] }
  assert.deepEqual(stepsWithRule(scam), ['Do not tap it.'])
})

test('THE PHOTO RULE: Childline on every photo answer, Report Remove from Explorer up and never below', () => {
  for (const stage of STAGE_SLUGS) {
    for (const key of PHOTO_RULE_KEYS) {
      const lines = helpLinesFor(key, stage)
      const cl = lines.find(l => l.key === 'childline')
      assert.ok(cl, `${stage}/${key} has no Childline`)
      assert.equal(cl!.href, 'tel:08001111')
      assert.equal(cl!.label, '0800 1111')
    }
    const rr = helpLinesFor('photo', stage).find(l => l.key === 'reportRemove')
    if (stage === 'foundation' || stage === 'builder') assert.equal(rr, undefined, `${stage} should not show Report Remove`)
    else {
      assert.ok(rr, `${stage} is missing Report Remove`)
      assert.equal(rr!.href, UK_ROUTES.reportRemove.href)
      assert.equal(rr!.href, 'https://www.childline.org.uk/remove')
    }
  }
  for (const l of helpLinesFor('photo', 'shaper')) assert.ok(!DASH.test(l.line))
})

// ── The parent's side ───────────────────────────────────────────────────────

test('the parent line names the situation, never anything the child wrote', () => {
  for (const k of SITUATION_KEYS) {
    const p = parentPush(k, 'Mia')
    assert.equal(p.title, 'Mia tapped Tell my grown up')
    assert.ok(p.body.startsWith(PARENT_LINE[k]))
    assert.ok(!DASH.test(p.title + p.body))
  }
  assert.equal(parentPush('photo', null).title, 'Your child tapped Tell my grown up')
})

test('the photo and stranger lines open the Something happened playbook on the parent side', () => {
  assert.equal(inferIncident(PARENT_DIGI_LINE.photo), 'photos')
  assert.equal(inferIncident(PARENT_DIGI_LINE.stranger), 'stranger')
  assert.equal(inferIncident(PARENT_DIGI_LINE.mean), 'bullying')
  // The parent chat only opens a playbook from typed words when its
  // safeguarding words also fire (lib/digi/safety.ts SAFEGUARDING_TERMS).
  assert.ok(PARENT_DIGI_LINE.photo.toLowerCase().includes('asked for a photo'))
  assert.ok(PARENT_DIGI_LINE.stranger.toLowerCase().includes('stranger online'))
})

// ── The alert ───────────────────────────────────────────────────────────────

function fakeDb(opts: { recent?: boolean; insertError?: boolean } = {}) {
  const inserted: Record<string, unknown>[] = []
  const purged: string[] = []
  const db: AlertDb = {
    async linkFor(token) { return token === 'abcdef0123456789ab' ? { user_id: 'u1', child_id: 'c1' } : null },
    async childName() { return 'Sam' },
    async recentAlert() { return !!opts.recent },
    async insertAlert(row) {
      if (opts.insertError) return { data: null, error: { message: 'boom' } }
      inserted.push(row); return { data: { id: 'a1' }, error: null }
    },
    async purgeOlderThan(_u, before) { purged.push(before) },
  }
  return { db, inserted, purged }
}

test('the alert keeps only the child, the family and the situation key, and pushes the parent', async () => {
  const { db, inserted, purged } = fakeDb()
  const pushes: { userId: string; title: string; body: string; url: string; urgent: boolean }[] = []
  const out = await recordAskAlert(db, async p => { pushes.push(p) }, { token: 'abcdef0123456789ab', situation: 'photo', text: 'please keep me' }, new Date('2026-11-30T20:00:00Z'))
  assert.deepEqual(out, { ok: true, status: 200, told: true, repeat: false })
  assert.equal(inserted.length, 1)
  assert.deepEqual(Object.keys(inserted[0]).sort(), ['child_id', 'situation_key', 'user_id'])
  assert.deepEqual(inserted[0], { user_id: 'u1', child_id: 'c1', situation_key: 'photo' })
  assert.equal(pushes.length, 1)
  assert.equal(pushes[0].userId, 'u1')
  assert.equal(pushes[0].urgent, true)
  assert.equal(pushes[0].title, 'Sam tapped Tell my grown up')
  assert.ok(!pushes[0].body.includes('please keep me'))
  assert.equal(purged[0], '2026-09-01T20:00:00.000Z')
})

test('the alert refuses anything that is not one of the six keys, and an unknown link', async () => {
  const { db, inserted } = fakeDb()
  const push = async () => undefined
  assert.equal((await recordAskAlert(db, push, { token: 'abcdef0123456789ab', situation: 'help me please' })).status, 400)
  assert.equal((await recordAskAlert(db, push, { token: 'abcdef0123456789ab' })).status, 400)
  assert.equal((await recordAskAlert(db, push, { token: 'nope', situation: 'scam' })).status, 404)
  assert.equal((await recordAskAlert(db, push, { token: 'ffffffffffffffffff', situation: 'scam' })).status, 404)
  assert.equal((await recordAskAlert(db, push, null)).status, 404)
  assert.equal(inserted.length, 0)
  assert.ok(!isSituationKey('Photo') && isSituationKey('photo'))
})

test('a second tap inside the window still says told, and sends no second alert', async () => {
  const { db, inserted } = fakeDb({ recent: true })
  let pushed = 0
  const out = await recordAskAlert(db, async () => { pushed++ }, { token: 'abcdef0123456789ab', situation: 'mean' })
  assert.deepEqual(out, { ok: true, status: 200, told: true, repeat: true })
  assert.equal(inserted.length, 0)
  assert.equal(pushed, 0)
})

test('a failed save is an error, never a false "your grown up knows"; a failed push is not', async () => {
  const bad = fakeDb({ insertError: true })
  const out = await recordAskAlert(bad.db, async () => undefined, { token: 'abcdef0123456789ab', situation: 'stranger' })
  assert.equal(out.ok, false)
  assert.equal(out.status, 500)
  const ok = fakeDb()
  const out2 = await recordAskAlert(ok.db, async () => { throw new Error('push down') }, { token: 'abcdef0123456789ab', situation: 'stranger' })
  assert.equal(out2.ok, true)
  assert.equal(ok.inserted.length, 1)
})
