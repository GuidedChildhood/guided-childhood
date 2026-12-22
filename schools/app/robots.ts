import type { MetadataRoute } from 'next'

// THE SCHOOLS SITE HAD NO ROBOTS FILE (search review, 21 December 2026).
//
// /robots.txt answered 404. A crawler reads that as "everything is open",
// which was already true, but it also meant nothing told Bing, DuckDuckGo or
// the AI crawlers where the sitemap is: only Google had it, because it was
// submitted by hand in Search Console.
//
// Nothing is closed here on purpose. Every gated page redirects to /unlock,
// which sets noindex on itself, and a school's own checker page
// (/check/<urn>) is noindex by rule. A noindex only works if the crawler is
// allowed to fetch the page and read it, so a Disallow on either would undo
// the thing it looks like it is helping. /api is the one real exception: it
// answers data, never a page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api'] }],
    sitemap: 'https://schools.guidedchildhood.com/sitemap.xml',
  }
}
