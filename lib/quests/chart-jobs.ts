import { splitObjective } from '@/lib/learning/year-view'
import { questTitleFrom } from '@/lib/learning/this-week'
import { norm } from '@/lib/quests/after-school'

// Real jobs only, on the star chart (Justin, 30 November 2026).
//
// The chart builder's "Your jobs, already on the board" was printing lines
// like "round any whole number to a required degree of accuracy". They were
// real family_quests rows, which is why the builder trusted them, but they
// were never jobs. Two doors wrote curriculum wording into the jobs table:
//
//   1. "Make it a job for stars" on the learning page seeded Manage jobs with
//      the week brief's questTitle, which is the DfE objective quoted. A parent
//      tapped Add and the standard became a chore. That door now seeds a job in
//      the child's own words (LearningYear.tsx), so no new ones arrive.
//   2. The child's "practised this week's school work" writes a one off
//      "School: ..." job and ticks it, as the record that the stars were paid.
//
// The rows already written stay (they carry history and paid stars), so the
// chart filters rather than the database being edited. A weekly chart is also
// the wrong home for any one off job, which is a single box, not a row of five.

export type ChartQuest = { title: string; schedule?: string | null }

/** The curriculum lines as they could appear as a job title, normalised. */
export function objectiveTitleSet(objectives: string[]): Set<string> {
  const set = new Set<string>()
  for (const o of objectives) {
    set.add(norm(o))
    const lead = splitObjective(o).lead
    set.add(norm(lead))
    set.add(norm(questTitleFrom(lead)))
  }
  set.delete('')
  return set
}

/** True when this row is a job a child does, rather than a lesson record. */
export function isRealChartJob(q: ChartQuest, objectiveTitles: Set<string>): boolean {
  if (q.schedule === 'once') return false
  if (/^school:/i.test(q.title.trim())) return false
  return !objectiveTitles.has(norm(q.title))
}
