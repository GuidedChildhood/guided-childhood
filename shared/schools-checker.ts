// THE REQUIREMENT CHECKER'S RULES OF DISPLAY (Phase 1, 1 December 2026).
//
// One file both apps read: the schools app renders the checklist page from it
// (schools/app/check/[urn]) and the parent app builds the emailed PDF from it
// (lib/checker/pdf.ts), so the page and the PDF can never disagree about which
// lines apply to a school or what a status is called.
//
// Pure functions and constants only. No database, no React, no imports, so the
// guards and the unit tests run it under plain node with type stripping.
//
// Plan: plans/week-of-2026-11-30-requirement-checker-plan.md
// Spec: plans/week-of-2026-11-30-requirement-checker-spec.md, sections 2.1, 2.3, 4.4

export type Topic = 'online_safety' | 'rshe' | 'phones' | 'filtering_monitoring' | 'ofsted' | 'u16_ban' | 'other'

export type Status =
  | 'in_force'
  | 'in_force_from'
  | 'statutory_guidance'
  | 'non_statutory'
  | 'inspection_framework'
  | 'announced_not_law'
  | 'consultation'
  | 'withdrawn'

export const STATUSES: Status[] = [
  'in_force', 'in_force_from', 'statutory_guidance', 'non_statutory',
  'inspection_framework', 'announced_not_law', 'consultation', 'withdrawn',
]

/** The groups on the page, in order. Titles are what a head reads. */
export const TOPICS: { id: Topic; title: string; intro: string }[] = [
  { id: 'online_safety', title: 'Safeguarding and online safety', intro: 'Keeping children safe in education 2026, the statutory safeguarding guidance every school follows.' },
  { id: 'rshe', title: 'RSHE', intro: 'The revised statutory guidance for Relationships, Sex and Health Education, in effect from 1 September 2026.' },
  { id: 'phones', title: 'Phones', intro: 'The mobile phones in schools guidance, which became statutory on 29 June 2026.' },
  { id: 'filtering_monitoring', title: 'Filtering, monitoring and digital standards', intro: 'What KCSIE asks of your filtering and monitoring, and the DfE standards that show how.' },
  { id: 'ofsted', title: 'What Ofsted looks at', intro: 'From the school inspection toolkit, version 2.0, in use from 7 September 2026.' },
  { id: 'u16_ban', title: 'Coming next: the under 16 social media ban', intro: 'From 26 May 2027, under regulations laid in Parliament on 8 December 2026 that both Houses still have to approve. They bind the platforms, not schools.' },
  { id: 'other', title: 'Also on the way, and good to know', intro: 'Changes with a date still to come, and rules for platforms that shape what you teach.' },
]

/** Every token the register may use in applies_to. */
export const APPLIES_TOKENS = [
  'all', 'primary', 'secondary', 'all_through', 'special', 'ap', 'eyfs',
  'maintained', 'academy', 'free_school', 'independent', 'sixth_form', 'post16',
  // Binds platforms or government rather than schools: shown as good to know.
  'context',
] as const
export type AppliesToken = (typeof APPLIES_TOKENS)[number]

export function isAppliesToken(t: string): t is AppliesToken {
  return (APPLIES_TOKENS as readonly string[]).includes(t)
}

/** The public fields of one register row, as the pages and the PDF read it. */
export type Requirement = {
  id: string
  topic: Topic
  requirement: string
  applies_to: string[]
  applies_to_note: string | null
  status: Status
  effective_date: string | null
  effective_note: string | null
  ofsted_looks_at: string | null
  evidence_to_show: string | null
  source_title: string
  source_url: string
  last_checked: string | null
  last_verified: string | null
  sort_order: number
}

/** The directory fields the applies_to engine needs. */
export type SchoolProfileInput = {
  phase: string | null
  establishment_type: string | null
  has_sixth_form: boolean | null
  statutory_low_age: number | null
  statutory_high_age: number | null
}

// ── The applies_to engine (spec 4.4) ────────────────────────────────

/** The tokens a school answers to, from its Ofsted MI or GIAS fields. */
export function schoolTokens(s: SchoolProfileInput): Set<AppliesToken> {
  const out = new Set<AppliesToken>(['all'])
  const phase = (s.phase ?? '').toLowerCase()
  const low = s.statutory_low_age
  const high = s.statutory_high_age
  const teachesPrimary = low !== null && low <= 10
  const teachesSecondary = high !== null && high >= 12

  if (phase === 'primary') out.add('primary')
  if (phase === 'secondary') {
    out.add('secondary')
    // Ofsted's phase has no all through; a secondary that takes pupils at
    // four or five is one.
    if (low !== null && low <= 5) { out.add('primary'); out.add('all_through') }
  }
  if (phase === 'all-through' || phase === 'all through' || phase === 'all_through') {
    out.add('primary'); out.add('secondary'); out.add('all_through')
  }
  if (phase === 'nursery') out.add('eyfs')
  if (phase === 'special' || phase === 'alternative provision') {
    out.add(phase === 'special' ? 'special' : 'ap')
    // A special school or alternative provision teaches the RSHE of the ages
    // it takes. With no ages known, both, which is the safer reading.
    if (teachesPrimary || low === null) out.add('primary')
    if (teachesSecondary || high === null) out.add('secondary')
  }
  if (low !== null && low <= 4 && phase !== 'secondary') out.add('eyfs')
  if (s.has_sixth_form || (high !== null && high >= 17)) { out.add('sixth_form'); out.add('post16') }

  const type = (s.establishment_type ?? '').toLowerCase()
  if (type.startsWith('academy') || type.startsWith('free school')) out.add('academy')
  if (type.startsWith('free school')) out.add('free_school')
  if (/community|voluntary|foundation|la nursery|pupil referral/.test(type)) out.add('maintained')
  if (/independent/.test(type)) out.add('independent')
  return out
}

/** Does this line apply to this school?
 *   yes      the school is in scope
 *   no       it is not (shown folded, with its count, never hidden silently)
 *   context  it binds platforms or government; good to know
 *   check    a token we do not know: shown, with "check whether this applies" */
export type Applies = 'yes' | 'no' | 'context' | 'check'

export function applies(reqTokens: string[], school: Set<AppliesToken>): Applies {
  const tokens = reqTokens.length ? reqTokens : ['all']
  if (tokens.some(t => !isAppliesToken(t))) return 'check'
  if (tokens.includes('context')) return 'context'
  return tokens.some(t => school.has(t as AppliesToken)) ? 'yes' : 'no'
}

export type ChecklistItem = { req: Requirement; applies: Applies }
export type ChecklistGroup = { topic: Topic; title: string; intro: string; items: ChecklistItem[] }

/** The page and the PDF, grouped. Lines that do not apply come back in
 *  `notForYou`, so the page can say how many and why. */
export function buildChecklist(reqs: Requirement[], school: Set<AppliesToken>): { groups: ChecklistGroup[]; notForYou: Requirement[] } {
  const notForYou: Requirement[] = []
  const byTopic = new Map<Topic, ChecklistItem[]>()
  for (const req of [...reqs].sort((a, b) => a.sort_order - b.sort_order)) {
    const a = applies(req.applies_to, school)
    if (a === 'no') { notForYou.push(req); continue }
    const list = byTopic.get(req.topic) ?? []
    list.push({ req, applies: a })
    byTopic.set(req.topic, list)
  }
  const groups = TOPICS
    .filter(t => (byTopic.get(t.id) ?? []).length > 0)
    .map(t => ({ topic: t.id, title: t.title, intro: t.intro, items: byTopic.get(t.id)! }))
  return { groups, notForYou }
}

/** "a primary school", "an all through school": for "N lines do not apply to …". */
export function schoolKindWords(school: Set<AppliesToken>): string {
  if (school.has('all_through')) return 'an all through school'
  if (school.has('special')) return 'a special school'
  if (school.has('ap')) return 'an alternative provision school'
  if (school.has('primary') && !school.has('secondary')) return 'a primary school'
  if (school.has('secondary') && !school.has('primary')) return 'a secondary school'
  if (school.has('eyfs') && !school.has('primary')) return 'a nursery school'
  return 'your school'
}

// ── Words for status and dates ──────────────────────────────────────

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "2026-09-01" is "1 September 2026". Anything else comes back as given. */
export function longDate(iso: string | null | undefined): string {
  if (!iso) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (!m) return iso
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`
}

/** Today in London as yyyy-mm-dd, the date every "since" and "from" is read against. */
export function londonToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
}

export type Tone = 'firm' | 'soft' | 'coming'

/** The chip on a card. The words carry the status on their own (spec risk 12:
 *  never by colour alone); the tone only picks the chip's colour. */
export function statusChip(req: Pick<Requirement, 'status' | 'effective_date'>, today: string): { label: string; tone: Tone } {
  const future = !!req.effective_date && req.effective_date > today
  switch (req.status) {
    case 'in_force': return { label: 'In force', tone: 'firm' }
    case 'in_force_from':
      if (future) return { label: `In force from ${longDate(req.effective_date)}`, tone: 'coming' }
      if (req.effective_date) return { label: 'In force', tone: 'firm' }
      return { label: 'Passed, start date not set', tone: 'coming' }
    case 'statutory_guidance':
      return future ? { label: `Statutory guidance from ${longDate(req.effective_date)}`, tone: 'coming' } : { label: 'Statutory guidance', tone: 'firm' }
    case 'non_statutory': return { label: 'DfE guidance', tone: 'soft' }
    case 'inspection_framework': return { label: 'What inspectors look at', tone: 'soft' }
    case 'announced_not_law': return { label: 'Announced, not yet in force', tone: 'coming' }
    case 'consultation': return { label: 'Out for consultation', tone: 'coming' }
    case 'withdrawn': return { label: 'Withdrawn', tone: 'soft' }
  }
}

/** The date line under the chip. A note in the register's own words wins,
 *  then the date, then "No fixed date". Empty when the chip already says it. */
export function dateLine(req: Pick<Requirement, 'status' | 'effective_date' | 'effective_note'>, today: string): string {
  if (req.effective_note) return req.effective_note
  if (!req.effective_date) return 'No fixed date'
  const chip = statusChip(req, today).label
  if (chip.includes(longDate(req.effective_date))) return ''
  return req.effective_date > today ? `From ${longDate(req.effective_date)}` : `Since ${longDate(req.effective_date)}`
}

// ── What the page asks, and how short a row can be (quick fill, 2 December 2026) ──

/** Does this line ask the school where it stands? Only where there is something
 *  to have in place today: the line applies, it is in force, and it is law or
 *  guidance. "What inspectors look at" is the same duty seen from the other
 *  side, and a line that is announced, out for consultation or dated in the
 *  future has nothing to tick yet. Those stay on the page as good to know rows
 *  with no question (Justin, 2 December 2026: "way too long to ask for status
 *  on each"). */
export function asksStatus(item: ChecklistItem, today: string): boolean {
  if (item.applies === 'context') return false
  const { status } = item.req
  if (status === 'inspection_framework' || status === 'announced_not_law' || status === 'consultation' || status === 'withdrawn') return false
  return statusChip(item.req, today).tone !== 'coming'
}

/** The first clause of a register line, as the row's headline. The register's
 *  sentences run to 450 characters, so a row leads with the opening clause and
 *  the fold carries the line in full; print opens every fold. Cuts at the first
 *  sentence end, colon or semicolon that leaves at least 24 characters, then,
 *  if that is still long, at a comma. Never rewrites a word. Returns the whole
 *  line when it is already short. */
export function headlineOf(requirement: string): string {
  const t = requirement.trim()
  if (t.length <= 110) return t.replace(/[.]$/, '')
  let cut = -1
  const stops = /[.:;](?=\s)/g
  for (let m = stops.exec(t); m; m = stops.exec(t)) {
    if (m.index >= 24) { cut = m.index; break }
  }
  if (cut === -1 || cut > 130) {
    const comma = t.indexOf(', ', 40)
    if (comma !== -1 && comma <= 130) cut = comma
  }
  if (cut === -1 || cut > 170) return t.replace(/[.]$/, '')
  return t.slice(0, cut)
}

// ── The Ofsted panel (spec 2.3) ─────────────────────────────────────

/** Report card evaluation areas, in the order Ofsted publishes them. */
export const OFSTED_AREAS = [
  'Safeguarding standards',
  'Inclusion',
  'Curriculum and teaching',
  'Achievement',
  'Attendance and behaviour',
  'Personal development and wellbeing',
  'Early years',
  'Post-16 provision',
  'Leadership and governance',
] as const

/** The area name as a page shows it. Ofsted's own label, with its one hyphen
 *  written as words, because rule 4 forbids a dash anywhere in copy. */
export function areaLabel(area: string): string {
  return area === 'Post-16 provision' ? 'Post 16 provision' : area
}

/** Ofsted's MI codes for a category of concern, in Ofsted's words. */
const CONCERN_WORDS: Record<string, string> = {
  SM: 'Special measures',
  SWK: 'Serious weaknesses',
  RSI: 'Requires significant improvement',
}
export function concernWords(code: string | null | undefined): string | null {
  const c = (code ?? '').trim().toUpperCase()
  if (!c || c === 'NULL') return null
  return CONCERN_WORDS[c] ?? c
}

/** "BS48 3AB" shows as "BS48" on a results list. */
export function outwardCode(postcode: string | null | undefined): string {
  return (postcode ?? '').trim().split(/\s+/)[0]?.toUpperCase() ?? ''
}

/** Search input that looks like the start of a postcode. */
export function looksLikePostcode(q: string): boolean {
  return /^[A-Z]{1,2}[0-9]/i.test(q.replace(/\s/g, ''))
}

// ── The launch region and the consent wording ───────────────────────

/** Justin, decision 2, 1 December 2026: the five LAs. Adding an area is a line
 *  here plus a re-import (scripts/schools-data/import-ofsted-mi.mjs). */
export const CHECKER_REGION = {
  name: 'the South West',
  localAuthorities: ['North Somerset', 'Bristol', 'Bath and North East Somerset', 'Somerset', 'South Gloucestershire'],
}

/** The unticked box. The version is stored with every tick, so what a person
 *  agreed to can always be shown; change the words, change the version. */
export const CONSENT = {
  version: 'checker-updates-2026-12-01',
  text: 'Also tell me when one of these rules changes. About once a month at most. Stop any time.',
}

// ── Copy shared by the page, the PDF and the emails ─────────────────

export const CHECKER_DISCLAIMER = 'A guide to the official sources, not legal advice.'
export const OGL_LINE = 'Contains public sector information licensed under the Open Government Licence v3.0.'
export const OFSTED_CAVEAT = 'These are Ofsted\'s own words from its published data, updated monthly. Ofsted does not compare report cards with the old grades, and neither do we.'
