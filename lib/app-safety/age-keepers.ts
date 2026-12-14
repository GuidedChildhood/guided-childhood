// THE AGE PAGES WE KEEP, one per band (Justin, 10 December 2026).
//
// Google's views of the app age pages fell 64% from late November while the
// app hubs held (plans/seo/2026-12-07-plan.md, read of 10 December).
// Neighbouring ages were 94% the same words: 460 near copies, which reads to a
// search engine as pages made at scale, and splits the credit for one answer
// across ten addresses. So each app keeps one age page per band, the bands the
// page already shows (lib/app-safety/age-bands.ts, from the app's own rules),
// and every other age page moves for good (a 308) to its band's page.
//
// THE KEPT AGE is the band's age with the most Search Console impressions,
// about 1 November to 7 December 2026 (content/seo/age-page-impressions-2026-12-10.json);
// a tie or a band with no data takes the age nearest 10, then the younger. An
// app whose ages are all one band keeps no age page (keep: null): that page
// would be the hub over again, so every age goes to the hub.
//
// FROZEN. Never change a keeper: the old address would start redirecting and
// every link and search result pointing at it would chain. If an app's bands
// change, add the new band here and keep the old keepers where they are.
// lib/app-safety/age-keepers.test.ts holds this file against ageBands().
//
// Self contained on purpose, no imports: next.config.ts reads it to build the
// redirects, and the config cannot resolve the @/ paths the app uses.

export type KeptBand = { ages: number[]; keep: number | null }

export const AGE_KEEPERS: Record<string, KeptBand[]> = {
  'tiktok': [{ ages: [6, 7, 8, 9, 10, 11, 12], keep: 12 }, { ages: [13, 14, 15], keep: 14 }],
  'instagram': [{ ages: [6, 7, 8, 9, 10, 11, 12], keep: 11 }, { ages: [13, 14, 15], keep: 13 }],
  'snapchat': [{ ages: [6, 7, 8, 9, 10, 11, 12], keep: 10 }, { ages: [13, 14, 15], keep: 13 }],
  'whatsapp': [{ ages: [6, 7, 8, 9, 10, 11, 12], keep: 12 }, { ages: [13, 14, 15], keep: 13 }],
  'youtube': [{ ages: [6, 7, 8], keep: 8 }, { ages: [9, 10, 11, 12], keep: 10 }, { ages: [13, 14, 15], keep: 13 }],
  'youtube-kids': [{ ages: [6, 7, 8, 9, 10, 11, 12], keep: 11 }, { ages: [13, 14, 15], keep: 14 }],
  'roblox': [{ ages: [6, 7, 8], keep: 7 }, { ages: [9, 10, 11, 12], keep: 9 }, { ages: [13, 14, 15], keep: 13 }],
  'minecraft': [{ ages: [6, 7, 8, 9, 10, 11, 12], keep: 10 }, { ages: [13, 14, 15], keep: 14 }],
  'fortnite': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13, 14, 15], keep: 13 }],
  'discord': [{ ages: [6, 7, 8, 9, 10, 11, 12], keep: 9 }, { ages: [13, 14, 15], keep: 13 }],
  'pinterest': [{ ages: [6, 7, 8, 9, 10, 11], keep: 7 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 15 }],
  'bereal': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'threads': [{ ages: [6, 7, 8, 9, 10, 11], keep: 11 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 15 }],
  'twitch': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'character-ai': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14], keep: 13 }, { ages: [15], keep: 15 }],
  'chatgpt': [{ ages: [6, 7, 8, 9, 10, 11], keep: 9 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'netflix': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], keep: null }],
  'spotify': [{ ages: [6, 7, 8, 9, 10, 11], keep: 11 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 15 }],
  'among-us': [{ ages: [6, 7, 8, 9, 10, 11], keep: 8 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'capcut': [{ ages: [6, 7, 8, 9, 10, 11], keep: 11 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 15 }],
  'brawl-stars': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14], keep: 10 }, { ages: [15], keep: 15 }],
  'clash-royale': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14], keep: 10 }, { ages: [15], keep: 15 }],
  'call-of-duty': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], keep: null }],
  'gta': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], keep: null }],
  'ea-sports-fc': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14], keep: 10 }, { ages: [15], keep: 15 }],
  'steam': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'pokemon-go': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'rocket-league': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'apex-legends': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'valorant': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14], keep: 10 }, { ages: [15], keep: 15 }],
  'overwatch': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'genshin-impact': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14], keep: 10 }, { ages: [15], keep: 15 }],
  'free-fire': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14], keep: 10 }, { ages: [15], keep: 15 }],
  'toca-boca': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], keep: null }],
  'stumble-guys': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'fall-guys': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'vrchat': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'facebook': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'messenger': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'x-twitter': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'reddit': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'telegram': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], keep: null }],
  'kick': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'yubo': [{ ages: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], keep: null }],
  'meta-ai': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
  'gemini': [{ ages: [6, 7, 8, 9, 10, 11], keep: 10 }, { ages: [12], keep: 12 }, { ages: [13], keep: 13 }, { ages: [14, 15], keep: 14 }],
}

const appAddress = (slug: string) => `/is-${slug}-safe`
const ageAddress = (slug: string, age: number) => `/is-${slug}-safe-for-${age}-year-old`

/** The band holding this age, or undefined for an app or age we have no page for. */
export function keptBand(slug: string, age: number): KeptBand | undefined {
  return AGE_KEEPERS[slug]?.find(b => b.ages.includes(age))
}

/** True when this app and age has a page of its own. */
export function isKeptAge(slug: string, age: number): boolean {
  return keptBand(slug, age)?.keep === age
}

/** The ages of this app that have a page of their own. */
export function keptAges(slug: string): number[] {
  return (AGE_KEEPERS[slug] ?? []).flatMap(b => (b.keep === null ? [] : [b.keep]))
}

/**
 * Where a link about this app at this age should go: the age's own page if it
 * is kept, its band's page if not, the hub if the app keeps no age page. Every
 * internal link uses this, so none of them walks through a redirect.
 */
export function pathForAge(slug: string, age: number): string {
  const band = keptBand(slug, age)
  if (!band || band.keep === null) return appAddress(slug)
  return ageAddress(slug, band.keep)
}

/**
 * The same, landing on the age's own section of its band's page (#age-11),
 * which the kept page carries for every age it answers for.
 */
export function ageHref(slug: string, age: number): string {
  const band = keptBand(slug, age)
  if (!band || band.keep === null) return appAddress(slug)
  return band.keep === age ? ageAddress(slug, age) : `${ageAddress(slug, band.keep)}#age-${age}`
}

/** The other ages a kept page answers for, in order. Empty for an age that is not kept. */
export function agesCoveredBy(slug: string, age: number): number[] {
  const band = keptBand(slug, age)
  return band && band.keep === age ? band.ages.filter(a => a !== age) : []
}

/** Every age page that moved, and where to: next.config.ts turns these into 308s. */
export function ageRedirects(): { source: string; destination: string; permanent: true }[] {
  const out: { source: string; destination: string; permanent: true }[] = []
  for (const [slug, bands] of Object.entries(AGE_KEEPERS)) {
    for (const b of bands) {
      for (const age of b.ages) {
        if (age === b.keep) continue
        out.push({ source: ageAddress(slug, age), destination: b.keep === null ? appAddress(slug) : ageAddress(slug, b.keep), permanent: true })
      }
    }
  }
  return out
}
