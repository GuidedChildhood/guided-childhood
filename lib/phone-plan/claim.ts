// Counting a family phone plan claim (2 January 2027). One row in
// free_download_events per plan made, emailed or downloaded, so
// free_download_counts shows the plan beside the printables. Slugs only: the
// post that sent them (src, utm_*) and whether the email was new. Never the
// child's name, never the stage (a stage is about a child), never the address.

import type { NextRequest } from 'next/server'
import type { createAdminClient } from '@/lib/supabase/admin'
import { readUtm, UTM_COOKIE, utmFromCookie, utmColumns, type Utm } from '@/lib/video/utm'
import { cleanUtmValue, hasUtm } from '@gc/shared/utm'
import { PHONE_PLAN_SLUG } from './content'

export async function countPhonePlanClaim(
  req: NextRequest,
  supabase: ReturnType<typeof createAdminClient>,
  body: Record<string, unknown>,
  lead: { id: string | null; isNew: boolean },
) {
  const bodyUtm: Utm = readUtm(body)
  const utm: Utm = hasUtm(bodyUtm) ? bodyUtm : utmFromCookie(req.cookies.get(UTM_COOKIE)?.value)
  // Where on our own site it was made, when no post tagged it: the stage check
  // result or the /free page.
  const src = cleanUtmValue(body.src) ?? (body.from === 'free' ? 'free-page' : 'stage-check')
  await supabase.from('free_download_events').insert({
    slug: PHONE_PLAN_SLUG,
    lead_id: lead.id,
    new_lead: lead.isNew,
    src,
    ...utmColumns(utm),
  })
}
