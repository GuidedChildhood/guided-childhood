import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { gatherChartSheets } from '@/lib/quests/chart-sheets'
import { printPass } from '@/lib/quests/print-pass'
import AfterSchoolSheets from '@/components/quests/AfterSchoolSheets'

// The After school list on the fridge: one A4 per child (Justin, 30 November
// 2026). Big name, the jobs down the side, Monday to Friday across with a star
// box each day, and the strip at the bottom that says what it is all for. The
// QR code opens the photo card for this child, so putting the paper week into
// the app is one scan away, and so is tapping the ticks in by hand.
//
// Print CSS hides every piece of the app frame. On screen the sheets show at
// A4 proportions under a Print button so a parent sees exactly what prints.

export const dynamic = 'force-dynamic'
export const metadata = { title: 'After school list to print · Guided Childhood' } // design-ok: the site wide page title pattern, not a meta line on the page

export default async function AfterSchoolPrintPage({ searchParams }: { searchParams: Promise<{ child?: string; print?: string; stars?: string }> }) {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  const { child, print, stars } = await searchParams
  if (!user) redirect('/login?next=%2Fdashboard%2Fquests%2Fafter-school')

  const { sheets, week } = await gatherChartSheets(supabase, user.id, child ?? null)
  // The way out of an installed iPhone app, where no print dialog can open:
  // a short lived signed pass that lets real Safari show these same sheets
  // without a login (lib/quests/print-pass.ts). No name is in the link.
  const pass = printPass(user.id, child ?? null, stars !== '0')
  const safariPath = pass ? `/print/chart?pass=${encodeURIComponent(pass)}` : null
  const back = `/dashboard/quests/after-school${child ? `?child=${child}` : ''}`

  return <AfterSchoolSheets sheets={sheets} week={week} back={back} autoPrint={print === '1'} stars={stars !== '0'} safariPath={safariPath} />
}
