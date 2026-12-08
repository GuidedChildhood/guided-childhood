import Link from 'next/link'
import type { CSSProperties } from 'react'

import { DigiWalkCard } from '@/components/setup-with-me/DigiWalk'
import { deviceWalkHref } from '@/lib/app-safety/handoff'
import { SITE_URL } from '@/lib/config/site'
import { GUIDES } from '@/lib/content/guides'
import { JsonLd, faqPage } from '@/lib/seo/json-ld'
import type { SetupPlatform, SetupStep } from '@/lib/setup-with-me/types'
import {
  DEVICE_PAGES, HUB, bandNotes, bandsLabel, checkedOn, deviceFaqs, devicePath, stepGroups,
  type DevicePage,
} from '@/lib/device-setup/pages'

// One device setup page. Server rendered, no script: everything a search
// engine or an AI answer engine reads is in the HTML. The steps are the
// verified walk (lib/setup-with-me/verified.ts) shown in its own order, each
// with the maker's page it was read on and the day, so a parent can check any
// menu at the source. Same house pattern as the app safety pages: the answer
// first, one primary action, and the page ends at the stage check.

const WRAP: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '28px 16px 88px' }
const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-2xl)', lineHeight: 1.2, letterSpacing: '-0.02em', color: 'var(--ink)', margin: '52px 0 12px' }
const P: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 14px', maxWidth: '64ch' }
const SMALL: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.6 }
const LINK: CSSProperties = { color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }
const ROW: CSSProperties = { ...LINK, display: 'flex', alignItems: 'center', minHeight: '44px' }
const LABEL: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 4px' }

function longDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** The menus to tap, in order, each as it appears on screen. */
function MenuPath({ path }: { path: string[] }) {
  return (
    <p aria-label={`Menu path: ${path.join(', then ')}`} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', margin: '0 0 10px' }}>
      {path.map((label, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          {i > 0 && <span aria-hidden style={{ color: 'var(--ink-muted)', fontWeight: 700 }}>›</span>}
          <span style={{ display: 'inline-block', padding: '3px 9px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '8px', fontWeight: 700, fontSize: 'var(--text-sm)', lineHeight: 1.45, color: 'var(--ink)', overflowWrap: 'anywhere' }}>{label}</span>
        </span>
      ))}
    </p>
  )
}

function Step({ step, n, source, heading }: { step: SetupStep; n: number; source: string; heading: 'h3' | 'h4' }) {
  const notes = bandNotes(step)
  const H = heading
  return (
    <li id={step.id} style={{ display: 'grid', gridTemplateColumns: '30px minmax(0, 1fr)', columnGap: '12px', alignItems: 'start', padding: '18px 0', borderTop: '1px solid var(--border)', scrollMarginTop: '80px' }}>
      <span aria-hidden style={{ width: '28px', height: '28px', marginTop: '2px', borderRadius: '50%', background: 'var(--ink)', color: 'var(--white)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)' }}>{n}</span>
      <div>
        {step.bands && <p style={LABEL}>{bandsLabel(step.bands)}</p>}
        <H style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.3, color: 'var(--ink)', margin: '2px 0 10px' }}>{step.title}</H>
        <MenuPath path={step.path} />
        <p style={{ ...P, margin: '0 0 8px' }}>{step.detail}</p>
        {notes.length > 0 && (
          <dl style={{ margin: '0 0 8px', padding: '10px 14px', background: 'var(--terracotta-lt)', borderRadius: '12px', display: 'grid', gridTemplateColumns: 'max-content minmax(0, 1fr)', columnGap: '12px', rowGap: '4px', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>
            {notes.map(note => (
              <div key={note.label} style={{ display: 'contents' }}>
                <dt style={{ fontWeight: 700, color: 'var(--ink)' }}>{note.label}</dt>
                <dd style={{ margin: 0, color: 'var(--ink-soft)' }}>{note.text}</dd>
              </div>
            ))}
          </dl>
        )}
        <p style={{ ...SMALL, margin: 0 }}>
          <a href={step.sourceUrl} rel="noopener" target="_blank" style={LINK}>{source}&apos;s help page</a>, checked {longDate(step.checked)}
        </p>
      </div>
    </li>
  )
}

export default function DeviceSetupPage({ page, platform }: { page: DevicePage; platform: SetupPlatform }) {
  const path = devicePath(page.slug)
  const url = `${SITE_URL}${path}`
  const groups = stepGroups(platform)
  const providers = groups.length > 1
  const checked = checkedOn(platform)
  const qa = deviceFaqs(page, platform)
  const walk = deviceWalkHref(page.platform)
  const others = DEVICE_PAGES.filter(p => p.slug !== page.slug)
  // The guides that point here (lib/content/guides.ts `links`), so the link
  // runs both ways: a Christmas guide sends a parent here and this sends them
  // back to the rest of that moment.
  const guides = GUIDES.filter(g => g.links?.some(l => l.href === path))
  const whose = providers ? 'each provider’s' : `${platform.maker}’s`
  const stepText = (s: SetupStep) => `${s.path.join(' › ')}. ${s.detail}`

  return (
    <main style={WRAP}>
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: page.h1,
          description: page.answer,
          totalTime: `PT${platform.minutes}M`,
          dateModified: checked,
          mainEntityOfPage: url,
          author: { '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          step: providers
            ? groups.map(g => ({
              '@type': 'HowToSection',
              name: g.name,
              itemListElement: g.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: stepText(s), url: `${url}#${s.id}` })),
            }))
            : groups[0].steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: stepText(s), url: `${url}#${s.id}` })),
        },
        faqPage(qa),
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Parental controls', item: `${SITE_URL}${HUB}` },
            { '@type': 'ListItem', position: 2, name: page.device, item: url },
          ],
        },
      ]} />

      <nav aria-label="Breadcrumb" style={{ ...SMALL, marginBottom: '22px' }}>
        <Link href={HUB} style={LINK}>Parental controls</Link>
        <span aria-hidden style={{ margin: '0 8px' }}>/</span>
        <span>{page.device}</span>
      </nav>

      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.035em', lineHeight: 1.08, color: 'var(--ink)', margin: '0 0 18px', maxWidth: '20ch' }}>{page.h1}</h1>
      <p style={{ ...P, fontSize: 'var(--text-lg)', color: 'var(--ink)' }}>{page.answer}</p>
      <p style={SMALL}>
        {page.note ? `${page.note} ` : ''}About {platform.minutes} minutes. Every step was checked against {whose} own help pages on {longDate(checked)}.
      </p>

      <section aria-labelledby="you-need" style={{ margin: '22px 0 0', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(16px, 4vw, 22px)' }}>
        <h2 id="you-need" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 4px' }}>What you need</h2>
        <p style={{ ...P, margin: 0 }}>{platform.youNeed}</p>
      </section>

      <section aria-labelledby="steps">
        <h2 id="steps" style={H2}>The steps, in order</h2>
        <p style={P}>Agree the limits with your child first, then set them side by side where you can, so they see what each setting does. Each step shows the menus to tap, in the order you meet them.</p>

        {providers && (
          <nav aria-label="Jump to your provider" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '6px 0 4px' }}>
            {groups.map(g => (
              <a key={g.key} href={`#provider-${g.key}`} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', padding: '0 16px', borderRadius: '999px', border: '1.5px solid var(--border)', background: 'var(--white)', color: 'var(--ink)', fontWeight: 700, fontSize: 'var(--text-sm)', textDecoration: 'none' }}>{g.name}</a>
            ))}
          </nav>
        )}

        {groups.map(g => (
          <div key={g.key ?? 'all'} id={g.key ? `provider-${g.key}` : undefined} style={{ scrollMarginTop: '80px' }}>
            {g.name && <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--ink)', margin: '30px 0 4px' }}>{g.name}</h3>}
            <ol style={{ listStyle: 'none', margin: '8px 0 0', padding: 0, maxWidth: '64ch' }}>
              {g.steps.map((s, i) => (
                <Step key={s.id} step={s} n={i + 1} source={g.name ?? platform.maker} heading={g.name ? 'h4' : 'h3'} />
              ))}
            </ol>
          </div>
        ))}
        <p style={{ ...SMALL, marginTop: '8px' }}>Menus move after big updates. If a name on your screen is slightly different, the help page beside each step has the current one.</p>
        {/* DiGi's walk for this device, offered under the steps it walks
            (7 December 2026, components/setup-with-me/DigiWalk.tsx). */}
        {walk && <DigiWalkCard href={walk} walkKey={page.platform} name={page.device} minutes={platform.minutes} track={`device-page-walk-${page.slug}`} />}
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" style={H2}>Questions parents ask</h2>
        <div>
          {qa.map(f => (
            <details key={f.q} style={{ borderTop: '1px solid var(--border)', padding: '4px 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: 'var(--text-md)', lineHeight: 1.4, color: 'var(--ink)', padding: '12px 0', minHeight: '48px', boxSizing: 'border-box' }}>{f.q}</summary>
              <p style={{ ...P, margin: '0 0 14px' }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="more" style={{ marginTop: '48px' }}>
        <h2 id="more" style={{ ...H2, fontSize: 'var(--text-xl)', margin: '0 0 12px' }}>More on this</h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', columnGap: '24px' }}>
          {guides.map(g => (
            <li key={g.slug}><Link href={`/guides/${g.slug}`} data-track={`device-page-guide-${g.slug}`} style={ROW}>{g.question}</Link></li>
          ))}
          {others.map(p => (
            <li key={p.slug}><Link href={devicePath(p.slug)} style={ROW}>{p.title}</Link></li>
          ))}
          <li><Link href={HUB} style={ROW}>Every device</Link></li>
        </ul>
        <p style={{ ...SMALL, marginTop: '18px' }}>Guided Childhood is independent of {providers ? 'these providers' : platform.maker}. Tell us at hello@guidedchildhood.com if a menu here has moved.</p>
      </section>

      {/* The page ends at the stage check, the same as the guides and the app
          safety pages. The settings carry a rule out; the agreement and the
          stage check are where the rule comes from. */}
      <section aria-labelledby="half" style={{ marginTop: '56px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(22px, 4vw, 32px)' }}>
        <h2 id="half" style={{ ...H2, margin: '0 0 10px' }}>The settings are half of it</h2>
        <p style={P}>{platform.limits}</p>
        <p style={P}>
          The other half is what you agree together: when screens go off, where devices sleep at night, and what happens if something goes wrong online. The <Link href="/agreement" data-track="device-page-agreement" style={LINK}>family agreement</Link>{' '}puts it on one page you both sign. Inside Guided Childhood, these same steps come one screen at a time, matched to your child&apos;s age, with a tick as each one is done.
        </p>
        <Link href="/starter-pack" className="btn btn-gold" data-track={`device-page-cta-${page.slug}`} style={{ minHeight: '48px' }}>Find your child&apos;s stage</Link>
        <p style={{ ...SMALL, margin: '12px 0 0' }}>Three questions, no sign up.</p>
      </section>
    </main>
  )
}
