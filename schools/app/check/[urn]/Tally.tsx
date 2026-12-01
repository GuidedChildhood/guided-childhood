'use client'

import { useEffect, useState } from 'react'
import { readTicks, TICK_EVENT } from './SelfTick'

// "You have ticked 12 of 40." Counted from this browser only, over the lines
// that apply to this school. Says nothing until the first tick, so a visitor
// is not greeted with a zero.
export default function Tally({ urn, ids }: { urn: number; ids: string[] }) {
  const [counts, setCounts] = useState({ have: 0, working: 0, not: 0 })
  useEffect(() => {
    const count = () => {
      const t = readTicks(urn)
      const c = { have: 0, working: 0, not: 0 }
      for (const id of ids) if (t[id]) c[t[id]]++
      setCounts(c)
    }
    count()
    window.addEventListener(TICK_EVENT, count)
    window.addEventListener('storage', count)
    return () => { window.removeEventListener(TICK_EVENT, count); window.removeEventListener('storage', count) }
  }, [urn, ids])

  const marked = counts.have + counts.working + counts.not
  return (
    <p aria-live="polite" className="no-print" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.55, minHeight: '1.55em' }}>
      {marked === 0
        ? `${ids.length} lines apply to your school. Tick where you are with each one; it stays in this browser and is never sent to us.`
        : `In place: ${counts.have} of ${ids.length}. Working on it: ${counts.working}. Not yet: ${counts.not}. Saved in this browser only.`}
    </p>
  )
}
