'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'
import { SayLines, NotLines } from '@/components/scripts/ScriptLines'
import { openingWords } from '@/lib/scripts/chunks'

// The words on the Moment sheet, in the order a parent needs them with a child
// in front of them: the first thing to say, then what to say when it does not
// land, then the one thing to avoid. The colours are the script deck's: green
// for what you do, red for what you do not, ink for the rest.
//
// Only the opening sentences show at first, so the line fits one look and the
// screen does not need a scroll. The words are never changed or cut mid
// sentence. "More words" opens the rest.

const label: CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--ink-soft)',
}
const body: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.55, color: 'var(--ink)', overflowWrap: 'anywhere' }

function Card({ title, colour, waiting, children }: { title: string; colour: string; waiting?: boolean; children: ReactNode }) {
  return (
    <section
      aria-label={title}
      style={{
        background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', overflow: 'hidden',
        boxShadow: 'var(--lift)', marginBottom: '14px', flexShrink: 0,
        animation: waiting ? 'rightnow-pulse 1.2s ease-in-out infinite' : undefined,
      }}
    >
      <h3 style={{
        margin: 0, background: colour, color: 'var(--white)', borderBottom: 'var(--edge)', padding: '9px 18px',
        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.3,
      }}>{title}</h3>
      <div style={{ padding: '16px 18px', minHeight: waiting ? 72 : undefined }}>{children}</div>
    </section>
  )
}

export type MomentScript = {
  say_this: string
  not_this: string
  push_back?: string | null
  age_note?: string | null
  crisis?: boolean
}

export default function MomentWords({ script }: { script: MomentScript | null }) {
  const [more, setMore] = useState(false)
  if (!script) {
    return (
      <div aria-busy="true">
        <Card title="Say this" colour="var(--retro-green-dark)" waiting>{null}</Card>
      </div>
    )
  }

  // In a crisis nothing is folded away.
  const { rest } = openingWords(script.say_this)
  const folded = rest.length > 0 && !more && !script.crisis
  const shown = folded ? openingWords(script.say_this).first.join(' ') : script.say_this

  return (
    <div>
      <Card title="Say this" colour="var(--retro-green-dark)">
        <SayLines
          text={shown}
          line={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-xl)', lineHeight: 1.35, color: 'var(--ink)', overflowWrap: 'anywhere' }}
          label={label}
          note={{ fontSize: 'var(--text-base)', lineHeight: 1.4, color: 'var(--ink-soft)' }}
        />
        {folded && (
          <button
            type="button"
            onClick={() => setMore(true)}
            style={{
              marginTop: '10px', minHeight: 44, padding: '8px 0', background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink)', textDecoration: 'underline',
            }}
          >
            More words
          </button>
        )}
      </Card>
      {script.age_note && <p style={{ ...body, fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '0 0 14px' }}>{script.age_note}</p>}

      {script.push_back && (
        <Card title="If they push back" colour="var(--ink)">
          {script.push_back.split(/\n\s*\n/).map((p, i) => <p key={i} style={{ ...body, margin: i ? '10px 0 0' : 0 }}>{p}</p>)}
        </Card>
      )}

      <Card title={script.crisis ? 'A human, right now' : 'Not this'} colour="var(--danger)">
        {script.crisis
          ? <p style={{ ...body, margin: 0 }}>{script.not_this}</p>
          : <NotLines text={script.not_this} line={{ ...body, fontStyle: 'italic', color: 'var(--danger)' }} label={label} />}
      </Card>
    </div>
  )
}
