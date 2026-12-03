import QRCode from 'qrcode'
import type { SupabaseClient } from '@supabase/supabase-js'
import { APP_ORIGIN } from '@/lib/config/site'
import { chartTip } from '@/lib/quests/chart-extras'
import { getChildStarRate } from '@/lib/quests/time-tiers'
import { chartWeekStart, starWeekStart } from '@/lib/quests/star-week'
import { chartSectionsFor, photoStreak, weekDates, type ListQuest } from '@/lib/quests/after-school'
import type { AfterSchoolSheet } from '@/components/quests/AfterSchoolSheets'

// Everything the fridge sheets need for one family, read once.
//
// Two pages print the chart: the signed in one in the dashboard, and the
// login free one at /print/chart that an installed iPhone app hands to Safari
// (lib/quests/print-pass.ts says why). Both call this, so they can never
// print different charts. Every read is scoped to the user id it is given,
// whichever client it runs on.
export async function gatherChartSheets(
  supabase: SupabaseClient,
  userId: string,
  childId: string | null,
): Promise<{ sheets: AfterSchoolSheet[]; week: string }> {
  const [{ data: kids }, { data: quests }] = await Promise.all([
    // select('*') so the chart style column (migration 427) is read once it exists and simply absent before.
    supabase.from('children').select('*').eq('parent_id', userId).order('created_at'),
    supabase.from('family_quests').select('*')
      .eq('user_id', userId).eq('active', true),
  ])
  const chosen = (kids ?? []).filter(k => !childId || k.id === childId)
  const week = chartWeekStart()

  // The week before the sheet's week, as a count of jobs done and agreed, so
  // next week's chart opens with how this one went. On a Sunday that is the
  // week just finishing, after the photo has put the paper stars in.
  const prior = new Date(`${week}T12:00:00Z`)
  prior.setUTCDate(prior.getUTCDate() - 7)
  const { data: priorTicks } = await supabase
    .from('quest_ticks').select('child_id')
    .eq('user_id', userId).eq('status', 'approved')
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
      .eq('user_id', userId).order('week_start', { ascending: false }).limit(300)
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
      .eq('user_id', userId).eq('status', 'approved').gte('tick_date', week)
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
    // What one star is worth on this child's timer, printed on the sheet.
    const starMinutes = await getChildStarRate(supabase, userId, k.id as string).catch(() => 0)
    return { id: k.id as string, starMinutes: starMinutes > 0 ? starMinutes : undefined, name: (k.name as string) || 'Your child', sections, qr, lastWeek: doneLastWeek.get(k.id as string) ?? 0, streak: photoStreak(photoWeeks.get(k.id as string) ?? [], priorWeek), live: live.get(k.id as string), tip: chartTip(k.age_band as string | null, week), dateOfBirth: (k.date_of_birth as string | null) ?? null, picture: (k as { chart_style?: string | null }).chart_style === 'picture', day: (k as { chart_style?: string | null }).chart_style === 'day' }
  }))
  return { sheets, week }
}
