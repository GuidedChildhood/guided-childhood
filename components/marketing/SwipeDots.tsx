'use client'

import { useEffect, useRef, useState } from 'react'

// Dots under a swipe row on a phone (homepage finish, 17 December 2026), the
// way a native carousel says how many cards there are and which one is in
// view. It reads the row just before it, so the row itself stays a plain
// server rendered list that works with no JavaScript at all. Hidden above
// 640px by CSS, where the row is a grid. Decorative: the cards are all in the
// page for a screen reader, so the dots are aria-hidden.
export default function SwipeDots({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)

  useEffect(() => {
    const row = ref.current?.previousElementSibling as HTMLElement | null
    if (!row) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const first = row.firstElementChild as HTMLElement | null
        const step = first ? first.offsetWidth + parseFloat(getComputedStyle(row).columnGap || '0') : row.clientWidth
        const max = row.scrollWidth - row.clientWidth
        const i = row.scrollLeft >= max - 4 ? count - 1 : Math.round(row.scrollLeft / Math.max(step, 1))
        setAt(Math.min(count - 1, Math.max(0, i)))
      })
    }
    row.addEventListener('scroll', onScroll, { passive: true })
    return () => { row.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [count])

  return (
    <div ref={ref} className="swipe-dots" aria-hidden>
      {Array.from({ length: count }, (_, i) => <span key={i} data-on={i === at} />)}
    </div>
  )
}
