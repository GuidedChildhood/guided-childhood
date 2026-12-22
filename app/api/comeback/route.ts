import { NextRequest, NextResponse } from 'next/server'
import { comebackTokenValid, grantComeback } from '@/lib/comeback'
import { comebackDb } from '@/lib/comeback-db'
import { getTrialConfig } from '@/lib/config/trial'
import { APP_ORIGIN } from '@/lib/config/site'

export const dynamic = 'force-dynamic'

// The free week back (lib/comeback.ts holds the rule and the why).
//
// GET only ever SHOWS the offer, on the page at /welcome-back. Mail scanners
// and link previews open every link in an email before the parent does, so a
// GET that granted the week would spend a family's one chance while they were
// asleep. The grant is the page's button, a POST, which a scanner does not
// press. The email links point here rather than at the page so the address in
// every email already sent keeps working if the page ever moves.

function offer(u: string, k: string, extra = ''): NextResponse {
  return NextResponse.redirect(`${APP_ORIGIN}/welcome-back?u=${encodeURIComponent(u)}&k=${encodeURIComponent(k)}${extra}`, 303)
}

export async function GET(req: NextRequest) {
  return offer(req.nextUrl.searchParams.get('u') ?? '', req.nextUrl.searchParams.get('k') ?? '')
}

export async function POST(req: NextRequest) {
  const form = await req.formData()
  const u = String(form.get('u') ?? '')
  const k = String(form.get('k') ?? '')
  // Anything but a grant goes back to the page, which reads the state itself
  // and says why (expired, already used, already paying, still free).
  if (!comebackTokenValid(u, k)) return offer(u, k)
  const { days } = await getTrialConfig()
  const out = await grantComeback(comebackDb(), u, Date.now(), days)
  if (out.kind === 'failed') return offer(u, k, '&e=1')
  if (out.kind !== 'granted') return offer(u, k)
  // A family who never gave a first score comes back to tonight's words and one
  // tap (lib/setup/first-five.ts), not to a full Home they have never used.
  // The page decides who that is, so everybody else is sent on as before.
  const fresh = await comebackDb().neverStarted(u).catch(() => false)
  return NextResponse.redirect(`${APP_ORIGIN}${fresh ? '/dashboard/setup' : '/dashboard'}?comeback=1`, 303)
}
