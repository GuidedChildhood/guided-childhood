import { createHmac, timingSafeEqual } from 'crypto'
import { APP_ORIGIN } from '@/lib/config/site'

// "HOW DID IT GO?", ANSWERED FROM THE EMAIL (22 December 2026).
//
// Every real family who joined did their work on day nought and almost none
// opened the app on day one. So the next question goes to them: one email the
// morning after the first evening, about the one worry they named, with five
// faces. A tap saves their second score with no sign in, which is the before
// and after the four free days promise.
//
// The link is signed for one parent, one worry and one day. It can only add a
// score to that worry, and it stops working after LINK_DAYS.

export const LINK_DAYS = 10
export const HOW_KEY = 'day1-how'
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export type HowLink = { u: string; c: string; d: string; k: string }

export function howToken(userId: string, concernId: string, day: string): string {
  return createHmac('sha256', process.env.CRON_SECRET ?? 'dev')
    .update(`how:${userId}:${concernId}:${day}`).digest('hex').slice(0, 32)
}

export function howLinkValid(p: { u?: unknown; c?: unknown; d?: unknown; k?: unknown } | null | undefined, now = Date.now()): p is HowLink {
  if (!p || typeof p.u !== 'string' || typeof p.c !== 'string' || typeof p.d !== 'string' || typeof p.k !== 'string') return false
  if (!UUID.test(p.u) || !UUID.test(p.c) || !/^\d{4}-\d{2}-\d{2}$/.test(p.d) || p.k.length !== 32) return false
  const age = (now - Date.parse(`${p.d}T00:00:00Z`)) / 86400000
  if (!(age >= -1 && age <= LINK_DAYS)) return false
  const want = Buffer.from(howToken(p.u, p.c, p.d)), got = Buffer.from(p.k)
  return want.length === got.length && timingSafeEqual(want, got)
}

/** `band` is the face tapped in the email, 1 really tough to 5 going great. */
export function howUrl(userId: string, concernId: string, day: string, band?: number): string {
  const q = new URLSearchParams({ u: userId, c: concernId, d: day, k: howToken(userId, concernId, day) })
  if (band) q.set('b', String(band))
  return `${APP_ORIGIN}/how-did-it-go?${q}`
}

const ukDay = (t: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(t)

/**
 * Due once an evening has passed since they joined: a new London date, and at
 * least ten hours, so a parent who joins at midnight is not asked at eight how
 * it went. Not after the third day, when "did it go any better" is stale.
 */
export function howDue(createdAt: string, now = Date.now()): boolean {
  const at = Date.parse(createdAt)
  if (!Number.isFinite(at)) return false
  const hours = (now - at) / 3600000
  return hours >= 10 && hours <= 72 && ukDay(at) !== ukDay(now)
}
