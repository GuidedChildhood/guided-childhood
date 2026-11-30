import type { SupabaseClient } from '@supabase/supabase-js'
import { schoolYearFromDob } from '@/lib/lessons/school-path'

// THIS WEEK AT SCHOOL (the RSHE scheme that goes home, Phase 1, migration 410).
//
// When a school on the scheme marks a lesson delivered for a year group, its
// families with a child in that year see it on Home: what the class learned
// and one question for the table, both from the lesson's own parent note.
//
// Nothing here is about the child. The school's ref comes from the parent's
// own profile inside the definer function; the year group comes from the
// child's date of birth and only says which class's timetable to read. A
// family with no school, or a child with no date of birth, gets null and
// Home is unchanged.

export type ClassWeek = {
  moduleId: string
  title: string
  deliveredOn: string
  taught: string
  question: string
  year: number
}

type Row = { module_id: string; title: string | null; delivered_on: string; taught: string | null; family_question: string | null }

/** "Reception" for 0, "Year 6" for 6. */
export function yearLabel(year: number): string {
  return year === 0 ? 'Reception' : `Year ${year}`
}

/** The newest lesson the child's class had in the last fortnight, or null. */
export async function classThisWeek(
  supabase: SupabaseClient,
  child: { date_of_birth?: string | null } | null | undefined,
  on: Date = new Date(),
): Promise<ClassWeek | null> {
  const year = schoolYearFromDob(child?.date_of_birth ?? null, on)
  if (year === null || year < 0 || year > 13) return null
  try {
    const { data, error } = await supabase.rpc('class_this_week', { p_year: year })
    // Before migration 410 the function is missing: no card, nothing breaks.
    if (error || !Array.isArray(data)) return null
    const rows = (data as Row[])
      .filter(r => r.taught && r.family_question && r.title)
      .sort((a, b) => b.delivered_on.localeCompare(a.delivered_on))
    const r = rows[0]
    if (!r) return null
    return { moduleId: r.module_id, title: r.title!, deliveredOn: r.delivered_on, taught: r.taught!, question: r.family_question!, year }
  } catch {
    return null
  }
}
