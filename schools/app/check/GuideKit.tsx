import type { Metadata } from 'next'
import Link from 'next/link'
import { CHECKER_DISCLAIMER, longDate } from '@gc/shared/schools-checker'
import { PILOT_PATH } from '@/lib/links'
import {
  CHECKER_AREAS, CHECKER_GUIDES, CHECKER_GUIDES_LIVE, GUIDES_CHECKED, SCHOOLS_BASE, SOURCES,
  type Block, type SourceKey,
} from '@/lib/checker/guides'

// THE PARTS THE CHECKER'S SEARCH PAGES SHARE (1 December 2026).
//
// The guides (app/check/<slug>) and the area pages (app/check/area/[slug])
// are built from the same few pieces so they read as one set: a breadcrumb
// back to the checker, the search box, the pilot card, the quote card with
// its source, and the foot that links every page to every other.
//
// Layout taken from reference help centres on Mobbin (Productboard and Plane
// for the breadcrumb over one reading column, Remote for related articles at
// the foot), redrawn in our cream, ink and Nunito.

export const eyebrow: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)',
}
export const body: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.65,
}
export const card: React.CSSProperties = {
  background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'var(--space-4)',
}
export const h2: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', lineHeight: 1.25, marginBottom: 'var(--space-2)', textWrap: 'balance',
}

/** Metadata every page in the set carries. Held pages are noindex until the
 *  data gate opens (CHECKER_GUIDES_LIVE in lib/checker/guides.ts). */
export function seoMetadata({ path, title, description, type = 'article' }: { path: string; title: string; description: string; type?: 'article' | 'website' }): Metadata {
  const url = `${SCHOOLS_BASE}${path}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: CHECKER_GUIDES_LIVE ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type, url, title, description, siteName: 'Guided Childhood Schools',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Guided Childhood Schools' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  }
}

export function JsonLd({ data }: { data: Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

export function breadcrumbLd(trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${SCHOOLS_BASE}${t.path}` })),
  }
}

export const PUBLISHER = {
  '@type': 'Organization',
  name: 'Guided Childhood Schools',
  url: SCHOOLS_BASE,
  founder: { '@type': 'Person', name: 'Justin Phillips' },
}

export function Breadcrumb({ here }: { here: string }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: 'var(--space-4)' }}>
      <ol style={{ ...eyebrow, listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1)', alignItems: 'center' }}>
        <li><Link href="/check" style={{ color: 'var(--ink-muted)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Online safety checklist</Link></li>
        <li aria-hidden>›</li>
        <li aria-current="page" style={{ color: 'var(--ink)' }}>{here}</li>
      </ol>
    </nav>
  )
}

/** The checker's own search box: a plain GET to /check, so it works with no
 *  script and lands on the same results page as the checker itself. */
export function CheckSearch({ heading = 'Check your own school, free', id = 'guide-q' }: { heading?: string; id?: string }) {
  return (
    <section aria-label="Check your school" style={{ ...card, background: 'var(--tint-butter)', borderColor: 'var(--gold)', margin: 'var(--space-6) 0' }}>
      <h2 style={{ ...h2, fontSize: 'var(--text-lg)' }}>{heading}</h2>
      <p style={{ ...body, fontSize: 'var(--text-base)', marginBottom: 'var(--space-3)' }}>
        Find your school and get the lines that apply to it, with the date and the official source for each. Tick what you have, print it for governors, or have it emailed as a PDF. No sign up.
      </p>
      <form action="/check" method="get" role="search" style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
        <label htmlFor={id} className="sr-only">School name or postcode</label>
        <input id={id} name="q" className="input" placeholder="School name or postcode" autoComplete="off" minLength={3} maxLength={80} style={{ flex: '1 1 220px', fontSize: 'var(--text-md)', minHeight: '52px' }} />
        <button type="submit" className="btn btn-gold" style={{ minHeight: '52px', flex: '0 0 auto' }}>Find my school</button>
      </form>
    </section>
  )
}

export function PilotCard() {
  return (
    <section aria-label="Free pilot" style={{ ...card, display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center', justifyContent: 'space-between', margin: 'var(--space-6) 0' }}>
      <div style={{ flex: '1 1 300px' }}>
        <p style={{ ...eyebrow, marginBottom: '6px' }}>Free one term pilot</p>
        <p style={{ ...body, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>
          Want the teaching side covered too? Two lessons matched to your phase. No card, no contract, no pupil data.
        </p>
      </div>
      <Link href={PILOT_PATH} className="btn btn-outline" style={{ minHeight: '48px', flex: '0 0 auto' }}>Request a free pilot</Link>
    </section>
  )
}

export function SourceLink({ k }: { k: SourceKey }) {
  const s = SOURCES[k]
  return <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', fontWeight: 700, textUnderlineOffset: '3px' }}>{s.title} ↗</a>
}

export function BlockView({ b, label = true }: { b: Block; label?: boolean }) {
  if (b.kind === 'p') return <p style={{ ...body, marginTop: 'var(--space-3)' }}>{b.text}</p>
  if (b.kind === 'link') {
    return (
      <p style={{ ...body, marginTop: 'var(--space-3)' }}>
        {b.text}{' '}<Link href={b.href} style={{ color: 'var(--ink)', fontWeight: 800, textUnderlineOffset: '3px' }}>{b.label} ›</Link>
      </p>
    )
  }
  return (
    <figure style={{ margin: 'var(--space-3) 0 0', background: 'var(--tint-butter)', border: '1px solid var(--border)', borderRadius: 'var(--radius-tile)', padding: 'var(--space-3) var(--space-4)' }}>
      {label && <p aria-hidden style={{ ...eyebrow, marginBottom: 'var(--space-1)' }}>The official wording</p>}
      <blockquote style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.6, fontWeight: 600 }}>
        &ldquo;{b.text}&rdquo;
      </blockquote>
      <figcaption style={{ ...eyebrow, marginTop: 'var(--space-2)', lineHeight: 1.6, textTransform: 'none', letterSpacing: '0.02em', fontWeight: 600 }}>
        {b.where}. <SourceLink k={b.source} />
      </figcaption>
    </figure>
  )
}

/** The foot of every page: the other guides, the five areas, the date the
 *  facts were checked (a guide's own `checked` date where it has one), and
 *  the checker's own disclaimer. */
export function GuideFoot({ current, checked = GUIDES_CHECKED }: { current: string; checked?: string }) {
  const guides = CHECKER_GUIDES.filter(g => `/check/${g.slug}` !== current)
  const areas = CHECKER_AREAS.filter(a => `/check/area/${a.slug}` !== current)
  const link: React.CSSProperties = { color: 'var(--ink)', fontWeight: 700, textUnderlineOffset: '3px' }
  return (
    <footer style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-5)', marginTop: 'var(--space-6)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
        <div>
          <h2 style={{ ...eyebrow, marginBottom: 'var(--space-2)' }}>More plain guides</h2>
          <ul style={{ ...body, fontSize: 'var(--text-base)', margin: 0, paddingLeft: 'var(--space-4)', display: 'grid', gap: 'var(--space-1)' }}>
            {guides.map(g => <li key={g.slug}><Link href={`/check/${g.slug}`} style={link}>{g.h1}</Link></li>)}
            <li><Link href="/hub/rshe-mapping" style={link}>Every RSHE online requirement, mapped</Link></li>
          </ul>
        </div>
        <div>
          <h2 style={{ ...eyebrow, marginBottom: 'var(--space-2)' }}>By area</h2>
          <ul style={{ ...body, fontSize: 'var(--text-base)', margin: 0, paddingLeft: 'var(--space-4)', display: 'grid', gap: 'var(--space-1)' }}>
            {areas.map(a => <li key={a.slug}><Link href={`/check/area/${a.slug}`} style={link}>Schools in {a.name}</Link></li>)}
          </ul>
        </div>
      </div>
      <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
        From Justin Phillips at Guided Childhood. Every fact checked at the official source on {longDate(checked)}. {CHECKER_DISCLAIMER}
      </p>
    </footer>
  )
}
