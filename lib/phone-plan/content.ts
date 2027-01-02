// THE FAMILY PHONE PLAN, AS WORDS (2 January 2027).
//
// The free thing the stage check offers: a printable plan for this child, at
// their stage. Justin's brief: "taken only from what the product already says
// for that stage (real content, proof paths, no invented advice)". So nothing
// here is written for the PDF. Every line is READ from the same objects the
// stage check result, the emails and DiGi read:
//
//   lib/content/stages.ts          the script, the action, your phone, the
//                                  device line, the warning signs, the next
//                                  stage's focus and script title
//   lib/content/agreement-clauses.ts  the promises on page one, in the words the
//                                  family agreement already uses
//   lib/content/guides.ts, refusal-ladder.ts  what to do when it slips, and the
//                                  reporting line, quoted word for word (the
//                                  test fails if the source moves on)
//   lib/content/stage-outcomes.ts  what the lessons teach at this stage,
//                                  word for word from content/modules
//
// Referenced, never copied, so a script rewritten on the result page is the
// script on the next plan anybody downloads. The one choice made here is which
// of those lines go under which heading, and where two stages would print the
// same line twice.
//
// Pure, no imports beyond content, so the test runs it with no database.

import { STAGES, type Stage } from '@/lib/content/stages'
import { STAGE_OUTCOMES, type StageOutcome } from '@/lib/content/stage-outcomes'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'
import { CLAUSES_BY_TYPE, DEVICE_SLEEP, type Clause } from '@/lib/content/agreement-clauses'

export type StageId = Stage['id']

export const PHONE_PLAN_SLUG = 'family-phone-plan'

export type PhonePlan = {
  stageId: StageId
  /** The cleaned first name, or null for "your child". */
  childName: string | null
  /** "Ava’s family phone plan" or "Your family phone plan". */
  title: string
  /** "Stage 2 · Builder · Ages 8 to 10" */
  eyebrow: string
  focus: string
  device: string
  /** The Planet Friend who fronts this stage: name and cutout path in public. */
  friend: { name: string; cutout: string }
  /** Page one: what the family promises each other. Nothing here talks to the
   *  parent about the child, because the child reads it and signs it. */
  promises: { title: string; line: string; writeIn?: string }[]
  /** Page two: the words, and the grown up's own part. */
  agree: {
    title: string
    sayThis: string
    theirReason: string | null
    notThis: string
    /** The one thing to do this week. */
    tonight: string
  }
  /** The bedtime script, only where a child has their own phone at 11 to 12. */
  bedtime: string | null
  /** What the grown up does with their own phone. */
  yourPhone: string
  /** What to do when the agreement is broken, by age. */
  slips: string
  notice: string[]
  /** The stage script's own why, or null where it is held back (see whyFor). */
  why: string | null
  /** The line under the signs: a pattern, not a diagnosis, and where help is. */
  noticeNote: string
  next: {
    /** null at Independent, the last stage. */
    stage: { name: string; ages: string; focus: string; scriptTitle: string } | null
    lessons: StageOutcome[]
  }
}

const BUILDER = STAGES.find(s => s.id === 2)!

/**
 * A first name, made safe to print. Letters (any alphabet), spaces, hyphens
 * turned to spaces (no dashes in anything we print), apostrophes; 24
 * characters. Anything else and it is dropped, so the name box can never put a
 * link or a sentence on a sheet. Empty means "your child".
 */
export function cleanChildName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const name = raw
    .normalize('NFC')
    .replace(/[-\u2010-\u2015]/g, ' ')
    .replace(/[`\u2018\u2019]/g, '\u2019')
    .replace(/'/g, '\u2019')
    .replace(/[^\p{L}\p{M}\u2019 ]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
  // Cut at a space, so a long name never ends on half a word.
  const short = name.length <= 24 ? name : (name.slice(0, 25).replace(/ [^ ]*$/, '').slice(0, 24))
  return short.length >= 1 ? short : null
}

export function isStageId(n: unknown): n is StageId {
  return n === 1 || n === 2 || n === 3 || n === 4 || n === 5
}

export function phonePlanFor(stageId: StageId, rawName?: unknown): PhonePlan {
  const stage = STAGES.find(s => s.id === stageId)!
  const next = STAGES.find(s => s.id === stageId + 1) ?? null
  const childName = cleanChildName(rawName)

  return printQuotes({
    stageId,
    childName,
    title: childName ? `${childName}\u2019s family phone plan` : 'Your family phone plan',
    eyebrow: `Stage ${stage.id} \u00b7 ${stage.name} \u00b7 ${stage.ages}`,
    focus: stage.focus,
    device: stage.device,
    friend: friendFor(stageId),
    promises: promisesFor(stageId),
    agree: {
      title: stage.script.title,
      sayThis: sayThisFor(stage),
      theirReason: stage.script.theirReason ?? null,
      notThis: stage.script.notThis,
      tonight: tonightFor(stage),
    },
    bedtime: stage.id === 3 ? BUILDER.script.sayThis : null,
    yourPhone: stage.yourPhone,
    slips: SLIPS[stageId],
    why: whyFor(stage),
    notice: stage.warningSigns.filter(w => !OFF_THE_SHEET.has(w)),
    // A pattern, not a diagnosis. "A gentle look, not an alarm" is the stage
    // quiz's own line (stage-quizzes.ts); the help line is the guides' own
    // (guides.ts, the content they did not go looking for).
    noticeNote: 'One of these on its own is common. A change that lasts is worth a gentle look, not an alarm. If something stays with them, Childline is free on 0800 1111, and your GP can help.' + (stage.id >= 3 ? ` ${CEOP_LINE} ceop.police.uk` : ''),
    next: {
      stage: next ? { name: next.name, ages: next.ages, focus: next.focus, scriptTitle: next.script.title } : null,
      lessons: STAGE_OUTCOMES[stageId],
    },
  })
}

// Two warning signs stay in the app, where DiGi can put them in context, and
// off the printed sheet, where a parent reads them as a verdict (clinical
// review, 2 January 2027):
//   Foundation's tantrum line: our own guide says these tears are "very common
//   between four and ten" (guides.ts), so printed under "worth noticing" it
//   makes normal behaviour look like a problem.
//   Shaper's online relationships line: the product's own rule is that for
//   LGBTQ+ young people an online community may be essential (stages.ts).
const OFF_THE_SHEET = new Set([
  STAGES.find(s => s.id === 1)!.warningSigns[0],
  STAGES.find(s => s.id === 4)!.warningSigns[2],
])

// ── PAGE ONE: THREE PROMISES (the design and research review, 2 January 2027) ──
//
// The first version printed the parent's own instructions on the sheet the
// child signs ("not because you are the bad guy", "a rule you are imposing").
// A child reads that as being handled. Every line is now from the family
// agreement, which is written as "we".
//
//   1  where devices sleep: bedrooms are out and the family chooses the spot, so
//      the rule is fixed and the choice is a real one. From 13 it is asked as a
//      question, because teens who own a decision keep it (stages.ts, Shaper).
//   2  the one clause that matters most at this age
//   3  the promise that makes the rest work, on every sheet
const clause = (type: string, key: string): Clause => CLAUSES_BY_TYPE[type].find(c => c.key === key)!
const SECOND: Record<StageId, { clause: Clause; option: number }> = {
  1: { clause: clause('first-screens', 'meals'), option: 0 },
  2: { clause: clause('tablet-games', 'ask-first'), option: 1 },
  3: { clause: clause('tablet-games', 'ask-first'), option: 1 },
  4: { clause: clause('social-ready', 'social-apps'), option: 2 },
  5: { clause: clause('independent', 'keep-talking'), option: 0 },
}
const WHEN_WRONG = clause('first-screens', 'when-wrong')

function promisesFor(id: StageId): PhonePlan['promises'] {
  const second = SECOND[id]
  return [
    { title: DEVICE_SLEEP.title, line: `${id >= 4 ? DEVICE_SLEEP.talk : DEVICE_SLEEP.options[3]}${id >= 4 ? '' : '.'}`, writeIn: 'Our spot' },
    { title: second.clause.title, line: `${second.clause.options[second.option]}.` },
    { title: WHEN_WRONG.title, line: `${WHEN_WRONG.options[0]}.` },
  ]
}

// ── QUOTED LINES ─────────────────────────────────────────────────────────────
// Sentences lifted from longer answers. Each must still be in its source word
// for word: content.test.ts checks them.
const SLIPS: Record<StageId, string> = {
  1: 'Say it once, stay warm, and let them be furious. A child who is upset but heard, with the rule still standing, is the good outcome.', // refusal-ladder.ts, close
  2: 'Agree one consequence for next time and keep it small.', // guides.ts, round the controls
  3: 'Agree one consequence for next time and keep it small.',
  4: 'Expect them to test the edges, and treat a slip as a reason to talk.', // guides.ts, ages 14 to 15
  5: 'Your part is to notice and to ask, more than to control.', // guides.ts, age 16
}
// guides.ts, a stranger messaging my child
const CEOP_LINE = 'Requests for photos, talk of keeping it secret, gifts, or a push to move to a private app are all reasons to report at the CEOP Safety Centre.'
// guides.ts, why the meltdown. In place of Foundation's own why, which says the
// rule "makes screen time safe" and builds self control for 13: more than the
// evidence shows (research review, 2 January 2027).
const WHY_ONE = 'Children get good at staying on a task years before they get good at leaving one. Stopping something you enjoy because someone else said so is a skill, and at five it has barely started.'
export const QUOTED = [...Object.values(SLIPS), CEOP_LINE, WHY_ONE]

// Explorer's own script says "open your feed", on a plan that recommends a
// phone with no feed, for a child under the apps' minimum age. Its algorithm
// conversation needs neither, so the words come from there.
function sayThisFor(stage: Stage): string {
  if (stage.id !== 3) return stage.script.sayThis
  return /"([^"]+)"/.exec(stage.challengeActions.start_conversation ?? '')?.[1] ?? stage.script.sayThis
}

// The one thing for the grown up this week, from the stage's own content.
//   Foundation: the timer, its first challenge action.
//   Explorer: its action is "open their feed together", see above, so the
//   safety words instead.
function tonightFor(stage: Stage): string {
  if (stage.id === 1) return stage.challengeActions.screens_takeover ?? stage.action
  if (stage.id === 3) return stage.challengeActions.online_safety ?? stage.action
  return stage.action
}

// The script's why, held back or trimmed where it says more than the evidence:
//   Foundation: see WHY_ONE.
//   Builder: its first sentence, "the one rule that never moves", is not true of
//   the plan from 13, where the family chooses. The evidence after it stays.
//   Explorer: it reads the Cambridge window (Orben and others, Nature
//   Communications 2022) as one highest risk window at 11 to 13, where the paper
//   found girls 11 to 13 and boys 14 to 15, as a population average.
function whyFor(stage: Stage): string | null {
  if (stage.id === 1) return WHY_ONE
  if (stage.id === 2) return stage.script.why.replace(/^Sleep is the one rule that never moves\. /, '')
  return stage.id === 3 ? null : stage.script.why
}

function friendFor(stageId: StageId): { name: string; cutout: string } {
  const c = STAGE_CHARACTERS.find(x => x.stageId === stageId)!
  return { name: c.name, cutout: c.cutout }
}

/** The download's file name: no spaces, no name of a child in it. */
export function phonePlanFilename(stageId: StageId): string {
  const stage = STAGES.find(s => s.id === stageId)!
  return `Family-phone-plan-${stage.name}.pdf`
}

/**
 * Splits a script on its [gap to fill] so the sheet can draw the gap as a line
 * to write on, with the hint under it. Text outside brackets comes back as is.
 */
export function splitGaps(text: string): { text: string; gap: boolean }[] {
  const out: { text: string; gap: boolean }[] = []
  const re = /\[([^\]]+)\]/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ text: text.slice(last, m.index), gap: false })
    out.push({ text: m[1], gap: true })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last), gap: false })
  return out
}

/** Straight quotes become printed ones: "like this" to “like this”, and
 *  an apostrophe to ’. The app keeps its own text as it is; only the
 *  printed sheet is set this way. Paths and ids are left alone. */
function curl(text: string): string {
  return text
    .replace(/"([^"]*)"/g, '\u201c$1\u201d')
    .replace(/(^|[\s(\u201c])'/g, '$1\u2018')
    .replace(/'/g, '\u2019')
}
function printQuotes<T>(value: T, key = ''): T {
  if (typeof value === 'string') return (key === 'cutout' || key === 'moduleId' ? value : curl(value)) as T
  if (Array.isArray(value)) return value.map(v => printQuotes(v, key)) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, printQuotes(v, k)])) as T
  }
  return value
}
