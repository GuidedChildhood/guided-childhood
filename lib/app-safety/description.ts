import { fitDescription } from '../seo/meta'
import { directAnswer } from './content'
import type { AppEntry } from './types'

// ONE DESCRIPTION PER PAGE (search review, 21 December 2026).
//
// The description is the direct answer, cut to fit a search result. Where the
// app's own rule is a long sentence (Supercell's Young Player account,
// Scopely's age of digital consent), the cut landed at the end of the rule on
// every page, before the words that name the age. So Stumble Guys showed one
// description on five pages, and Brawl Stars and Clash Royale one on three
// each: to a search engine, the same page five times.
//
// When an age page would come out the same as its hub, it leads with the app
// and the age and then states the same rule. Nothing new is claimed: it is
// the sentence the page already opens with, with the age moved to the front
// where the cut cannot remove it. Every other page keeps its description
// exactly as it was.
export function appDescription(app: AppEntry, age: number | null): string {
  const own = directAnswer(app, age)
  if (age === null) return own
  if (fitDescription(own) !== fitDescription(directAnswer(app, null))) return own
  return `${app.name} at ${age}: ${app.minAge.rule}.`
}
