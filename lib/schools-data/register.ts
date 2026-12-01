import { parseCsvObjects } from './csv'
import { isAppliesToken, STATUSES, type Status, type Topic } from '@gc/shared/schools-checker'

// THE REQUIREMENTS REGISTER, FROM THE RESEARCH CSV TO DATABASE ROWS
// (Requirement checker, Phase 1, 1 December 2026).
//
// The research register (data/schools-checker/requirements-register.csv, 54
// rows, read on primary sources on 30 November 2026) is kept exactly as
// written. Every editorial choice that turns it into a checklist line is in
// data/schools-checker/register-overrides.json, so a reviewer sees both.
// scripts/schools-data/import-requirements.mjs writes the result to
// schools.requirements, and scripts/check-requirements-register.mjs runs the
// same build and fails CI on any problem it reports.
//
// THE STATUS RULE. The register uses four words; the checker needs to say
// more precisely what a school is bound by, because "statutory" covers both
// an Act and guidance a school must have regard to, and those are not the
// same duty (the schools series corrections, 30 November 2026: RSHE is "must
// have regard to", and saying "must teach" overstates).
//
//   statutory, from RSHE, KCSIE or PHONE guidance  statutory_guidance
//   statutory, anything else (an Act, a duty)      in_force, or in_force_from
//                                                  when the date is to come or
//                                                  not set
//   guidance                                       non_statutory
//   expected  (what Ofsted says it looks at)       inspection_framework
//   proposed                                       announced_not_law
//
// An override's "status" wins. The source word is kept in source_status.
//
// NO DASHES. House rule 4 forbids a dash anywhere in copy, hyphenated words
// included ("phone free", not "phone-free"). The CSV keeps the research's own
// hyphens; the public fields are unhyphenated here, on the way to the page.

export type RegisterOverride = {
  topic?: Topic
  applies_to?: string[]
  applies_to_note?: string
  status?: Status
  effective_note?: string
  public?: boolean
  /** Who approved a low confidence row going public, and when. */
  approved?: string
  text?: Partial<Record<'requirement' | 'ofsted_looks_at' | 'evidence_to_show' | 'source_title', string>>
}

export type RegisterRow = {
  id: string
  topic: Topic
  requirement: string
  applies_to: string[]
  applies_to_note: string | null
  status: Status
  source_status: string
  effective_date: string | null
  effective_note: string | null
  ofsted_looks_at: string | null
  evidence_to_show: string | null
  source_title: string
  source_url: string
  last_checked: string | null
  last_verified: string | null
  confidence: 'high' | 'medium' | 'low' | null
  notes: string | null
  public: boolean
  sort_order: number
}

export const REGISTER_HEADER = [
  'id', 'requirement', 'applies_to', 'status', 'effective_date', 'ofsted_looks_at',
  'evidence_to_show', 'source_title', 'source_url', 'last_checked', 'confidence', 'notes',
]

/** The fields a school reads. Every one is checked for dashes and banned claims. */
export const PUBLIC_FIELDS = ['requirement', 'applies_to_note', 'effective_note', 'ofsted_looks_at', 'evidence_to_show', 'source_title'] as const

const GUIDANCE_PREFIXES = ['RSHE-', 'KCSIE-', 'PHONE-']
const ISO = /^\d{4}-\d{2}-\d{2}$/

/** "phone-free" is "phone free"; "4Cs" and "16 to 19" are left alone. Long
 *  dashes become a comma, which is how the house writes the same pause. */
export function unhyphenate(s: string): string {
  return s
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/(?<=[A-Za-z0-9])-(?=[A-Za-z0-9])/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim()
}

export function mapStatus(id: string, source: string, effectiveDate: string | null, today: string): Status | null {
  switch (source.trim().toLowerCase()) {
    case 'statutory':
      if (GUIDANCE_PREFIXES.some(p => id.startsWith(p))) return 'statutory_guidance'
      return effectiveDate && effectiveDate <= today ? 'in_force' : 'in_force_from'
    case 'guidance': return 'non_statutory'
    case 'expected': return 'inspection_framework'
    case 'proposed': return 'announced_not_law'
    default: return null
  }
}

export function buildRegister(
  csvText: string,
  overrides: Record<string, RegisterOverride>,
  opts: { today: string; allowedHosts: string[]; reviewedOn?: string },
): { rows: RegisterRow[]; problems: string[] } {
  const problems: string[] = []
  const { header, rows: raw } = parseCsvObjects(csvText)
  const missing = REGISTER_HEADER.filter(h => !header.includes(h))
  if (missing.length) return { rows: [], problems: [`The register CSV is missing columns: ${missing.join(', ')}`] }

  const seen = new Set<string>()
  const rows: RegisterRow[] = []
  raw.forEach((r, i) => {
    const id = r.id.trim()
    const where = `${id || `row ${i + 2}`}`
    if (!id) { problems.push(`row ${i + 2}: no id`); return }
    if (seen.has(id)) problems.push(`${where}: the id appears twice`)
    seen.add(id)

    const o = overrides[id]
    if (!o) { problems.push(`${where}: no entry in register-overrides.json, so it has no topic or applies_to tokens`); return }
    if (!o.topic) problems.push(`${where}: the override names no topic`)
    const tokens = o.applies_to ?? []
    if (!tokens.length) problems.push(`${where}: the override names no applies_to tokens`)
    for (const t of tokens) if (!isAppliesToken(t)) problems.push(`${where}: unknown applies_to token "${t}"`)

    const date = ISO.test(r.effective_date.trim()) ? r.effective_date.trim() : null
    const status = o.status ?? mapStatus(id, r.status, date, opts.today)
    if (!status || !STATUSES.includes(status)) { problems.push(`${where}: status "${r.status}" does not map to a checker status`); return }
    if (!date && !o.effective_note && r.effective_date.trim() && r.effective_date.trim().toUpperCase() !== 'TBC') {
      problems.push(`${where}: the date "${r.effective_date}" is not yyyy-mm-dd and the override gives no effective_note`)
    }

    let host = ''
    try { host = new URL(r.source_url.trim()).host } catch { /* reported below */ }
    if (!r.source_url.trim().startsWith('https://') || !opts.allowedHosts.includes(host)) {
      problems.push(`${where}: the source "${r.source_url}" is not https on an allowed host (config/schools-checker.json)`)
    }
    if (!r.source_title.trim()) problems.push(`${where}: no source title`)

    const pick = (field: 'requirement' | 'ofsted_looks_at' | 'evidence_to_show' | 'source_title') =>
      (o.text?.[field] ?? r[field] ?? '').trim()
    const pub = (s: string | undefined | null) => (s && s.trim() ? unhyphenate(s) : null)
    const confidence = r.confidence.trim().toLowerCase()
    const lastChecked = ISO.test(r.last_checked.trim()) ? r.last_checked.trim() : null

    rows.push({
      id,
      topic: (o.topic ?? 'other') as Topic,
      requirement: unhyphenate(pick('requirement')),
      applies_to: tokens,
      applies_to_note: pub(o.applies_to_note ?? r.applies_to),
      status,
      source_status: r.status.trim(),
      effective_date: date,
      effective_note: pub(o.effective_note),
      ofsted_looks_at: pub(pick('ofsted_looks_at')),
      evidence_to_show: pub(pick('evidence_to_show')),
      source_title: unhyphenate(pick('source_title')),
      source_url: r.source_url.trim(),
      last_checked: lastChecked,
      // "Reviewed by Justin Phillips on" is a person's date, so it is never
      // filled in by the research date: empty until the import is run with
      // --reviewed-on after he has read the register (the launch list).
      last_verified: opts.reviewedOn ?? null,
      confidence: confidence === 'high' || confidence === 'medium' || confidence === 'low' ? confidence : null,
      notes: r.notes.trim() || null,
      public: o.public ?? confidence !== 'low',
      sort_order: (i + 1) * 10,
    })
  })

  for (const id of Object.keys(overrides)) if (!seen.has(id)) problems.push(`${id}: in register-overrides.json but not in the CSV`)
  return { rows, problems }
}
