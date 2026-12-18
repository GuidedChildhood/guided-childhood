import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import { SITE_URL } from '@/lib/config/site'
import { DEVICE_PAGES, HUB, HUB_RESEARCH, INDEX_DESCRIPTION, INDEX_TITLE, NOT_YET, devicePath, platformFor } from '@/lib/device-setup/pages'
import { JsonLd } from '@/lib/seo/json-ld'
import { pageMetadata } from '@/lib/seo/meta'

// THE DEVICE SETUP HUB: every device with verified steps, grouped the way a
// parent thinks about them, and a plain line on what is not here yet.

export const metadata: Metadata = pageMetadata({ title: INDEX_TITLE, description: INDEX_DESCRIPTION, path: HUB })

const GROUPS: { title: string; slugs: string[] }[] = [
  { title: 'Phones and tablets', slugs: ['iphone', 'ipad', 'android'] },
  { title: 'Games consoles', slugs: ['nintendo-switch', 'xbox', 'playstation'] },
  { title: 'The whole house', slugs: ['home-broadband'] },
]

const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--ink)', margin: '44px 0 10px' }
const P: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 14px', maxWidth: '62ch' }
const SMALL: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.6 }

export default function ParentalControlsHub() {
  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: '36px 16px 88px' }}>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'Parental controls, device by device',
        itemListElement: DEVICE_PAGES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.h1, url: `${SITE_URL}${devicePath(p.slug)}` })),
      }} />
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.035em', lineHeight: 1.08, color: 'var(--ink)', margin: '0 0 16px', maxWidth: '18ch' }}>
        Parental controls, device by device
      </h1>
      <p style={{ ...P, fontSize: 'var(--text-lg)', color: 'var(--ink)' }}>
        Pick the device. Each page gives the exact menus to tap, in order, read on the maker&apos;s own help page, with what to choose at your child&apos;s age. The home broadband filter covers every device on your wifi, so it is a good place to start.
      </p>
      <p style={SMALL}>Not here yet: {NOT_YET}. A step goes on these pages only once we have read it on the maker&apos;s own help page.</p>

      {GROUPS.map(g => (
        <section key={g.title} aria-label={g.title}>
          <h2 style={H2}>{g.title}</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
            {g.slugs.map(slug => {
              const page = DEVICE_PAGES.find(p => p.slug === slug)!
              const platform = platformFor(page)
              return (
                <li key={slug}>
                  <Link href={devicePath(slug)} data-track={`devices-hub-${slug}`} style={{ display: 'block', height: '100%', boxSizing: 'border-box', minHeight: '88px', padding: '16px 18px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', textDecoration: 'none' }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.25, color: 'var(--ink)' }}>{page.device}</span>
                    <span style={{ ...SMALL, display: 'block', marginTop: '4px' }}>
                      {platform.variants ? platform.variants.map(v => v.name).join(', ') : `${platform.maker}, ${platform.steps.length} steps`}. About {platform.minutes} minutes.
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <section aria-labelledby="research" style={{ marginTop: '56px' }}>
        <h2 id="research" style={{ ...H2, margin: '0 0 14px' }}>What the research says</h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
          {HUB_RESEARCH.map(r => (
            <li key={r.who} style={{ background: 'var(--terracotta-lt)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '18px 20px' }}>
              <p style={{ ...P, color: 'var(--ink)', margin: '0 0 10px' }}>{r.finding}</p>
              <p style={{ ...SMALL, margin: 0 }}>
                <a href={r.href} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', fontWeight: 700, textUnderlineOffset: '3px' }}>{r.who}</a>, {r.source}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="half" style={{ marginTop: '56px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(22px, 4vw, 32px)' }}>
        <h2 id="half" style={{ ...H2, margin: '0 0 10px' }}>The settings are half of it</h2>
        <p style={P}>
          A setting carries out what you have agreed. The <Link href="/agreement" data-track="devices-hub-agreement" style={{ color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>family agreement</Link>{' '}is where you agree it: when screens go off, where devices sleep, and what happens if something goes wrong online. Guided Childhood is the plan for all of it, ten minutes at a time from 4 to 16.
        </p>
        <Link href="/starter-pack" className="btn btn-gold" data-track="devices-hub-cta" style={{ minHeight: '48px' }}>Find your child&apos;s stage</Link>
        <p style={{ ...SMALL, margin: '12px 0 0' }}>Three questions, no sign up.</p>
      </section>
    </main>
  )
}
