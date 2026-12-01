import QRCode from 'qrcode'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { APP_ORIGIN } from '@/lib/config/site'
import { chartTip } from '@/lib/quests/chart-extras'
import { chartWeekStart, starWeekStart } from '@/lib/quests/star-week'
import { chartSectionsFor, photoStreak, weekDates, type ListQuest } from '@/lib/quests/after-school'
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

  const [{ data: kids }, { data: quests }] = await Promise.all([
    supabase.from('children').select('id, name, age_band').eq('parent_id', user.id).order('created_at'),
    supabase.from('family_quests').select('*')
      .eq('user_id', user.id).eq('active', true),
  ])
  const chosen = (kids ?? []).filter(k => !child || k.id === child)
  const week = chartWeekStart()

  // The week before the sheet's week, as a count of jobs done and agreed, so
  // next week's chart opens with how this one went. On a Sunday that is the
  // week just finishing, after the photo has put the paper stars in.
  const prior = new Date(`${week}T12:00:00Z`)
  prior.setUTCDate(prior.getUTCDate() - 7)
  const { data: priorTicks } = await supabase
    .from('quest_ticks').select('child_id')
    .eq('user_id', user.id).eq('status', 'approved')
    .gte('tick_date', prior.toISOString().slice(0, 10)).lt('tick_date', week)
  const doneLastWeek = new Map<string, number>()
  for (const t of priorTicks ?? []) {
    if (t.child_id) doneLastWeek.set(t.child_id as string, (doneLastWeek.get(t.child_id as string) ?? 0) + 1)
  }

  // The photo streak (migration 416): Sundays in a row each child's chart came
  // back as a photo, counted through the week just finishing. Best effort, so a
  // database without the table prints the sheet with no streak pill.
  const priorWeek = prior.toISOString().slice(0, 10)
  const photoWeeks = new Map<string, string[]>()
  try {
    const { data: rows, error } = await supabase
      .from('chart_photo_weeks').select('child_id, week_start')
      .eq('user_id', user.id).order('week_start', { ascending: false }).limit(300)
    if (!error) for (const r of rows ?? []) {
      const id = r.child_id as string
      photoWeeks.set(id, [...(photoWeeks.get(id) ?? []), String(r.week_start)])
    }
  } catch { /* no streak this print */ }

  // Printed mid week, the boxes already done and agreed this week come out
  // filled, so the paper and the app agree from the moment it is printed. On
  // a Sunday the sheet is next week's and starts blank.
  const live = new Map<string, Record<string, 'approved'>>()
  if (week === starWeekStart()) {
    const days = weekDates(week)
    const { data: done } = await supabase
      .from('quest_ticks').select('quest_id, child_id, tick_date')
      .eq('user_id', user.id).eq('status', 'approved').gte('tick_date', week)
    for (const t of done ?? []) {
      const i = days.indexOf(String(t.tick_date))
      if (i < 0 || !t.child_id) continue
      const m = live.get(t.child_id as string) ?? {}
      m[`${t.quest_id}|${i}`] = 'approved'
      live.set(t.child_id as string, m)
    }
  }

  const sheets = await Promise.all(chosen.map(async k => {
    const sections = chartSectionsFor((quests ?? []) as (ListQuest & { schedule_days?: number[] | null })[], k.id as string)
    const qr = await QRCode.toString(`${APP_ORIGIN}/dashboard/quests/after-school?child=${encodeURIComponent(k.id as string)}#photo`, {
      type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1A1A2E', light: '#FFFFFF' }, // hex-ok: QR code SVG string, a custom property cannot reach inside it
    }).catch(() => null)
    return { id: k.id as string, name: (k.name as string) || 'Your child', sections, qr, lastWeek: doneLastWeek.get(k.id as string) ?? 0, streak: photoStreak(photoWeeks.get(k.id as string) ?? [], priorWeek), live: live.get(k.id as string), tip: chartTip(k.age_band as string | null, week) }
  }))
  const back = `/dashboard/quests/after-school${child ? `?child=${child}` : ''}`

  return <AfterSchoolSheets sheets={sheets} week={week} back={back} autoPrint={print === '1'} stars={stars !== '0'} />
}
