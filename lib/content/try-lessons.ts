// ONE LESSON PER STAGE, OPEN TO ANYONE (Justin, 26 November 2026).
//
// "Let's make these lessons available and build walk throughs." The homepage
// leads with what school teaches this term, so a parent can get there first,
// and the only honest proof of that is a real lesson they can open without an
// account. One per stage, each one already quoted on the homepage from
// lib/content/stage-outcomes.ts.
//
// Kept in its own file because scripts/check-stage-outcomes.mjs parses
// stage-outcomes.ts with a strict pattern, and an extra field there would read
// as an empty stage.
//
// Picks (platform map, 26 November):
//   Foundation   ks1-32  private like a toothbrush, made for home
//   Builder      ks2-06  how algorithms work
//   Explorer     ks3-13  scams, fraud and money, so the schools taster
//                        (ks3-12) stays the schools' own
//   Shaper       ks4-15  manipulation and persuasion; not ks4-29, which is on
//                        the heavy list and wants a heads up first
//   Independent  ks5-20  AI mastery and data rights
//
// Only the together deck is shown, read through getStarLessonForShare, which
// never selects the teacher notes or the DSL note. Nothing is recorded.
export const TRY_LESSONS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: 'ks1-32-private-like-a-toothbrush',
  2: 'ks2-06-how-algorithms-work',
  3: 'ks3-13-scams-fraud-money',
  4: 'ks4-15-manipulation-persuasion',
  5: 'ks5-20-ai-mastery-data-rights',
}

export function isTryModule(moduleId: string): boolean {
  return (Object.values(TRY_LESSONS) as string[]).includes(moduleId)
}

// THE SAMPLE IS THE FIRST PART, NOT THE WHOLE LESSON (Justin, 15 December
// 2026: "this needs to be a sample lesson to get an idea of what is in the
// app", then "how will you just give them a bit?"). Every deck opens the same
// way: the starter slides (title, the mission, the words, a first question),
// then the teaching. The sample is the starter plus the first stretch of
// teaching, ending on the first quick check when one comes within five
// teaching slides, so a family gets a real idea and a real question and then
// stops. The cut is made on the server, so the rest is never sent.
type SampleSlide = { type: string; phase?: string }
export function sampleSlides<T extends SampleSlide>(slides: T[]): { slides: T[]; held: number } {
  const firstTeach = slides.findIndex(s => s.phase && s.phase !== 'starter')
  if (firstTeach < 1) return { slides, held: 0 }
  let end = Math.min(slides.length, firstTeach + 5)
  const check = slides.slice(firstTeach, end).findIndex(s => s.type === 'choice')
  if (check >= 0) end = firstTeach + check + 1
  return { slides: slides.slice(0, end), held: slides.length - end }
}
