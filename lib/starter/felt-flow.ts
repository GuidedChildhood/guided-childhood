// The felt cost flow of the stage check (plans/2026-12-19-opal-onboarding-plan.md).
//
// Opal asks one number a person knows (hours a day) and turns it into a cost
// they can feel (years of life) before showing the report. Ours asks how many
// nights a week a screen ends in an argument, because the fight is what
// parents name themselves and it is what the check in measures afterwards.
// Everything on those screens is arithmetic on the parent's own answer and is
// shown as arithmetic. No study is quoted unless we have opened it.
//
// It stays three questions: nights takes the place of the time question, and
// the plan starts at ten minutes, the pace every other page already promises.
// The parent can still change the pace in setup.

/** The share of new visits that get the felt cost flow, 0 to 1. Half, on
 *  Justin's say on 19 December 2026 ("merge 2076 at half"). The old flow reports step q4 and the new one
 *  reports step nights, so the two can be compared in PostHog without a
 *  cookie or a flag service (flags are off by policy, see Analytics.tsx). */
export const FELT_FLOW_SHARE = 0.5

const KEY = 'gc_starter_flow'

/** Which flow this visit gets. ?flow=felt or ?flow=classic forces it, for
 *  screenshots and for checking. Otherwise decided once per tab and kept in
 *  sessionStorage so a reload does not swap screens under a parent. */
export function pickFlow(search: string): 'felt' | 'classic' {
  const forced = new URLSearchParams(search).get('flow')
  try {
    if (forced === 'felt' || forced === 'classic') {
      sessionStorage.setItem(KEY, forced)
      return forced
    }
    const kept = sessionStorage.getItem(KEY)
    if (kept === 'felt' || kept === 'classic') return kept
    const picked = Math.random() < FELT_FLOW_SHARE ? 'felt' : 'classic'
    sessionStorage.setItem(KEY, picked)
    return picked
  } catch {
    return forced === 'felt' ? 'felt' : 'classic'
  }
}

const roundTo = (n: number, step: number) => Math.round(n / step) * step

/** The sums the cost screen shows, from the two things the parent told us.
 *  Rounded, and always said with "about", because 52 weeks a year with no
 *  holidays and no good weeks is an estimate and should read like one. */
export function argumentSums(nights: number, ageYears: number | null): { perYear: number; toSixteen: number | null; yearsLeft: number | null } {
  const exact = nights * 52
  const perYear = exact >= 100 ? roundTo(exact, 10) : exact
  const yearsLeft = ageYears != null && ageYears < 16 ? 16 - ageYears : null
  // Under two years left the second number adds nothing to the first.
  if (yearsLeft == null || yearsLeft < 2) return { perYear, toSixteen: null, yearsLeft }
  const total = exact * yearsLeft
  return { perYear, toSixteen: total >= 1000 ? roundTo(total, 50) : roundTo(total, 10), yearsLeft }
}
