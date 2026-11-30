import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import ManageJobs from './ManageJobs'

// Add a job, as a page.
//
// It was a panel inside the Quests page, so the tile called Manage jobs
// scrolled you down a long page to a card with a Close button on it. A thing
// you navigate TO should be somewhere you have gone, not somewhere you have
// scrolled.
//
// The child and the tab arrive on the URL rather than being read on the
// client, so a link from the board opens on the right child and the right tab
// with nothing flashing into place after paint. It also keeps useSearchParams
// out of a client tree that would otherwise need a Suspense boundary to build.

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Add a job · Guided Childhood' }

export default async function ManageJobsPage({
  searchParams,
}: {
  searchParams: Promise<{ child?: string; tab?: string; title?: string }>
}) {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  const { child, tab, title } = await searchParams
  // A title on the URL prefills the composer: the Make it a job tap from the
  // learning page's week brief. Capped so a mangled link cannot flood the
  // input, and trimmed because the composer trusts its pending title.
  const initialTitle = (title ?? '').trim().slice(0, 80) || null
  // One picker (Justin, 30 November 2026: "all one job picker and one chart").
  // Adding a weekly job now happens on the chart itself, so an arrival here
  // to add one goes there, with the child and any prefilled title. This page
  // keeps what is not picking: the two waiting tabs, and one off jobs, which
  // are a Tuesday rather than a row on a weekly chart.
  if (tab !== 'agree' && tab !== 'theirs' && tab !== 'once') {
    const q = new URLSearchParams()
    if (child) q.set('child', child)
    if (initialTitle) q.set('title', initialTitle)
    redirect(`/dashboard/quests/after-school${q.size ? `?${q}` : ''}`)
  }
  return <ManageJobs initialChild={child ?? null} initialTab={tab === 'once' ? 'add' : (tab ?? null)} initialTitle={initialTitle} />
}
