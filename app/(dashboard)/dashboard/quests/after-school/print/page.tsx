import QRCode from 'qrcode'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { APP_ORIGIN } from '@/lib/config/site'
import { chartWeekStart } from '@/lib/quests/star-week'
import { chartSectionsFor, type ListQuest } from '@/lib/quests/after-school'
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

export default async function AfterSchoolPrintPage({ searchParams }: { searchParams: Promise<{ child?: string; print?: string; stars?: string; paper?: string }> }) {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  const { child, print, stars, paper } = await searchParams
  if (!user) redirect('/login?next=%2Fdashboard%2Fquests%2Fafter-school')

  const [{ data: kids }, { data: quests }] = await Promise.all([
    supabase.from('children').select('id, name').eq('parent_id', user.id).order('created_at'),
    supabase.from('family_quests').select('id, title, emoji, child_id, band, blocks_screens, schedule, schedule_days, created_at')
      .eq('user_id', user.id).eq('active', true),
  ])
  const chosen = (kids ?? []).filter(k => !child || k.id === child)
  const week = chartWeekStart()

  const sheets = await Promise.all(chosen.map(async k => {
    const sections = chartSectionsFor((quests ?? []) as (ListQuest & { schedule_days?: number[] | null })[], k.id as string)
    const qr = await QRCode.toString(`${APP_ORIGIN}/dashboard/quests/after-school?child=${encodeURIComponent(k.id as string)}#photo`, {
      type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1A1A2E', light: '#FFFFFF' }, // hex-ok: QR code SVG string, a custom property cannot reach inside it
    }).catch(() => null)
    return { id: k.id as string, name: (k.name as string) || 'Your child', sections, qr }
  }))
  const back = `/dashboard/quests/after-school${child ? `?child=${child}` : ''}`

  return <AfterSchoolSheets sheets={sheets} week={week} back={back} autoPrint={print === '1'} stars={stars !== '0'} size={paper === 'a3' ? 'a3' : 'a4'} />
}
