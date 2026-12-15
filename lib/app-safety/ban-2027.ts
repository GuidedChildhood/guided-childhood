// "WILL <APP> BE BANNED FOR UNDER 16S IN THE UK?" ON EVERY APP PAGE.
//
// Weekly search, 14 December 2026 (plans/seo/2026-12-14-plan.md, fix 1). The
// regulations were laid on 8 December and parents now type the question app by
// app: "is capcut getting banned in the uk for under 16s" was shown 10 times at
// position 9 in Search Console in the week to 11 December, and no app page
// answered it. The search freeze (decisions, 10 December) allows improving
// existing pages, so this adds one question to the 46 hubs and their kept age
// pages rather than any new page.
//
// Evidence or silence. Every answer restates the gov.uk release of 7 December
// 2026 as already read at the source for the ban guide (lib/content/guides.ts,
// uk-social-media-ban-2027) and for DiGi (shared/social-media-law.ts). The
// expected list is BANNED_PLATFORMS from that file, so one edit when Ofcom
// publishes its list (by 7 May 2027) changes every page. An app the government
// has not named is said to be not named, never guessed in or out. Ban neutral:
// what the rules do and who the duty falls on, never whether they are right,
// and never how to get round them.
//
// Hidden once NEXT_PUBLIC_SOCIAL_MEDIA_LAW is full_ban_u16 (26 May 2027): the
// wording is written for the months before, so it must be rewritten for the
// day the rules are live rather than left to go stale.

import { BANNED_PLATFORMS, fullBanActive } from '@gc/shared/social-media-law'
import type { AppEntry } from './types'

export const BAN_SOURCE_URL = 'https://www.gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027'
export const BAN_GUIDE_PATH = '/guides/uk-social-media-ban-2027'

/** The services the government names as carrying on (gov.uk, 7 December 2026). */
const NAMED_AS_CARRYING_ON = ['Spotify']

/** "X (Twitter)" is named as "X" in the release. */
const shortName = (name: string) => name.replace(/\s*\(.*\)\s*$/, '').trim().toLowerCase()

export type BanStatus = 'expected-in' | 'named-out' | 'messaging' | 'gaming' | 'not-named'

export function banStatus(app: Pick<AppEntry, 'name' | 'category'>, expected: string[] = BANNED_PLATFORMS): BanStatus {
  const name = shortName(app.name)
  if (expected.some(p => p.trim().toLowerCase() === name)) return 'expected-in'
  if (NAMED_AS_CARRYING_ON.some(p => p.toLowerCase() === name)) return 'named-out'
  if (app.category === 'messaging') return 'messaging'
  if (app.category === 'gaming') return 'gaming'
  return 'not-named'
}

const OFCOM = 'Ofcom, the regulator, publishes the list of large services by 7 May 2027, so treat this as expected until then.'
const OFCOM_SETTLES = 'Ofcom, the regulator, publishes the list of large services by 7 May 2027, and that list will settle it.'

export function banQuestion(app: Pick<AppEntry, 'name'>): string {
  return `Will ${app.name} be banned for under 16s in the UK?`
}

export function banAnswer(app: Pick<AppEntry, 'name' | 'maker' | 'category'>, expected: string[] = BANNED_PLATFORMS): string {
  const n = app.name
  switch (banStatus(app, expected)) {
    case 'expected-in':
      return `The government expects ${n} to be one of the platforms that will have to keep under 16s off from 26 May 2027, under regulations laid in Parliament on 8 December 2026 that both Houses still have to approve. The duty falls on ${app.maker}, which will have to use highly effective age checks, and nothing in the rules falls on you or your child. ${OFCOM} The months before 16 are practice time, and the settings on this page are where to start.`
    case 'named-out':
      return `No, not as announced. The rules due to start on 26 May 2027, once Parliament approves them, leave out audio streaming, and the government names ${n} as one of the services that carry on for under 16s. ${OFCOM} ${n}'s own minimum age and settings, on this page, stay as they are.`
    case 'messaging':
      return `Not as announced. From 26 May 2027, once Parliament approves the rules, platforms with endless feeds, likes or recommendations will have to keep under 16s off, but the government has said messaging and video calls sit outside the rules, so ${n} is expected to stay open to under 16s. ${OFCOM} That is why group chats are where much of the pull will move, and why the settings on this page matter.`
    case 'gaming':
      return `Not as announced. The government has said online games sit outside the rules due to start on 26 May 2027, once Parliament approves them, so ${n} is expected to stay open to under 16s, with its own age rules and settings as they are now. ${OFCOM}`
    case 'not-named':
      return `The government has not named ${n} either way. The rules due to start on 26 May 2027, once Parliament approves them, cover services where people see content from other users and that have an endless feed, or features built to keep you engaged such as likes, stories or recommendations, alongside the ability to interact with other people. ${OFCOM_SETTLES}`
  }
}

/** The question for the page, or null once the rules are live and the words need rewriting. */
export function banFaq(app: Pick<AppEntry, 'name' | 'maker' | 'category'>): { q: string; a: string; sourceUrl: string } | null {
  if (fullBanActive) return null
  return { q: banQuestion(app), a: banAnswer(app), sourceUrl: BAN_SOURCE_URL }
}
