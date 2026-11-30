import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

import { STAGE_CHECK_HOOK } from '@/lib/content/guides'
import { SCRIPTS, SOURCES, sayPath, type ScriptKey, type SourceKey } from '@/lib/age-questions/shared'

// The pieces both families of age pages are built from, in the app safety
// pages' own measures (components/app-safety/AppSafetyPage.tsx): one column,
// hierarchy by size, left aligned, one accent, the stage check the one action.

export const WRAP: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '28px 16px 88px' }
export const H1: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.035em', lineHeight: 1.08, color: 'var(--ink)', margin: '0 0 18px', maxWidth: '20ch' }
export const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-2xl)', lineHeight: 1.2, letterSpacing: '-0.02em', color: 'var(--ink)', margin: '52px 0 12px' }
export const H3: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.3, color: 'var(--ink)', margin: '0 0 6px' }
export const P: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 14px', maxWidth: '64ch' }
export const LEAD: CSSProperties = { ...P, fontSize: 'var(--text-lg)', color: 'var(--ink)' }
export const SMALL: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.6 }
export const LINK: CSSProperties = { color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }
const CARD: CSSProperties = { background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(18px, 4vw, 24px)' }

export function Breadcrumb({ hub, hubLabel, age }: { hub: string; hubLabel: string; age: number }) {
  return (
    <nav aria-label="Breadcrumb" style={{ ...SMALL, marginBottom: '22px' }}>
      <Link href={hub} style={LINK}>{hubLabel}</Link>
      <span aria-hidden style={{ margin: '0 8px' }}>/</span>
      <span>Age {age}</span>
    </nav>
  )
}

/** The other ages, as a row of small links: the way across the family. */
export function AgeRow({ ages, current, href, label }: { ages: readonly number[]; current: number; href: (age: number) => string; label: string }) {
  return (
    <nav aria-label={label} style={{ margin: '0 0 8px' }}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {ages.map(a => (
          <li key={a}>
            {a === current ? (
              <span aria-current="page" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: '42px', minHeight: '44px', padding: '0 10px', borderRadius: '12px', background: 'var(--ink)', color: 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)' }}>{a}</span>
            ) : (
              <Link href={href(a)} aria-label={`Age ${a}`} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: '42px', minHeight: '44px', padding: '0 10px', borderRadius: '12px', background: 'var(--white)', border: '1.5px solid var(--border)', color: 'var(--ink)', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)' }}>{a}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** The stage check near the top: one plain link carrying the age and the worry. */
export function EarlyCheck({ href, track, line }: { href: string; track: string; line: string }) {
  return (
    <section aria-label="Find your child's stage" style={{ ...CARD, background: 'var(--cream)', margin: '22px 0 0', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
      <p style={{ ...P, margin: 0, color: 'var(--ink)', fontWeight: 700, flex: '1 1 260px' }}>{line}</p>
      <Link href={href} className="btn btn-gold" data-track={track} style={{ minHeight: '48px' }}>Find their stage</Link>
    </section>
  )
}

/** Two scripts, opened through their public pages. */
export function ScriptLinks({ keys, track }: { keys: readonly ScriptKey[]; track: string }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: '6px 0 0', display: 'grid', gap: '8px' }}>
      {keys.map(k => (
        <li key={k}>
          <Link href={sayPath(k)} data-track={track} style={{ display: 'block', padding: '14px 16px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '14px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
            {SCRIPTS[k].title}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** One numbered step in a short list of what to have in place. */
export function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li style={{ display: 'grid', gridTemplateColumns: '36px 1fr', gap: '12px', padding: '18px 0', borderTop: '1px solid var(--border)' }}>
      <span aria-hidden style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'var(--butter)', color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)' }}>{n}</span>
      <div>
        <h3 style={H3}>{title}</h3>
        {children}
      </div>
    </li>
  )
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq">
      <h2 id="faq" style={H2}>Questions parents ask</h2>
      <div>
        {items.map(f => (
          <details key={f.q} style={{ borderTop: '1px solid var(--border)', padding: '14px 0' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--ink)', minHeight: '28px' }}>{f.q}</summary>
            <p style={{ ...P, margin: '10px 0 0' }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/** The end of every page: the next step, then the stage check. */
export function NextStep({ heading, next, href, track }: { heading: string; next: string; href: string; track: string }) {
  return (
    <section aria-labelledby="next" style={{ ...CARD, marginTop: '56px', padding: 'clamp(22px, 4vw, 32px)' }}>
      <h2 id="next" style={{ ...H2, margin: '0 0 10px' }}>{heading}</h2>
      <p style={P}>{next}</p>
      <p style={P}>Then find your child&apos;s stage. Guided Childhood is the plan for all of it, ten minutes a day from 4 to 16: the words for the arguments, a plan for your child&apos;s age, and their own app where jobs earn the screen time you agree.</p>
      <Link href={href} className="btn btn-gold" data-track={track} style={{ minHeight: '48px' }}>Find your child&apos;s stage</Link>
      <p style={{ ...SMALL, margin: '12px 0 0' }}>{STAGE_CHECK_HOOK}</p>
    </section>
  )
}

export function MoreLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <section aria-labelledby="more" style={{ marginTop: '48px' }}>
      <h2 id="more" style={{ ...H2, fontSize: 'var(--text-xl)', margin: '0 0 12px' }}>More on this</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {links.map(l => <li key={l.href}><Link href={l.href} style={LINK}>{l.label}</Link></li>)}
      </ul>
    </section>
  )
}

export function Sources({ keys, extra = [] }: { keys: readonly SourceKey[]; extra?: { label: string; url: string }[] }) {
  const all = [...keys.map(k => SOURCES[k]), ...extra].filter((s, i, arr) => arr.findIndex(x => x.url === s.url) === i)
  if (!all.length) return null
  return (
    <section aria-labelledby="sources" style={{ marginTop: '44px' }}>
      <h2 id="sources" style={{ ...H2, fontSize: 'var(--text-lg)', margin: '0 0 8px' }}>Sources</h2>
      <ul style={{ ...SMALL, paddingLeft: '18px', margin: 0 }}>
        {all.map(s => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" style={LINK}>{s.label}</a></li>)}
      </ul>
    </section>
  )
}
