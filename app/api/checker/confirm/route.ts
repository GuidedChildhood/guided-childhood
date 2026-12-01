import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { readCheckerToken } from '@/lib/checker/token'
import { setSchoolTag } from '@/lib/email/mailchimp-schools'

// The double opt in click for rule change emails (spec 2.2 and section 8).
// Only here does a subscriber become active. The consent wording and time
// were stored when the box was ticked; this adds the confirmation time.
//
// MAILCHIMP IS OPT IN FOR US TOO. The list of record is schools.rules_subscribers
// and the Phase 3 digest goes from it through Resend. Copying the address into
// the shared Mailchimp schools audience only happens when CHECKER_MAILCHIMP_TAG
// is set, because that audience runs other journeys (the pilot funnel) and a
// person who asked for rule changes did not ask for those.

const SITE = 'https://schools.guidedchildhood.com'

export async function GET(req: NextRequest) {
  const id = readCheckerToken(req.nextUrl.searchParams.get('t'), 'confirm')
  if (!id) return NextResponse.redirect(`${SITE}/check`, 303)
  const supabase = createAdminClient()
  const { data: sub } = await supabase.schema('schools').from('rules_subscribers')
    .select('id, email, status').eq('id', id).maybeSingle()
  if (!sub) return NextResponse.redirect(`${SITE}/check`, 303)
  if (sub.status !== 'active') {
    await supabase.schema('schools').from('rules_subscribers')
      .update({ status: 'active', confirmed_at: new Date().toISOString(), unsubscribed_at: null }).eq('id', id)
    const tag = (process.env.CHECKER_MAILCHIMP_TAG ?? '').trim()
    if (tag) {
      const r = await setSchoolTag(sub.email, tag, true)
      if ('error' in r) console.error('[checker] mailchimp tag:', r.error)
    }
  }
  return NextResponse.redirect(`${SITE}/check/confirmed`, 303)
}
