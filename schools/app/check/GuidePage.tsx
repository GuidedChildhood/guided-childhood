import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'
import InShort from '@/components/InShort'
import { GUIDES_CHECKED, SCHOOLS_BASE, type Guide } from '@/lib/checker/guides'
import { Breadcrumb, BlockView, CheckSearch, GuideFoot, JsonLd, PilotCard, PUBLISHER, SourceLink, body, breadcrumbLd, eyebrow, h2, seoMetadata } from './GuideKit'

// ONE GUIDE PAGE (1 December 2026). The words live in lib/checker/guides.ts;
// this only lays them out. Each question is an h2 with its short answer first,
// because that is what a search engine lifts into an answer box, and the same
// answer goes into the FAQ structured data word for word.

export function guideMetadata(g: Guide) {
  return seoMetadata({ path: `/check/${g.slug}`, title: g.metaTitle, description: g.description })
}

export default function GuidePage({ guide: g }: { guide: Guide }) {
  const path = `/check/${g.slug}`
  const ld = [
    breadcrumbLd([{ name: 'Online safety checklist', path: '/check' }, { name: g.h1, path }]),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.description,
      dateModified: g.checked ?? GUIDES_CHECKED,
      author: { '@type': 'Person', name: 'Justin Phillips' },
      publisher: PUBLISHER,
      mainEntityOfPage: `${SCHOOLS_BASE}${path}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.sections.map(s => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.answer } })),
    },
  ]

  return (
    <main style={{ minHeight: '70vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <JsonLd data={ld} />
      <article style={{ maxWidth: '760px', margin: '0 auto' }}>
        <Breadcrumb here={g.h1} />
        <p style={{ ...eyebrow, marginBottom: '12px' }}>{g.eyebrow}</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.hero, color: 'var(--ink)', marginBottom: 'var(--space-4)', textWrap: 'balance' }}>
          {g.h1}
        </h1>
        <p style={{ ...body, fontSize: PAGE.lead.fontSize, marginBottom: 'var(--space-5)', maxWidth: '640px' }}>{g.lead}</p>

        <InShort accent="var(--gold)" ink="var(--ink)" points={g.inShort} />

        {g.sections.map((s, i) => {
          // A source already linked under one of the section's quotes is not
          // listed again underneath; only the ones the answer rests on alone.
          const quoted = new Set(s.blocks.flatMap(b => b.kind === 'quote' ? [b.source] : []))
          const rest = s.sources.filter(k => !quoted.has(k))
          const firstQuote = s.blocks.findIndex(b => b.kind === 'quote')
          return (
          <section key={s.q} style={{ marginTop: 'var(--space-6)' }}>
            <h2 style={h2}>{s.q}</h2>
            <p style={{ ...body, color: 'var(--ink)', fontWeight: 600 }}>{s.answer}</p>
            {s.blocks.map((b, j) => <BlockView key={j} b={b} label={j === firstQuote} />)}
            {rest.length > 0 && (
              <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 'var(--space-3)' }}>
                {rest.length === 1 ? 'Source: ' : 'Sources: '}
                {rest.map((k, n) => <span key={k}>{n > 0 && '; '}<SourceLink k={k} /></span>)}
              </p>
            )}
            {/* The checker sits in the middle of the page as well as the end:
                most readers who came for one answer leave after it. */}
            {i === 1 && <CheckSearch />}
          </section>
          )
        })}

        <CheckSearch heading="Every line that applies to your school, on one page" id="guide-q-end" />
        <PilotCard />
        <GuideFoot current={path} checked={g.checked ?? GUIDES_CHECKED} />
      </article>
    </main>
  )
}
