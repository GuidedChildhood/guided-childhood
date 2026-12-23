import { aAge } from '@/lib/app-safety/types'

// THE AGE QUESTION PAGES: WHERE THEY LIVE.
//
// Justin, 28 November 2026: double down on search. The app safety age pages
// (/is-<app>-safe-for-<age>-year-old) bring most of Google's visits, so the two
// age questions UK parents type most get the same treatment: one page per age.
//
//   /should-my-<age>-year-old-have-a-phone        ages 8 to 14, hub below
//   /how-much-screen-time-for-a-<age>-year-old    ages 4 to 15, hub below
//
// The article follows the number, as the title does: "for an 8 year old",
// "for an 11 year old", so the address reads the way the question is typed.
//
// Like the app pages they are one top level segment each, served by
// app/(marketing)/[slug] for exactly these ages and nothing else.

export const PHONE_AGES = [8, 9, 10, 11, 12, 13, 14] as const
export type PhoneAge = (typeof PHONE_AGES)[number]

export const isPhoneAge = (age: number | null): age is PhoneAge => (PHONE_AGES as readonly (number | null)[]).includes(age)

export const SCREEN_AGES = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const
export type ScreenAge = (typeof SCREEN_AGES)[number]

export const PHONE_HUB_PATH = '/should-my-child-have-a-phone'
export const SCREEN_HUB_PATH = '/how-much-screen-time-should-a-child-have'

export const phonePath = (age: number) => `/should-my-${age}-year-old-have-a-phone`
/** "a 9 year old" or "an 8 year old", hyphen joined. */
export const screenPath = (age: number) => `/how-much-screen-time-for-${aAge(age).replace(/ /g, '-')}`

/** The question as a parent types it: the H1 and the page title. */
export const phoneTitle = (age: number) => `Should my ${age} year old have a phone?`
export const screenTitle = (age: number) => `How much screen time for ${aAge(age)}?`

export type AgeQuestion = { kind: 'phone'; age: PhoneAge } | { kind: 'screen'; age: ScreenAge }

/** A top level segment back to one of these pages. Null for anything else. */
export function parseAgeQuestion(segment: string): AgeQuestion | null {
  const phone = /^should-my-(\d{1,2})-year-old-have-a-phone$/.exec(segment)
  if (phone) {
    const age = Number(phone[1])
    return (PHONE_AGES as readonly number[]).includes(age) ? { kind: 'phone', age: age as PhoneAge } : null
  }
  const screen = /^how-much-screen-time-for-an?-(\d{1,2})-year-old$/.exec(segment)
  if (screen) {
    const age = Number(screen[1])
    // Only the spelling we publish, so "a-8" is a 404 rather than a duplicate page.
    if (!(SCREEN_AGES as readonly number[]).includes(age) || `/${segment}` !== screenPath(age)) return null
    return { kind: 'screen', age: age as ScreenAge }
  }
  return null
}

/** Every age question segment, for generateStaticParams. */
export function ageQuestionSegments(): string[] {
  return [...PHONE_AGES.map(a => phonePath(a).slice(1)), ...SCREEN_AGES.map(a => screenPath(a).slice(1))]
}

/** The stage check, carrying the age and the worry so it skips what the page already knows. */
export function ageCheckHref(age: number, worry: 'asking_for_phone' | 'wont_put_down'): string {
  return `/starter-pack?age=${age}&worry=${worry}`
}
