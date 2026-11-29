import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/meta'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { GUIDES, STAGE_CHECK_HOOK } from '@/lib/content/guides'
import { SITE_URL } from '@/lib/config/site'
import { JsonLd } from '@/lib/seo/json-ld'
import { PHONE_HUB_PATH, SCREEN_HUB_PATH } from '@/lib/age-questions/paths'

export const metadata: Metadata = pageMetadata({
  title: 'Guides for parents',
  description: 'Plain answers to the screen and phone questions UK parents ask most, each built from the scripts and research inside Guided Childhood.',
  path: '/guides',
})

const WRAP: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '44px 16px 80px' }
const EYEBROW: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 10px' }

export default function GuidesIndex() {
  return (
    <main style={WRAP}>
      {/* Every guide as one list for search engines and answer engines, and
          the page ends at the stage check like every guide does (28 November
          2026 quality pass: it had neither). */}
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'Guides for parents',
        itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.question, url: `${SITE_URL}/guides/${g.slug}` })),
      }} />
      <p style={EYEBROW}>Guides</p>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 2.8rem)', letterSpacing: '-0.03em', lineHeight: 1.08, margin: '0 0 12px', color: 'var(--ink)' }}>
        The questions parents ask us most
      </h1>
      <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '0 0 30px' }}>
        Each one is a plain answer: why it keeps happening, what works, and how to get ahead of it next time. No lectures, no blocking software.
      </p>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {GUIDES.map(g => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} data-track={`guides-index-${g.slug}`} style={{ display: 'block', textDecoration: 'none', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '20px 22px' }}>
              <span style={{ ...EYEBROW, display: 'block', marginBottom: '6px', color: 'var(--ink-muted)' }}>{g.ages}</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.25, color: 'var(--ink)', marginBottom: '6px' }}>{g.question}</span>
              <span style={{ display: 'block', fontSize: 'var(--text-sm)', lineHeight: 1.55, color: 'var(--ink-soft)' }}>{g.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '30px 0 0' }}>
        The two questions parents ask most, answered for every age: <Link href={PHONE_HUB_PATH} data-track="guides-index-phone-hub" style={{ color: 'var(--ink)', fontWeight: 700, textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>should my child have a phone</Link>, from 8 to 14, and <Link href={SCREEN_HUB_PATH} data-track="guides-index-screen-hub" style={{ color: 'var(--ink)', fontWeight: 700, textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>how much screen time</Link>, from 4 to 15.
      </p>
      <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '14px 0 0' }}>
        Worried about one app in particular? <Link href="/app-safety-guide" data-track="guides-index-app-guide" style={{ color: 'var(--ink)', fontWeight: 700, textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>The app safety guide</Link> has its own minimum age, its ratings and the settings to switch on first, for every age from 6 to 15.
      </p>
      <section aria-label="Find your child's stage" style={{ marginTop: '36px', background: 'var(--ink)', color: 'var(--white)', borderRadius: 'var(--radius-card)', padding: 'clamp(24px, 5vw, 32px) 22px', textAlign: 'center' }}>
        {/* The hook's question as the heading, its promise as the quiet line:
            as one centred block it broke as "Three / questions, no sign up". */}
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.25, margin: '0 0 6px' }}>{STAGE_CHECK_HOOK.split('? ')[0]}?</p>
        <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.5, color: 'rgba(255,255,255,0.78)', margin: '0 0 18px' }}>{STAGE_CHECK_HOOK.split('? ').slice(1).join('? ')}</p>
        <Link href="/starter-pack" data-track="guides-index-cta" className="btn btn-gold" style={{ fontSize: 'var(--text-base)', padding: '14px 28px' }}>
          Start the stage check
        </Link>
      </section>
    </main>
  )
}
