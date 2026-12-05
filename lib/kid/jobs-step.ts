import { loadDay, markStepQuietly } from '@/lib/kid/day-store'
import { isMoveJob, type StageNum } from '@/lib/kid/five-a-day'
import { getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { jobsTodayCount, type StreakQuest, type StreakTick } from '@/lib/pathway/jobs-streak'

// THE JOBS ROW OF THE FIVE A DAY, TICKED WHERE THE JOBS ARE AGREED (Justin,
// 5 December 2026: "check the 5 to do on child's app fits with daily quests
// and works synced both apps, and can be updated from taking picture of chart
// on fridge").
//
// It fitted, but it did not sync. The five a day's first row, "Your jobs", is
// the same job list as Quests and the fridge chart, and it is done when every
// job due today is ticked. The catch was WHO noticed: only the child's own
// app, in the browser, the next time it was opened
// (components/kid/KidFiveADay.tsx). So when a grown up agreed the day's jobs
// from their own app, or snapped the fridge chart, the stars landed and the
// passport moved, but the five a day still said the jobs were to do, on both
// Homes, until the child happened to open their app. For a five year old on a
// paper chart that could be never.
//
// So the approval itself now ticks the row. Every approval path already ends
// in one shared step (payDayStarIfComplete in app/api/quests/approve), and
// this runs there: the tap, the child's own tick being agreed, and the photo.
//
// The rule is the one the screen time ask already uses (jobsTodayCount):
// every repeating job due today, for this child or the whole family. Bonus
// jobs are extras and never hold the day up. A job the child ticked and is
// waiting on a yes counts, exactly as it does on their own screen.

type Admin = Parameters<typeof loadDay>[0]

type JobRow = StreakQuest & { title?: string | null; is_bonus?: boolean | null }

export async function syncJobsStep(admin: Admin, userId: string, childId: string): Promise<void> {
  try {
    const today = new Date().toISOString().slice(0, 10)
    const [{ data: quests }, { data: ticks }, { data: child }] = await Promise.all([
      admin.from('family_quests').select('*')
        .eq('user_id', userId).eq('active', true)
        .or(`child_id.eq.${childId},child_id.is.null`),
      admin.from('quest_ticks').select('quest_id, tick_date, status, child_id')
        .eq('user_id', userId).eq('tick_date', today).in('status', ['approved', 'pending']),
      admin.from('children').select('age_band').eq('id', childId).maybeSingle(),
    ])
    const jobs = ((quests ?? []) as JobRow[]).filter(q => q.is_bonus !== true)
    // Ticked is ticked: a pending tick reads as done here, as on the child's screen.
    const mine = ((ticks ?? []) as (StreakTick & { child_id?: string | null })[])
      .filter(t => t.child_id === childId || t.child_id === null)
      .map(t => ({ ...t, status: 'approved' }))
    const all = jobsTodayCount(jobs, mine)
    if (all.due === 0 || all.done < all.due) return

    // The day row, in this child's own shape if today has not been opened yet.
    // Steps that need something to exist (a printable sent, homework set) are
    // left out of a day made here, since this path cannot know they do.
    const band = (child as { age_band?: string | null } | null)?.age_band
    const stage = (band ? getStageFromAgeBand(band as AgeBand).id : 2) as StageNum
    await loadDay(admin, userId, childId, { printable: false, homework: false }, stage)
    await markStepQuietly(admin, userId, childId, 'jobs')

    // The moving about row points at the real moving jobs, so they tick it too.
    const moving = jobs.filter(q => isMoveJob(String(q.title ?? '')))
    if (moving.length > 0) {
      const m = jobsTodayCount(moving, mine)
      if (m.due > 0 && m.done === m.due) await markStepQuietly(admin, userId, childId, 'move')
    }
  } catch { /* the stars are saved; the checklist catches up when the child's app opens */ }
}
