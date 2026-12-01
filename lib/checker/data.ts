import type { SupabaseClient } from '@supabase/supabase-js'
import type { Requirement, SchoolProfileInput } from '@gc/shared/schools-checker'

// The parent app's reads for the Requirement checker: the school and the public
// register, for the PDF (app/api/checker/pdf and lib/checker/drain.ts). Through
// the admin client, columns named, public register rows only.

export type CheckerSchool = SchoolProfileInput & { urn: number; name: string; la_name: string }

const REQUIREMENT_COLUMNS = 'id, topic, requirement, applies_to, applies_to_note, status, effective_date, effective_note, ofsted_looks_at, evidence_to_show, source_title, source_url, last_checked, last_verified, sort_order'

export async function loadSchool(supabase: SupabaseClient, urn: number): Promise<CheckerSchool | null> {
  const { data, error } = await supabase.schema('schools').from('school_directory')
    .select('urn, name, la_name, phase, establishment_type, has_sixth_form, statutory_low_age, statutory_high_age')
    .eq('urn', urn).eq('is_open', true).maybeSingle()
  if (error) throw new Error(`school ${urn}: ${error.message}`)
  return (data as CheckerSchool | null) ?? null
}

export async function loadRegister(supabase: SupabaseClient): Promise<Requirement[]> {
  const { data, error } = await supabase.schema('schools').from('requirements')
    .select(REQUIREMENT_COLUMNS).eq('public', true).order('sort_order')
  if (error) throw new Error(`register: ${error.message}`)
  return (data ?? []) as Requirement[]
}
