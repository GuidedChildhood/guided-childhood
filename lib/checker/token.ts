import { createHmac, timingSafeEqual } from 'crypto'

// THE CONFIRM AND STOP LINKS for rule change emails (Requirement checker,
// 1 December 2026). The link carries the subscriber row's random id and an
// HMAC of it, never the address: a URL lands in logs, history and Referer
// headers (the funnel audit, fix 8). The purpose is signed in, so a confirm
// token can never be replayed as a stop token or the other way round. Keyed
// from CRON_SECRET, the secret the other email links already use.

export type CheckerLinkPurpose = 'confirm' | 'stop'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

function sign(id: string, purpose: CheckerLinkPurpose): string {
  return createHmac('sha256', process.env.CRON_SECRET ?? 'dev').update(`checker:${purpose}:${id}`).digest('base64url').slice(0, 32)
}

export function checkerToken(id: string, purpose: CheckerLinkPurpose): string {
  return `${id}.${sign(id, purpose)}`
}

/** The subscriber id, or null for anything we did not mint for this purpose. */
export function readCheckerToken(token: string | null | undefined, purpose: CheckerLinkPurpose): string | null {
  const [id, mac] = (token ?? '').split('.')
  if (!id || !mac || !UUID.test(id)) return null
  const want = Buffer.from(sign(id, purpose))
  const got = Buffer.from(mac)
  return want.length === got.length && timingSafeEqual(want, got) ? id : null
}
