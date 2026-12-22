// "I need to show you something", the promise button (Justin, 22 December 2026).
//
// A child who cannot name the worry can still tell someone, and can see that
// their parent promised first. The plan, the safeguarding check and what each
// line is there for: plans/2026-12-22-promise-button-plan.md.
//
// EVERY LINE HERE WAS APPROVED WORD FOR WORD BY JUSTIN ON 22 DECEMBER 2026,
// three of the parent's again that day after the official pages were read.
// Change one and it needs his yes again. They are fixed in code, not rows,
// for the reason the photo rule is (lib/kid/ask-before-tap.ts): a safety line
// must not depend on something somebody can edit.
//
// Two rules the words keep:
// - The child is told only what we know. Saved is not seen, and opened is not
//   "help is coming". A child told their grown up knows may stop looking.
// - The promise is one a parent can keep. Police may need a phone, so it never
//   says "never".
//
// Pure: no database, so the tests run with no install.
import { UK_ROUTES, type RouteKey, type UkRoute } from '@/lib/digi/uk-routes'

export const SHOW_KEY = 'show' as const
export const SHOW_LABEL = 'I need to show you something'

// ── THE PROMISE ─────────────────────────────────────────────────────────────

export type PromiseKind = 'no_take' | 'no_cross'

export const PROMISE_WORDS: Record<PromiseKind, string> = {
  no_take: 'I will not take your phone away for telling me. If the police need it, or we have to pause an app to keep you safe, I will tell you why. I may need to ask someone for help. I will tell you that too.',
  // 4 to 7: nothing about a phone they do not have.
  no_cross: 'I will not be cross with you for telling me.',
}

export function isPromiseKind(k: unknown): k is PromiseKind {
  return k === 'no_take' || k === 'no_cross'
}

/** Which promise a parent is offered. A standing promise is never swapped for
 *  the other by a birthday: they are asked to make the new one. */
export function promiseKindFor(stage: string): PromiseKind {
  return stage === 'foundation' ? 'no_cross' : 'no_take'
}

/** "5 January 2027", in UK time whatever the server's clock says. */
export function promiseDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' }).format(new Date(iso))
}

export function promiseBy(parentName: string | null, madeAt: string): string {
  return `${parentName ?? 'Your grown up'} made this promise on ${promiseDate(madeAt)}`
}

// ── THE CHILD'S SCREEN ──────────────────────────────────────────────────────

/** Whose account it goes to. More than one adult can be signed in to it. */
const accountOf = (parentName: string | null) => `${parentName ?? 'your grown up'}'s account`

/** Before the tap, at every age. Kept in parts so each number can be a link. */
export function beforeTap(parentName: string | null): { who: string; not: string; childline: string; danger: string } {
  return {
    who: `This tells everyone signed in to ${accountOf(parentName)} that you want to show them something.`,
    not: 'If someone there is hurting or scaring you, do not press this.',
    childline: 'Call Childline free on 0800 1111, or tell a teacher.',
    danger: 'In danger now? Call 999.',
  }
}

/** Blackmail, said without a tap from Explorer (11) up. */
export const THREAT_LEAD = 'Is someone threatening you? This is not your fault.'
export const THREAT_STEPS = 'Do not pay. Stop replying. Do not delete anything.'
export function showsThreat(stage: string): boolean {
  return stage === 'explorer' || stage === 'shaper' || stage === 'independent'
}

export const LITTLE_GO_NOW = 'Go and find them now.'
/** 4 to 7 get no status: they are told to go and find their grown up. */
export function showsStatus(stage: string): boolean {
  return stage !== 'foundation'
}

export type ShowState = 'none' | 'saved' | 'unopened' | 'opened'

/** How long "saved" stands before the screen says nobody has opened it. */
export const UNOPENED_AFTER_MINUTES = 5
/** How long an alert keeps the child's status on screen when they come back. */
export const STATUS_HOURS = 24

export function showStateOf(alert: { created_at: string; seen_at: string | null } | null, now: Date): ShowState {
  if (!alert) return 'none'
  const age = now.getTime() - new Date(alert.created_at).getTime()
  if (!(age < STATUS_HOURS * 3_600_000)) return 'none'
  if (alert.seen_at) return 'opened'
  return age < UNOPENED_AFTER_MINUTES * 60_000 ? 'saved' : 'unopened'
}

export function statusWords(state: Exclude<ShowState, 'none'>, parentName: string | null): string {
  if (state === 'saved') return 'Your message is saved. We do not know yet if anyone has seen it. Go and find them if you can.'
  if (state === 'unopened') return 'Nobody has opened it yet. That does not mean they do not care. You do not have to wait. Tell another grown up you trust, or call Childline now on 0800 1111.'
  const who = parentName ? `${parentName}'s account` : "Your grown up's account"
  return `${who} has opened it. If nobody comes soon, tell another grown up or call Childline.`
}

// ── THE PARENT'S SCREEN ─────────────────────────────────────────────────────

/** Six short lines, in this order. Line four only when that promise stands,
 *  because a parent must never be told they promised something they did not. */
export function parentSteps(promise: PromiseKind | null): string[] {
  return [
    'Go to them now. Stay calm.',
    'Say: thank you for telling me. You did the right thing.',
    'Ask: are you safe? Are you hurt? Life at risk, call 999. Urgent mental health help, call 111.',
    ...(promise === 'no_take' ? ['You promised not to take the phone for telling you. Keep it.'] : []),
    'Ask what it is before you look. If it is a naked picture of a child, do not look at it, copy it, save it or send it.',
    'Do not delete anything yet. Do not pay anyone.',
  ]
}

const PARENT_ROUTE_KEYS: RouteKey[] = ['emergency', 'nhs111', 'childline', 'ceop', 'reportRemove', 'nspcc']
export type ShowRoute = Pick<UkRoute, 'name' | 'label' | 'href' | 'use'>
export const PARENT_ROUTES: ShowRoute[] = PARENT_ROUTE_KEYS.map(k => {
  const { name, label, href, use } = UK_ROUTES[k]
  return { name, label, href, use }
})

const whoOf = (childName: string | null) => (childName && childName !== 'Your child' ? childName : 'Your child')

export function showPush(childName: string | null, again = false): { title: string; body: string } {
  return {
    title: again ? `${whoOf(childName)} still wants to show you something` : `${whoOf(childName)} wants to show you something`,
    body: 'Go to them now. Stay calm. Tap for what to say.',
  }
}

export const showHref = (alertId: string) => `/dashboard/show/${alertId}`

// ── TELLING THE PARENT AGAIN ────────────────────────────────────────────────

/** Minutes after the tap that the phone is told again while nobody has opened
 *  it: ten minutes, an hour, twelve hours. Then it waits on their Home. */
export const REMIND_AFTER_MINUTES = [10, 60, 720] as const

/** The count to write, or null when nothing is due. A late run sends one push,
 *  not one for every step it missed. */
export function reminderDue(alert: { created_at: string; reminders: number }, now: Date): number | null {
  const mins = (now.getTime() - new Date(alert.created_at).getTime()) / 60_000
  const reached = REMIND_AFTER_MINUTES.filter(m => mins >= m).length
  return reached > alert.reminders ? reached : null
}
