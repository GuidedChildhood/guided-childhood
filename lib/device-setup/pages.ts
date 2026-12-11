// THE PUBLIC DEVICE SETUP PAGES: /parental-controls and /parental-controls/<device>.
//
// Justin, 2 December 2026, move 3 of the competitor teardown
// (plans/seo/2026-12-02-competitor-teardown.md): Internet Matters ranks with
// 70+ device setup guides and we had none in public, in the month most first
// phones, tablets and consoles arrive. The plan is
// plans/2026-12-02-device-setup-pages-plan.md.
//
// THE STEPS ARE NOT WRITTEN HERE. They are the verified walks in
// lib/setup-with-me/verified.ts, read at each maker's own help page with the
// source URL and checked date kept beside every step, the same data the logged
// in "Set it up with me" walk and DiGi read. This file holds only what search
// needs on top: the address, the H1, the title, the description and a direct
// answer, each saying nothing the steps do not say. A menu that moves is fixed
// once, in verified.ts, and the public page, the walk and DiGi move together.
// lib/device-setup/pages.test.ts fails the build on a step that is not a
// verified one, a title or description that does not fit, or a dash.
//
// Phase 2 (Fire tablet, Samsung, Steam, smartwatches) waits on a verification
// pass at the makers' pages; nothing is published before that.

import type { AgeBand } from '@/lib/content/stages'
import type { SetupPlatform, SetupStep } from '@/lib/setup-with-me/types'
import { VERIFIED_PLATFORMS } from '@/lib/setup-with-me/verified'

export const HUB = '/parental-controls'

/** The hub's own search title and description. */
export const INDEX_TITLE = 'Parental controls: every device, step by step'
export const INDEX_DESCRIPTION = 'Parental controls for iPhone, iPad, Android, Switch, Xbox, PlayStation and home broadband, step by step, each menu checked on the maker\'s own help page.'

export interface DevicePage {
  /** The address: /parental-controls/<slug>. */
  slug: string
  /** The VERIFIED_PLATFORMS key whose steps the page shows. */
  platform: string
  /** The device as a parent names it, for lists and breadcrumbs. */
  device: string
  /** The question as a parent types it, which is also the H1. */
  h1: string
  /** The search title, 60 characters at most. The H1 when that fits. */
  title: string
  /** The search description, 155 characters at most, as written. */
  description: string
  /** The direct answer under the H1, 50 words at most. */
  answer: string
  /** One line on what the page covers, when the device shares its steps. */
  note?: string
}

export const DEVICE_PAGES: DevicePage[] = [
  {
    slug: 'iphone',
    platform: 'iphone',
    device: 'iPhone',
    h1: 'How to set up parental controls on an iPhone',
    title: 'How to set up parental controls on an iPhone',
    description: 'Set up Screen Time on your child\'s iPhone from your own phone, step by step for iOS 27, with every menu checked against Apple\'s own help pages.',
    answer: 'Set it up from your own iPhone on iOS 27. Add your child to Family Sharing with their real birthday, turn on Screen Time and lock it with a passcode they do not know. Then set a night schedule, time allowances, who can contact them and Ask to Buy.',
  },
  {
    slug: 'ipad',
    platform: 'iphone',
    device: 'iPad',
    h1: 'How to set up parental controls on an iPad',
    title: 'How to set up parental controls on an iPad',
    description: 'Set up Screen Time on your child\'s iPad from your own device, step by step for iPadOS 27, with every menu checked against Apple\'s own help pages.',
    answer: 'Set it up from your own iPhone or iPad; theirs needs iPadOS 27. Add your child to Family Sharing with their real birthday, turn on Screen Time and lock it with a passcode they do not know. Then set a night schedule, time allowances, website filtering and Ask to Buy.',
    note: 'An iPad uses the same Screen Time settings as an iPhone, set from your own device under Settings, Family, so the steps are the same.',
  },
  {
    slug: 'android',
    platform: 'android',
    device: 'Android phone or tablet',
    h1: 'How to set up parental controls on an Android phone or tablet',
    title: 'How to set up parental controls on Android',
    description: 'Set up Google Family Link on your child\'s Android phone or tablet, step by step: daily limit, Downtime, Play ratings and approvals, from Google\'s own help.',
    answer: 'Use Google Family Link on your own phone. For a younger child, create their Google Account inside Family Link; an older child with an account agrees to supervision on their own phone. Then set a daily limit, Downtime for the night, Google Play ratings, download approvals and a Chrome filter.',
  },
  {
    slug: 'nintendo-switch',
    platform: 'switch',
    device: 'Nintendo Switch',
    h1: 'How to set up parental controls on a Nintendo Switch',
    title: 'How to set up parental controls on a Nintendo Switch',
    description: 'Set up the Nintendo Switch Parental Controls app step by step: play time, bedtime, age level, chat and eShop spending, checked against Nintendo\'s own help.',
    answer: 'Install the free Nintendo Switch Parental Controls app on your phone and link it to the console with a six digit code. Then set a daily play time and a bedtime, choose a restriction level, decide on chat with other players, and switch off eShop spending on the web.',
    note: 'The same app works for Nintendo Switch 2. Where the console menu differs, the step says so.',
  },
  {
    slug: 'xbox',
    platform: 'xbox',
    device: 'Xbox',
    h1: 'How to set up parental controls on an Xbox',
    title: 'How to set up parental controls on an Xbox',
    description: 'Set up Xbox parental controls step by step on Microsoft\'s family website: screen time, a limit for one game and approval for every purchase.',
    answer: 'Add your child to your Microsoft family group as a Member. Then, on the family website at account.microsoft.com/family, set screen time on the Xbox, give the hardest game to come off its own limit if you need to, and turn on approval for every purchase.',
  },
  {
    slug: 'playstation',
    platform: 'playstation',
    device: 'PlayStation',
    h1: 'How to set up parental controls on a PlayStation',
    title: 'How to set up parental controls on a PlayStation',
    description: 'Set up PlayStation parental controls step by step in the PlayStation Family app: age level, chat, daily playtime and spending, from PlayStation\'s own help.',
    answer: 'Set up your family in the PlayStation Family app on your phone and create your child\'s account. Then pick a restriction level, check the age level for games, decide on chat with other players, set daily playtime, and leave the monthly spending limit at 0 or the amount you agreed.',
  },
  {
    slug: 'home-broadband',
    platform: 'home_broadband',
    device: 'Home broadband',
    h1: 'How to set up parental controls on your home broadband',
    title: 'How to set up parental controls on your home broadband',
    description: 'Turn on your home broadband filter step by step for BT, Sky, Virgin Media and TalkTalk, checked against each provider\'s own help pages.',
    answer: 'Log in to your broadband account as the account holder and switch on your provider\'s filter: BT Parental Controls, Sky Broadband Shield, Virgin Media Online Security or TalkTalk HomeSafe. Pick the level or the categories to block. On BT, Sky and TalkTalk you can also choose when it is active.',
    note: 'One filter covers every device on your home wifi, so it is a good first step before the devices themselves.',
  },
]

/** The devices not built yet, said plainly on the hub. */
export const NOT_YET = 'Amazon Fire tablets, Steam and smartwatches'

export function devicePath(slug: string): string {
  return `${HUB}/${slug}`
}

export function devicePage(slug: string): DevicePage | null {
  return DEVICE_PAGES.find(p => p.slug === slug) ?? null
}

/**
 * The verified walk behind a page. Only VERIFIED_PLATFORMS, never the walks
 * built on the app safety guide: these pages are about the device.
 */
export function platformFor(page: DevicePage): SetupPlatform {
  const p = VERIFIED_PLATFORMS.find(x => x.key === page.platform)
  if (!p) throw new Error(`no verified walk for ${page.platform}`)
  return p
}

/** The steps a page shows, in the verified order, grouped by provider where there are providers. */
export function stepGroups(platform: SetupPlatform): { key: string | null; name: string | null; steps: SetupStep[] }[] {
  if (!platform.variants) return [{ key: null, name: null, steps: platform.steps }]
  return platform.variants.map(v => ({ key: v.key, name: v.name, steps: platform.steps.filter(s => s.variant === v.key) }))
}

const BAND_ORDER: AgeBand[] = ['4-7', '8-10', '11-13', '13-15', '16+']
const BAND_RANGE: Record<AgeBand, [number, number | null]> = {
  '4-7': [4, 7], '8-10': [8, 10], '11-13': [11, 13], '13-15': [13, 15], '16+': [16, null],
}

/** "Ages 4 to 10", "Ages 11 and over": a step's bands as a parent reads them, never "4-7". */
export function bandsLabel(bands: AgeBand[]): string {
  const sorted = [...bands].sort((a, b) => BAND_ORDER.indexOf(a) - BAND_ORDER.indexOf(b))
  const from = BAND_RANGE[sorted[0]][0]
  const to = BAND_RANGE[sorted[sorted.length - 1]][1]
  return to === null ? `Ages ${from} and over` : `Ages ${from} to ${to}`
}

/**
 * A step's age notes as label and choice: "Ages 4 to 7" and "Contacts Only."
 * The walk's line is written for one known child ("For a child this age,
 * Contacts Only."); on a public page the age goes in the label, so only that
 * opening is dropped and the choice itself is shown exactly as verified.
 * Neighbouring bands with the same choice share one line ("Ages 4 to 10"),
 * rather than saying "Contacts Only." twice.
 */
export function bandNotes(step: SetupStep): { label: string; text: string }[] {
  const runs: { bands: AgeBand[]; text: string }[] = []
  for (const b of BAND_ORDER.filter(x => step.byBand?.[x])) {
    const raw = step.byBand![b]!.replace(/^For (?:a house with )?a child this age,\s*/i, '')
    const text = raw.charAt(0).toUpperCase() + raw.slice(1)
    const last = runs[runs.length - 1]
    const adjacent = last && BAND_ORDER.indexOf(last.bands[last.bands.length - 1]) === BAND_ORDER.indexOf(b) - 1
    if (last && adjacent && last.text === text) last.bands.push(b)
    else runs.push({ bands: [b], text })
  }
  return runs.map(r => ({ label: bandsLabel(r.bands), text: r.text }))
}

/** The questions the page shows, word for word as the FAQPage data carries them. */
export function deviceFaqs(page: DevicePage, platform: SetupPlatform): { q: string; a: string }[] {
  return [
    { q: page.h1.replace(/^How to/, 'How do I') + '?', a: page.answer },
    { q: 'What do I need before I start?', a: `${platform.youNeed} It takes about ${platform.minutes} minutes.` },
    { q: 'What will these settings not do?', a: platform.limits },
    { q: 'Should my child be there when I set it up?', a: 'Where you can, yes. Agree the limits together first, then set them side by side so your child sees what each setting does and why. Agree when you will look at them again, so they can loosen as your child gets older.' },
  ]
}

/** The day the newest step was read, for the page and its structured data. */
export function checkedOn(platform: SetupPlatform): string {
  return platform.steps.map(s => s.checked).sort().slice(-1)[0]
}

/**
 * The device pages an app safety page links to, for games a child plays on a
 * console. Only the consoles each game is on: Roblox is not on Switch.
 */
export const CONSOLE_PAGES_FOR_APP: Record<string, string[]> = {
  fortnite: ['nintendo-switch', 'xbox', 'playstation'],
  minecraft: ['nintendo-switch', 'xbox', 'playstation'],
  roblox: ['xbox', 'playstation'],
  gta: ['xbox', 'playstation'],
}

/**
 * What the research says about settings, shown on the hub (11 December 2026).
 * Each line was checked against its primary source by the citation verifier
 * before it went on the page: Chen and Shi against the Crossref abstract
 * (doi:10.1177/1077699018754908), Ofcom against the 2025 report's own wording
 * ("three-quarters (76%) of parents of all 3-17s say they use at least one";
 * 62% of parents of 13 to 17s). Turned down: the claim that rules work in
 * early but not late adolescence (secondary only), the 93% awareness figure
 * (not Ofcom's), and Livingstone and Helsper 2008 (its risk finding is for
 * 12 to 17s only and does not show that talking reduced risk). The settings
 * film zooms on these source lines, so change them only after a new check.
 */
export const HUB_RESEARCH: { finding: string; who: string; source: string; href: string }[] = [
  {
    finding: 'Across 52 studies, rules cut the time children spent on screens most, but talking and using media together did more to reduce the risks.',
    who: 'Chen and Shi',
    source: 'A meta-analysis of parental mediation, Journalism & Mass Communication Quarterly, 2019',
    href: 'https://doi.org/10.1177/1077699018754908',
  },
  {
    finding: 'Three in four UK parents of 3 to 17 year olds use at least one parental control, falling to 62% for parents of teenagers.',
    who: 'Ofcom',
    source: 'Children and Parents: Media Use and Attitudes Report, 2025',
    href: 'https://www.ofcom.org.uk/media-use-and-attitudes/media-habits-children/children-and-parents-media-use-and-attitudes-report-2025',
  },
]
