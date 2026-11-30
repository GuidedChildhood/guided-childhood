import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import AfterSchoolList from './AfterSchoolList'

// The After school list (Justin, 30 November 2026): each child's homework and
// home jobs that come before screens, the fridge print, and the photo that
// puts the paper week back into the app. See lib/quests/after-school.ts.
// Since 30 November 2026 ("all one job picker and one chart") this is THE
// jobs page: every weekly job is added and ticked on the chart here.

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Jobs and star chart · Guided Childhood' } // design-ok: the site wide page title pattern, not a meta line on the page

export default async function AfterSchoolPage({ searchParams }: { searchParams: Promise<{ child?: string; title?: string }> }) {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  const { child, title } = await searchParams
  if (!user) redirect(`/login?next=${encodeURIComponent(`/dashboard/quests/after-school${child ? `?child=${child}` : ''}`)}`)
  return <AfterSchoolList initialChild={child ?? null} initialTitle={(title ?? '').trim().slice(0, 80) || null} />
}
