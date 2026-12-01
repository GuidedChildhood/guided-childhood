import { db } from '@/lib/supabase/server-db'
import type { Requirement } from '@gc/shared/schools-checker'

// THE REQUIREMENT CHECKER'S READS (Phase 1, 1 December 2026).
//
// Server only, through the one schools client. Every select names its columns
// (the rule at the top of server-db.ts): this key can read the whole database,
// so nothing here ever selects * into a page. The schools app reads the
// directory, the inspections and the PUBLIC register rows, and inserts into
// the letterbox (app/check/actions.ts). It never reads checker_requests back
// and never touches the subscriber list: wiring check 8b holds it to that.
//
// Every read fails soft to "nothing found": a database hiccup shows the
// search again with a plain note, never a five hundred to a head teacher.

export type SchoolHit = { urn: number; name: string; la_name: string; phase: string | null; town: string | null; postcode: string | null }

export type School = SchoolHit & {
  establishment_type: string | null
  has_sixth_form: boolean | null
  statutory_low_age: number | null
  statutory_high_age: number | null
  pupils: number | null
  trust_name: string | null
}

export type Inspection = {
  framework: 'report_card' | 'previous'
  previous_kind: 'graded' | 'ungraded' | null
  inspection_start: string | null
  publication_date: string | null
  category_of_concern: string | null
  areas: { area: string; outcome: string }[]
  relates_to_current_urn: boolean | null
  report_url: string | null
  source_published: string | null
}

const REQUIREMENT_COLUMNS = 'id, topic, requirement, applies_to, applies_to_note, status, effective_date, effective_note, ofsted_looks_at, evidence_to_show, source_title, source_url, last_checked, last_verified, sort_order'

/** Up to twenty open schools in the launch region. At least three characters,
 *  checked here and again in the database function. */
export async function searchSchools(q: string): Promise<{ hits: SchoolHit[]; failed: boolean }> {
  const term = q.trim().slice(0, 80)
  if (term.length < 3) return { hits: [], failed: false }
  try {
    const { data, error } = await db.schema('schools').rpc('search_schools', { q: term, lim: 20 })
    if (error) { console.error('[checker] search:', error.message); return { hits: [], failed: true } }
    return { hits: (data ?? []) as SchoolHit[], failed: false }
  } catch (e) {
    console.error('[checker] search:', e)
    return { hits: [], failed: true }
  }
}

export async function getSchool(urn: number): Promise<School | null> {
  try {
    const { data, error } = await db.schema('schools').from('school_directory')
      .select('urn, name, la_name, phase, town, postcode, establishment_type, has_sixth_form, statutory_low_age, statutory_high_age, pupils, trust_name')
      .eq('urn', urn).eq('is_open', true).maybeSingle()
    if (error) { console.error('[checker] school:', error.message); return null }
    return (data as School | null) ?? null
  } catch { return null }
}

export async function getLatestInspection(urn: number): Promise<Inspection | null> {
  try {
    const { data, error } = await db.schema('schools').from('school_latest_inspection')
      .select('framework, previous_kind, inspection_start, publication_date, category_of_concern, areas, relates_to_current_urn, report_url, source_published')
      .eq('urn', urn).maybeSingle()
    if (error) { console.error('[checker] inspection:', error.message); return null }
    return (data as Inspection | null) ?? null
  } catch { return null }
}

/** The public register, in register order. Held rows never leave the database. */
export async function getRequirements(): Promise<Requirement[]> {
  try {
    const { data, error } = await db.schema('schools').from('requirements')
      .select(REQUIREMENT_COLUMNS).eq('public', true).order('sort_order')
    if (error) { console.error('[checker] register:', error.message); return [] }
    return (data ?? []) as Requirement[]
  } catch { return [] }
}

/** For the area pages (app/check/area/[slug]): how many open schools the
 *  checker holds in one local authority, by phase. Counts only, never a name,
 *  never an inspection: those pages rank nothing and grade nothing, and
 *  scripts/check-schools-checker-seo.mjs keeps inspections out of them.
 *  Null when the directory is empty or the read fails, so the page falls back
 *  to the sourced figures in lib/checker/guides.ts. */
export async function countAreaSchools(la: string): Promise<{ total: number; byPhase: { phase: string; count: number }[] } | null> {
  try {
    const { data, error } = await db.schema('schools').from('school_directory')
      .select('phase').eq('la_name', la).eq('is_open', true).limit(1000)
    if (error) { console.error('[checker] area count:', error.message); return null }
    const rows = (data ?? []) as { phase: string | null }[]
    if (rows.length === 0) return null
    const counts = new Map<string, number>()
    for (const r of rows) {
      const p = r.phase || 'Other'
      counts.set(p, (counts.get(p) ?? 0) + 1)
    }
    const byPhase = [...counts.entries()].map(([phase, count]) => ({ phase, count })).sort((a, b) => b.count - a.count)
    return { total: rows.length, byPhase }
  } catch { return null }
}
