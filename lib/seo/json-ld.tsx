import { SITE_URL } from '@/lib/config/site'
import { BRAND_PROFILES } from '@/lib/content/brand-profiles'
import { BRAND_NAME, BRAND_DESCRIPTION, BRAND_NOT, BRAND_ALSO_KNOWN_AS, BRAND_LOCALITY, BRAND_REGION } from '@/lib/content/brand'
import { CONTACT } from '@/lib/content/contact'

// STRUCTURED DATA, WRITTEN ONCE.
//
// Search engines and AI answer engines read JSON-LD to know what a page is:
// who runs the site, which questions a page answers, what an app costs. Every
// block on the site goes through <JsonLd>, so the escaping is done in one
// place: a "</script>" inside an answer would otherwise end the tag early.

type Thing = Record<string, unknown>

export function JsonLd({ data }: { data: Thing | Thing[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

/**
 * The founder as the named author of the app safety pages (Justin, 10 December
 * 2026: "me as founder"). Child safety is a topic where search engines weigh
 * who stands behind an answer, and the pages were credited to the company
 * alone. The @id joins this to the founder the Organization block already
 * describes in the root layout.
 */
export const FOUNDER_AUTHOR: Thing = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#founder`,
  name: 'Justin Phillips',
  jobTitle: 'Founder, Guided Childhood',
  url: 'https://www.linkedin.com/in/justinphillipsuk/',
  sameAs: ['https://www.linkedin.com/in/justinphillipsuk/', 'https://justiniphillips.substack.com/'],
}

/** Who runs the site. In the root layout, so every page carries it. */
export const ORGANIZATION: Thing = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND_NAME,
  // One name, and the names it also goes by (26 December 2026). The register
  // says Guided Digital Childhood Ltd and so does the newsletter, so an
  // engine is told they are one brand rather than left to guess.
  alternateName: [...BRAND_ALSO_KNOWN_AS],
  legalName: CONTACT.companyName,
  url: SITE_URL,
  logo: `${SITE_URL}/icons/icon-512.png`,
  // The same sentence /llms.txt and the home page print: lib/content/brand.ts.
  description: `${BRAND_DESCRIPTION} ${BRAND_NOT}`,
  founder: {
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: 'Justin Phillips',
    url: 'https://www.linkedin.com/in/justinphillipsuk/',
    sameAs: [
      'https://www.linkedin.com/in/justinphillipsuk/',
      'https://justiniphillips.substack.com/',
    ],
  },
  // The profiles that are the same brand, so search and AI engines join them
  // into one entity (lever 3 of plans/seo/ai-search-plan.md). Links from
  // Justin, 1 December 2026; none guessed. The company page is its public
  // address, not the admin dashboard link. The list lives in
  // lib/content/brand-profiles.ts, which the visible homepage footer reads too.
  sameAs: BRAND_PROFILES.map(p => p.url),
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
  // Town and county only, so an engine stops guessing where we are (28 December
  // 2026, lib/content/brand.ts). The postal address is on the legal pages.
  address: { '@type': 'PostalAddress', addressLocality: BRAND_LOCALITY, addressRegion: BRAND_REGION, addressCountry: 'GB' },
  email: 'hello@guidedchildhood.com',
  knowsAbout: ['digital parenting', 'screen time', 'online safety', 'children and social media', 'parental controls', 'digital wellbeing', 'AI literacy for children', 'digital literacy curriculum', 'under 16 social media ban'],
  slogan: 'A clear digital pathway from first screen to 16.',
}

/** A list of questions and answers, exactly as the page shows them. */
export function faqPage(faqs: { q: string; a: string }[]): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/**
 * A table of facts, for the minimum age page (2 December 2026). A Dataset
 * tells Google and the AI answer engines the page holds structured facts with
 * their sources, so the table can be quoted rather than guessed at.
 */
export function dataset(d: { name: string; description: string; url: string; dateModified: string; variables: string[]; sources: string[] }): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: d.name,
    description: d.description,
    url: d.url,
    creator: { '@id': `${SITE_URL}/#organization` },
    dateModified: d.dateModified,
    isAccessibleForFree: true,
    inLanguage: 'en-GB',
    spatialCoverage: { '@type': 'Place', name: 'United Kingdom' },
    variableMeasured: d.variables,
    isBasedOn: d.sources,
  }
}
