// The welcome the moment setup finishes (2 January 2027): sent once, honest
// when refused, given back when it fails, and never a second email in a minute.
// Run: npm run welcome-now-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import type { SupabaseClient } from '@supabase/supabase-js'
import { householdNames, sendWelcomeNow, welcomeExtras, worriesFromAnswers } from './welcome-now'
import { welcomeEmail, worryInSentence } from './templates'
import { LABEL } from '../concerns/worry-map'

const NOW = Date.UTC(2027, 0, 2, 12)
const ago = (hours: number) => new Date(NOW - hours * 3600000).toISOString()
const USER = { id: 'u1', email: 'Parent@Example.com' }
type Row = Record<string, unknown>

function world(over: { profile?: Row; words?: string; concerns?: Row[]; refuse?: string; kids?: Row[] } = {}) {
  const tables: Record<string, Row[]> = {
    profiles: [{ id: 'u1', full_name: 'Sam', email: USER.email, email_opt_out: false, created_at: ago(0.1), trial_ends_at: ago(-96), subscription_status: 'free', open_access_until: null, onboarding_answers: { challenges: ['endless_youtube'] }, ...over.profile }],
    lead_email_log: over.words ? [{ email: 'parent@example.com', email_key: 'starter-words', sent_at: over.words }] : [],
    children: over.kids ?? [{ parent_id: 'u1', name: 'Teo', age_band: '11-13' }],
    concerns: (over.concerns ?? []).map(c => ({ user_id: 'u1', ...c })),
    scripts: [
      { id: 's6', sort_order: 6, title: 'Asking to watch YouTube unsupervised', situation: '', category: '', stage_id: 'builder', say_this: 'Can we keep it in the living room?', starter_set: true },
      { id: 's9', sort_order: 9, title: 'Devices and sleep', situation: '', category: '', stage_id: 'builder', say_this: 'The phone sleeps downstairs.', starter_set: true },
    ],
    email_log: [],
  }
  const db = {
    from(name: string) {
      let wipe = false
      const tests: ((r: Row) => boolean)[] = []
      const hit = () => tables[name].filter(r => tests.every(t => t(r)))
      const q = {
        select: () => q, order: () => q,
        eq(k: string, v: unknown) { tests.push(r => r[k] === v); return q },
        maybeSingle: async () => ({ data: hit()[0] ?? null, error: null }),
        delete() { wipe = true; return q },
        insert: async (row: Row) => {
          if (over.refuse) return { error: { code: over.refuse } }
          if (tables[name].some(r => r.user_id === row.user_id && r.email_key === row.email_key)) return { error: { code: '23505' } }
          tables[name].push(row)
          return { error: null }
        },
        then(done: (v: unknown) => void) {
          const found = hit()
          if (wipe) tables[name] = tables[name].filter(r => !found.includes(r))
          done({ data: found, error: null })
        },
      }
      return q
    },
  } as unknown as SupabaseClient
  const mail: { to: string; subject: string; html: string; kind: string; key: string }[] = []
  const go = (result: { ok: boolean; error?: string } | 'throw' = { ok: true }) => sendWelcomeNow(db, USER, {
    now: NOW, unsubscribe: 'https://example.com/stop',
    send: async m => { mail.push(m); if (result === 'throw') throw new Error('down'); return result },
  })
  return { go, mail, log: () => tables.email_log }
}

test('a new parent gets one welcome, with the words for their own worry, and only one', async () => {
  const w = world()
  assert.deepEqual(await w.go(), { ok: true, sent: true })
  assert.deepEqual(await w.go(), { ok: true, skipped: 'already_sent' })
  assert.equal(w.mail.length, 1)
  assert.equal(w.mail[0].kind, 'trial')
  assert.equal(w.mail[0].subject, 'Welcome. First up: endless YouTube')
  assert.match(w.mail[0].html, /living room/)
  assert.match(w.mail[0].html, /Your free days run until Wednesday 6 January\./)
  // The row the 08:00 run reads before it sends its own copy.
  assert.deepEqual(w.log(), [{ user_id: 'u1', email_key: 'welcome' }])
})

test('a refused claim is an error, never "already sent", and nothing goes out', async () => {
  const w = world({ refuse: '42501' })
  assert.deepEqual(await w.go(), { ok: false, error: 'claim refused: 42501' })
  assert.equal(w.mail.length, 0)
})

test('a failed send gives the row back, so the morning run sends it', async () => {
  for (const how of [{ ok: false, error: 'resend down' }, 'throw'] as const) {
    const w = world()
    assert.equal((await w.go(how)).ok, false)
    assert.equal(w.log().length, 0)
  }
})

test('a parent just sent their words waits for the morning, and claims nothing', async () => {
  const w = world({ words: ago(0.05) })
  assert.deepEqual(await w.go(), { ok: true, skipped: 'words_just_sent' })
  assert.equal(w.mail.length + w.log().length, 0)
  const older = world({ words: ago(30) })
  assert.deepEqual(await older.go(), { ok: true, sent: true })
})

test('opted out and older accounts get nothing', async () => {
  for (const [profile, skipped] of [[{ email_opt_out: true }, 'opted_out'], [{ created_at: ago(24 * 3) }, 'not_new']] as const) {
    const w = world({ profile })
    assert.deepEqual(await w.go(), { ok: true, skipped })
    assert.equal(w.mail.length + w.log().length, 0)
  }
})

test('saved worries win over the sign up answers, and no worry still says hello', async () => {
  const saved = world({ concerns: [{ slug: 'bedtime-screens', label: 'Bedtime screens', status: 'open' }] })
  await saved.go()
  assert.match(saved.mail[0].html, /sleeps downstairs/)
  const none = world({ profile: { onboarding_answers: null, full_name: null }, kids: [] })
  assert.deepEqual(await none.go(), { ok: true, sent: true })
  assert.match(none.mail[0].html, /your child/)
})

test('the answers become the same worries the app saves', () => {
  assert.deepEqual(worriesFromAnswers({ challenge: 'asking_for_phone', challenges: ['endless_youtube', 'endless_youtube', 'toString', 'something_else'] }).map(w => w.slug), ['endless-youtube'])
  assert.deepEqual(worriesFromAnswers({ challenge: 'endless_youtube' }).map(w => w.slug), ['endless-youtube'])
  assert.deepEqual(worriesFromAnswers(null), [])
  assert.equal(householdNames(['Teo', null, 'Olgie', 'Your child', 'Alma']), 'Teo, Olgie and Alma')
})

test('the route writes with the service role, never the parent sign in', () => {
  const route = readFileSync(new URL('../../app/api/email/welcome/route.ts', import.meta.url), 'utf8')
  assert.match(route, /sendWelcomeNow\(createAdminClient\(\), \{ id: user\.id/)
})

test('the welcome says "already had" only for the same worry, and the free days only with no plan', () => {
  const answers = { challenges: ['game_chat', 'getting_round'] }
  const script = (slug: string, near = true) => ({ slug, near, worry: '', title: '', sayThis: '', sortOrder: 1 })
  assert.equal(welcomeExtras({ onboarding_answers: answers }, script('game-chat'), true, NOW).hadTheWords, true)
  for (const [s, sent] of [[script('getting-round-rules'), true], [script('game-chat', false), true], [script('game-chat'), false], [null, true]] as const) {
    assert.equal(welcomeExtras({ onboarding_answers: answers }, s, sent, NOW).hadTheWords, false)
  }
  const free = { trial_ends_at: ago(-96), subscription_status: 'free' }
  assert.equal(welcomeExtras(free, null, false, NOW).freeUntil, 'Wednesday 6 January')
  for (const p of [{ ...free, plan_choice: 'founder' }, { ...free, subscription_status: 'active' }, { ...free, trial_ends_at: ago(1) }]) {
    assert.equal(welcomeExtras(p, null, false, NOW).freeUntil, null)
  }
})

test('every welcome: one button, short, no promise of a safe child, no dashes, a subject that fits', () => {
  const worries = [null, ...Object.values(LABEL), 'my daughter keeps asking for things she has seen other children doing']
  for (const label of worries) for (const hadTheWords of [false, true]) for (const parentName of ['Sam', null]) {
    const mail = welcomeEmail({
      parentName, childName: 'Teo', unsubscribe: 'https://example.com/stop', hadTheWords, freeUntil: 'Wednesday 6 January',
      worry: label ? { worry: label, title: 'A script', sayThis: 'Phones charge in the kitchen. You have [their thing tomorrow].', sortOrder: 6 } : null,
    })
    assert.ok(mail.subject.length <= 50, mail.subject)
    assert.equal((mail.html.match(/<a /g) ?? []).length, 2, 'one button and the stop link')
    const text = mail.html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, "'").replace(/\s+/g, ' ')
    assert.ok(text.split(' ').length <= 230, `${text.split(' ').length} words`)
    assert.doesNotMatch(text + mail.subject, /safe online|[\u2013\u2014]| - /)
  }
  assert.equal(worryInSentence('Endless YouTube'), 'endless YouTube')
  assert.equal(worryInSentence('AI chatbots'), 'AI chatbots')
  assert.equal(worryInSentence('They get round the rules'), 'getting round the rules')
})
