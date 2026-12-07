// "How long should they be on there?" and "They've been on there too long,
// what do I do?" are two of the three questions Muse told us it must answer
// (the build list weighed on 5 December 2026). Run against the live free
// library on 7 December, the word matcher sent the second to "Too young for a
// first social media account" on the word "too" alone, and the first to
// nothing at all. The scripts that answer them exist and are free, but they are
// written in the words of the moment ("the stopping point", "come off"), so
// they share no word with the way a parent asks.
//
// So a question about how long, or about having been on too long, is read as
// that and goes to the ending script for the child's age, ahead of whatever the
// words alone would find. It matters most when the day's cap is reached or the
// model fails, because then the script IS the answer.
//
// No imports, so the guard (scripts/check-muse-time-intent.mjs) can run it bare.

export type TimeStage = 'foundation' | 'builder' | 'explorer' | 'shaper' | 'independent'

const HOW_LONG = /\bhow (long|much time|many (hours|minutes))\b|\b(time|screen) limits?\b|\bscreen ?time\b/i
const TOO_LONG = /\btoo (long|much)\b|\b(for|all) (hours|day|night|evening)\b|\b(wo ?n'?t|will not|refus\w+|can ?not|can'?t) (to )?(come|get|log|switch|turn|put)\b/i

/** Is this a question about how long a child is on a screen, or about stopping? */
export function hasTimeIntent(question: string): boolean {
  const q = String(question).replace(/[‘’]/g, "'")
  return HOW_LONG.test(q) || TOO_LONG.test(q)
}

// scripts.sort_order of the free ending script for each stage, read from the
// live library on 7 December 2026:
//   9650  The two minute warning is making it worse
//   9671  The stopping point agreed in a calm moment
//   10    Refusing to come off their phone
//   9624  They are sixteen and you have run out of rules
// There is no ending script written for eleven to thirteen, so that age takes
// the one below it, as does a parent who has not said the age: agreeing the
// stopping point before the screen goes on reads true at any age.
export const TIME_SCRIPTS: Record<TimeStage, number> = {
  foundation: 9650,
  builder: 9671,
  explorer: 9671,
  shaper: 10,
  independent: 9624,
}
export const TIME_SCRIPT_NO_AGE = 9671

/** The sort_order of the script to lead with, or null when the question is not about time. */
export function timeScriptFor(question: string, stage: TimeStage | null): number | null {
  if (!hasTimeIntent(question)) return null
  return stage ? TIME_SCRIPTS[stage] : TIME_SCRIPT_NO_AGE
}
