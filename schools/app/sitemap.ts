import type { MetadataRoute } from 'next'
import { WORKSHOPS_LAUNCHED } from '@/lib/workshops'
import { CHECKER_GUIDES_LIVE, checkedForPath, checkerSeoPaths } from '@/lib/checker/guides'

// Only the open pages belong in the sitemap: everything else redirects to
// /unlock (which sets noindex), so listing gated routes would just hand
// crawlers a wall of redirects. Keep this list in step with OPEN_PATHS in
// lib/access.ts, minus /unlock itself.

const BASE = 'https://schools.guidedchildhood.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/curriculum`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/philosophy`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/hub/rshe-mapping`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/hub/new-curriculum-mapping`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/hub/dsl`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/pricing`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/pilot`, changeFrequency: 'monthly', priority: 0.7 },
    // The Requirement checker's search page. Never its school pages
    // (/check/<urn>), which are noindex by rule: no school is ranked or named.
    { url: `${BASE}/check`, changeFrequency: 'weekly', priority: 0.8 },
    // The checker's plain guides and its five area pages (lib/checker/guides.ts).
    // Listed only once the checker's data is loaded: until then they are
    // noindex and a sitemap row would contradict it. lastmod is the day their
    // facts were re-read at source, so re-checking a fact and moving that
    // date is what sends them to IndexNow (npm run indexnow -- --host schools).
    // A guide re-read on its own (its `checked` date) moves alone.
    ...(CHECKER_GUIDES_LIVE
      ? checkerSeoPaths().map(p => ({ url: `${BASE}${p}`, lastModified: checkedForPath(p), changeFrequency: 'monthly' as const, priority: p.startsWith('/check/area/') ? 0.6 : 0.7 }))
      : []),
    { url: `${BASE}/trusts`, changeFrequency: 'monthly', priority: 0.6 },
    // Listed only once workshops launch (lib/workshops.ts): until then the
    // page is noindex and a sitemap row would contradict it.
    ...(WORKSHOPS_LAUNCHED ? [{ url: `${BASE}/workshops`, changeFrequency: 'monthly' as const, priority: 0.7 }] : []),
    { url: `${BASE}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/dpa`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
