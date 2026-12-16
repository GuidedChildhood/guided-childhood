'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import PassportCover from '@/components/passport/PassportCover'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'
import { STAGE_COLOURS } from '@/lib/pathway/passport-print-style'

// THE SMALL PASSPORT IN THE HEADER (Justin, 30 November 2026).
//
// "A small image, burgundy passport, that is a motion graphic, top right
// corner, shows opens each page stage with signed complete at 16." It is the
// whole idea of the page in four seconds: a real book, one page per stage, a
// friend on each, and a signed last page at sixteen.
//
// It is the approved cover (components/passport/PassportCover.tsx) with five
// leaves and a last page behind it, turned by one GSAP timeline. Nothing is
// drawn that is not already the brand: the burgundy and gold tokens, the five
// Planet Friends, the stage colours.
//
// HONEST AT REST. It plays once when the page opens, then closes back to the
// cover. Resting open on the signed page would say the passport is complete,
// and for nearly every child it is not yet. Tap to watch it again.
//
// BIGGER, NAMED AND IN COLOUR (Justin, 3 December 2026: "can be just a bit
// bigger and title of each stage as flips through with coloured animation of
// each planet friend"). Each page now carries its name ("First steps", "Good
// habits"), and its Planet Friend pops up in full colour on the stage's own
// colour as the page lands. The friends are the approved cutouts. What is
// stamped is still told truthfully, by the ring and the tick: a solid ring
// and a tick on a page that is really stamped, a dashed ring on one that is
// not. Colour no longer carries that meaning here, so nothing is greyed.
//
// Still for anyone who asks for less motion: the cover, and nothing moves.

const W = 98
const H = 133
const FALLBACK_TITLES = ['First steps', 'Good habits', 'Asking questions', 'Making choices', 'Ready at sixteen']

export default function PassportMini({ kid, stamped, titles = FALLBACK_TITLES }: { kid: string; stamped: number[]
  /** The five page names, stage 1 first (shared/stage-map STAGE_PAGES). */
  titles?: string[] }) {
  const root = useRef<HTMLButtonElement | null>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setStill(true); return }
    const leaves = Array.from(el.querySelectorAll<HTMLElement>('[data-leaf]'))
      .sort((a, b) => Number(a.dataset.leaf) - Number(b.dataset.leaf))
    const sign = el.querySelector<SVGPathElement>('[data-sign]')
    const len = sign?.getTotalLength?.() ?? 60
    if (sign) gsap.set(sign, { strokeDasharray: len, strokeDashoffset: len })
    const foil = el.querySelector<HTMLElement>('[data-foil]')
    const t = gsap.timeline({ delay: 0.1, defaults: { ease: 'power2.inOut' } })
    // The cover holds for a second while the light runs across its gold
    // title, as it does when a real passport is tilted. Then it opens.
    if (foil) t.fromTo(foil, { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', duration: 0.9, ease: 'power1.inOut' }, 0)
    // The cover, then a page per stage. Each leaf turns on the spine; past
    // ninety degrees its back is hidden, so the page beneath is what shows.
    // As a leaf turns away the page under it is seen for the first time: its
    // friend pops up, then its name settles, and it holds long enough to read.
    leaves.forEach((leaf, i) => {
      t.to(leaf, { rotateY: -180, duration: i === 0 ? 0.6 : 0.42 }, i === 0 ? 0.95 : '+=0.62')
      const friend = el.querySelector<HTMLElement>(`[data-friend="${i + 1}"]`)
      const name = el.querySelector<HTMLElement>(`[data-title="${i + 1}"]`)
      if (friend) t.fromTo(friend, { scale: 0.4, rotate: -14 }, { scale: 1, rotate: 0, duration: 0.42, ease: 'power3.out' }, '<0.12')
      if (name) t.fromTo(name, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }, '<0.15')
    })
    if (sign) t.to(sign, { strokeDashoffset: 0, duration: 0.7, ease: 'power1.out' }, '+=0.1')
    // Hold on the signed page, then close back to the cover.
    t.to({}, { duration: 1.3 })
    t.to(leaves.slice().reverse(), { rotateY: 0, duration: 0.22, stagger: 0.05, ease: 'power1.inOut' })
    if (sign) t.set(sign, { strokeDashoffset: len })
    if (foil) t.set(foil, { backgroundPosition: '50% 0' })
    tl.current = t
    return () => { t.kill() }
  }, [])

  const done = stamped.length
  const label = `${kid === 'Your child' ? 'The' : `${kid}'s`} passport: a page for each of the five stages, ${titles.join(', ')}, signed at sixteen. ${done} of 5 stamped so far.${still ? '' : ' Tap to watch it open.'}`

  return (
    <button
      ref={root}
      type="button"
      data-passport-mini
      aria-label={label}
      onClick={() => tl.current?.restart(true)}
      style={{
        position: 'relative', width: W, height: H, flexShrink: 0, padding: 0, border: 'none', background: 'transparent',
        cursor: still ? 'default' : 'pointer', perspective: 520, transform: 'rotate(3deg)',
      }}
    >
      {/* The last page: sixteen, signed. It lies under everything. */}
      <span aria-hidden style={{ ...leafBase, background: 'var(--cream)', zIndex: 1, flexDirection: 'column', gap: 4 }}>
        <span style={{
          width: 52, height: 52, borderRadius: '50%', border: '2px solid var(--terracotta-dark)', background: 'var(--terracotta-lt)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 24, color: 'var(--ink)', lineHeight: 1,
        }}>16</span>
        <svg width="60" height="21" viewBox="0 0 46 16" fill="none">
          <path data-sign d="M3 11c4-8 7-8 8-2s3 5 6-1 5-5 6 0 3 5 6 0 4-5 6 0 3 4 8 1" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 14.5h40" stroke="var(--border)" strokeWidth="1" />
        </svg>
      </span>

      {/* Five pages, the last stage lowest, so they turn in order. */}
      {STAGE_CHARACTERS.slice().reverse().map((c, r) => {
        const n = c.stageId
        const on = stamped.includes(n)
        return (
          <span key={c.key} data-leaf={n} aria-hidden style={{ ...leafBase, ...turning, background: 'var(--cream)', zIndex: 2 + r, flexDirection: 'column', gap: 5, padding: '0 5px 12px', boxSizing: 'border-box' }}>
            <span data-friend={n} style={{
              position: 'relative', width: 62, height: 62, borderRadius: '50%', flexShrink: 0,
              border: on ? `3px solid ${STAGE_COLOURS[n - 1]}` : '2px dashed var(--ink-muted)',
              background: `var(--stage-${n}-bold)`, boxSizing: 'border-box',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.cutout} alt="" width={62} height={62} style={{ width: '88%', height: '88%', objectFit: 'contain' }} />
              {on && (
                <span style={{ position: 'absolute', right: -3, bottom: -3, width: 20, height: 20, borderRadius: '50%', background: STAGE_COLOURS[n - 1], border: '2px solid var(--cream)', boxSizing: 'border-box', color: 'var(--white)', fontSize: 11, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>
              )}
            </span>
            <span data-title={n} style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 12, lineHeight: 1.08, textAlign: 'center', color: 'var(--ink)' }}>{titles[n - 1] ?? FALLBACK_TITLES[n - 1]}</span>
            <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 9, background: STAGE_COLOURS[n - 1] }} />
          </span>
        )
      })}

      {/* The cover on top. */}
      <span data-leaf={0} aria-hidden style={{ ...leafBase, ...turning, zIndex: 8, boxShadow: 'none', border: 'none', background: 'transparent' }}>
        <PassportCover kid={null} stamped={stamped} width={W} tilt={0} foilTitle />
      </span>
    </button>
  )
}

const leafBase: React.CSSProperties = {
  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
  borderRadius: '12px 16px 16px 12px', border: '1px solid var(--border)', overflow: 'hidden',
  boxShadow: '0 6px 14px rgba(26,26,46,0.16)',
}

// A leaf that turns on the spine and hides its back.
const turning: React.CSSProperties = {
  transformOrigin: 'left center', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
}
