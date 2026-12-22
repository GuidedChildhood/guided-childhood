// A SCHEME LESSON OPENED FREE FOR A FEW WEEKS, and shut again by the date.
//
// Justin, 22 December 2026: yes to "How algorithms work" free for schools
// until 12 February, for Safer Internet Day (Tuesday 9 February 2027, theme
// "Reflect on tech"). plans/reach/2026-12-22-right-viewers-system.md.
//
// The date is checked on every request, so nobody has to remember to close
// the door. It lives in shared because both apps say it: the schools site
// opens the lesson (schools/lib/taster.ts) and the parent app writes the
// letter with the pack in it (lib/email/school-letters.ts), which must not
// send a link that has quietly stopped working.

export type TimedLesson = {
  moduleId: string
  /** The first moment it is shut, as an instant. Midnight in London at the
   *  end of the last day; February is GMT, so that is Z. */
  closesAt: string
  /** The last day it is open, the way a sentence says it. */
  lastDay: string
  /** Why it is open, said after a "for". */
  occasion: string
}

export const TIMED_LESSONS: readonly TimedLesson[] = [
  {
    moduleId: 'ks2-06-how-algorithms-work',
    closesAt: '2027-02-13T00:00:00Z',
    lastDay: '12 February',
    occasion: 'Safer Internet Day',
  },
]

/** The timed opening for this module if it is open now, or null. */
export function timedLesson(moduleId: string, now: Date = new Date()): TimedLesson | null {
  return TIMED_LESSONS.find(t => t.moduleId === moduleId && now.getTime() < Date.parse(t.closesAt)) ?? null
}

/** Every timed opening that is open now. */
export function openTimedLessons(now: Date = new Date()): TimedLesson[] {
  return TIMED_LESSONS.filter(t => now.getTime() < Date.parse(t.closesAt))
}
