import { parseCsvObjects } from './csv'

// THE OFSTED MONTHLY MANAGEMENT INFORMATION FILE, PARSED (Requirement checker,
// Phase 1, 1 December 2026).
//
// "Management information: state funded schools, latest inspections as at
// <date>" (OGL). One row per open state funded school, carrying both the
// school's directory fields (phase, type, ages, sixth form, trust, postcode)
// and its latest inspection under each framework. The local import uses it
// for both the directory and the inspections today; the Phase 2 cron
// (/api/cron/ofsted-mi) will call the same parser on each new month's file.
//
// FAIL CLOSED. The header is checked column by column against the file we
// built this on. A renamed, missing or new column throws and imports nothing,
// because a shifted column would put one area's outcome under another area's
// name on a page a head teacher reads about their own school (spec risk 3).
//
// WHAT IS NEVER KEPT. The previous framework's single word grades (Justin,
// decision 1, 1 December 2026: date, type and link only). The IDACI quintile,
// religious character and constituency are in the file and are not read: the
// checker has no use for them, and data we do not hold cannot be misused.

export const MI_HEADER = [
  'Web Link', 'URN', 'LAESTAB', 'School name', 'Ofsted phase', 'Type of education', 'School open date',
  'Admissions policy', 'Sixth form', 'Designated religious character', 'Religious ethos', 'Faith grouping',
  'Ofsted region', 'Region', 'Local authority', 'Parliamentary constituency', 'Postcode',
  'Multi-academy trust UID', 'Multi-academy trust name', 'Academy sponsor UID', 'Academy sponsor name',
  'The income deprivation affecting children index (IDACI) quintile', 'Total number of pupils',
  'Statutory lowest age', 'Statutory highest age', 'Inspection number of latest full inspection',
  'Inspection type', 'Inspection type grouping', 'Event type grouping', 'Inspection start date',
  'Publication date', 'Does the latest full inspection relate to the URN of the current school?',
  'URN at time of latest full inspection', 'LAESTAB at time of latest full inspection',
  'School name at time of latest full inspection', 'School type at time of latest full inspection',
  'Category of concern', 'Safeguarding standards', 'Inclusion', 'Curriculum and teaching', 'Achievement',
  'Attendance and behaviour', 'Personal development and wellbeing', 'Early years (where applicable)',
  'Post-16 provision (where applicable)', 'Leadership and governance',
  'Inspection number of latest OEIF graded inspection', 'Inspection type of latest OEIF graded inspection',
  'Inspection type grouping of latest OEIF graded inspection', 'Event type grouping of latest OEIF graded inspection',
  'Inspection start date of latest OEIF graded inspection', 'Publication date of latest OEIF graded inspection',
  'Does the latest OEIF graded inspection relate to the URN of the current school?',
  'URN at time of latest OEIF graded inspection', 'LAESTAB at time of latest OEIF graded inspection',
  'School name at time of latest OEIF graded inspection', 'School type at time of latest OEIF graded inspection',
  'Latest OEIF category of concern', 'Latest OEIF overall effectiveness', 'Latest OEIF quality of education',
  'Latest OEIF behaviour and attitudes', 'Latest OEIF personal development',
  'Latest OEIF effectiveness of leadership and management', 'Latest OEIF safeguarding is effective?',
  'Latest OEIF early years provision (where applicable)', 'Latest OEIF sixth form provision (where applicable)',
  'Latest ungraded inspection number', 'Date of latest ungraded inspection', 'Ungraded inspection publication date',
  'Does the ungraded inspection relate to the URN of the current school?', 'URN at time of ungraded inspection',
  'LAESTAB at time of ungraded inspection', 'School name at time of ungraded inspection',
  'School type at time of ungraded inspection', 'Ungraded inspection overall outcome', 'Most recent category of concern',
] as const

/** The report card areas: the MI column, and the area name stored and shown. */
const AREA_COLUMNS: [string, string][] = [
  ['Safeguarding standards', 'Safeguarding standards'],
  ['Inclusion', 'Inclusion'],
  ['Curriculum and teaching', 'Curriculum and teaching'],
  ['Achievement', 'Achievement'],
  ['Attendance and behaviour', 'Attendance and behaviour'],
  ['Personal development and wellbeing', 'Personal development and wellbeing'],
  ['Early years (where applicable)', 'Early years'],
  ['Post-16 provision (where applicable)', 'Post-16 provision'],
  ['Leadership and governance', 'Leadership and governance'],
]

export type DirectoryRow = {
  urn: number
  name: string
  la_code: string | null
  la_name: string
  phase: string | null
  establishment_type: string | null
  type_group: string | null
  has_sixth_form: boolean | null
  statutory_low_age: number | null
  statutory_high_age: number | null
  postcode: string | null
  postcode_compact: string | null
  town: string | null
  pupils: number | null
  trust_uid: string | null
  trust_name: string | null
  is_open: boolean
  gias_date: string | null
}

export type InspectionRow = {
  urn: number
  inspection_number: string
  framework: 'report_card' | 'previous'
  previous_kind: 'graded' | 'ungraded' | null
  inspection_type: string | null
  inspection_start: string | null
  publication_date: string | null
  category_of_concern: string | null
  areas: { area: string; outcome: string }[]
  relates_to_current_urn: boolean | null
  urn_at_inspection: number | null
  report_url: string | null
  source_file_url: string | null
  source_published: string | null
}

export class MiHeaderError extends Error {}

/** Throws unless the header is exactly the one this parser was built on. */
export function checkMiHeader(header: string[]): void {
  const missing = MI_HEADER.filter(h => !header.includes(h))
  const unknown = header.filter(h => !(MI_HEADER as readonly string[]).includes(h))
  const moved = MI_HEADER.findIndex((h, i) => header[i] !== h)
  if (missing.length || unknown.length || moved !== -1) {
    throw new MiHeaderError(
      `The Ofsted MI header is not the one this importer knows. ` +
      `Missing: ${missing.join('; ') || 'none'}. New: ${unknown.join('; ') || 'none'}. ` +
      (moved !== -1 ? `First difference at column ${moved + 1} ("${header[moved] ?? ''}" where "${MI_HEADER[moved]}" was expected). ` : '') +
      `Nothing was imported.`,
    )
  }
}

/** Ofsted writes missing values as NULL and dates as dd/mm/yyyy. */
export function miValue(raw: string | undefined): string | null {
  const v = (raw ?? '').trim()
  return v === '' || v.toUpperCase() === 'NULL' ? null : v
}

export function miDate(raw: string | undefined): string | null {
  const v = miValue(raw)
  if (!v) return null
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v)
  if (!m) throw new MiHeaderError(`Not a dd/mm/yyyy date in the Ofsted MI file: "${v}". Nothing was imported.`)
  return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`
}

function miInt(raw: string | undefined): number | null {
  const v = miValue(raw)
  if (!v) return null
  const n = Number(v.replace(/,/g, ''))
  return Number.isFinite(n) ? Math.trunc(n) : null
}

function yesNo(raw: string | undefined): boolean | null {
  const v = (miValue(raw) ?? '').toLowerCase()
  return v === 'yes' ? true : v === 'no' ? false : null
}

export function typeGroup(type: string | null): string | null {
  const t = (type ?? '').toLowerCase()
  if (!t) return null
  if (t.startsWith('free school')) return 'Free schools'
  if (t.startsWith('academy')) return 'Academies'
  if (/community|voluntary|foundation|la nursery|pupil referral/.test(t)) return 'Local authority maintained schools'
  return null
}

export function compactPostcode(pc: string | null): string | null {
  return pc ? pc.replace(/\s/g, '').toUpperCase() : null
}

/** Directory rows and inspection rows for the given local authorities. */
export function parseMi(
  text: string,
  opts: { localAuthorities: string[]; sourceFileUrl?: string; sourcePublished?: string },
): { directory: DirectoryRow[]; inspections: InspectionRow[] } {
  const { header, rows } = parseCsvObjects(text)
  checkMiHeader(header)
  const las = new Set(opts.localAuthorities)
  const directory: DirectoryRow[] = []
  const inspections: InspectionRow[] = []

  for (const r of rows) {
    if (!las.has(r['Local authority'])) continue
    const urn = miInt(r['URN'])
    if (!urn) continue
    const laestab = miValue(r['LAESTAB'])
    const type = miValue(r['Type of education'])
    const sixth = miValue(r['Sixth form'])
    const postcode = miValue(r['Postcode'])
    directory.push({
      urn,
      name: r['School name'].trim(),
      la_code: laestab ? laestab.slice(0, 3) : null,
      la_name: r['Local authority'],
      phase: miValue(r['Ofsted phase']),
      establishment_type: type,
      type_group: typeGroup(type),
      has_sixth_form: sixth === 'Has a sixth form' ? true : sixth === 'Does not have a sixth form' ? false : null,
      statutory_low_age: miInt(r['Statutory lowest age']),
      statutory_high_age: miInt(r['Statutory highest age']),
      postcode,
      postcode_compact: compactPostcode(postcode),
      town: null,
      pupils: miInt(r['Total number of pupils']),
      trust_uid: miValue(r['Multi-academy trust UID']),
      trust_name: miValue(r['Multi-academy trust name']),
      is_open: true,
      gias_date: opts.sourcePublished ?? null,
    })

    const report = (miValue(r['Web Link']) ?? `https://www.ofsted.gov.uk/inspection-reports/find-inspection-report/provider/ELS/${urn}`)
      .replace(/^http:\/\//, 'https://')
    const base = { urn, report_url: report, source_file_url: opts.sourceFileUrl ?? null, source_published: opts.sourcePublished ?? null }

    // The report card, when the school has had one.
    const rcNumber = miValue(r['Inspection number of latest full inspection'])
    const rcStart = miDate(r['Inspection start date'])
    if (rcNumber && rcStart) {
      inspections.push({
        ...base,
        inspection_number: rcNumber,
        framework: 'report_card',
        previous_kind: null,
        inspection_type: miValue(r['Inspection type']),
        inspection_start: rcStart,
        publication_date: miDate(r['Publication date']),
        category_of_concern: miValue(r['Category of concern']),
        areas: AREA_COLUMNS
          .map(([col, area]) => ({ area, outcome: miValue(r[col]) ?? '' }))
          .filter(a => a.outcome && a.outcome !== 'Not applicable'),
        relates_to_current_urn: yesNo(r['Does the latest full inspection relate to the URN of the current school?']),
        urn_at_inspection: miInt(r['URN at time of latest full inspection']),
      })
    }

    // The latest inspection under the previous framework: graded or ungraded,
    // whichever is later. Date, type and link only; no grade is read.
    const graded = {
      number: miValue(r['Inspection number of latest OEIF graded inspection']),
      start: miDate(r['Inspection start date of latest OEIF graded inspection']),
      published: miDate(r['Publication date of latest OEIF graded inspection']),
      type: miValue(r['Inspection type of latest OEIF graded inspection']),
      relates: yesNo(r['Does the latest OEIF graded inspection relate to the URN of the current school?']),
      urnAt: miInt(r['URN at time of latest OEIF graded inspection']),
    }
    const ungraded = {
      number: miValue(r['Latest ungraded inspection number']),
      start: miDate(r['Date of latest ungraded inspection']),
      published: miDate(r['Ungraded inspection publication date']),
      type: 'Ungraded inspection',
      relates: yesNo(r['Does the ungraded inspection relate to the URN of the current school?']),
      urnAt: miInt(r['URN at time of ungraded inspection']),
    }
    const pick = graded.start && (!ungraded.start || graded.start >= ungraded.start)
      ? { ...graded, kind: 'graded' as const }
      : ungraded.start ? { ...ungraded, kind: 'ungraded' as const } : null
    if (pick?.number && pick.start) {
      inspections.push({
        ...base,
        inspection_number: pick.number,
        framework: 'previous',
        previous_kind: pick.kind,
        inspection_type: pick.type,
        inspection_start: pick.start,
        publication_date: pick.published,
        category_of_concern: null,
        areas: [],
        relates_to_current_urn: pick.relates,
        urn_at_inspection: pick.urnAt,
      })
    }
  }
  return { directory, inspections }
}
