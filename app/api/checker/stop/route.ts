import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { readCheckerToken } from '@/lib/checker/token'
import { setSchoolTag } from '@/lib/email/mailchimp-schools'

// The one click stop on every rule change email (spec section 8). No form, no
// "are you sure". Works on GET because that is what a click is, and on POST for
// mail clients that send List-Unsubscribe-Post.

const SITE = 'https://schools.guidedchildhood.com'

async function stop(token: string | null): Promise<void> {
  const id = readCheckerToken(token, 'stop')
  if (!id) return
  const supabase = createAdminClient()
  const { data: sub } = await supabase.schema('schools').from('rules_subscribers')
    .select('id, email, status').eq('id', id).maybeSingle()
  if (!sub || sub.status === 'unsubscribed') return
  await supabase.schema('schools').from('rules_subscribers')
    .update({ status: 'unsubscribed', unsubscribed_at: new Date().toISOString() }).eq('id', id)
  const tag = (process.env.CHECKER_MAILCHIMP_TAG ?? '').trim()
  if (tag) {
    const r = await setSchoolTag(sub.email, tag, false)
    if ('error' in r) console.error('[checker] mailchimp untag:', r.error)
  }
}

export async function GET(req: NextRequest) {
  await stop(req.nextUrl.searchParams.get('t'))
  return NextResponse.redirect(`${SITE}/check/stopped`, 303)
}

export async function POST(req: NextRequest) {
  await stop(req.nextUrl.searchParams.get('t'))
  return new NextResponse(null, { status: 204 })
}
