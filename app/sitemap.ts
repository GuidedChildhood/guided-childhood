import type { MetadataRoute } from 'next'

import { SITE_URL as BASE_URL } from '@/lib/config/site'
import { GUIDES } from '@/lib/content/guides'
import { TRY_LESSONS } from '@/lib/content/try-lessons'
import { listedTasters } from '@/lib/magnets/tasters'
import { APPS } from '@/lib/app-safety/apps'
import { agePath, appLastModified, appPath } from '@/lib/app-safety/content'
import { isKeptAge } from '@/lib/app-safety/age-keepers'
import { AGES } from '@/lib/app-safety/types'
import { PHONE_AGES, SCREEN_AGES, phonePath, screenPath } from '@/lib/age-questions/paths'
import { DEVICE_PAGES, checkedOn, devicePath, platformFor } from '@/lib/device-setup/pages'

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified only where we know it. Every entry used to say "changed
  // today" on every deploy, which teaches Google to ignore the field for the
  // whole site. A page with a real date (a guide's `updated`) says so; the
  // rest leave it out, which Google reads as "no claim" (19 November 2026).
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; updated?: string }[] = [
    { path: '', priority: 1, changeFrequency: 'weekly' },
    { path: '/starter-pack', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/scripts', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/pathway', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/digi-squad', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/ban-workarounds', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/digitalwellbeing', priority: 0.5, changeFrequency: 'monthly' },
    // Public and indexable all along, but missing here, so Google only found
    // them through links (found by the gum SEO build, 21 October 2026).
    // npm run sitemap-guard now fails when a marketing page is in neither
    // this list nor its exclusions.
    { path: '/passport', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/five-questions', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/evidence', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/free', priority: 0.6, changeFrequency: 'weekly' },
    { path: '/free/planet-post', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/free/family-week', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/free/phone-plan', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/free/tonight-sheets', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/free/guided-times', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/guides', priority: 0.7, changeFrequency: 'weekly' },
    // Where the parent emails about the child's app and the family agreement
    // land a parent who has no account yet (5 November 2026).
    { path: '/kids-app', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/agreement', priority: 0.6, changeFrequency: 'monthly' },
    // One real lesson per stage, open to anyone (26 November 2026), indexed
    // since 30 November so a parent or teacher searching the topic finds it.
    ...Object.values(TRY_LESSONS).map(id => ({ path: `/try/${id}`, priority: 0.5, changeFrequency: 'monthly' as const })),
    // Every guide, from lib/content/guides.ts, so a new one is listed the day
    // it ships (plans/2026-11-02-guides-plan.md).
    ...GUIDES.map(g => ({ path: `/guides/${g.slug}`, priority: 0.7, changeFrequency: 'monthly' as const, updated: g.updated })),
    // Every promoted free taster, from content/printables/free-tasters.json (11
    // November 2026), so a pack joins the sitemap the day it joins that file.
    // Holds are left out: they work by direct link but are not promoted.
    ...listedTasters().map(t => ({ path: `/free/${t.slug}`, priority: 0.5, changeFrequency: 'monthly' as const })),
    // The app safety pages (19 November 2026): the hub, one page per app and
    // one per app and age, from lib/app-safety/apps.ts, each dated by the later
    // of its facts check and the last page revision (appLastModified).
    { path: '/app-safety-guide', priority: 0.8, changeFrequency: 'weekly' },
    // Every app's own minimum age in one table (teardown move 4, 2 December
    // 2026), dated by the newest check of the entries it is built from.
    { path: '/app-age-limits', priority: 0.8, changeFrequency: 'monthly', updated: APPS.map(a => a.checked).sort().at(-1) },
    // The parent pack schools send home (Phase 3, 22 November 2026). A school's
    // own ?school= version is noindex; this plain page is the one listed.
    { path: '/schools/parent-pack', priority: 0.5, changeFrequency: 'monthly' },
    // The age question pages (28 November 2026): the phone question for ages
    // 8 to 14 and the screen time question for ages 4 to 15, each with its hub
    // (lib/age-questions). The hubs are written out so the sitemap guard sees them.
    { path: '/should-my-child-have-a-phone', priority: 0.8, changeFrequency: 'monthly', updated: '2026-11-28' },
    { path: '/how-much-screen-time-should-a-child-have', priority: 0.8, changeFrequency: 'monthly', updated: '2026-11-28' },
    ...PHONE_AGES.map(age => ({ path: phonePath(age), priority: 0.7, changeFrequency: 'monthly' as const, updated: '2026-11-28' })),
    ...SCREEN_AGES.map(age => ({ path: screenPath(age), priority: 0.7, changeFrequency: 'monthly' as const, updated: '2026-11-28' })),
    // The device setup pages (2 December 2026): the hub, written out so the
    // sitemap guard sees it, and one page per device with verified steps, each
    // dated by the day its steps were read at the maker's help pages.
    { path: '/parental-controls', priority: 0.8, changeFrequency: 'monthly' },
    ...DEVICE_PAGES.map(p => ({ path: devicePath(p.slug), priority: 0.8, changeFrequency: 'monthly' as const, updated: checkedOn(platformFor(p)) })),
    ...APPS.flatMap(a => [
      { path: appPath(a.slug), priority: 0.8, changeFrequency: 'monthly' as const, updated: appLastModified(a) },
      // The kept age pages only (10 December 2026): one per band, the rest redirect.
      ...AGES.filter(age => isKeptAge(a.slug, age)).map(age => ({ path: agePath(a.slug, age), priority: 0.6, changeFrequency: 'monthly' as const, updated: appLastModified(a) })),
    ]),
  ]

  return routes.map(r => ({
    url: `${BASE_URL}${r.path}`,
    ...(r.updated ? { lastModified: new Date(r.updated) } : {}),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
