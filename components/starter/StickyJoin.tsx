'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

// The door, always on screen.
//
// ── THE ONE THING ON THIS PAGE WORTH MORE THAN EVERY WORD CUT ───────────────
//
// The reveal was 9899px at 390 wide, and the only button that took a parent
// into the product was at the bottom of all of it. So a parent sold on screen
// three had nowhere to say yes: they had to keep reading, and reading is where
// people leave.
//
// Every app doing this job pins the button. Canva, foodpanda and KOHO all keep
// the trial CTA fixed while the detail scrolls behind it, and none of them is
// selling something a parent has to be talked into as carefully as this.
//
// It used to wait until the parent had scrolled past the first screen. On
// 24 November about ten Mumsnet parents reached the result, read the top for
// 25 to 90 seconds and left without scrolling, so none of them ever saw a way
// in. Justin, 26 November: a button always visible to get straight into the
// pathway. With `fromTop` it shows from the first screen (the result page);
// without it, the old wait still applies to any other page that uses the bar.
//
// It hides again at the very bottom, where the real card is, so a parent does
// not end the page looking at two versions of the same button.

/** A link when there is somewhere to go, a button when there is something to
 *  do. Same look either way, so the bar never changes shape. */
function CTA({ href, onClick, style, tabIndex, children }: {
  href: string
  onClick?: () => void
  style?: React.CSSProperties
  /** The bar is hidden rather than unmounted, so it must leave the tab order
   *  when it is off screen. Carried through to whichever element is drawn. */
  tabIndex?: number
  children: React.ReactNode
}) {
  if (onClick) {
    return (
      <button type="button" onClick={onClick} tabIndex={tabIndex} style={{ ...style, border: 'none', cursor: 'pointer' }}>
        {children}
      </button>
    )
  }
  return <Link href={href} tabIndex={tabIndex} style={style}>{children}</Link>
}

export default function StickyJoin({
  href,
  label,
  note,
  onClick,
  quietOver,
  fromTop = false,
}: {
  href: string
  label: string
  /** The trial line, word for word (decision 2, 25 November 2026). The price
   *  lives in the card at the foot. */
  note: string
  /** Given when the account does not exist yet: the bar opens the account step
   *  in place rather than navigating, because the account now comes AFTER this
   *  page. See plans/2026-09-10-starter-account-last.md. */
  onClick?: () => void
  /** The id of a block that carries its own door. The bar steps aside while
   *  that block is on screen, so a parent never sees the same button twice
   *  (the result page's What happens next card, 25 November 2026). Read in
   *  the same scroll listener, so no observer is added. */
  quietOver?: string
  /** Show from the first screen rather than after the first scroll. */
  fromTop?: boolean
}) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const doc = document.documentElement
      const atEnd = y + window.innerHeight > doc.scrollHeight - 620
      // The block's own button, not the block: on a shorter phone the block came
      // into view with its button still under the fold, the bar stepped aside,
      // and there was no whole button on the screen (22 December 2026). So the
      // bar stays until that button is fully up, whatever the page length.
      const door = quietOver ? document.getElementById(quietOver)?.querySelector('a, button')?.getBoundingClientRect() : null
      const wanted = door ? door.bottom > window.innerHeight || (door.bottom < 0 && !atEnd) : !atEnd
      setShow((fromTop || y > 520) && wanted)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [quietOver, fromTop])

  return (
    <div
      aria-hidden={!show}
      style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 40,
        padding: '10px 16px calc(10px + env(safe-area-inset-bottom))',
        background: 'var(--cream)',
        borderTop: 'var(--edge)',
        transform: show ? 'translateY(0)' : 'translateY(115%)',
        transition: 'transform 0.28s cubic-bezier(0.22,1,0.36,1)',
        pointerEvents: show ? 'auto' : 'none',
      }}
    >
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <CTA
          href={href}
          onClick={onClick}
          tabIndex={show ? 0 : -1}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            width: '100%', padding: '14px 18px', textDecoration: 'none',
            background: 'var(--terracotta)', color: 'var(--ink)',
            border: 'var(--edge)', borderRadius: 'var(--radius-btn)', boxShadow: 'var(--lift)',
            fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
          }}
        >
          {label}
        </CTA>
        <p style={{
          margin: '6px 0 0', textAlign: 'center',
          fontSize: 'var(--text-sm)', fontWeight: 700, lineHeight: 1.35,
          color: 'var(--ink-soft)',
        }}>
          {note}
        </p>
      </div>
    </div>
  )
}
