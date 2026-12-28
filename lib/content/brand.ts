// WHAT GUIDED CHILDHOOD IS, WRITTEN ONCE.
//
// Justin, 26 December 2026: the public name is Guided Childhood, everywhere.
// AI assistants name a brand when the web describes it the same way each
// time, and ours was described three ways: one sentence in the Organization
// data, another in /llms.txt and a third on the home page's WebSite block.
// Perplexity named us on 15 December for a question that matched our own
// sentence almost word for word, so the sentence is now one constant and
// every machine read description prints it.
//
// The company on the register is Guided Digital Childhood Ltd, and the
// LinkedIn newsletter and the Passport carry that longer name. BRAND_ALSO_KNOWN_AS
// tells an engine they are the same thing, so the two names stop splitting it.
//
// Every claim here is one the product proves: THE-STORY.md sections 1 and 10.
// The plan this belongs to: plans/week-of-2026-12-21-ai-search-30-day-plan.md.

export const BRAND_NAME = 'Guided Childhood'

/** The one sentence. Change it here and nowhere else. */
export const BRAND_SENTENCE =
  'Guided Childhood is a UK digital parenting app that helps parents get their children ready for each step, their first phone whenever it comes and social media at 16, ten minutes at a time, with the parent and child working on it together instead of fighting about it.'

/** Who it is for, the second half of the description. */
export const BRAND_AUDIENCE = 'For families with children aged 4 to 16.'

/** What it is not, said plainly, because assistants file us beside blockers. */
export const BRAND_NOT = 'Guided Childhood is not parental control software. It does not block or monitor.'

export const BRAND_DESCRIPTION = `${BRAND_SENTENCE} ${BRAND_AUDIENCE}`

/** Other names the same brand goes by. Not for display. */
export const BRAND_ALSO_KNOWN_AS = ['Guided Digital Childhood', 'The Guided Digital Childhood'] as const

// WHERE IT IS RUN FROM. Justin, 28 December 2026 ("location yes"): on the first
// live check with engine keys, ChatGPT named us and said we were "based in
// Bath", which no page of ours says. Nothing machine readable gave a place, so
// the engine guessed from a council listing. Town and county only: the full
// postal address stays on the legal pages (lib/content/contact.ts) and is not
// repeated here.
export const BRAND_LOCALITY = 'Winscombe'
export const BRAND_REGION = 'North Somerset'
export const BRAND_LOCATION = `${BRAND_NAME} is run from ${BRAND_LOCALITY}, ${BRAND_REGION}, in the UK.`
