// What DiGi may write into a family's memory. Pure text, no imports, so the
// tests load it with nothing installed.

// A claim stays a claim (DiGi plan Day 7, plans/2026-12-digi-final-plan.md).
// From the investigation of 30 November 2026: a parent says a game invite came
// from someone who SAYS they are in her class. If the memory step writes "a
// classmate invited her", the next conversation starts from a fact nobody
// checked, and DiGi reasons from it as if it were true. So what someone online
// says about themselves is filed as what they said, and becomes a fact only
// once the parent has checked it through a route they already had.
// Used by both write paths: the extraction step in app/api/digi/route.ts and
// the save_memory tool in lib/digi/tools.ts. No dashes, the house rule.
export const CLAIM_STAYS_A_CLAIM = `What someone online says about themselves (a name, an age, "I'm in your class", "my mum knows") is a claim, not a fact: write it as a claim, for example "an account that says it is in her class", unless the parent says they checked it themselves, face to face or with a parent on a number they already had.`
