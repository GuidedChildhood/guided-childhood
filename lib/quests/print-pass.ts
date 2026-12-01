// THE PRINT PASS: how a chart gets out of an installed iPhone app and onto paper.
//
// Justin, 1 December 2026, on his phone: "Print button doesn't work." Inside an
// installed iPhone app no print dialog can open at all, and the old way round
// it (open the same page in Safari) could never work for the parent's chart:
// Safari keeps its own cookies, so it met the dashboard with nobody signed in.
//
// So the signed in page mints this pass and hands Safari a link to
// /print/chart, which needs no login. The pass is signed, names only ids, and
// runs out after half an hour. No child's name and no job is in the link
// (scripts/check-no-pii-in-urls.mjs says why a URL is never a private place);
// the print page reads the chart from the database itself, for the family the
// pass names and nobody else.
//
// The same shape as lib/lessons/together.ts. Fails closed without a secret.

import { createHmac, timingSafeEqual } from 'node:crypto'

/** Long enough to walk to the printer, short enough that an old link is dead. */
export const PRINT_PASS_TTL_SECONDS = 30 * 60

function secret(): string {
  return process.env.CHART_PRINT_SECRET
    || process.env.SUPABASE_SERVICE_ROLE_KEY
    || process.env.SUPABASE_SERVICE_KEY
    || ''
}

const sign = (payload: string) => createHmac('sha256', secret()).update(`chart-print:${payload}`).digest('base64url')
const ID = /^[0-9a-f-]{36}$/i

/** A pass for this family's chart: one child, or all of them. Null when it cannot be signed. */
export function printPass(userId: string, childId: string | null, stars: boolean, now: number = Date.now()): string | null {
  if (!secret() || !ID.test(userId) || (childId !== null && !ID.test(childId))) return null
  const exp = Math.floor(now / 1000) + PRINT_PASS_TTL_SECONDS
  const payload = `${userId}.${childId ?? 'all'}.${stars ? 1 : 0}.${exp}`
  return `${payload}.${sign(payload)}`
}

/** What a pass allows, or null when it is forged, malformed or run out. */
export function readPrintPass(value: string | null | undefined, now: number = Date.now()): { userId: string; childId: string | null; stars: boolean } | null {
  if (!value || !secret()) return null
  const parts = value.split('.')
  if (parts.length !== 5) return null
  const [userId, child, stars, exp, mac] = parts
  if (!ID.test(userId) || (child !== 'all' && !ID.test(child)) || !/^[01]$/.test(stars)) return null
  if (!/^\d+$/.test(exp) || Number(exp) * 1000 < now) return null
  const want = Buffer.from(sign(`${userId}.${child}.${stars}.${exp}`))
  const got = Buffer.from(mac)
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null
  return { userId, childId: child === 'all' ? null : child, stars: stars === '1' }
}
