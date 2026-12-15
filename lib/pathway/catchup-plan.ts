// A WAY THROUGH A LONG PAGE (plans/2026-12-15-digest-catchup-plan.md).
//
// Justin, 15 December 2026, reading a digest that said "0 of 80 done": "if a
// large number outstanding should we give a plan and solution to keep on track
// and encourage and show how and why to fix ... a haste free easy way to keep
// up the tasks to gain passport ... proven in the way it works."
//
// A big number with no way through it is a reason to close the email. So when
// a page is long, the weekly digest says the week's two small things, the
// honest shortcut, how long the lessons take at the product's own rhythm, and
// why the page is worth it.
//
// EVERY LINE IS SOMETHING THE CODE DOES, and that is the whole rule here:
//   a talk counts once read to the end   lib/pathway/script-status.ts (read)
//   set aside still counts, comes back   not_needed, ninety days
//   one lesson a week                    lib/lessons/school-path.ts newMissionAllowed
//   nothing runs out                     lib/pathway/progress.ts contentComplete has no date
// No outcome is promised for a child and no deadline is printed (pace.ts).
//
// Only for a long page. A page that is on track gets its pace line and nothing
// more, or this block would be on every email and teach itself to be skipped.
//
// Pure, so the test runs it on fixtures.

import type { PageCount } from './page-count'
import type { StagePace } from './pace'

/** Twenty or more left with no clock to pace against is a long page too. */
const LONG_WITHOUT_A_CLOCK = 20

export type CatchupPlan = {
  heading: string
  /** The week's small things. */
  week: string
  /** How talks count, and the one tap that sets one aside. Null with no talks left. */
  talks: string | null
  /** The lessons at one a week. Null with no lessons left. */
  lessons: string | null
  why: string
}

/** Is this page long enough to need a way through it? */
export function needsCatchupPlan(pace: StagePace): boolean {
  if (pace.kind === 'beyond' || pace.kind === 'past') return true
  if (pace.kind === 'open' || pace.kind === 'unknown') return pace.left >= LONG_WITHOUT_A_CLOCK
  return false
}

export function catchupPlan(args: {
  /** The child's name, or "your child". */
  kid: string
  count: Pick<PageCount, 'lessons' | 'scripts'>
  pace: StagePace
  /** Stage 1 lessons are done together on the grown up's phone. */
  together: boolean
}): CatchupPlan | null {
  const { kid, count, pace, together } = args
  if (!needsCatchupPlan(pace)) return null
  const lessonsLeft = Math.max(0, count.lessons.total - count.lessons.done)
  const talksLeft = Math.max(0, count.scripts.total - count.scripts.done)
  if (lessonsLeft + talksLeft === 0) return null

  const lessonBit = together
    ? `One lesson together with ${kid}, about ten minutes.`
    : `One lesson for ${kid}, about ten minutes on their app.`
  const talkBit = 'One talk for you, about two minutes to read.'
  const week = lessonsLeft > 0 && talksLeft > 0 ? `This week, two small things. ${lessonBit} ${talkBit}`
    : lessonsLeft > 0 ? `This week, one small thing. ${lessonBit}`
    : `This week, one small thing. ${talkBit}`

  const talks = talksLeft > 0
    ? `${talksLeft === 1 ? 'One talk is' : `${talksLeft} talks are`} left on this page, and not every one will fit your family. A talk counts once you have read it to the end. If one is not for you yet, set it aside in one tap and it still counts, then comes back round later.`
    : null

  const lessons = lessonsLeft > 1 ? `At one lesson a week, the ${lessonsLeft} lessons are done in ${lessonsLeft} weeks.`
    : lessonsLeft === 1 ? 'One lesson is left, so that part is done this week.'
    : null

  return {
    heading: `A calm way through ${kid}'s page`,
    week,
    talks,
    lessons,
    why: 'Why keep going: each page is taught before the freedom it covers arrives, so sixteen is one more step and never a cliff edge. Nothing here runs out, and the stamp lands the day you finish.',
  }
}
