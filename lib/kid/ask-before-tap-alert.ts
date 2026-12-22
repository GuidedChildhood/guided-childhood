// The Tell my grown up tap, as one function with its database and push passed
// in, so the test drives it with fakes and the route stays a thin wrapper
// (app/api/kid/ask-before-tap/route.ts).
//
// What it keeps: the situation key and the time. That is the whole record.
// What it does: tells the parent by push (urgent, so it is not held back by the
// nudge cap) and leaves the row their bell and Home read for ALERT_SHOW_HOURS.
// What it never does: store anything the child wrote, or fail the child. The
// child's screen says the message is in their app only when the row landed;
// a push that does not arrive is still a row on the parent's Home.
import {
  isAlertKey, parentPush, ALERT_DEDUPE_MINUTES, ALERT_KEEP_DAYS, ALERT_SHOW_HOURS, type AlertKey,
} from '@/lib/kid/ask-before-tap'
import { SHOW_KEY, showHref, showPush } from '@/lib/kid/show-grown-up'
import { isAlertVia, type AlertVia } from '@/lib/kid/ask-box'

type Row = Record<string, unknown>
type Result<T> = { data: T | null; error: { message: string } | null }

/** The few Supabase calls this needs, so a fake can stand in. */
export interface AlertDb {
  linkFor(token: string): Promise<{ user_id: string; child_id: string } | null>
  childName(childId: string): Promise<string | null>
  recentAlert(childId: string, key: AlertKey, sinceIso: string): Promise<boolean>
  insertAlert(row: { user_id: string; child_id: string; situation_key: AlertKey; via?: AlertVia }): Promise<Result<Row>>
  purgeOlderThan(userId: string, beforeIso: string): Promise<void>
}

export type PushFn = (input: { userId: string; title: string; body: string; url: string; urgent: boolean; keepForSeconds: number }) => Promise<unknown>

export type AlertOutcome =
  | { ok: true; status: 200; told: true; repeat: boolean }
  | { ok: false; status: 400 | 404 | 500; error: string }

export const TOKEN_RE = /^[0-9a-f]{18}$/

export async function recordAskAlert(
  db: AlertDb,
  push: PushFn,
  body: unknown,
  now: Date = new Date(),
): Promise<AlertOutcome> {
  const b = (body ?? {}) as { token?: unknown; situation?: unknown; via?: unknown }
  const token = typeof b.token === 'string' ? b.token : ''
  if (!TOKEN_RE.test(token)) return { ok: false, status: 404, error: 'unknown link' }
  // Only the six fixed keys and 'show'. Anything else, including any free text,
  // is refused rather than stored.
  if (!isAlertKey(b.situation)) return { ok: false, status: 400, error: 'unknown situation' }
  const key = b.situation
  // G's Show my grown up (DiGi feature G) sends via 'box'; F's tile sends
  // nothing. Any other value is refused, and nothing else in the body is read,
  // so the words typed in the box have no field to arrive in.
  if (b.via !== undefined && !isAlertVia(b.via)) return { ok: false, status: 400, error: 'unknown source' }
  const via: AlertVia = b.via === 'box' ? 'box' : 'tap'

  const link = await db.linkFor(token)
  if (!link) return { ok: false, status: 404, error: 'unknown link' }

  // A worried child taps twice. One alert per situation per child in the
  // window, and the second tap still hears that the message is in their grown up's app.
  const since = new Date(now.getTime() - ALERT_DEDUPE_MINUTES * 60_000).toISOString()
  if (await db.recentAlert(link.child_id, key, since)) {
    return { ok: true, status: 200, told: true, repeat: true }
  }

  // via is only written for the box, so F's tap keeps working on a database
  // that has not had migration 414.
  const { data: saved, error } = await db.insertAlert({ user_id: link.user_id, child_id: link.child_id, situation_key: key, ...(via === 'box' ? { via } : {}) })
  if (error) return { ok: false, status: 500, error: 'could not save' }

  const name = await db.childName(link.child_id).catch(() => null)
  const msg = key === SHOW_KEY ? showPush(name) : parentPush(key, name, via)
  // "I need to show you something" opens straight on what to do and say.
  const url = key === SHOW_KEY && typeof saved?.id === 'string' ? showHref(saved.id) : '/dashboard/notifications'
  try {
    await push({ userId: link.user_id, title: msg.title, body: msg.body, url, urgent: true, keepForSeconds: ALERT_SHOW_HOURS * 3600 })
  } catch { /* the row on Home is the record; a push is best effort */ }

  // Housekeeping, never in the child's way.
  const cutoff = new Date(now.getTime() - ALERT_KEEP_DAYS * 86_400_000).toISOString()
  await db.purgeOlderThan(link.user_id, cutoff).catch(() => undefined)

  return { ok: true, status: 200, told: true, repeat: false }
}
