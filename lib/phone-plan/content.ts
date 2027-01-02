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
  agree: {
    title: string
    sayThis: string
    theirReason: string | null
    notThis: string
    tonight: string
  }
  sleep: {
    /** The family charging line, when it is not already "tonight" above. */
    doThis: string | null
    /** The bedroom rule script, when it is not already the script above. */
    sayThis: string | null
    yourPhone: string
  }
  notice: string[]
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

  return {
    stageId,
    childName,
    title: childName ? `${childName}\u2019s family phone plan` : 'Your family phone plan',
    eyebrow: `Stage ${stage.id} \u00b7 ${stage.name} \u00b7 ${stage.ages}`,
    focus: stage.focus,
    device: stage.device,
    agree: {
      title: stage.script.title,
      sayThis: stage.script.sayThis,
      theirReason: stage.script.theirReason ?? null,
      notThis: stage.script.notThis,
      tonight: stage.action,
    },
    sleep: {
      // Foundation's own action IS the charging station, printed above.
      doThis: stage.id === 1 ? null : FOUNDATION.action,
      // Builder's own script IS the bedroom rule, printed above.
      sayThis: stage.id === 2 ? null : BUILDER.script.sayThis,
      yourPhone: stage.yourPhone,
    },
    notice: stage.warningSigns,
    next: {
      stage: next ? { name: next.name, ages: next.ages, focus: next.focus, scriptTitle: next.script.title } : null,
      lessons: STAGE_OUTCOMES[stageId],
    },
  }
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
