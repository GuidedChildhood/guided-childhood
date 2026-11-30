import Link from 'next/link'
import type { CSSProperties } from 'react'

import { WORRIES } from '@/lib/onboarding/worries'
import { CHECK_AGES, chipHref } from '@/lib/app-safety/on-page-check'

// The stage check's first question, asked on the page (lib/app-safety/
// on-page-check.ts has the why). Server rendered links, nothing stored. Each
// chip group carries one data-track label; the page it sat on comes with the
// click. Chip shape from the app page check (components/app-safety/
// ReadinessCheck.tsx), so a parent who has used one knows the other.

const WRAP: CSSProperties = { background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(18px, 4vw, 24px)' }
const Q: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.3, color: 'var(--ink)', margin: '0 0 4px' }
const SUB: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 14px' }
const CHIP: CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '48px', padding: '10px 14px', boxSizing: 'border-box',
  background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: '14px', color: 'var(--ink)', textDecoration: 'none',
  fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.25, textAlign: 'center',
}

/** On a guide: how old is your child? A tap opens the check past question one. */
export function AgeChips({ track, worry, style }: { track: string; worry?: string | null; style?: CSSProperties }) {
  return (
    <section aria-labelledby="on-page-check" style={{ ...WRAP, ...style }}>
      <h2 id="on-page-check" style={Q}>How old is your child?</h2>
      <p style={SUB}>Tap their age to see the plan for their stage. Free, no sign up, and nothing is saved.</p>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(56px, 1fr))', gap: '8px' }}>
        {CHECK_AGES.map(a => (
          <li key={a}>
            <Link href={chipHref(a, worry)} data-track={track} aria-label={`My child is ${a}`} style={{ ...CHIP, fontSize: 'var(--text-lg)', padding: '10px 0' }}>{a}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** On an age page, where the age is known: what worries you most? */
export function WorryChips({ age, worries, fallback, track, style }: { age: number; worries: readonly string[]; fallback: string; track: string; style?: CSSProperties }) {
  const chips = worries.map(id => WORRIES.find(w => w.id === id)).filter(w => w !== undefined)
  return (
    <section aria-labelledby="on-page-check" style={{ ...WRAP, ...style }}>
      <h2 id="on-page-check" style={Q}>See the plan for your {age} year old</h2>
      <p style={SUB}>What worries you most right now? Tap one. Free, no sign up, and nothing is saved.</p>
      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 12px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: '8px' }}>
        {chips.map(w => (
          <li key={w.id}>
            <Link href={chipHref(age, w.id)} data-track={track} style={{ ...CHIP, justifyContent: 'flex-start', textAlign: 'left', fontSize: 'var(--text-sm)' }}>{w.label}</Link>
          </li>
        ))}
      </ul>
      <Link href={chipHref(age, fallback)} data-track={track} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>Or skip, and find their stage</Link>
    </section>
  )
}
