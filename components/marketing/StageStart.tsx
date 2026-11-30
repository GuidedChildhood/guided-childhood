import Link from 'next/link'
import type { CSSProperties } from 'react'

import { worryLabel } from '@/lib/onboarding/worries'
import { START_AGES, startHref } from '@/lib/seo/stage-start'

// The stage check's first question, asked on a search page (lib/seo/
// stage-start.ts has the why). A guide asks the age; an age page, which knows
// the age, asks the worry. Each answer is a plain link to /starter-pack with
// what the page now knows, so the check opens on question two. Server
// rendered: no script, nothing stored, nothing for Google to wait on.
//
// Shape from the app safety pages' worry question (components/app-safety/
// AppSafetyPage.tsx) and from real "pick one" steps on Mobbin (Monarch,
// Eventbrite, 30 November 2026): the question as the heading, equal tiles
// under it, and the tap itself moves on, with no Continue button to find.
// The tiles are white with an ink ledge so the one gold button on the page
// stays the stage check at the foot.

const WRAP: CSSProperties = { margin: '24px 0 0', background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(18px, 4vw, 24px)' }
const Q: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.25, color: 'var(--ink)', margin: '0 0 6px' }
const LINE: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.6, margin: '0 0 16px' }
const TILE: CSSProperties = {
  display: 'flex', alignItems: 'center', minHeight: '52px', background: 'var(--white)', border: '1.5px solid var(--ink)',
  borderRadius: 'var(--radius-btn)', boxShadow: '0 5px 0 var(--ink)', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--ink)',
}
// Five across on a phone and seven on a desktop, so 4 to 16 sits in two or
// three tidy rows: each column is at least 52px and at least a seventh.
const AGE_GRID: CSSProperties = { listStyle: 'none', padding: 0, margin: '0 0 6px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(max(52px, calc((100% - 48px) / 7)), 1fr))', gap: '12px 8px' }
// Four worries as two by two on a desktop (three and one read as a leftover)
// and one column on a phone; a tile is the height of its row.
const WORRY_GRID: CSSProperties = { listStyle: 'none', padding: 0, margin: '0 0 6px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(max(220px, calc((100% - 8px) / 2)), 1fr))', gap: '12px 8px' }

type Props =
  | { kind: 'age'; worry: string | null; track: string }
  | { kind: 'worry'; age: number; topic: string; worries: string[]; track: string }

export default function StageStart(props: Props) {
  const id = `start-${props.kind}`
  return (
    <section aria-labelledby={id} style={WRAP}>
      {props.kind === 'age' ? (
        <>
          <h2 id={id} style={Q}>How old is your child?</h2>
          <p style={LINE}>Tap their age. Two more questions and you see the plan for them. Free, no sign up.</p>
          <ul data-track={props.track} style={AGE_GRID}>
            {START_AGES.map(a => (
              <li key={a}>
                <Link href={startHref(a, props.worry)} aria-label={`My child is ${a}`} className="gc-press" style={{ ...TILE, justifyContent: 'center', fontSize: 'var(--text-lg)' }}>
                  {a}
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h2 id={id} style={Q}>What worries you most about {props.topic} at {props.age}?</h2>
          <p style={LINE}>Tap one. Two more questions and you see the plan for your {props.age} year old. Free, no sign up.</p>
          <ul data-track={props.track} style={WORRY_GRID}>
            {props.worries.map(w => (
              <li key={w}>
                <Link href={startHref(props.age, w)} className="gc-press" style={{ ...TILE, height: '100%', boxSizing: 'border-box', padding: '12px 16px', fontSize: 'var(--text-md)', lineHeight: 1.3 }}>
                  {worryLabel(w)}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
