import { YOUNGEST_AGE } from '../children/age'
import { HANDOFF_WORRIES } from '../app-safety/handoff'

// THE STAGE CHECK'S FIRST QUESTION, ON A SEARCH PAGE (30 November 2026).
//
// Justin, 29 November: put the tool in the article. Google sends about 160
// parents a week to the guides and the age pages, and the only way into the
// stage check was a button. On the app safety pages the same idea, the check's
// own question asked on the page, took 8 taps in a week against 1 for the
// plain button (plans/seo/2026-11-23-plan.md).
//
// So a guide asks the age (4 to 16), and a phone or screen time age page,
// which already knows the age, asks the worry. Either way one tap lands on
// /starter-pack?age=N&worry=X, which the check already reads (appHandoff in
// lib/app-safety/handoff.ts): the age skips question one and the worry is
// ticked on question two. Nothing is stored and nothing is sent: the links
// are plain links, and PostHog's link click keeps only the path and the
// group's data-track label (lib/analytics/posthog-policy.ts drops the query).

export const START_AGES: number[] = Array.from({ length: 16 - YOUNGEST_AGE + 1 }, (_, i) => YOUNGEST_AGE + i)

/** One data-track label per button group. Plain slugs, so the policy keeps them. */
export const START_LABELS = { guide: 'guide-age-pick', phone: 'phone-age-worry', screen: 'screen-age-worry' } as const

/**
 * Each guide's device issue (lib/content/device-issues.ts) as the stage check
 * worry it belongs to (lib/onboarding/worries.ts). No mapping existed before:
 * the guide's bottom button opened the check blank. Where an issue sits
 * between two worries it takes the one the parent would tick for that guide's
 * question. The test holds every guide to this table.
 */
export const WORRY_FOR_ISSUE: Record<string, string> = {
  first_phone: 'asking_for_phone',
  in_game_spending: 'game_spending',
  holiday_creep: 'wont_put_down',
  negotiation: 'wont_put_down',
  night_phone: 'bedtime_screens',
  gaming_stop: 'wont_put_down',
  transition_off: 'wont_put_down',
  post_screen_crash: 'wont_put_down',
  autoplay: 'endless_youtube',
  social_media_request: 'social_media',
  class_group_chat: 'group_chats',
  group_chat_nasty: 'group_chats',
  strangers: 'game_chat',
  content_shock: 'seen_something',
  homework_displacement: 'homework_screens',
  mealtime_phones: 'wont_put_down',
  controls_bypassed: 'getting_round',
  sneaking: 'getting_round',
  constant_battle: 'wont_put_down',
  ai_friend: 'ai_chatbots',
  // The parent who shouted (8 December 2026): the page itself says the shout
  // most often comes as a screen goes off, so that is the worry it carries in.
  shouted_guilt: 'wont_put_down',
  // The ban date (8 December 2026): the worry a parent brings is social media.
  ban_2027: 'social_media',
}

/**
 * The four worries an age page offers, led by the page's own question. The
 * phone pages swap what they come across online for social media from 12, the
 * age the social media question arrives; the screen time pages swap endless
 * video for games from 8.
 */
export function worriesForAgePage(kind: 'phone' | 'screen', age: number): string[] {
  if (kind === 'phone') return age >= 12
    ? ['asking_for_phone', 'social_media', 'group_chats', 'bedtime_screens']
    : ['asking_for_phone', 'seen_something', 'group_chats', 'bedtime_screens']
  return age >= 8
    ? ['wont_put_down', 'game_chat', 'bedtime_screens', 'homework_screens']
    : ['wont_put_down', 'endless_youtube', 'bedtime_screens', 'seen_something']
}

/** The stage check link, with only an age and a worry the check accepts. */
export function startHref(age: number | null, worry: string | null): string {
  const q = new URLSearchParams()
  if (age !== null && START_AGES.includes(age)) q.set('age', String(age))
  if (worry && HANDOFF_WORRIES.has(worry)) q.set('worry', worry)
  const s = q.toString()
  return s ? `/starter-pack?${s}` : '/starter-pack'
}
