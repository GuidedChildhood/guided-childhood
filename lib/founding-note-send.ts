import { wordsForTonight, firstConcern, type FirstConcern } from '@/lib/setup/first-five'
import { worryScripts, type EmailConcern, type EmailScript } from '@/lib/email/worry-script'
import { mayAskToTest, type GroupProfile } from '@/lib/founding-test'

// WHEN THE APP SENDS THE NOTE ITSELF (Justin, 2 January 2027: "Can you auto
// send this"). Once ever, after the last "what stopped you" ask, to a parent who
// never started. Sent as ordinary programme mail, so the one a week rule and a
// stop both hold. Families it leaves out stay on /dashboard/admin/families for
// Justin to write to himself.

export const FOUNDING_NOTE_KEY = 'founding-note'
/** Older sign ups are not surprised by a note from someone they have forgotten. */
export const NOTE_MAX_AGE_DAYS = 75
/** Room for the "last one from me on this" email to have been the last one. */
export const NOTE_AFTER_LAST_ASK_DAYS = 7

const DAY = 86400000

export type NoteProfile = GroupProfile & { email: string | null; email_opt_out: boolean | null; first_checkin_at: string | null }
export type NoteFacts = {
  /** When ask-3 went, or null. */
  lastAskAt: string | null
  /** The note, or the fourteen days, already happened. */
  hadIt: boolean
  answered: boolean
  finishedADay: boolean
}

/** Will the app write to this parent, now or once the last ask has had its week? */
export function appWillWrite(p: NoteProfile, f: NoteFacts, nowMs: number): boolean {
  if (!p.email || p.email.includes('+') || p.email_opt_out) return false
  if (f.hadIt || f.answered || f.finishedADay || p.first_checkin_at) return false
  return mayAskToTest(p, nowMs) && nowMs - new Date(p.created_at!).getTime() <= NOTE_MAX_AGE_DAYS * DAY
}

/** Is it time? Only ever after ask-3, so the note never cuts across the asks. */
export function noteDue(p: NoteProfile, f: NoteFacts, nowMs: number): boolean {
  return appWillWrite(p, f, nowMs) && f.lastAskAt !== null
    && nowMs - new Date(f.lastAskAt).getTime() >= NOTE_AFTER_LAST_ASK_DAYS * DAY
}

/** The words for tonight that fit this family's first worry, when we have them. */
export function noteWords(answers: unknown, concerns: FirstConcern[], stageId: string | null, scripts: EmailScript[]): string | null {
  const worry = firstConcern(concerns, answers)
  const script = worry?.slug ? worryScripts([worry as EmailConcern], stageId, scripts, 1)[0] : undefined
  return script ? wordsForTonight(script.sayThis) : null
}
