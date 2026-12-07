import { AGE_RULES } from './age-rules'
import { gapLabel } from './content'
import { AGES, type AppEntry } from './types'

// THE APP'S AGES ON ONE CARD.
//
// Justin, 7 December 2026: rebuild the app pages from the questions parents
// ask, and make them look great. The question behind most of them is "what
// about at my child's age", and the honest answer is that the apps change at
// set ages. So every page carries one card that lays the ages out in the
// app's own bands, marks the child's, and links each age to its page.
//
// Where the app has age rules (lib/app-safety/age-rules.ts) the bands are
// those. Where it has none they come from where each age sits against the
// app's own minimum age, in the words the hub already uses (gapLabel), so the
// card states nothing the fact box does not.

export type AgeBand = {
  /** "Roblox Kids", or "Under its age of 13". */
  label: string
  /** "5 to 8", "At 12", "From 16". Shown when the band has no age pages to link. */
  range: string
  /** What the app does in this band, one sentence. Empty for a band built from the minimum age. */
  line: string
  /** The ages in this band that have a page. Empty for a band past 15. */
  ages: number[]
}

/** "a standard Roblox account" becomes "Standard Roblox account". */
export function bandLabel(name: string): string {
  const bare = name.replace(/^(a|an|the)\s+/i, '')
  return bare ? bare[0].toUpperCase() + bare.slice(1) : bare
}

/** The first sentence of a rule: what the app does, without the detail. */
export function firstSentence(text: string): string {
  const m = /^.*?[.!?](?=\s|$)/.exec(text)
  return m ? m[0] : text
}

export function ageBands(app: AppEntry): AgeBand[] {
  const rules = AGE_RULES[app.slug]
  if (rules?.length) {
    return rules.map(r => ({
      label: bandLabel(r.name),
      range: r.from === r.to ? `At ${r.from}` : r.to >= 18 ? `From ${r.from}` : `${r.from} to ${r.to}`,
      line: firstSentence(r.does),
      ages: AGES.filter(a => a >= r.from && a <= r.to),
    }))
  }
  const bands: AgeBand[] = []
  for (const a of AGES) {
    const label = gapLabel(app, a)
    const last = bands[bands.length - 1]
    if (last && last.label === label) last.ages.push(a)
    else bands.push({ label, range: '', line: '', ages: [a] })
  }
  return bands.map(b => ({
    ...b,
    range: b.ages.length === 1 ? `At ${b.ages[0]}` : `${b.ages[0]} to ${b.ages[b.ages.length - 1]}`,
  }))
}
