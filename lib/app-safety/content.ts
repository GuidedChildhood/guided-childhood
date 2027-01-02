import { AGE_NOTES, gapFor, gapSentence, stageFor } from './ages'
import { ageRuleFor } from './age-rules'
import { appFaqs } from './app-faqs'
import { banFaq } from './ban-2027'
import { AGES, aAge, type Age, type AppEntry } from './types'

// THE WORDS ON EVERY APP PAGE, built from the app's facts and the child's age.
//
// The first two sentences are the answer an AI tool can quote whole. They never
// say "yes, it is safe" or "no": the product never allows or denies (non
// negotiable 1), and no page here promises an app is safe. They give the app's
// own rule, where this age sits against it, and what to have in place first.

export const appPath = (slug: string) => `/is-${slug}-safe`
export const agePath = (slug: string, age: number) => `/is-${slug}-safe-for-${age}-year-old`
export const HUB_PATH = '/app-safety-guide'

// WHEN THE APP PAGES THEMSELVES LAST CHANGED (search audit, 14 December 2026).
//
// The sitemap dated every app page by `checked`, the day its facts were read
// at the maker's own pages. That is the right date to show a parent, and the
// wrong one to give a crawler alone: on 14 December all 175 pages gained the
// under 16 ban question and the sitemap still said 22 November, so neither
// Google nor IndexNow (which sends only recently dated pages) heard about it.
//
// So the sitemap uses the later of the two. Move this date only when the
// template or the shared content changes what every app page says. The
// "Checked" date on the page is untouched: it still means the facts.
//
// 28 December 2026: every app page gained its guide links and the ban guide.
export const APP_PAGES_REVISED = '2026-12-28'

/** The date to give a crawler: the facts check or the last page revision, whichever is later. */
export function appLastModified(app: Pick<AppEntry, 'checked'>): string {
  return app.checked > APP_PAGES_REVISED ? app.checked : APP_PAGES_REVISED
}

/** The URL segment back to an app and an age. Null for anything that is not one of ours. */
export function parseSegment(segment: string): { slug: string; age: number | null } | null {
  const withAge = /^is-([a-z0-9-]+?)-safe-for-(\d{1,2})-year-old$/.exec(segment)
  if (withAge) return { slug: withAge[1], age: Number(withAge[2]) }
  const plain = /^is-([a-z0-9-]+?)-safe$/.exec(segment)
  return plain ? { slug: plain[1], age: null } : null
}

/** "Brawl Stars'" rather than "Brawl Stars's", "TikTok's" as before. */
export const possessive = (name: string): string => (/s$/i.test(name) ? `${name}'` : `${name}'s`)

/** The setting the direct answer names: the first control, without its bracketed aside. */
export const leadControl = (app: AppEntry): string | null =>
  app.leadControl ?? (app.controls[0] ? app.controls[0].name.replace(/\s*\(.*?\)/g, '') : null)

export function minAgeLine(app: AppEntry): string {
  const note = app.minAge.note ? ` ${app.minAge.note.replace(/\.$/, '')}.` : ''
  if (app.minAge.basis === 'rating') return `${app.minAge.rule}.${note}`
  if (app.minAge.value === null) return `${app.name} does not set one minimum age.${note}`
  if (!app.minAge.checked) return `${app.name} usually sets ${app.minAge.value} as its minimum age, though we could not yet confirm the UK terms.${note}`
  return `${possessive(app.name)} own minimum age in the UK is ${app.minAge.value}.${note}`
}

/** What to have in place before the app, named from the app's own first control. */
export function inPlaceLine(app: AppEntry): string {
  const control = leadControl(app)
  // "in place" once, not twice: the answer read "what is in place: Family
  // Pairing in place" (28 November 2026 quality pass).
  const first = control ? `${control} set up` : 'the strictest privacy settings on'
  return `${first}, agreed times for using it, and a promise that telling you about a problem will never cost them the device.`
}

/** The two sentence direct answer: the app's own rule, where this age sits, what to have in place. */
export function directAnswer(app: AppEntry, age: number | null): string {
  const rest = inPlaceLine(app)
  if (age === null) {
    const unconfirmed = app.minAge.checked ? '' : ', though we could not yet confirm this in its UK terms'
    return `${app.minAge.rule}${unconfirmed}. Whether it suits your child depends on their age and on what is in place before they start: ${rest}`
  }
  const underIt = age < app.minAge.gapAge && !(app.minAge.maxAge !== undefined && age > app.minAge.maxAge)
  return underIt
    ? `${gapSentence(app, age)} If it comes into their life before then, what matters most is what is in place: ${rest}`
    : `${gapSentence(app, age)} Whether it suits your child depends less on the app than on what is in place first: ${rest}`
}

/**
 * The first lines of the page. Parents ask "is it OK for my 8 year old"
 * (the question sweep of 7 December 2026: Roblox chat at 8 or 9, Fortnite at
 * 7 to 9, Snapchat at 11 or 12), and the general answer read the same at
 * every age. Where the app has a rule for this age the page opens on what the
 * app itself does at it; the general answer stays for every other page.
 */
export function leadAnswer(app: AppEntry, age: number | null): string {
  const rule = age === null ? null : ageRuleFor(app.slug, age)
  if (rule) return rule.does
  const rated = age === null ? storeRatingLead(app) : null
  return rated ? `${rated} ${directAnswer(app, age)}` : directAnswer(app, age)
}

/**
 * Apps whose main page opens on the store rating. Parents search "spotify age
 * rating" more than any safety question about it (Search Console, 28 December
 * 2026), and the ratings sat only in the questions lower down, so an answer
 * engine reading the first lines found "no formal age rating" (1 January
 * 2027). One app for now: add a slug only when its searches ask for the rating.
 */
const RATING_FIRST = new Set(['spotify'])

/** "Spotify's age rating is 13+ on the App Store and ... on Google Play." Confirmed ratings only. */
export function storeRatingLead(app: AppEntry): string | null {
  if (!RATING_FIRST.has(app.slug)) return null
  const parts: string[] = []
  const { appStore, googlePlay } = app.ratings
  if (appStore.checked && appStore.value && !notListed(appStore.value)) parts.push(`${shortRating(appStore.value)} on the App Store`)
  if (googlePlay.checked && googlePlay.value && !notListed(googlePlay.value)) parts.push(`${shortRating(googlePlay.value)} on Google Play`)
  return parts.length ? `${possessive(app.name)} age rating is ${joinAnd(parts)}.` : null
}

/** The ratings as one plain sentence, leaving out any not confirmed at the source. */
export function ratingsLine(app: AppEntry): string {
  const parts: string[] = []
  const { appStore, googlePlay, pegi } = app.ratings
  if (appStore.checked && appStore.value && !notListed(appStore.value)) parts.push(`${shortRating(appStore.value)} on the App Store`)
  if (googlePlay.checked && googlePlay.value && !notListed(googlePlay.value)) parts.push(`${shortRating(googlePlay.value)} on Google Play`)
  // The first part of the PEGI value only: "PEGI 7, Violence, Fear" read
  // "rated PEGI 7, Violence, Fear, In game purchases from PEGI" (28 November 2026).
  if (pegi.checked && pegi.value && pegi.value.toLowerCase() !== 'none') parts.push(`${shortRating(pegi.value)} in the PEGI database`)
  if (!parts.length) return `Check the current rating on the App Store and Google Play listings, linked on this page.`
  const note = app.ratings.note ? ` ${app.ratings.note}` : ''
  return `${app.name} is rated ${joinAnd(parts)}.${note} Store ratings describe content, not readiness, and the app's own minimum age can differ from them.`
}

export type Faq = { q: string; a: string }

/**
 * `alsoAges`: the other ages in this page's band (lib/app-safety/age-keepers.ts),
 * each asked as its own question, since their pages now redirect here.
 */
export function faqs(app: AppEntry, age: number | null, alsoAges: number[] = []): Faq[] {
  const controls = app.controls.map(c => c.name)
  const list: Faq[] = [
    { q: `What age do you have to be to use ${app.name}?`, a: `${minAgeLine(app)} The rule comes from ${app.minAge.sourceName}.` },
  ]
  if (age !== null) {
    const note = AGE_NOTES[age as Age]
    list.push({ q: `Is ${app.name} safe for ${aAge(age)}?`, a: directAnswer(app, age) })
    for (const other of alsoAges) list.push({ q: `Is ${app.name} safe for ${aAge(other)}?`, a: `${gapSentence(app, other)} ${AGE_NOTES[other as Age].thisMonth}` })
    const rule = ageRuleFor(app.slug, age)
    if (rule) list.push({ q: `What does ${app.name} change at ${age}?`, a: rule.does })
    list.push({ q: `What should I do first if my ${age} year old wants ${app.name}?`, a: `${note.thisMonth}${leadControl(app) ? ` Then set up ${leadControl(app)} together before they use it on their own.` : ''}` })
  } else {
    list.push({ q: `Is ${app.name} safe for children?`, a: directAnswer(app, null) })
    list.push({ q: `How do I set up ${app.name} for my child?`, a: `${app.setupSteps.steps.slice(0, 3).join(' ')} The full steps are on this page, taken from ${app.maker}'s own help pages.` })
  }
  if (controls.length) list.push({ q: `What parental controls does ${app.name} have?`, a: `${joinAnd(controls)}. Each is explained on this page with a link to ${app.maker}'s own guide.` })
  list.push({ q: `What is ${possessive(app.name)} age rating?`, a: ratingsLine(app) })
  if (app.underAge.text && app.minAge.gapAge > 0 && (age === null || age < app.minAge.gapAge)) {
    list.push({ q: `What can a child under ${app.minAge.gapAge} use instead of ${app.name}?`, a: app.underAge.text })
  }
  // The ban question parents type app by app since the regulations were laid
  // (lib/app-safety/ban-2027.ts, weekly search 14 December 2026).
  const ban = banFaq(app)
  if (ban) list.push({ q: ban.q, a: ban.a })
  // The questions parents of this app's users search next (lib/app-safety/app-faqs.ts),
  // each restating a fact already sourced in apps.ts.
  for (const f of appFaqs(app.slug)) list.push({ q: f.q, a: f.a })
  return list
}

/** Two or three nearby ages for the "same app, other ages" links. */
export function nearbyAges(age: number): number[] {
  return AGES.filter(a => a !== age && Math.abs(a - age) <= 2)
}

/** A short label for an age against an app, for the hub and the age chooser. */
export function gapLabel(app: AppEntry, age: number): string {
  if (app.minAge.maxAge !== undefined && age > app.minAge.maxAge) return 'Moving on from it'
  switch (gapFor(age, app.minAge.gapAge)) {
    case 'designed-for': return 'Open to them, set it up together'
    case 'well-under':
    case 'under': return app.minAge.basis === 'rating' ? `Under its PEGI ${app.minAge.gapAge}` : `Under its age of ${app.minAge.gapAge}`
    case 'nearly': return 'One year to go'
    case 'at': return app.minAge.basis === 'rating' ? 'Its PEGI rating age' : 'Its minimum age'
    case 'past': return app.minAge.basis === 'rating' ? 'Past its PEGI rating' : 'Past its minimum age'
  }
}

export { stageFor }

/**
 * A console and PC game with no UK store listing at all (Valorant, Apex
 * Legends, Overwatch, 28 November 2026) carries the store value 'not listed':
 * the fact box says so, and the ratings sentence leaves that store out rather
 * than calling the game rated "not listed".
 */
export const NOT_LISTED = 'not listed'
export const notListed = (v: string): boolean => v.toLowerCase() === NOT_LISTED

/** "Parental guidance (Parental guidance recommended. Users interact)" becomes "Parental guidance". */
export function shortRating(v: string): string {
  return v.split(/\s*[(;,]/)[0].trim()
}

function joinAnd(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/**
 * An app page's title: the question a parent types, and nothing after it, so
 * that with the brand it stays under 60 characters (lib/seo/meta.ts). The
 * Ahrefs audit of 23 November 2026 found all 220 cut off in search results.
 */
export function appPageTitle(app: Pick<AppEntry, 'name'>, age?: number | null): string {
  return age ? `Is ${app.name} safe for ${aAge(age)}?` : `Is ${app.name} safe for children?`
}
