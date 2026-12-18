'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

// The one hook, kept under the thumb on a phone (homepage finish, phase 2,
// Justin approved 17 December 2026). A gold "Find my child's stage" bar sits
// at the bottom of the screen once the hero button has scrolled away, and
// steps aside whenever another gold button in the page or the footer is on
// screen, so there is never two of the same button in view. Phones only: the
// CSS hides it over 640px (.sticky-stage in globals.css). Same words, same
// route as every other stage check button: /starter-pack.
//
// Watched with IntersectionObserver, not a scroll handler, so nothing runs
// per frame. Hidden, it is out of the tab order and hidden from readers.
export default function StickyStageBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('#hero .hero-btn')
    if (!hero) return
    const others = Array.from(document.querySelectorAll<HTMLElement>('.home-main .btn-gold'))
      .filter(el => el !== hero)
    const footer = document.querySelector<HTMLElement>('.home-footer')
    const watched = [hero, ...others, ...(footer ? [footer] : [])]

    const onScreen = new Set<Element>()
    let heroGone = false

    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.target === hero) {
          // Gone means scrolled up past it, not still below the fold.
          heroGone = !e.isIntersecting && e.boundingClientRect.top < 0
          continue
        }
        if (e.isIntersecting) onScreen.add(e.target)
        else onScreen.delete(e.target)
      }
      setShow(heroGone && onScreen.size === 0)
    })
    watched.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="sticky-stage" data-on={show} aria-hidden={!show}>
      <Link href="/starter-pack" data-track="home-sticky-bar" className="btn btn-gold btn-lg" tabIndex={show ? undefined : -1}>
        Find my child&rsquo;s stage
      </Link>
    </div>
  )
}
