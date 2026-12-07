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
    // ── WHEN THE NUDGE IS NOT ENOUGH (Justin, 6 December 2026) ──────────────
    // Back from Safari on the Passport page, the tabs were floating mid screen
    // again: the one pixel scroll above had run and iOS had kept its stale,
    // shorter screen anyway. So after the nudge, two firmer things:
    //
    //   1. Rewrite the viewport tag with the same words. iOS works the screen
    //      size out again whenever that tag changes, which is the documented
    //      way out of a stale size in an installed app.
    //   2. Measure. If the bar's bottom edge still sits above the real bottom
    //      of the screen, move it down by exactly that gap (--gc-bar-shift,
    //      read by .bottom-tab-bar). Measured again on every return and
    //      resize, and back to nothing the moment the gap closes, so a healthy
    //      screen is never touched.
    // iPhone only: its installed app cannot be resized, so a shorter screen
    // there is always the stale one. An iPad or Android window can honestly
    // shrink (split view, the keyboard), and must never be second guessed.
    const installed = /iPhone/.test(navigator.userAgent) && (window.matchMedia('(display-mode: standalone)').matches
      || (navigator as unknown as { standalone?: boolean }).standalone === true)
    const best: { p?: number; l?: number } = {}
    const rewriteViewport = () => {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]')
      const content = meta?.getAttribute('content')
      if (!meta || !content) return
      meta.setAttribute('content', `${content}, shrink-to-fit=no`)
      requestAnimationFrame(() => meta.setAttribute('content', content))
    }
    const measure = () => {
      const root = document.documentElement
      const bar = document.querySelector<HTMLElement>('.bottom-tab-bar')
      if (!bar || bar.offsetParent === null && getComputedStyle(bar).display === 'none') { root.style.removeProperty('--gc-bar-shift'); return }
      const shiftNow = parseFloat(root.style.getPropertyValue('--gc-bar-shift')) || 0
      // Where the bar would sit with no correction, against the tallest
      // honest reading of the screen the browser will give.
      const natural = bar.getBoundingClientRect().bottom - shiftNow
      // In the installed app the screen has one true height per way up, and
      // the app opens healthy, so the tallest height seen so far is the real
      // one even when every live reading has gone stale. Not in a browser
      // tab, where the toolbar sliding away changes the height honestly.
      const live = Math.max(window.innerHeight, root.clientHeight, window.visualViewport?.height ?? 0)
      const way = window.matchMedia('(orientation: portrait)').matches ? 'p' : 'l'
      if (installed) best[way] = Math.max(best[way] ?? 0, live)
      const real = installed ? best[way]! : live
      const gap = Math.round(real - natural)
      // Under a few pixels is rounding, and a keyboard makes the gap negative.
      if (gap > 4) root.style.setProperty('--gc-bar-shift', `${gap}px`)
      else root.style.removeProperty('--gc-bar-shift')
    }
    const firm = () => { if (document.visibilityState === 'visible') { rewriteViewport(); window.setTimeout(measure, 120) } }
    // A return from another app can take a moment to report the real size.
    const settleTwice = () => { settle(); window.setTimeout(settle, 350); window.setTimeout(firm, 500); window.setTimeout(measure, 1500) }
    // Once on arrival, while the screen is healthy, to learn its real height.
    measure()
    window.visualViewport?.addEventListener('resize', measure)
    window.addEventListener('resize', measure)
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
      window.visualViewport?.removeEventListener('resize', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])
  return null
}
