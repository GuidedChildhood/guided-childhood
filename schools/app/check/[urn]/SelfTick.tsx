'use client'

import { useEffect, useState } from 'react'

// THE SELF TICKS. "In place", "Working on it", "Not yet", kept only in
// this browser (the YourSchool pattern): nothing about where a school stands
// ever reaches us, so there is nothing to lose, leak or be asked for. One
// localStorage entry per school; the tally listens for the change event.
//
// On paper the three become empty boxes for a pen, because the printed copy
// goes to a governors' meeting, not back to this browser.

export type Tick = 'have' | 'working' | 'not'
const OPTIONS: { value: Tick; label: string }[] = [
  { value: 'have', label: 'In place' },
  { value: 'working', label: 'Working on it' },
  { value: 'not', label: 'Not yet' },
]
export const TICK_EVENT = 'gc-checker-ticks'
export const tickKey = (urn: number) => `gc_checker_ticks_${urn}`

export function readTicks(urn: number): Record<string, Tick> {
  try { return JSON.parse(localStorage.getItem(tickKey(urn)) ?? '{}') } catch { return {} }
}

export default function SelfTick({ urn, id }: { urn: number; id: string }) {
  const [value, setValue] = useState<Tick | null>(null)
  useEffect(() => { setValue(readTicks(urn)[id] ?? null) }, [urn, id])

  function choose(next: Tick) {
    const all = readTicks(urn)
    const v = all[id] === next ? null : next
    if (v) all[id] = v
    else delete all[id]
    try { localStorage.setItem(tickKey(urn), JSON.stringify(all)) } catch { /* private mode: the tick still shows for this visit */ }
    setValue(v)
    window.dispatchEvent(new Event(TICK_EVENT))
  }

  return (
    <>
      <div role="group" aria-label="Where your school is with this" className="gc-ticks no-print">
        {OPTIONS.map(o => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => choose(o.value)}
            className={`gc-tick${value === o.value ? ` is-${o.value}` : ''}`}
          >
            {value === o.value ? '✓ ' : ''}{o.label}
          </button>
        ))}
      </div>
      <p className="gc-print-only" style={{ fontFamily: 'var(--font-mono)', fontSize: '9pt', color: 'var(--ink-soft)', marginTop: '6px' }}>
        ☐ In place&nbsp;&nbsp;&nbsp;☐ Working on it&nbsp;&nbsp;&nbsp;☐ Not yet
      </p>
    </>
  )
}
