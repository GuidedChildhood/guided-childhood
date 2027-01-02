// The ten tonight sheets (2 January 2027): one parent problem each, in the
// order parents raise them (content/seo/question-bank.md, 28 December 2026).
//
// Nothing here restates an answer. The steps, ages and "what makes it worse"
// are the guide's own (lib/content/guides.ts), and the words to say are its
// script, read from the scripts table when the sheet is made. This file adds
// the short title, the look, and the evidence lines in science.ts.

import { GUIDES, type Guide } from '@/lib/content/guides'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'
import type { StageId } from '@/lib/phone-plan/content'
import { SHEET_LIST } from './list'
import { SCIENCE, type SheetScience } from './science'

export type SheetFigure =
  | { kind: 'people'; lit: number; of: number }
  | { kind: 'bars'; rows: { label: string; value: number; shown: string }[] }

export type SheetScript = { say: string; not: string }

export type ProblemSheet = {
  slug: string
  title: string
  question: string
  promise: string
  ages: string
  tone: StageId
  friend: string
  /** Seven nights where the problem comes back nightly; a date to talk again where it does not. */
  follow: 'nights' | 'again'
  script: SheetScript
  steps: { title: string; body: string }[]
  avoid: { title: string; body: string }[]
  byAge: { age: string; body: string }[]
  science: SheetScience
}

export const SHEET_SLUGS = SHEET_LIST.map(x => x.slug)
/** What the file is called in a parent's downloads folder. */
export const sheetFilename = (slug: string) => `guided-childhood-${slug}.pdf`

/** Straight quotes become printed ones, and no line ends on one short word or
 *  parts a number from its "year". The words are untouched. */
const curl = (t: string) => t
  .replace(/ (\S{1,10})$/, '\u00a0$1').replace(/(\d) (year)/g, '$1\u00a0$2')
  .replace(/(^|[\s(])'/g, '$1\u2018').replace(/'/g, '\u2019')
  .replace(/(^|[\s(])"/g, '$1\u201c').replace(/"/g, '\u201d')
const both = <T extends object>(rows: T[]) =>
  rows.map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, typeof v === 'string' ? curl(v) : v])) as T)

export const sheetGuide = (slug: string): Guide | null =>
  SHEET_SLUGS.includes(slug) ? GUIDES.find(g => g.slug === slug) ?? null : null

/** Null when the slug is not a sheet, or its guide has lost a part the page needs. */
export function problemSheet(slug: string, script: { sayThis: string; notThis: string } | null): ProblemSheet | null {
  const look = SHEET_LIST.find(x => x.slug === slug)
  const guide = sheetGuide(slug)
  const science = SCIENCE[slug]
  if (!look || !guide?.steps || !guide.avoid || !guide.byAge || !science || !script) return null
  return {
    slug,
    title: curl(look.title),
    question: guide.question,
    promise: curl(guide.description),
    ages: guide.ages,
    tone: look.tone,
    friend: STAGE_CHARACTERS.find(c => c.stageId === look.tone)!.cutout,
    follow: look.nightly ? 'nights' : 'again',
    script: { say: curl(script.sayThis), not: curl(script.notThis) },
    steps: both(guide.steps.items),
    avoid: both(guide.avoid.items),
    byAge: both(guide.byAge.items),
    science: both([science])[0],
  }
}
