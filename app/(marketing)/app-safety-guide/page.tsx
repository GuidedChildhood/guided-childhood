import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import PlainHeader from '@/components/marketing/PlainHeader'
import { SITE_URL } from '@/lib/config/site'
import { APPS } from '@/lib/app-safety/apps'
import { GUIDES } from '@/lib/content/guides'
import { ageHref } from '@/lib/app-safety/age-keepers'
import { HUB_PATH, appPath } from '@/lib/app-safety/content'
import { AGE_TABLE_PATH } from '@/lib/app-safety/age-table'
import { AGES, aAge, type AppCategory } from '@/lib/app-safety/types'
import { JsonLd } from '@/lib/seo/json-ld'
import { DEVICE_PAGES, HUB as DEVICES_HUB, devicePath } from '@/lib/device-setup/pages'
import { pageMetadata } from '@/lib/seo/meta'

// THE HUB: every app in the guide, grouped the way a parent thinks about them,
// each with its own minimum age and a link to every age page. It is also the
// page that hands search engines all 220 addresses in one place.

export const metadata: Metadata = pageMetadata({
  title: 'Is this app safe for my child? A UK parent\'s guide',
  description: 'TikTok, Roblox, YouTube, WhatsApp and more: each app\'s own minimum age and ratings with sources, the settings to switch on first, and advice for your child\'s exact age.',
  path: HUB_PATH,
})

const GROUPS: { category: AppCategory; title: string }[] = [
  { category: 'social', title: 'Social media' },
  { category: 'messaging', title: 'Messaging' },
  { category: 'video', title: 'Video and streaming' },
  { category: 'gaming', title: 'Games' },
  { category: 'ai', title: 'AI chat' },
  { category: 'creative', title: 'Creating and editing' },
  { category: 'music', title: 'Music' },
]

const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--ink)', margin: '44px 0 10px' }
const SMALL: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.6 }
const LINK: CSSProperties = { color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }

export default function AppSafetyGuide() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <PlainHeader section={{ href: '/guides', label: 'Guides' }} track="app-guide-header" />
      <main style={{ maxWidth: '760px', margin: '0 auto', padding: '36px 16px 88px' }}>
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'ItemList', name: 'The UK parent\'s app guide',
          itemListElement: APPS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: `Is ${a.name} safe for children?`, url: `${SITE_URL}${appPath(a.slug)}` })),
        }} />
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.035em', lineHeight: 1.08, color: 'var(--ink)', margin: '0 0 16px', maxWidth: '18ch' }}>
          Is it safe for my child?
        </h1>
        <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.65, color: 'var(--ink)', margin: '0 0 12px', maxWidth: '62ch' }}>
          Most of these apps set their own minimum age, usually 13. That is the company&apos;s rule for an account, not a sign a child is ready. Each page gives the rule and the ratings with their sources, the settings to switch on first, and a free check for your child&apos;s exact age.
        </p>
        <p style={SMALL}>{APPS.length} apps, ages 6 to 15. Checked against each company&apos;s own pages.</p>
        <p style={{ ...SMALL, margin: '4px 0 0' }}>
          <Link href={AGE_TABLE_PATH} data-track="app-guide-ages" style={{ ...LINK, display: 'inline-flex', alignItems: 'center', minHeight: '44px', fontWeight: 700 }}>Every app&apos;s minimum age in one table</Link>
        </p>

        {/* Twenty six apps make a long page on a phone; a parent who came for
            one game should not scroll past every social app to reach it. */}
        <nav aria-label="Jump to a kind of app" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '20px 0 0' }}>
          {GROUPS.filter(g => APPS.some(a => a.category === g.category)).map(g => (
            <a key={g.category} href={`#g-${g.category}`} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', padding: '0 16px', borderRadius: '999px', border: '1.5px solid var(--border)', background: 'var(--white)', color: 'var(--ink)', fontWeight: 700, fontSize: 'var(--text-sm)', textDecoration: 'none' }}>{g.title}</a>
          ))}
        </nav>

        {GROUPS.map(g => {
          const apps = APPS.filter(a => a.category === g.category)
          if (!apps.length) return null
          return (
            <section key={g.category} aria-labelledby={`g-${g.category}`}>
              <h2 id={`g-${g.category}`} style={{ ...H2, scrollMarginTop: '80px' }}>{g.title}</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {apps.map(a => (
                  <li key={a.slug} style={{ padding: '16px 0', borderTop: '1px solid var(--border)' }}>
                    {/* The age line sat beside the name when it fitted and
                        under it when it did not, so the list zigzagged. Always
                        under it now (28 November 2026 quality pass). */}
                    <div>
                      <Link href={appPath(a.slug)} style={{ ...LINK, display: 'inline-flex', alignItems: 'center', minHeight: '44px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)' }}>Is {a.name} safe?</Link>
                      <span style={{ ...SMALL, display: 'block', color: 'var(--ink)', fontWeight: 600 }}>{a.minAge.basis === 'rating' ? `Age rating: ${a.minAge.label.replace(/ rating$/, '')}` : `Its own minimum age: ${a.minAge.checked ? a.minAge.label : 'see its terms'}`}</span>
                    </div>
                    <p style={{ ...SMALL, margin: '4px 0 8px' }}>{a.whatItIs}</p>
                    <nav aria-label={`${a.name} by age`} style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ ...SMALL, marginRight: '4px' }}>By age</span>
                      {AGES.map(age => (
                        <Link key={age} href={ageHref(a.slug, age)} aria-label={`Is ${a.name} safe for ${aAge(age)}?`}
                          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: '44px', height: '44px', borderRadius: '12px', border: '1.5px solid var(--border)', background: 'var(--white)', color: 'var(--ink)', fontWeight: 700, fontSize: 'var(--text-sm)', textDecoration: 'none' }}>
                          {age}
                        </Link>
                      ))}
                    </nav>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        {/* The device underneath the app (2 December 2026): a game's own
            settings sit on top of the phone's or the console's, so the hub
            links the device setup pages too. */}
        <section aria-labelledby="g-devices">
          <h2 id="g-devices" style={H2}>Setting up the device itself</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', columnGap: '24px' }}>
            {DEVICE_PAGES.map(p => (
              <li key={p.slug} style={{ borderTop: '1px solid var(--border)' }}>
                <Link href={devicePath(p.slug)} data-track={`app-guide-device-${p.slug}`} style={{ ...LINK, display: 'flex', alignItems: 'center', minHeight: '48px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>{p.device}</Link>
              </li>
            ))}
          </ul>
          <p style={{ ...SMALL, margin: '8px 0 0' }}><Link href={DEVICES_HUB} style={LINK}>Every device, step by step</Link></p>
        </section>

        {/* The guides, so a parent who came for one app finds the worry
            underneath it, and a crawler finds every guide from the hub
            (28 November 2026). */}
        <section aria-labelledby="g-questions">
          <h2 id="g-questions" style={H2}>The questions underneath the apps</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {GUIDES.map(g => (
              <li key={g.slug} style={{ padding: '12px 0', borderTop: '1px solid var(--border)' }}>
                <Link href={`/guides/${g.slug}`} data-track={`app-guide-guide-${g.slug}`} style={{ ...LINK, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>{g.question}</Link>
                <span style={{ ...SMALL, display: 'block' }}>{g.ages}</span>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginTop: '56px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(22px, 4vw, 32px)' }}>
          <h2 style={{ ...H2, margin: '0 0 10px' }}>The plan behind every app</h2>
          <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 16px', maxWidth: '62ch' }}>
            Guided Childhood gets children ready for each step, their first phone whenever it comes and social media at 16, ten minutes at a time, with you and your child working on it together.
          </p>
          <Link href="/starter-pack" className="btn btn-gold" data-track="app-guide-cta" style={{ minHeight: '48px' }}>Find your child&apos;s stage</Link>
          <p style={{ ...SMALL, margin: '12px 0 0' }}>Three questions, no sign up.</p>
        </section>
      </main>
    </div>
  )
}
