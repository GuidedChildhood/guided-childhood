import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  PROMISE_WORDS, promiseKindFor, promiseBy, promiseDate, beforeTap, showsThreat, showsStatus, THREAT_LEAD, THREAT_STEPS,
  LITTLE_GO_NOW, SHOW_LABEL, statusWords, showStateOf, parentSteps, PARENT_ROUTES, showPush, showHref, reminderDue,
} from './show-grown-up'
import { PHOTO_ASK_FIRST, SITUATION_KEYS, isAlertKey, isSituationKey } from './ask-before-tap'
import { recordAskAlert, type AlertDb } from './ask-before-tap-alert'
import { getNotifications } from '../notifications/collect'

// The promise button. Held here: the words Justin approved, word for word; the
// child is never told more than we know; the promise never says more than a
// parent can keep; and the alert carries no reason and never falls off.

const read = (p: string) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8')
const flat = (s: string) => s.replace(/\s+/g, ' ')

test('every approved line is in the plan word for word', () => {
  const plan = flat(read('plans/2026-12-22-promise-button-plan.md'))
  const said = (s: string) => assert.ok(plan.includes(s), `not in the approved plan: ${s}`)
  said(PROMISE_WORDS.no_take)
  said(PROMISE_WORDS.no_cross)
  said(`${PROMISE_WORDS.no_cross} ${LITTLE_GO_NOW}`)
  said(SHOW_LABEL)
  said(`${THREAT_LEAD} ${THREAT_STEPS}`)
  const b = beforeTap('[name]')
  said(`${b.who} ${b.not} ${b.childline} ${b.danger}`)
  said(statusWords('saved', '[Name]'))
  said(statusWords('unopened', '[Name]'))
  said(statusWords('opened', '[Name]'))
  const steps = parentSteps('no_take')
  assert.equal(steps.length, 6)
  steps.forEach((s, i) => said(`${i + 1}. "${s}"`))
})

test('no dashes anywhere a family reads', () => {
  const all = [
    ...Object.values(PROMISE_WORDS), ...Object.values(beforeTap(null)), THREAT_LEAD, THREAT_STEPS,
    ...(['saved', 'unopened', 'opened'] as const).map(s => statusWords(s, null)), ...parentSteps('no_take'),
    ...Object.values(showPush('Sam')), ...Object.values(showPush(null, true)), promiseBy('Jo', '2026-12-22T12:00:00Z'),
  ]
  for (const t of all) assert.doesNotMatch(t, /[—–]| - /)
})

test('the promise fits the age, and 4 to 7 never hear about a phone', () => {
  assert.equal(promiseKindFor('foundation'), 'no_cross')
  for (const s of ['builder', 'explorer', 'shaper', 'independent']) assert.equal(promiseKindFor(s), 'no_take')
  assert.doesNotMatch(PROMISE_WORDS.no_cross, /phone/i)
  assert.doesNotMatch(PROMISE_WORDS.no_take, /never/i)
  assert.ok(!showsStatus('foundation') && showsStatus('builder'))
  assert.ok(!showsThreat('foundation') && !showsThreat('builder') && showsThreat('explorer') && showsThreat('independent'))
})

test('a parent who promised nothing, or only not to be cross, is never told they promised about the phone', () => {
  for (const p of [null, 'no_cross'] as const) {
    assert.equal(parentSteps(p).length, 5)
    assert.doesNotMatch(parentSteps(p).join(' '), /promised/)
  }
  // Safety comes before looking at anything, always.
  const s = parentSteps('no_take')
  assert.match(s[0], /Go to them now/)
  assert.ok(s.findIndex(x => /are you safe/.test(x)) < s.findIndex(x => /before you look/.test(x)))
})

test('no name we are unsure of: the words read properly without one', () => {
  assert.match(beforeTap(null).who, /signed in to your grown up's account/)
  assert.match(statusWords('opened', null), /^Your grown up's account has opened it/)
  assert.equal(promiseBy(null, '2026-12-22T12:00:00Z'), 'Your grown up made this promise on 22 December 2026')
  // UK time: half past eleven at night UTC in July is already tomorrow here.
  assert.equal(promiseDate('2026-07-01T23:30:00Z'), '2 July 2026')
})

test('the child is told only what we know', () => {
  const at = '2026-12-22T12:00:00Z'
  const plus = (m: number) => new Date(new Date(at).getTime() + m * 60_000)
  assert.equal(showStateOf(null, plus(0)), 'none')
  assert.equal(showStateOf({ created_at: at, seen_at: null }, plus(1)), 'saved')
  assert.equal(showStateOf({ created_at: at, seen_at: null }, plus(5)), 'unopened')
  assert.equal(showStateOf({ created_at: at, seen_at: at }, plus(1)), 'opened')
  assert.equal(showStateOf({ created_at: at, seen_at: null }, plus(24 * 60)), 'none')
  for (const s of ['saved', 'unopened', 'opened'] as const) assert.doesNotMatch(statusWords(s, 'Jo'), /help is coming|on their way|knows/i)
  assert.match(statusWords('unopened', 'Jo'), /0800 1111/)
})

test('the phone is told again at ten minutes, an hour and twelve hours, once each', () => {
  const at = '2026-12-22T12:00:00Z'
  const plus = (m: number) => new Date(new Date(at).getTime() + m * 60_000)
  assert.equal(reminderDue({ created_at: at, reminders: 0 }, plus(9)), null)
  assert.equal(reminderDue({ created_at: at, reminders: 0 }, plus(10)), 1)
  assert.equal(reminderDue({ created_at: at, reminders: 1 }, plus(59)), null)
  assert.equal(reminderDue({ created_at: at, reminders: 1 }, plus(60)), 2)
  assert.equal(reminderDue({ created_at: at, reminders: 2 }, plus(720)), 3)
  assert.equal(reminderDue({ created_at: at, reminders: 3 }, plus(5000)), null)
  // A job that was down for a day sends one, not three.
  assert.equal(reminderDue({ created_at: at, reminders: 0 }, plus(800)), 3)
})

// ── The alert ───────────────────────────────────────────────────────────────

test('show is an alert key and never one of the six the box can pick', () => {
  assert.equal(SITUATION_KEYS.length, 6)
  assert.ok(isAlertKey('show') && !isSituationKey('show') && isAlertKey('photo'))
  assert.ok(!isAlertKey('Show') && !isAlertKey('anything'))
})

test('the alert keeps no reason, and the push opens on what to do', async () => {
  const rows: Record<string, unknown>[] = []
  const pushes: { title: string; body: string; url: string; urgent: boolean }[] = []
  const db: AlertDb = {
    async linkFor() { return { user_id: 'u1', child_id: 'c1' } },
    async childName() { return 'Sam' },
    async recentAlert() { return false },
    async insertAlert(row) { rows.push(row); return { data: { id: 'a1' }, error: null } },
    async purgeOlderThan() { /* nothing */ },
  }
  const out = await recordAskAlert(db, async p => { pushes.push(p) }, { token: 'abcdef0123456789ab', situation: 'show', reason: 'keep me' })
  assert.equal(out.ok, true)
  assert.deepEqual(rows, [{ user_id: 'u1', child_id: 'c1', situation_key: 'show' }])
  assert.equal(pushes[0].url, showHref('a1'))
  assert.equal(pushes[0].urgent, true)
  assert.equal(pushes[0].title, 'Sam wants to show you something')
  assert.doesNotMatch(JSON.stringify(pushes), /keep me/)
})

// ── The parent's list ───────────────────────────────────────────────────────

/** A stand in for the client: every table is empty but the ones given, and the
 *  filters on the alerts table are applied, since that is what is under test. */
function feed(alerts: Record<string, unknown>[], ticks: Record<string, unknown>[] = []) {
  return {
    from(table: string) {
      let rows: Record<string, unknown>[] = table === 'ask_before_tap_alerts' ? [...alerts] : table === 'quest_ticks' ? ticks : table === 'children' ? [{ id: 'c1', name: 'Sam' }] : []
      const chain: Record<string, unknown> = {
        then: (ok: (v: unknown) => unknown) => Promise.resolve({ data: rows, error: null }).then(ok),
      }
      for (const m of ['select', 'not', 'gt', 'lte', 'lt', 'in', 'or', 'order', 'limit', 'maybeSingle']) chain[m] = () => chain
      const filter = (fn: (r: Record<string, unknown>) => boolean) => { if (table === 'ask_before_tap_alerts') rows = rows.filter(fn); return chain }
      chain.eq = (k: string, v: unknown) => filter(r => !(k in r) || r[k] === v)
      chain.is = (k: string, v: unknown) => filter(r => r[k] === v)
      chain.gte = (k: string, v: string) => filter(r => String(r[k]) >= v)
      return chain
    },
  } as unknown as Parameters<typeof getNotifications>[0]
}
const ago = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()

test('it stays on the parent list past 72 hours, leads everything, and is one card per child', async () => {
  const { items } = await getNotifications(feed([
    { id: 'n1', child_id: 'c1', situation_key: 'scam', via: 'tap', created_at: ago(1), seen_at: null },
    { id: 's2', child_id: 'c1', situation_key: 'show', via: 'tap', created_at: ago(200), seen_at: null },
    { id: 's1', child_id: 'c1', situation_key: 'show', via: 'tap', created_at: ago(201), seen_at: null },
  ], [{ id: 't1', quest_id: 'q', child_id: 'c1', tick_date: ago(0) }]), 'u1')
  assert.equal(items[0].id, 'show-s2')
  assert.equal(items[0].href, '/dashboard/show/s2')
  assert.equal(items.filter(i => i.id.startsWith('show-')).length, 1)
  assert.ok(items.some(i => i.id === 'tell-n1'))
})

test('once opened it leaves the list', async () => {
  const { items } = await getNotifications(feed([{ id: 's1', child_id: 'c1', situation_key: 'show', created_at: ago(1), seen_at: ago(0) }]), 'u1')
  assert.equal(items.length, 0)
})

// ── The rails in the files ──────────────────────────────────────────────────

test('a tap or a prefetch never tells the child it was opened: only the page on screen does', () => {
  assert.match(read('components/notifications/NotificationCard.tsx'), /startsWith\('show-'\)\) return/)
  const page = read('app/(dashboard)/dashboard/show/[id]/page.tsx')
  assert.doesNotMatch(page, /seen_at/)
  assert.match(page, /MarkShowOpened/)
  assert.match(read('components/notifications/MarkShowOpened.tsx'), /document\.hidden/)
})

test('the warning comes before the button, and the button is not pinned', () => {
  const ui = read('components/kid/KidShowGrownUp.tsx')
  assert.ok(ui.indexOf('data-show-before') < ui.indexOf('data-show-send'))
  assert.doesNotMatch(ui, /sticky|position: 'fixed'/)
  assert.doesNotMatch(ui, /<textarea|<input/)
})

test('no AI and no screenshot check on either side', () => {
  for (const f of ['lib/kid/show-grown-up.ts', 'components/kid/KidShowGrownUp.tsx', 'components/notifications/ShowSteps.tsx', 'app/(dashboard)/dashboard/show/[id]/page.tsx', 'app/api/cron/show-alerts/route.ts']) {
    assert.doesNotMatch(read(f), /anthropic|digi.model|digiPromptHref|digi\/image/i, f)
  }
})

test('the parent gets 999 and 111 first', () => {
  assert.deepEqual(PARENT_ROUTES.slice(0, 2).map(r => r.href), ['tel:999', 'tel:111'])
})

test('migration 442 takes the new key, holds no words, and closes the public door', () => {
  const sql = read('supabase/migrations/442_promise_button.sql').replace(/^--.*$/gm, '')
  for (const k of [...SITUATION_KEYS, 'show']) assert.ok(sql.includes(`'${k}'`), k)
  assert.deepEqual([...sql.matchAll(/(\w+) text\b/g)].map(m => m[1]), ['kind'])
  assert.match(sql, /enable row level security/)
  assert.match(sql, /revoke all on public\.show_promises from anon, authenticated/)
  assert.doesNotMatch(sql, /grant (insert|update|delete|all)[^;]*to (anon|authenticated)/)
})

test('the clear out runs on its own', () => {
  assert.match(read('vercel.json'), /\/api\/cron\/show-alerts/)
  assert.match(read('app/api/cron/show-alerts/route.ts'), /ask_before_tap_alerts'\)\.delete/)
})

test('before migration 442 nothing is offered: never a button that cannot send', () => {
  assert.match(read('app/k/[token]/check/page.tsx'), /show=\{ready \?/)
  assert.match(read('app/api/children/show-promise/route.ts'), /showReady\(admin\)\)\) return NextResponse\.json\(\{ offer: null/)
})

test('the photo line is the same in the older alert and on this screen', () => {
  assert.ok(parentSteps(null).includes(PHOTO_ASK_FIRST))
})

test('an alert from a child is never cut to a teaser', () => {
  const card = read('components/notifications/NotificationCard.tsx')
  assert.match(card, /whole=\{n\.kind === 'tell'\}/)
  assert.match(card, /const long = !whole && /)
})
