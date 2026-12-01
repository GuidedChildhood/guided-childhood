import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { getChildren } from '@/lib/children/server'
import BackTo from '@/components/nav/BackTo'
import SafetyPlanView from '@/components/safety-plan/SafetyPlanView'
import { loadSafetyPlan } from '@/lib/safety-plan/load'

// The family online safety plan (DiGi feature E, 30 November 2026). One living
// page per child, read from rows that already exist (lib/safety-plan/load.ts).
// The made up version for screenshots and the marketing brief is
// /dev/safety-plan.
export const metadata = { title: 'Online safety plan' }

export default async function SafetyPlanPage({ searchParams }: { searchParams: Promise<{ child?: string; from?: string }> }) {
  const { child: childParam, from } = await searchParams
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  const { child } = await getChildren<{ id: string; name: string | null; age_band: string | null; is_primary: boolean | null }>(
    supabase, user.id, childParam, 'name, age_band')
  const plan = await loadSafetyPlan(supabase, user.id, child ?? null)
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '20px 20px 48px' }}>
      <BackTo from={from} />
      <SafetyPlanView plan={plan} />
    </div>
  )
}
