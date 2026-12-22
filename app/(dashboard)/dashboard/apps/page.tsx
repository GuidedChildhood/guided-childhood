import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { getChildren } from '@/lib/children/server'
import BackTo from '@/components/nav/BackTo'
import AppsInUse from '@/components/apps/AppsInUse'
import { loadAppsInUse } from '@/lib/apps-in-use/load'
import { pickerApps } from '@/lib/apps-in-use/apps-in-use'
import { asBand } from '@/lib/setup-with-me/walk'

// The apps a child uses, as their parent told us, and the settings for each at
// this age (22 December 2026). DiGi's morning look reads the same rows
// (lib/digi/moment.ts). The made up version for screenshots is
// /dev/apps-in-use.
export const metadata = { title: 'Their apps' }

export default async function AppsPage({ searchParams }: { searchParams: Promise<{ child?: string; from?: string }> }) {
  const { child: childParam, from } = await searchParams
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  const { child } = await getChildren<{ id: string; name: string | null; age_band: string | null; is_primary: boolean | null }>(
    supabase, user.id, childParam, 'name, age_band')
  const apps = await loadAppsInUse(supabase, user.id, child ?? null)
  // No child yet, or migration 443 has not been run: the devices page is where
  // settings already live.
  if (!child || !apps.ready) redirect('/dashboard/devices')
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '20px 20px 48px' }}>
      <BackTo from={from} fallback={{ href: '/dashboard/devices', label: 'Devices' }} />
      <AppsInUse
        key={child.id}
        childId={child.id}
        childName={child.name && child.name !== 'Your child' ? child.name : null}
        uses={apps.uses}
        ask={apps.ask}
        apps={pickerApps(asBand(child.age_band))}
      />
    </div>
  )
}
