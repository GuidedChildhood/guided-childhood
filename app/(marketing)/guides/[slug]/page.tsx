import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'
import { SITE_URL } from '@/lib/config/site'
import { pageMetadata } from '@/lib/seo/meta'
import { JsonLd, faqPage } from '@/lib/seo/json-ld'
import { GUIDES, guideBySlug, relatedGuides, STAGE_CHECK_HOOK } from '@/lib/content/guides'
import { appBySlug } from '@/lib/app-safety/apps'
import { HUB_PATH, appPageTitle, appPath } from '@/lib/app-safety/content'

// One guide. Everything below the intro comes from the guide's DEVICE_ISSUES
// entry, so a fix to the advice there reaches DiGi, the dashboard and this
// page together. The scripts are named and locked, never shown: they are the
// paid part (plans/2026-11-02-guides-plan.md).

export function generateStaticParams() {
  return GUIDES.map(g => ({ slug: g.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guideBySlug(slug)
  if (!guide) return {}
  return pageMetadata({
    title: guide.question,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: 'article',
  })
}

const WRAP: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '44px 16px 80px' }
const EYEBROW: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta)', margin: '0 0 10px' }
const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.2, color: 'var(--ink)', margin: '34px 0 8px' }
const P: CSSProperties = { fontSize: 'var(--text-base)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 12px' }

function LockIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <rect x="4" y="11" width="16" height="10" rx="2.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guideBySlug(slug)
  if (!guide) notFound()
  const { issue } = guide
  // A moment guide (Christmas morning) names the pages it builds on; those go
  // first under More guides, and the related list fills the rest.
  const links = guide.links ?? []
  const linked = new Set(links.map(l => l.href))
  const others = relatedGuides(guide, 6 + links.length).filter(g => !linked.has(`/guides/${g.slug}`)).slice(0, Math.max(0, 6 - links.length))
  const apps = (guide.apps ?? []).map(appBySlug).filter(a => a !== null)
  const why = guide.why ?? { q: 'Why does this keep happening?', a: issue.mechanism }
  const steps = guide.steps
  // The page's own sections as questions and answers, word for word as
  // shown, so an AI answer engine can quote the page whole (28 November 2026).
  const qa = [
    { q: guide.question, a: `${guide.intro} ${issue.response}` },
    ...(steps ? [{ q: steps.q, a: steps.items.map(s => `${s.title}. ${s.body}`).join(' ') }] : []),
    why,
    { q: 'How can I get ahead of this with a younger child?', a: issue.prevent },
  ]

  return (
    <main style={WRAP}>
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.question,
          description: guide.description,
          dateModified: guide.updated,
          mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
          author: { '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          citation: issue.source.url,
        },
        faqPage(qa),
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Guides', item: `${SITE_URL}/guides` },
            { '@type': 'ListItem', position: 2, name: guide.question, item: `${SITE_URL}/guides/${guide.slug}` },
          ],
        },
      ]} />

      <p style={EYEBROW}>{guide.ages}</p>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 2.7rem)', letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 14px', color: 'var(--ink)' }}>
        {guide.question}
      </h1>
      <p style={{ ...P, fontSize: 'var(--text-lg)', color: 'var(--ink)' }}>{guide.intro}</p>

      {steps && (
        <section aria-labelledby="steps">
          <h2 id="steps" style={H2}>{steps.q}</h2>
          <ol style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {steps.items.map((s, i) => (
              <li key={s.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '18px 18px 16px' }}>
                <span aria-hidden style={{ flexShrink: 0, width: '32px', height: '32px', borderRadius: '50%', background: 'var(--terracotta-lt)', color: 'var(--ink)', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.3, color: 'var(--ink)', margin: '4px 0 6px' }}>{s.title}</h3>
                  <p style={{ ...P, margin: 0 }}>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <h2 style={H2}>{guide.why ? why.q : 'Why it keeps happening'}</h2>
      <p style={P}>{why.a}</p>

      <h2 style={H2}>What works</h2>
      <p style={P}>{issue.response}</p>

      <h2 style={H2}>If your child is younger</h2>
      <p style={P}>{issue.prevent}</p>

      <section aria-labelledby="in-the-app" style={{ marginTop: '36px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '22px 20px' }}>
        <h2 id="in-the-app" style={{ ...H2, margin: '0 0 6px', fontSize: 'var(--text-lg)' }}>The words to say, inside Guided Childhood</h2>
        <p style={{ ...P, fontSize: 'var(--text-sm)' }}>
          These are word for word scripts in the app for exactly this moment, matched to your child&apos;s stage.
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '6px 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {issue.proof.scripts.map(title => (
            <li key={title} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px 14px', color: 'var(--ink)', fontWeight: 700, fontSize: 'var(--text-sm)', lineHeight: 1.4 }}>
              <span style={{ color: 'var(--terracotta)' }}><LockIcon /></span>
              {title}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Find your child's stage" style={{ marginTop: '28px', background: 'var(--ink)', color: 'var(--white)', borderRadius: 'var(--radius-card)', padding: '26px 22px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.25, margin: '0 0 16px' }}>{STAGE_CHECK_HOOK}</p>
        <Link href="/starter-pack" data-track={`guide-${guide.slug}`} className="btn btn-gold" style={{ fontSize: 'var(--text-base)', padding: '14px 28px' }}>
          Start the stage check
        </Link>
      </section>

      <p style={{ ...P, fontSize: 'var(--text-sm)', marginTop: '22px' }}>
        Source: <a href={issue.source.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--terracotta-dark)' }}>{issue.source.name}</a>.
        Checked {new Date(`${guide.updated}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}.
      </p>

      {apps.length > 0 && (
        <nav aria-label="App safety pages" style={{ marginTop: '34px', borderTop: '1px solid var(--border)', paddingTop: '22px' }}>
          <p style={EYEBROW}>The apps this comes up with</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {apps.map(a => (
              <li key={a.slug}>
                <Link href={appPath(a.slug)} data-track={`guide-app-${a.slug}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{appPageTitle(a)}</Link>
              </li>
            ))}
            <li><Link href={HUB_PATH} style={{ fontSize: 'var(--text-sm)', color: 'var(--terracotta-dark)', fontWeight: 700 }}>Every app, by age</Link></li>
          </ul>
        </nav>
      )}

      {others.length + links.length > 0 && (
        <nav aria-label="More guides" style={{ marginTop: '34px', borderTop: '1px solid var(--border)', paddingTop: '22px' }}>
          <p style={EYEBROW}>More guides</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href} data-track={`guide-link-${guide.slug}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{l.label}</Link>
              </li>
            ))}
            {others.map(g => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{g.question}</Link>
              </li>
            ))}
            <li><Link href="/guides" style={{ fontSize: 'var(--text-sm)', color: 'var(--terracotta-dark)', fontWeight: 700 }}>All guides</Link></li>
          </ul>
        </nav>
      )}
    </main>
  )
}
