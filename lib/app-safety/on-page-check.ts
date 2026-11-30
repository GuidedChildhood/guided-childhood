import { YOUNGEST_AGE } from '../children/age'
import { HANDOFF_WORRIES } from './handoff'

// THE STAGE CHECK'S FIRST STEP, ON THE PAGE ITSELF (30 November 2026)
//
// Justin chose this as the 30 November search fix (plans/seo/2026-11-23-plan.md,
// from the founder playbook weighed in plans/2026-11-29-seo-transcript-weighed.md):
// a tool in the article. A guide asks the check's first question, the age, as
// chips; an age page already knows the age, so it asks the worry instead. A tap
// is an ordinary link to /starter-pack with the params appHandoff already reads
// (?age=, ?worry=), so question one is answered and the check opens on the next.
// Nothing is stored and nothing runs in the browser: the chips are plain links in
// the server rendered HTML.
//
// Google sessions that reached /starter-pack: 4 percent on 28 November, 10
// percent in the week to 30 November. This is meant to move that number.

/** Every age the stage check offers, youngest to sixteen. */
export const CHECK_AGES: number[] = Array.from({ length: 16 - YOUNGEST_AGE + 1 }, (_, i) => YOUNGEST_AGE + i)

/**
 * The stage check worry a guide's device issue belongs to, so a tap from the
 * night phone guide arrives with "Bedtime screens" already ticked. Only issues
 * with one clear worry are listed; the rest carry the age alone. Every value is
 * one of HANDOFF_WORRIES (held by lib/app-safety/on-page-check.test.ts).
 */
export const WORRY_FOR_ISSUE: Record<string, string> = {
  transition_off: 'wont_put_down',
  negotiation: 'wont_put_down',
  gaming_stop: 'wont_put_down',
  constant_battle: 'wont_put_down',
  autoplay: 'endless_youtube',
  in_game_spending: 'game_spending',
  gaming_late_spending: 'game_spending',
  first_phone: 'asking_for_phone',
  class_group_chat: 'group_chats',
  group_chat_nasty: 'group_chats',
  social_media_request: 'social_media',
  social_media_misery: 'social_media',
  popularity_pressure: 'social_media',
  controls_bypassed: 'getting_round',
  controls_off: 'getting_round',
  sneaking: 'getting_round',
  homework_displacement: 'homework_screens',
  night_phone: 'bedtime_screens',
  content_shock: 'seen_something',
  ai_friend: 'ai_chatbots',
  ai_companion: 'ai_chatbots',
}

/** The worries each age page offers, most likely first at that question. */
export const PAGE_WORRIES = {
  phone: ['asking_for_phone', 'group_chats', 'social_media', 'bedtime_screens', 'seen_something', 'getting_round'],
  screen: ['wont_put_down', 'endless_youtube', 'bedtime_screens', 'game_chat', 'homework_screens', 'game_spending'],
} as const

/** The stage check link for one chip. Unknown worries are dropped. */
export function chipHref(age: number | null, worry?: string | null): string {
  const q = new URLSearchParams()
  if (age != null && CHECK_AGES.includes(age)) q.set('age', String(age))
  if (worry && HANDOFF_WORRIES.has(worry)) q.set('worry', worry)
  const s = q.toString()
  return s ? `/starter-pack?${s}` : '/starter-pack'
}
