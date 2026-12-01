import { byChartOrder } from '@/lib/quests/after-school'
import type { SupabaseClient } from '@supabase/supabase-js'
import { questDueToday } from '@/lib/quests/due'
import { isPrintableAskTitle } from '@/lib/quests/printable-ask'

// The one read of "which jobs are due for this child today".
//
// This logic lived inline on the child's home page. The five a day's jobs row
// now opens a jobs page of its own (the reorder, step 2), and that page has to
// agree with the home screen about which jobs exist and which are ticked. Two
// surfaces disagreeing about the same number has been the bug three times this
// week, and the way it happens is the same rules written twice. So the rules
// live here and both pages call this.

export type KidQuestRow = {
  id: string
  title: string
  emoji: string
  stars: number
  schedule: string
  schedule_days?: number[] | null
  blocks_screens?: boolean
  created_at?: string | null
  /** A family job earns no stars, contribution is belonging (migration 223). */
  is_family_job?: boolean
  /** Optional checklist that chunks a big job; stars stay on the whole job (224). */
  steps?: string[] | null
}

export type KidJobsRead = {
  /** Every active quest row, unfiltered, for star lookups by id. */
  rawQuests: KidQuestRow[]
  /** Every active quest that is real (printable asks filtered out). */
  allQuests: KidQuestRow[]
  /** Due today and still worth showing: the child's working list. */
  dueQuests: KidQuestRow[]
  /** Active but not due today, for the coming later shelf. */
  laterQuests: { title: string; emoji: string; schedule: string; schedule_days: number[] | null }[]
  /** Today's ticks, quest id to status. */
  todayTicks: { quest_id: string; status: string }[]
  /** Once quests that have ever been ticked, for the lesson done check. */
  tickedOnceEver: Set<string>
}

export async function readKidJobs(
  supabase: SupabaseClient,
  userId: string,
  childId: string,
): Promise<KidJobsRead> {
  const today = new Date().toISOString().slice(0, 10)

  const [questsRes, todayTicksRes] = await Promise.all([
    // select * like the parent board, so the optional columns that arrive with
    // later migrations (is_family_job in 223, steps in 224) flow through when
    // present and their absence never breaks the child's list.
    supabase.from('family_quests')
      .select('*')
      .eq('user_id', userId)
      .eq('active', true)
      .or(`child_id.eq.${childId},child_id.is.null`)
      .order('created_at'),
    supabase.from('quest_ticks')
      .select('quest_id, status')
      .eq('child_id', childId)
      .eq('tick_date', today),
  ])

  // A printable ask that was turned into a job on an older build is not a real
  // job, so it never shows in the child's list as one.
  // In the parent's own order (migration 417), then the date added, the same
  // comparison the star chart and the fridge print use, so the child's list
  // and the paper on the fridge read top to bottom alike.
  const allQuests = ((questsRes.data ?? []) as (KidQuestRow & { sort_order?: number | null; created_at?: string | null })[])
    .filter(q => !isPrintableAskTitle(q.title))
    .sort(byChartOrder)
  const due = allQuests.filter(q => questDueToday(q.schedule, q.schedule_days ?? null))
  const laterQuests = allQuests
    .filter(q => !questDueToday(q.schedule, q.schedule_days ?? null))
    // The days come too. Without them the child's list can only guess the
    // cadence from the schedule word, and for a job set to certain days that
    // guess is always wrong.
    .map(q => ({ title: q.title, emoji: q.emoji, schedule: q.schedule, schedule_days: q.schedule_days ?? null }))

  // Once quests stay due until ticked, then leave the list on later days
  // (today's tick still shows today, as waiting or done).
  const onceIds = allQuests.filter(q => q.schedule === 'once').map(q => q.id)
  const { data: onceTicks } = onceIds.length
    ? await supabase.from('quest_ticks')
        .select('quest_id, tick_date')
        .in('quest_id', onceIds)
        .neq('status', 'rejected')
    : { data: [] as { quest_id: string; tick_date: string }[] }
  const tickedOnceBeforeToday = new Set(
    (onceTicks ?? []).filter(t => String(t.tick_date) < today).map(t => t.quest_id)
  )
  const tickedOnceEver = new Set((onceTicks ?? []).map(t => t.quest_id))
  const dueQuests = due.filter(q => !(q.schedule === 'once' && tickedOnceBeforeToday.has(q.id)))

  return {
    rawQuests: (questsRes.data ?? []) as KidQuestRow[],
    allQuests,
    dueQuests,
    laterQuests,
    todayTicks: (todayTicksRes.data ?? []) as { quest_id: string; status: string }[],
    tickedOnceEver,
  }
}
