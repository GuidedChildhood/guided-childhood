'use client'

import { useEffect } from 'react'

// Keeps the bottom tabs at the bottom after the app has been away.
//
// Justin, 1 December 2026, back in the installed app after printing from
// Safari: "the bottom tabs are moving up, they should stay at bottom". The
// tab bar and the NOW button were both sitting two thirds of the way up the
// screen, by the same amount, with the page carrying on underneath them.
//
// An installed iPhone app that hands over to another app and comes back can
// keep the height it had while it was away. Everything pinned to the bottom
// is then pinned to the bottom of a viewport that is no longer the screen,
// and it stays there until something makes the page lay itself out again.
//
// So when the app comes back into view, this makes it lay out again: a one
// pixel scroll there and back, which is the lightest thing iOS reliably
// answers to, and nothing a parent can see. It runs on return and on a
// rotate, never while a finger is scrolling and never on a timer.
export default function FixedBarKeeper() {
  useEffect(() => {
    let frame = 0
    const settle = () => {
      if (document.visibilityState !== 'visible') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const root = document.documentElement
        const y = window.scrollY
        // Reading the height forces the layout; the scroll makes iOS redo
        // where the fixed layer sits.
        void root.offsetHeight
        window.scrollTo(window.scrollX, y + 1)
        window.scrollTo(window.scrollX, y)
      })
    }
    // A return from another app can take a moment to report the real size.
    const settleTwice = () => { settle(); window.setTimeout(settle, 350) }
    document.addEventListener('visibilitychange', settleTwice)
    window.addEventListener('pageshow', settleTwice)
    window.addEventListener('focus', settleTwice)
    window.addEventListener('orientationchange', settleTwice)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', settleTwice)
      window.removeEventListener('pageshow', settleTwice)
      window.removeEventListener('focus', settleTwice)
      window.removeEventListener('orientationchange', settleTwice)
    }
  }, [])
  return null
}
