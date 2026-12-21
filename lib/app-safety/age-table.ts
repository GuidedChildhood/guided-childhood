import { APPS, appBySlug } from './apps'
import { appPath, minAgeLine, notListed, shortRating } from './content'
import type { AppEntry, Sourced } from './types'

// ONE TABLE OF EVERY APP'S OWN MINIMUM AGE, for /app-age-limits.
//
// Justin, 2 December 2026: move 4 of the competitor teardown
// (plans/seo/2026-12-02-competitor-teardown.md). It sits under "how old do you
// have to be to have instagram", one of our top Google queries, and AI answer
// engines lift a clean table with its sources whole.
//
// Every word in a row comes from lib/app-safety/apps.ts. Nothing here adds or
// changes an age, a rating or a rule. Two ways a fact is shown as not
// confirmed, so the table never reads more certain than the research was:
//
//   1. `checked: false` at the source. No value is shown, only "Not confirmed".
//   2. A line in the app's `uncertain` list (shown on the app pages as
//      TODO-JP-REVIEW) that says the value in this column was itself not
//      confirmed for the UK. UNCONFIRMED below names each one and quotes part
//      of its line, and age-table.test.ts fails if the quoted words are no
//      longer in apps.ts, so a flag cannot outlive the doubt it came from.
//
// Uncertain lines about a setting, a menu name or a rollout are left out:
// they are about the app page, not about an age or a rating.
//
// Pure, no React, so `npm run seo-titles` tests it.

export const AGE_TABLE_PATH = '/app-age-limits'
export const AGE_TABLE_TITLE = 'How old do you have to be for each app? UK minimum ages'
export const AGE_TABLE_DESCRIPTION = "Every app's own minimum age in the UK, with its App Store, Google Play and PEGI ratings and a source for each. Most social apps set 13."

type Field = 'minAge' | 'appStore' | 'googlePlay' | 'pegi'

/** The uncertain lines that touch a value in the table. `line` is quoted from the app's `uncertain` list. */
export const UNCONFIRMED: { slug: string; field: Field; line: string; says: string }[] = [
  ...['tiktok', 'instagram', 'snapchat', 'whatsapp', 'pinterest', 'bereal', 'threads'].map(slug => ({
    slug, field: 'googlePlay' as const,
    line: 'Google Play label read on 22 November 2026 from a connection outside the UK',
    says: 'Read with the UK store setting from outside the UK',
  })),
  { slug: 'meta-ai', field: 'googlePlay', line: 'Google Play showed PEGI 3 for the Meta AI app with the UK country setting', says: 'Read with the UK store setting from outside the UK' },
  { slug: 'whatsapp', field: 'pegi', line: 'The PEGI database entry for WhatsApp is PEGI 3 dated 2017', says: 'An entry from 2017; the newer Google Play label is likely the current one' },
  { slug: 'x-twitter', field: 'pegi', line: 'pegi.info holds an old app entry under the name Twitter', says: 'Only an old entry under the name Twitter, from 2017' },
  { slug: 'character-ai', field: 'pegi', line: 'pegi.info was not searched', says: 'Not searched, as PEGI rates games' },
  { slug: 'chatgpt', field: 'pegi', line: 'pegi.info was not searched', says: 'Not searched, as PEGI rates games' },
  { slug: 'capcut', field: 'minAge', line: 'The UK minimum age is not confirmed', says: 'Only the United States terms could be opened' },
  { slug: 'kick', field: 'minAge', line: 'whether Kick applies 16 or 13 in the UK was not confirmed', says: 'Kick says 16 in Europe; 13 or 16 for the UK is not confirmed' },
  { slug: 'yubo', field: 'minAge', line: "The minimum age of 18 comes from Yubo's announcement", says: "From Yubo's announcement, not yet read in its terms" },
  { slug: 'brawl-stars', field: 'minAge', line: 'The threshold that applies in the UK was not confirmed', says: 'The UK age for a Young Player account is not confirmed' },
  { slug: 'clash-royale', field: 'minAge', line: 'The threshold that applies in the UK was not confirmed', says: 'The UK age for a Young Player account is not confirmed' },
  { slug: 'pokemon-go', field: 'minAge', line: 'the age that applies in the UK was not confirmed', says: 'The UK age for a Kids account is not confirmed' },
]

export type Cell = {
  /** What the cell says. "Not confirmed" when the source could not be checked. */
  text: string
  /** A second, quieter line: the rule, or the other edition PEGI lists. */
  detail: string | null
  /** Why this is not confirmed, or null when it is. */
  unconfirmed: string | null
  url: string
}

export type AgeRow = {
  slug: string
  name: string
  href: string
  age: Cell
  appStore: Cell
  googlePlay: Cell
  pegi: Cell
  /** Said under the row when the store listings are for another edition. */
  ratingsNote: string | null
  sourceName: string
  sourceUrl: string
  /** ISO date the entry was last checked against its sources. */
  checked: string
}

function flag(app: AppEntry, field: Field): string | null {
  return UNCONFIRMED.find(u => u.slug === app.slug && u.field === field)?.says ?? null
}

function ageCell(app: AppEntry): Cell {
  const m = app.minAge
  const why = flag(app, 'minAge')
  if (!m.checked) return { text: 'Not confirmed', detail: null, unconfirmed: why ?? 'The UK terms could not be opened', url: m.sourceUrl }
  // The rule does the explaining where there is no single age (Fortnite's
  // Cabined Account, Minecraft's child account) or the line is a rating.
  const detail = m.value === null || m.basis === 'rating' ? m.rule : null
  return { text: m.label, detail, unconfirmed: why, url: m.sourceUrl }
}

function ratingCell(app: AppEntry, r: Sourced<string>, field: Exclude<Field, 'minAge'>): Cell {
  const why = flag(app, field)
  if (!r.checked || !r.value) return { text: 'Not confirmed', detail: null, unconfirmed: why ?? 'Not confirmed at the source', url: r.url }
  if (notListed(r.value)) return { text: 'Not listed in the UK', detail: null, unconfirmed: why, url: r.url }
  if (r.value.toLowerCase() === 'none') return { text: field === 'pegi' ? 'No PEGI entry' : 'Not rated', detail: null, unconfirmed: why, url: r.url }
  // Fortnite's PEGI line holds two editions; the second goes underneath.
  const rest = r.value.includes(';') ? r.value.slice(r.value.indexOf(';') + 1).trim() : null
  return { text: shortRating(r.value), detail: rest ? shortRating(rest.replace(/^Fortnite Battle Royale /, 'Battle Royale: ')) : null, unconfirmed: why, url: r.url }
}

export function ageRows(): AgeRow[] {
  return [...APPS]
    .sort((a, b) => a.name.localeCompare(b.name, 'en-GB'))
    .map(app => ({
      slug: app.slug,
      name: app.name,
      href: appPath(app.slug),
      age: ageCell(app),
      appStore: ratingCell(app, app.ratings.appStore, 'appStore'),
      googlePlay: ratingCell(app, app.ratings.googlePlay, 'googlePlay'),
      pegi: ratingCell(app, app.ratings.pegi, 'pegi'),
      ratingsNote: app.ratings.note ?? null,
      sourceName: app.minAge.sourceName,
      sourceUrl: app.minAge.sourceUrl,
      checked: app.checked,
    }))
}

function must(slug: string): AppEntry {
  const app = appBySlug(slug)
  if (!app) throw new Error(`age table: no app ${slug} in apps.ts`)
  return app
}

function joinAnd(items: string[]): string {
  return items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/** The apps the opening answer names at 13: confirmed, at 13, in this order. */
// Pinterest and Spotify joined on 21 December 2026: their minimum age searches
// sat at positions 8 to 12 with no click, and the answer only lived in the table.
export const AT_THIRTEEN = ['instagram', 'tiktok', 'snapchat', 'whatsapp', 'youtube', 'discord', 'pinterest', 'spotify']

/**
 * The answer in the first fifty words, built from apps.ts so it cannot drift
 * from the table: the apps named at 13 are only those apps.ts confirms at 13.
 */
export function openingAnswer(): string {
  const thirteen = AT_THIRTEEN.map(must).filter(a => a.minAge.checked && a.minAge.value === 13).map(a => a.name)
  const cai = must('character-ai')
  const tg = must('telegram')
  const roblox = must('roblox')
  return [
    `Most big social, messaging and streaming apps set their own minimum age at 13, including ${joinAnd(thirteen)}.`,
    `Character.AI sets ${cai.minAge.value} in the UK and Telegram sets ${tg.minAge.value}.`,
    `${roblox.name} allows accounts from ${roblox.minAge.value}, set up with a parent.`,
    'Minecraft and Fortnite set no single age, but both put under 13s on a limited account run through a parent.',
  ].join(' ')
}

/** The apps the questions section answers, and the FAQPage data says the same. */
// Pinterest, Spotify and CapCut added 21 December 2026 (plans/seo/2026-12-21-plan.md):
// the most seen age searches with no click. CapCut reads as not confirmed in
// its UK terms, the same as its table row, through minAgeLine.
export const FAQ_APPS = ['instagram', 'tiktok', 'snapchat', 'whatsapp', 'youtube', 'pinterest', 'spotify', 'capcut', 'roblox', 'fortnite', 'minecraft', 'discord']

export type AgeFaq = { q: string; a: string }

export function ageFaqs(): AgeFaq[] {
  return FAQ_APPS.map(must).map(app => ({
    q: `How old do you have to be to use ${app.name}?`,
    // With no single age (Minecraft, Fortnite) the rule leads: minAgeLine's
    // "does not set one minimum age" read twice beside a note that says it too.
    a: `${app.minAge.value === null && app.minAge.basis !== 'rating' ? `${app.minAge.rule}. ${app.minAge.note}` : minAgeLine(app)}${storeRatingLine(app)} Source: ${app.minAge.sourceName}.`,
  }))
}

/**
 * The UK App Store rating, for searches that ask for an app's "age rating"
 * (Spotify's was the most seen in December 2026). Only a confirmed rating of
 * the form "13+" is stated; anything flagged in the table is left out.
 */
export function storeRatingLine(app: AppEntry): string {
  const cell = ratingCell(app, app.ratings.appStore, 'appStore')
  if (cell.unconfirmed || !/^\d+\+$/.test(cell.text)) return ''
  return ` On the UK App Store it is rated ${cell.text}.`
}

/** Two real cases where the app's own age and its store rating disagree, from apps.ts. */
export function disagreeExamples(): string {
  const roblox = must('roblox')
  const reddit = must('reddit')
  return `${roblox.name} allows accounts from ${roblox.minAge.value} but is ${roblox.ratings.appStore.value} on the App Store; ${reddit.name} sets ${reddit.minAge.value} but is ${reddit.ratings.appStore.value} on the App Store.`
}

/** The first and last dates the entries were checked, for the line under the answer. */
export function checkedRange(): { from: string; to: string } {
  const dates = APPS.map(a => a.checked).sort()
  return { from: dates[0], to: dates[dates.length - 1] }
}
