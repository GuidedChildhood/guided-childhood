import type { AppEntry } from './types'

// WHAT THE APP ITSELF DOES AT EACH AGE.
//
// Justin, 7 December 2026: "go on the age pages". Search Console showed the
// age pages losing impressions from 28 November (Roblox age pages 3,385 over
// 25 to 27 November, about 230 by 3 and 4 December) while the hub pages rose.
// The 7 December coverage export showed no duplicate rows and indexed pages
// holding at 247, so they were not dropped as duplicates; the likelier cause
// is a new site with few links settling after its first week. But apart from the age note and
// one sentence, every age page carried the same risks, controls and steps,
// which gives Google little reason to show one over the hub.
//
// The real difference is that the apps themselves change at set ages. Roblox
// moves a child from Roblox Kids to Roblox Select at 9 and to a standard
// account at 16, and hands spending and screen time back at 13. Fortnite
// holds features back on a Cabined Account until 13 and rates its main mode
// PEGI 12. So each age page now says what the app does at that age, what to
// set at that age, and what changes next and when.
//
// Evidence or silence: `does` restates only facts already sourced in the
// app's entry in apps.ts, and its sourceUrl must be one of that entry's own
// source links (age-rules.test.ts checks it). `set` is our guidance, in our
// voice, naming only controls the entry lists.

export type AgeRule = {
  /** First age the rule covers, inclusive. */
  from: number
  /** Last age the rule covers, inclusive. */
  to: number
  /** What it is called at these ages, for the next change line: "Roblox Select". */
  name: string
  /** What the app itself does at these ages. Facts only, each already in apps.ts. */
  does: string
  sourceUrl: string
  /** What we suggest setting at these ages. Empty for a rule past 15, which only feeds the next change line. */
  set: string[]
}

const ROBLOX_PARENTAL = 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview'
const ROBLOX_KIDS = 'https://en.help.roblox.com/hc/en-us/articles/48163847200532-What-are-Roblox-Kids-and-Roblox-Select'
const EPIC_CABINED = 'https://dev.epicgames.com/documentation/en-us/fortnite/cabined-account'
const EPIC_IARC = 'https://dev.epicgames.com/documentation/en-us/fortnite/iarc-overview-and-faqs-in-fortnite-creative'

export const AGE_RULES: Record<string, AgeRule[]> = {
  roblox: [
    {
      from: 5, to: 8, name: 'Roblox Kids', sourceUrl: ROBLOX_KIDS,
      does: 'From 5 to 8 Roblox puts your child on a Roblox Kids account: games rated Minimal or Mild only, and chat off by default. Chat can only be switched on through a linked parent account, for a child who has passed an age check.',
      set: [
        'Content maturity on Minimal, so even Mild games wait until you have seen one.',
        'Experience chat and direct chat left off.',
        'A monthly spending limit of 0, with notifications for all transactions.',
        'A daily screen time limit you agreed together before the first game.',
      ],
    },
    {
      from: 9, to: 12, name: 'Roblox Select', sourceUrl: ROBLOX_PARENTAL,
      does: 'At 9 Roblox moves your child to a Roblox Select account, which opens games rated up to Moderate, and experience chat no longer needs your consent once they pass an age check. Until 13 they still need your permission for direct chat and to add a trusted friend, and you set their spending limit and screen time.',
      set: [
        'Content maturity on Mild, raised one step only after you have played a game at the next level together.',
        'A decision, made together, on experience chat before the age check, not after.',
        'Direct chat left off, and Friends chat set to Trusted friends or No one.',
        'Robux transfers on Always ask, and a monthly spending limit you both know.',
      ],
    },
    {
      from: 13, to: 15, name: 'Roblox Select from 13', sourceUrl: ROBLOX_PARENTAL,
      does: 'At 13 your child manages their own screen time limits and blocking, spending limits no longer apply, and direct chat and trusted friends no longer need your permission. They stay on a Roblox Select account until 16.',
      set: [
        'A walk through Communication together, so they choose their own settings knowing what each one opens.',
        'A screen time agreement between you, since Roblox stops holding your limit at 13.',
        'The birthday on the account checked, because it decides the next change at 16.',
      ],
    },
    {
      from: 16, to: 99, name: 'a standard Roblox account', sourceUrl: ROBLOX_KIDS,
      does: 'At 16 Roblox moves your child to a standard Roblox account, which opens all rated games except Restricted, with chat on by default for age checked users where it is available.',
      set: [],
    },
  ],
  fortnite: [
    {
      from: 5, to: 11, name: 'a Cabined Account, under PEGI 12', sourceUrl: EPIC_CABINED,
      does: 'Under 13 in the UK, Epic puts your child on a Cabined Account and holds some features back until you consent. The Battle Royale mode is rated PEGI 12, and islands made by other players can be rated up to PEGI 16.',
      set: [
        'The content rating limit on PEGI 7, which keeps LEGO Fortnite Odyssey (PEGI 7) open and locks islands above it.',
        'A Parental Controls PIN, so you unlock one island at a time after you have looked at it.',
        'Voice chat and text chat off.',
        'The purchase settings checked together before any V Bucks are bought.',
      ],
    },
    {
      from: 12, to: 12, name: 'the PEGI 12 rating', sourceUrl: EPIC_IARC,
      does: 'At 12 your child reaches the PEGI 12 rating Battle Royale carries, but in the UK they stay on a Cabined Account until 13 unless you consent. Islands made by other players can still be rated up to PEGI 16.',
      set: [
        'The content rating limit raised to PEGI 12, if you have watched a round of Battle Royale together first.',
        'Voice chat and text chat kept off, or limited to friends you both know.',
        'Your Parental Controls PIN kept to yourself, for islands above PEGI 12.',
      ],
    },
    {
      from: 13, to: 15, name: 'the end of the Cabined Account', sourceUrl: EPIC_CABINED,
      does: 'At 13 the Cabined Account ends in the UK, so the features it held back no longer wait for your consent. Islands made by other players can still be rated up to PEGI 16, above their age.',
      set: [
        'The content rating limit kept at PEGI 12, with your PIN for any island above it.',
        'Voice chat and text chat settings chosen together, now that the Cabined Account no longer holds them.',
        'The purchase settings looked at again, since this is when spending tends to start.',
      ],
    },
    {
      from: 16, to: 99, name: 'the PEGI 16 island rating', sourceUrl: EPIC_IARC,
      does: 'At 16 your child reaches PEGI 16, the highest rating an island can carry in the UK.',
      set: [],
    },
  ],
}

/** The rule covering this age for this app, or null when the app has none. */
export function ageRuleFor(slug: string, age: number): AgeRule | null {
  return AGE_RULES[slug]?.find(r => age >= r.from && age <= r.to) ?? null
}

/** The next rule after this age, and how many years away it is. */
export function nextAgeRule(slug: string, age: number): { rule: AgeRule; years: number } | null {
  const next = AGE_RULES[slug]?.find(r => r.from > age)
  return next ? { rule: next, years: next.from - age } : null
}

/** The sentence about what changes next: "Coming up in 3 years: At 13 ...". */
export function nextChangeLine(app: Pick<AppEntry, 'slug' | 'name'>, age: number): string | null {
  const next = nextAgeRule(app.slug, age)
  if (!next) return null
  const when = next.years === 1 ? 'next birthday' : `in ${next.years} years`
  return `Coming up ${when}: ${next.rule.does}`
}
