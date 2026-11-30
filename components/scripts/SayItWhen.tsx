'use client'

import { useState } from 'react'
import { currentChildId } from '@/lib/children/current'
import { eyebrow } from '@/components/scripts/card-system'

// "When will you say it?" (habit review fix 1, 28 November 2026).
//
// Deciding the moment in advance ("when X happens, I will say Y") is the most
// replicated finding in the follow through research: Gollwitzer and Sheeran's
// 2006 meta analysis, 94 tests, a medium to large effect. The script page
// already tells a parent what to say. This lets them say when, in one tap, and
// sets one reminder at that time through DiGi's own reminder system
// (digi_reminders, delivered by the digi-reminders cron), so the words arrive
// at the moment they meant to use them. One reminder, never a streak.

export const SAY_IT_SLOTS = [
  { id: 'tea', label: 'After tea', time: '6pm' },
  { id: 'bedtime', label: 'Bedtime', time: '7.30pm' },
  { id: 'after-school', label: 'Tomorrow', time: '4pm' },
] as const

type State = { kind: 'idle' } | { kind: 'saving' } | { kind: 'set'; when: string } | { kind: 'full' } | { kind: 'error' }

export default function SayItWhen({ sortOrder }: { sortOrder: number }) {
  const [state, setState] = useState<State>({ kind: 'idle' })

  async function choose(slot: string) {
    setState({ kind: 'saving' })
    try {
      const res = await fetch('/api/scripts/when', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sortOrder, slot, child_id: currentChildId() }),
      })
      const j = await res.json().catch(() => ({}))
      if (j.ok) setState({ kind: 'set', when: String(j.when ?? '') })
      else setState({ kind: j.reason === 'full' ? 'full' : 'error' })
    } catch {
      setState({ kind: 'error' })
    }
  }

  if (state.kind === 'set') {
    return (
      <p role="status" style={{ margin: '14px 0 0', fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5 }}>
        Done. We will remind you {state.when}, with these words ready.
      </p>
    )
  }

  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ ...eyebrow, marginBottom: 8 }}>When will you say it?</div>
      <div role="group" aria-label="When will you say it" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
        {SAY_IT_SLOTS.map(s => (
          <button
            key={s.id}
            type="button"
            onClick={() => choose(s.id)}
            disabled={state.kind === 'saving'}
            style={{
              minHeight: 56, padding: '10px 12px', borderRadius: 14, cursor: state.kind === 'saving' ? 'wait' : 'pointer',
              background: 'var(--white)', border: '1.5px solid var(--border)', textAlign: 'left',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)',
            }}
          >
            {s.label}
            <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>{s.time}</span>
          </button>
        ))}
      </div>
      {state.kind === 'full' && (
        <p role="status" style={{ margin: '10px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
          You already have five reminders waiting. One will need to go before another can be set.
        </p>
      )}
      {state.kind === 'error' && (
        <p role="status" style={{ margin: '10px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
          That did not save. Try again in a moment.
        </p>
      )}
    </div>
  )
}
