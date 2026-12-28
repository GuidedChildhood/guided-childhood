import { GUIDES, type Guide } from '@/lib/content/guides'
import { APPS } from './apps'
import { BAN_GUIDE_PATH, banFaq } from './ban-2027'
import type { AppEntry } from './types'

// WHICH GUIDES EACH APP PAGE LINKS TO (weekly search, 28 December 2026).
//
// By 25 December Google had shown 3 of our 24 guides, ever, and the ban guide
// never, while the app pages were shown 16,000 times that week. A link from a
// page Google already visits is how it finds the rest. The app pages took the
// first three guides naming the app, in list order, so the Christmas guides
// held the slots: seven guides had no app page linking to them at all, and 28
// of the 46 apps, Spotify and Pinterest among them, linked to none.
//
// So: three guides a page, the ones that name the app first, then ones true of
// any app of its kind. Where there is a choice the guide with the fewest links
// so far wins, which spreads them. Christmas guides only fill a gap. The ban
// guide follows, on every page that answers the ban question.
//
// Worked out once from the lists, so the same page always gets the same links.

const SLOTS = 3
const SEASONAL = new Set(['new-phone-for-christmas', 'new-tablet-or-console-for-christmas', 'christmas-screen-time-rules'])
const BAN_SLUG = BAN_GUIDE_PATH.replace('/guides/', '')

/** True of any app, whatever it is: the arguments, the night, the workarounds. */
const ANY_APP = ['screen-time-arguments', 'child-got-round-parental-controls', 'phone-in-bedroom-at-night', 'phones-at-the-dinner-table', 'i-shouted-at-my-child']

/** True of apps of this kind, tried before the general ones. */
const BY_CATEGORY: Partial<Record<AppEntry['category'], string[]>> = {
  gaming: ['child-cannot-stop-gaming', 'angry-after-screen-time', 'meltdown-when-screen-time-ends'],
  social: ['what-age-social-media', 'child-saw-something-upsetting-online', 'child-sneaking-phone'],
  messaging: ['group-chat-turned-nasty', 'stranger-messaged-my-child', 'child-sneaking-phone'],
  video: ['stop-autoplay-video-after-video', 'meltdown-when-screen-time-ends', 'child-saw-something-upsetting-online'],
  ai: ['child-talks-to-ai-chatbot-like-a-friend', 'phone-and-homework'],
}

function build(): Map<string, Guide[]> {
  const bySlug = new Map(GUIDES.map(g => [g.slug, g]))
  const used = new Map<string, number>()
  const out = new Map<string, Guide[]>()
  for (const app of APPS) {
    const own = GUIDES.filter(g => g.apps?.includes(app.slug) && g.slug !== BAN_SLUG)
    const tiers = [
      own.filter(g => !SEASONAL.has(g.slug)),
      (BY_CATEGORY[app.category] ?? []).map(s => bySlug.get(s)),
      ANY_APP.map(s => bySlug.get(s)),
      own.filter(g => SEASONAL.has(g.slug)),
    ]
    const picked: Guide[] = []
    for (const tier of tiers) {
      const open = tier.filter((g): g is Guide => !!g && !picked.includes(g))
      open.sort((a, b) => (used.get(a.slug) ?? 0) - (used.get(b.slug) ?? 0))
      picked.push(...open.slice(0, SLOTS - picked.length))
    }
    for (const g of picked) used.set(g.slug, (used.get(g.slug) ?? 0) + 1)
    const ban = banFaq(app) ? bySlug.get(BAN_SLUG) : undefined
    out.set(app.slug, ban ? [...picked, ban] : picked)
  }
  return out
}

const LINKS = build()

export const guidesForApp = (slug: string): Guide[] => LINKS.get(slug) ?? []
export { SEASONAL as SEASONAL_GUIDES }
