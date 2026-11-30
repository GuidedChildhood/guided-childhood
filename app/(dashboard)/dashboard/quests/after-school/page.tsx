import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import AfterSchoolList from './AfterSchoolList'

// The After school list (Justin, 30 November 2026): each child's homework and
// home jobs that come before screens, the fridge print, and the photo that
// puts the paper week back into the app. See lib/quests/after-school.ts.

export const dynamic = 'force-dynamic'
export const metadata = { title: 'After school list · Guided Childhood' } // design-ok: the site wide page title pattern, not a meta line on the page

export default async function AfterSchoolPage({ searchParams }: { searchParams: Promise<{ child?: string }> }) {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  const { child } = await searchParams
  if (!user) redirect(`/login?next=${encodeURIComponent(`/dashboard/quests/after-school${child ? `?child=${child}` : ''}`)}`)
  return <AfterSchoolList initialChild={child ?? null} />
}
