import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect, notFound } from 'next/navigation'
import InsightsBoard from '@/components/insights/InsightsBoard'
import ManagementReviewPanel, { type ManagementFindingRow } from '@/components/insights/ManagementReviewPanel'
import DigiChecksPanel from '@/components/insights/DigiChecksPanel'
import MembersPanel from '@/components/insights/MembersPanel'
import LaneMissesPanel from '@/components/insights/LaneMissesPanel'
import { createAdminClient } from '@/lib/supabase/admin'

// Founder only. The daily insight agent's dashboard: run it on demand, read
// what parents asked DiGi, and see what to build next. Gated server side so
// the route and the page share one rule.

const FOUNDER_EMAIL = (process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com').toLowerCase()

export default async function InsightsPage() {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  if ((user.email ?? '').toLowerCase() !== FOUNDER_EMAIL) notFound()

  // Read server side with the admin client, AFTER the founder check above.
  // management_findings deliberately has no parent readable policy, because it
  // is aggregate across every family, so it must never be reachable from a
  // browser holding an ordinary session.
  //
  // Fails soft to null before migration 140 has run, so the page keeps working
  // and the panel says so rather than the whole board erroring.
  let review: ManagementFindingRow | null = null
  try {
    const { data } = await createAdminClient()
      .from('management_findings')
      .select('week_start, summary, findings, metrics, model')
      .order('week_start', { ascending: false })
      .limit(1)
      .maybeSingle()
    review = (data as ManagementFindingRow | null) ?? null
  } catch { /* pre migration 140 */ }

  return (
    <>
      <ManagementReviewPanel row={review} />
      {/* Who is actually here, who pays, and are they coming back. Directly
          under the week's read because it is the same question at the level
          above DiGi: the machine can be running perfectly for nobody. */}
      <MembersPanel />
      {/* Below the week's read, above the daily detail. It answers "is the
          machine actually running", which is the question you only think to ask
          after it has quietly not been for a month. */}
      <DigiChecksPanel />
      {/* The Casebook queue: model answers waiting for Justin's read
          (plans/2026-12-15-digi-casebook-plan.md). */}
      <a href="/dashboard/insights/casebook" style={{ display: 'block', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '18px 22px', marginBottom: 22, color: 'var(--ink)', textDecoration: 'none' }}>
        <span style={{ display: 'block', fontSize: 18, fontWeight: 900 }}>DiGi Casebook</span>
        <span style={{ display: 'block', fontSize: 15, color: 'var(--ink-soft)', marginTop: 4 }}>Read and approve the model answers DiGi learns from</span>
      </a>
      {/* The weekly review Justin asked for: what DiGi failed to understand,
          and one tap to teach it. Sits under the machine check because it is
          the same question one level down, from "is it running" to "is it
          keeping up with how families actually talk". */}
      <LaneMissesPanel />
      <InsightsBoard />
    </>
  )
}
