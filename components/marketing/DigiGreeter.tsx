'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import DigiCharacter from '@gc/shared/components/DigiCharacter'

// Meet DiGi. A small card that comes up once per visit, after the parent has
// scrolled past "What parents ask most", so it greets someone who is reading
// rather than interrupting someone who has just arrived.
//
// Rebuilt 15 December 2026 on Justin's review. The old card waited five quiet
// minutes, and PostHog showed 5 of 349 homepage visits in thirty days lasted
// that long, so almost nobody ever saw it. It also drew a flat star rather than
// the approved DiGi, and its one line ("So we start at 4...") answered a hero
// that has since changed.
//
// Its job now is the one thing a parent cannot tell from the page at a glance:
// how DiGi differs from a usual chatbot. Each line is something the code does:
//   - age, stage and memory: getPathwayPosition and familyMemory in
//     app/api/digi/route.ts.
//   - reviewed research and other families: expertKnowledge and
//     aggregateWisdom (lib/digi/wisdom.ts) in the same prompt.
//   - never a flat yes or no, and the words to say: non negotiable one in
//     lib/digi/system.ts, and the scripts the route fetches before it answers.
// It must never sit over the page: on a phone it opens as one slim row that
// expands on a tap, and at any width it leaves by itself once the parent has
// scrolled on (the homepage review, 15 December 2026, found the first build
// covering two fifths of a phone screen all the way to the footer).
// One tap closes it and it does not come back that visit. A parent who has
// already tapped a stage check button never sees it.

const POINTS = [
  'I know your child’s age and stage, and I remember what you told me last week.',
  'My answers start from research we have reviewed and what has worked for other families.',
  'You never get a flat yes or no. You get a plan, and the words to say tonight.',
]

const KEY = 'gc_digi_greeted'

export default function DigiGreeter() {
  const [show, setShow] = useState(false)
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let seen = false
    try { seen = !!sessionStorage.getItem(KEY) } catch { /* private window */ }
    if (seen) return
    const mark = () => { try { sessionStorage.setItem(KEY, '1') } catch { /* ignore */ } }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href="/starter-pack"]')
      if (a) { mark(); seen = true }
    }
    let shownAt = -1
    const onScroll = () => {
      if (shownAt >= 0) {
        if (Math.abs(window.scrollY - shownAt) > 900) { setShow(false); window.removeEventListener('scroll', onScroll) }
        return
      }
      if (seen) return
      const after = document.getElementById('asked')
      if (!after) return
      if (after.getBoundingClientRect().bottom > window.innerHeight * 0.5) return
      seen = true
      mark()
      shownAt = window.scrollY
      setOpen(window.innerWidth > 600)
      setShow(true)
    }
    document.addEventListener('click', onClick, true)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!show) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShow(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [show])

  useEffect(() => {
    if (!show || !wrap.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(wrap.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' })
  }, [show])

  if (!show) return null

  return (
    <div ref={wrap} role="dialog" aria-label="Meet DiGi" className="digi-greeter">
      <button onClick={() => setShow(false)} aria-label="Close" className="digi-greeter-x">×</button>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingRight: '34px' }}>
        <DigiCharacter mood="wave" size={46} once />
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
            Meet DiGi
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 900, color: 'var(--ink)', lineHeight: 1.2 }}>
            I am not a usual chatbot
          </div>
        </div>
        {!open && (
          <button type="button" onClick={() => setOpen(true)} data-track="home-digi-greeter-how" className="digi-greeter-how">How?</button>
        )}
      </div>
      {open && (<>
      <ul style={{ listStyle: 'none', margin: '10px 0 14px', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {POINTS.map(p => (
          <li key={p} style={{ display: 'flex', gap: '9px', fontSize: 'var(--text-sm)', color: 'var(--ink)', lineHeight: 1.45 }}>
            <span aria-hidden style={{ flexShrink: 0, width: '18px', height: '18px', borderRadius: '50%', background: 'var(--terracotta-lt)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 900, marginTop: '1px' }}>✓</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <Link href="/starter-pack" data-track="home-digi-greeter" className="btn btn-gold" style={{ width: '100%' }}>
        Find my child&rsquo;s stage
      </Link>
      <p style={{ margin: '8px 0 0', textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
        Three questions about your child. Two minutes.
      </p>
      </>)}
    </div>
  )
}
