// THE CASEBOOK, the pure half (DiGi plan week 3; 15 December 2026).
//
// Everything here is a plain function, so the rules that matter are unit
// tests (lib/digi/casebook.test.ts): which approved cases a parent's message
// pulls in, the prompt block they arrive in, the on and off switch, and the
// SQL that seeds the drafts. The loader that reads the table is
// lib/digi/casebook.ts.
//
// HOW A CASE IS CHOSEN
// By meaning when the embedding service is configured and the row has an
// embedding (the match_digi_casebook function, migration 434), otherwise by
// the words a message shares with the case, with a small lift for the child's
// own age band. Either way at most TWO cases, and only above a floor, because
// a loosely related example is worse than none: it nudges DiGi towards an
// answer to a question the parent did not ask.

import type { AgeBand } from '@/lib/content/stages'
import type { CasebookDraft } from './casebook-drafts'

export interface CasebookCase {
  slug: string
  ageBand: string
  situation: string
  reply: string
  why: string
  tags: string[]
}

const BANDS: AgeBand[] = ['4-7', '8-10', '11-13', '13-15', '16+']
/** A stored age band, or null when it is not one of ours. */
export function toBand(v: string | null | undefined): AgeBand | null {
  return (BANDS as string[]).includes(v ?? '') ? (v as AgeBand) : null
}

export const MAX_CASES = 2
/** Shared word score a case needs before it is shown at all. */
export const LEXICAL_FLOOR = 2
/** Cosine similarity a case needs when ranked by meaning. */
export const SEMANTIC_FLOOR = 0.45

/**
 * The switch. DIGI_CASEBOOK=on turns it on for parents; anything else is off.
 * Off by default because the plan's rule is evals first: it goes live only if
 * the same suite scores at least as well with it on (plan Day 15).
 */
export function casebookOn(env: Record<string, string | undefined> = process.env): boolean {
  return (env.DIGI_CASEBOOK ?? '').trim().toLowerCase() === 'on'
}

const STOP = new Set(('a an and are as at be but by can do does for from get got has have he her him his how i if in into is it its just me my no not of on or our out she so that the their them then there they this to too up us was we what when where which who will with would you your yours very really every all any about after again am been before being both did each few more most much off only other over own same some such than these those through under until why yes yet ' +
  'child son daughter kid kids year old years like want know think going one also make').split(' '))

/** Lower case content words, with a light plural fold, for overlap scoring. */
export function words(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter(w => w.length > 2 && !STOP.has(w))
    .map(w => (w.length > 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w))
}

/**
 * How well a parent's message matches a case: shared content words between
 * the message and the case's situation and tags (tags count double, since they
 * were written for exactly this), plus one for the child's age band.
 */
export function lexicalScore(message: string, c: Pick<CasebookCase, 'situation' | 'tags' | 'ageBand'>, band: AgeBand | null): number {
  const asked = new Set(words(message))
  if (asked.size === 0) return 0
  const situation = new Set(words(c.situation))
  const tagWords = new Set(c.tags.flatMap(t => words(t)))
  let score = 0
  for (const w of asked) {
    if (tagWords.has(w)) score += 2
    else if (situation.has(w)) score += 1
  }
  if (score > 0 && band && c.ageBand === band) score += 1
  return score
}

/** The best cases by shared words, above the floor, at most MAX_CASES. */
export function rankLexical(message: string, cases: CasebookCase[], band: AgeBand | null): CasebookCase[] {
  return cases
    .map(c => ({ c, s: lexicalScore(message, c, band) }))
    .filter(x => x.s >= LEXICAL_FLOOR)
    .sort((a, b) => b.s - a.s || a.c.slug.localeCompare(b.c.slug))
    .slice(0, MAX_CASES)
    .map(x => x.c)
}

/**
 * The prompt block. It sits after the learned rules and says, in so many
 * words, that a case is an example and never a rule: the crisis rule, the
 * safeguarding route and the non negotiables all sit above it.
 */
export function casebookBlock(cases: CasebookCase[]): string {
  if (cases.length === 0) return ''
  const body = cases.map((c, i) =>
    `CASE ${i + 1} (age ${c.ageBand})\nA parent asked: ${c.situation}\nAn approved answer: ${c.reply}\nWhy it is right: ${c.why}`).join('\n\n')
  return `APPROVED EXAMPLES (model answers Justin has read and approved, the nearest to this message). Use them to calibrate the shape and the tone: the decision first, one next step, the words to say. Answer THIS parent, about THIS child, from what they actually told you. Never copy a case's details into your reply, and never treat an example as a rule: the crisis rule, the safeguarding route, the image rule and every rule above win over anything here.\n\n${body}\n\n`
}

// ── THE SEED ─────────────────────────────────────────────────────────────────

const q = (s: string) => `'${s.replace(/'/g, "''")}'`
const arr = (xs: string[]) => (xs.length ? `array[${xs.map(q).join(', ')}]::text[]` : `'{}'::text[]`)

/**
 * The insert statements for the drafts, exactly as migration 434 holds them
 * between its seed markers. The test regenerates this and compares, so the
 * migration and lib/digi/casebook-drafts.ts can never drift apart. Guarded
 * with `on conflict do nothing`, so a re run never resets a decision.
 */
export function draftsToSql(drafts: CasebookDraft[]): string {
  return drafts.map(d =>
    `insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)\nvalues (${q(d.slug)}, ${q(d.from)}, ${q(d.ageBand)}, ${q(d.situation)}, ${q(d.reply)}, ${q(d.why)}, ${q(d.evidence)}, ${arr(d.sources)}, ${arr(d.tags)})\non conflict (slug) do nothing;`).join('\n\n')
}

export const SEED_START = '-- seed:start (generated from lib/digi/casebook-drafts.ts by draftsToSql; do not edit by hand)'
export const SEED_END = '-- seed:end'

// ── THE RULES EVERY CASE KEEPS ───────────────────────────────────────────────

/** Phrasings that smuggle in allow or deny (the list in lib/digi/system.ts). */
export const ALLOW_DENY = ['you should ban', 'just block it', 'take the phone away', "don't let them", 'do not let them', 'never allow', 'delete the app']

/**
 * What is wrong with a case's text, or null when it keeps every rule: not
 * empty, not a wall, no dashes, no allow or deny phrasing, and no figure that
 * looks like a statistic (DiGi never says a number from memory, and an
 * example that does would teach it to). Used by the drafts' test and by the
 * queue when Justin edits a reply before approving it.
 */
export function checkCaseText(text: string): string | null {
  const t = text.trim()
  if (!t) return 'It is empty.'
  if (t.length > 1400) return 'It is too long for a model answer. Keep it under about 200 words.'
  if (/[‐-―−]/.test(t) || /\s-\s/.test(t) || /\w-\w/.test(t)) return 'It has a dash in it. Use a comma or a full stop instead.'
  const lower = t.toLowerCase()
  const smuggled = ALLOW_DENY.find(p => lower.includes(p))
  if (smuggled) return `It says "${smuggled}", which is allow or deny. Name the conditions instead.`
  if (/\d\s?%|\bper ?cent\b|\b\d+ (?:times|percent)\b/i.test(t)) return 'It quotes a figure. DiGi never gives a number from memory, so leave it out.'
  return null
}
