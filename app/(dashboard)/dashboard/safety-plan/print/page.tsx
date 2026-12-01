import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { getChildren } from '@/lib/children/server'
import PlanPrintSheet from '@/components/safety-plan/PlanPrintSheet'
import { loadSafetyPlan } from '@/lib/safety-plan/load'

// The plan for the fridge: the same page in its print outfit, one A4 sheet,
// black and white safe, no buttons on the paper.
export const metadata = { title: 'Online safety plan, print' }

export default async function SafetyPlanPrint({ searchParams }: { searchParams: Promise<{ child?: string }> }) {
  const { child: childParam } = await searchParams
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  const { child } = await getChildren<{ id: string; name: string | null; age_band: string | null; is_primary: boolean | null }>(
    supabase, user.id, childParam, 'name, age_band')
  const plan = await loadSafetyPlan(supabase, user.id, child ?? null)
  return <PlanPrintSheet plan={plan} back={`/dashboard/safety-plan${child ? `?child=${child.id}` : ''}`} />
}

