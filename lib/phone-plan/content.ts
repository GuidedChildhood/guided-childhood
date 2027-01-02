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
import { DEVICE_SLEEP } from '@/lib/content/agreement-clauses'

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
  agree: {
    title: string
    sayThis: string
    theirReason: string | null
    notThis: string
    /** The one thing to do, on the fridge sheet. */
    tonight: string
  }
  sleep: {
    /** Where devices sleep: a set line to 12, a question to choose together from 13. */
    rule: string
    /** From 13: the spot is chosen together, so the sheet leaves a line to write it. */
    chooseTogether: boolean
    /** The bedroom rule script, when it is not already the script above. */
    sayThis: string | null
    yourPhone: string
  }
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

// The two lines the product uses for where devices sleep at night. The
// Foundation action is the charging station, the Builder script is the bedroom
// rule conversation. Both are stage content, read here rather than retyped.
const FOUNDATION = STAGES.find(s => s.id === 1)!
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
    .slice(0, 24)
    .trim()
  return name.length >= 1 ? name : null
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
    agree: {
      title: stage.script.title,
      sayThis: stage.script.sayThis,
      theirReason: stage.script.theirReason ?? null,
      notThis: stage.script.notThis,
      // Foundation's action IS the charging station, the sleep rule below, so
      // its one thing to agree is its own first challenge action, the timer.
      tonight: tonightFor(stage),
    },
    sleep: {
      // A clinical review (2 January 2027): a fixed "kitchen, back at
      // breakfast" rule signed by a 14 or 17 year old reads as control, and
      // restriction loses its effect in older teens. From Shaper on, the spot
      // is chosen together, in the family agreement's own words
      // (DEVICE_SLEEP.talk), as the product already says: "Teens who own the
      // decision stick to it" (stages.ts, Shaper).
      rule: stage.id >= 4 ? DEVICE_SLEEP.talk : FOUNDATION.action,
      chooseTogether: stage.id >= 4,
      // Builder's own script IS the bedroom rule, printed above; and its
      // "your body does its growing" is pitched at eight, so not from 13.
      sayThis: stage.id === 2 || stage.id >= 4 ? null : BUILDER.script.sayThis,
      yourPhone: stage.yourPhone,
    },
    why: whyFor(stage),
    notice: stage.warningSigns.filter(w => !OFF_THE_SHEET.has(w)),
    // A pattern, not a diagnosis. "A gentle look, not an alarm" is the stage
    // quiz's own line (stage-quizzes.ts); the help line is the guides' own
    // (guides.ts, the content they did not go looking for).
    noticeNote: 'One of these on its own is common. A change that lasts is worth a gentle look, not an alarm. If something stays with them, Childline is free on 0800 1111, and your GP can help.',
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

// The one thing to agree this week, from the stage's own content.
//   Foundation: its action IS the charging station (the sleep rule), so its
//   first challenge action, the timer.
//   Explorer: its action is "open their feed together", on a sheet that says a
//   feature phone (no feed) fits now. So its own algorithm conversation script,
//   which needs no feed (clinical review, 2 January 2027).
function tonightFor(stage: Stage): string {
  if (stage.id === 1) return stage.challengeActions.screens_takeover ?? stage.action
  if (stage.id === 3) return stage.challengeActions.start_conversation ?? stage.action
  return stage.action
}

// The script's why, the product's own reasoning and source. Explorer's is held
// back from print: it reads the Cambridge window (Orben and others, Nature
// Communications 2022) as one highest risk window at 11 to 13, where the paper
// found girls 11 to 13 and boys 14 to 15, for life satisfaction, as a
// population average (clinical review, 2 January 2027). Fix it at the source
// and this prints it again.
function whyFor(stage: Stage): string | null {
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
