import { NextRequest, NextResponse } from 'next/server'
import { APP_ORIGIN } from '@/lib/config/site'
import { comebackDb } from '@/lib/comeback-db'
import { foundingTestTokenValid, startFoundingTest } from '@/lib/founding-test'
import { foundingTestDb } from '@/lib/founding-test-db'

export const dynamic = 'force-dynamic'

// Starts the founding parents test (lib/founding-test.ts). POST only. Anything
// but a start goes back to the page, which says why.
export async function POST(req: NextRequest) {
  const form = await req.formData()
  const u = String(form.get('u') ?? ''), k = String(form.get('k') ?? '')
  const back = (extra = '') => NextResponse.redirect(`${APP_ORIGIN}/founding-parents?u=${encodeURIComponent(u)}&k=${encodeURIComponent(k)}${extra}`, 303)
  if (!foundingTestTokenValid(u, k)) return back()
  const out = await startFoundingTest(foundingTestDb(), u, Date.now())
  if (out !== 'started') return back(out === 'failed' ? '&e=1' : '')
  const fresh = await comebackDb().neverStarted(u).catch(() => false)
  return NextResponse.redirect(`${APP_ORIGIN}${fresh ? '/dashboard/setup' : '/dashboard'}`, 303)
}
