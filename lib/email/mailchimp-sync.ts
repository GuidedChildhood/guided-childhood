import { dataCentre, memberHash } from '@/lib/email/mailchimp-schools'

// ONE PERSON, ONE SENDER (22 December 2026).
//
// Mailchimp holds the schools, the old Social Billboard list and the parents
// who joined it. Resend writes to anyone who did the stage check or has an
// account. Neither knew about the other, so a parent could join here and keep
// getting a Mailchimp campaign asking them to join, and a stop in one left the
// other sending. Every night this:
//
//   1. puts the tag GC Member on any Mailchimp contact who is now ours, so
//      every parent campaign can leave them out;
//   2. passes our stops to Mailchimp;
//   3. passes Mailchimp's stops to us, unless the person joined us after it.
//
// IT NEVER ADDS ANYONE TO MAILCHIMP. Members are found by the md5 of their
// address, so a parent Mailchimp has never heard of is a 404 and stays unknown
// to it, and no address leaves in these calls.

export const MEMBER_TAG = 'GC Member'

export type SyncConfig = { base: string; headers: Record<string, string> }

/** Null until the same two settings the school funnel uses are saved. */
export function syncConfig(env: Record<string, string | undefined> = process.env): SyncConfig | null {
  const key = (env.MAILCHIMP_API_KEY ?? '').trim()
  const list = (env.MAILCHIMP_SCHOOLS_AUDIENCE_ID ?? '').trim()
  const dc = key ? dataCentre(key) : null
  if (!key || !list || !dc) return null
  return {
    base: `https://${dc}.api.mailchimp.com/3.0/lists/${encodeURIComponent(list)}`,
    headers: { Authorization: `Basic ${Buffer.from(`anystring:${key}`).toString('base64')}`, 'Content-Type': 'application/json' },
  }
}

export type SyncStep = 'done' | 'unknown' | 'error'

export async function tagMember(c: SyncConfig, email: string, get: typeof fetch = fetch): Promise<SyncStep> {
  const res = await get(`${c.base}/members/${memberHash(email)}/tags`, {
    method: 'POST', headers: c.headers, body: JSON.stringify({ tags: [{ name: MEMBER_TAG, status: 'active' }] }),
  }).catch(() => null)
  return !res ? 'error' : res.status === 404 ? 'unknown' : res.ok ? 'done' : 'error'
}

/** Only ever moves a subscribed contact to unsubscribed. Never the other way. */
export async function stopMember(c: SyncConfig, email: string, get: typeof fetch = fetch): Promise<SyncStep> {
  const url = `${c.base}/members/${memberHash(email)}`
  const now = await get(`${url}?fields=status`, { headers: c.headers }).catch(() => null)
  if (!now) return 'error'
  if (now.status === 404) return 'unknown'
  if (!now.ok) return 'error'
  const { status } = await now.json().catch(() => ({ status: '' })) as { status?: string }
  if (status !== 'subscribed') return 'unknown'
  const res = await get(url, { method: 'PATCH', headers: c.headers, body: JSON.stringify({ status: 'unsubscribed' }) }).catch(() => null)
  return res?.ok ? 'done' : 'error'
}

export type Stop = { email: string; at: string }

export async function recentStops(c: SyncConfig, sinceIso: string, get: typeof fetch = fetch): Promise<Stop[] | null> {
  const q = new URLSearchParams({ status: 'unsubscribed', since_last_changed: sinceIso, count: '500', fields: 'members.email_address,members.last_changed' })
  const res = await get(`${c.base}/members?${q}`, { headers: c.headers }).catch(() => null)
  if (!res?.ok) return null
  const body = await res.json().catch(() => null) as { members?: { email_address: string; last_changed: string }[] } | null
  return (body?.members ?? []).map(m => ({ email: m.email_address.trim().toLowerCase(), at: m.last_changed }))
}

/** A stop counts for us only if we knew them already when they made it. */
export function stopsForUs(stops: Stop[], joinedAt: Map<string, string>, stopped: Set<string>): string[] {
  return stops.filter(s => {
    const joined = joinedAt.get(s.email)
    return !!joined && !stopped.has(s.email) && Date.parse(s.at) > Date.parse(joined)
  }).map(s => s.email)
}
