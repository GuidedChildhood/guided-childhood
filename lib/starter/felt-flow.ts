// The felt cost flow of the stage check (plans/2026-12-19-opal-onboarding-plan.md).
//
// Opal asks one number a person knows (hours a day) and turns it into a cost
// they can feel (years of life) before showing the report. Ours asks how many
// nights a week a screen ends in an argument, because the fight is what
// parents name themselves and it is what the check in measures afterwards.
// Everything on those screens is arithmetic on the parent's own answer and is
// shown as arithmetic. No study is quoted unless we have opened it.
//
// Since 22 December 2026 every parent gets it, and it is one block at the top of
// the plan (ResultScreen) rather than two screens of its own. It had been shown
// to half of new visits since the 19th, against the question "how much time can
// you give this?". Justin ended that early: "it should just list what we will do
// to help and why, the bit that we designed and shows the cost of not doing it,
// and goes right into the platform." The numbers were too small to call.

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
