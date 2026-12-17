'use client'

import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Drives every element marked .fu on the marketing page. The class was
// scaffolded across the whole homepage but never animated: this is the
// missing engine. Hero elements sequence in on load, everything else
// fades up as it scrolls into view, one gentle stagger per batch.
// Reduced motion preference turns the whole thing off, and content is
// fully visible without JavaScript because hiding only happens here.
export default function HomeReveals() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // The hero never animates: it is painted solid and still, so it can never
      // flash or flicker on landing, and there is no transform left on it to
      // eat a click. We still gather the hero elements only to EXCLUDE them
      // from the scroll reveal set below, so nothing here ever hides them.
      const hero = gsap.utils.toArray<HTMLElement>('#hero .fu')

      // Only hide and animate elements that start BELOW the fold. Anything
      // already on screen at load is left exactly as the server painted it,
      // so it can never be hidden then shown again, the little flicker on
      // landing. Off screen elements reveal as they scroll into view.
      const rest = gsap.utils.toArray<HTMLElement>('.fu')
        .filter(el => !hero.includes(el))
        .filter(el => el.getBoundingClientRect().top > window.innerHeight * 0.9)

      if (rest.length) {
        // power2.out at 0.6s, the house curve (design-tells.md, bouncy-ease),
        // since 17 December 2026; it was power3.out at 0.7s.
        gsap.set(rest, { opacity: 0, y: 22 })
        ScrollTrigger.batch(rest, {
          start: 'top 88%',
          once: true,
          onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.09, clearProps: 'transform,opacity' }),
        })
      }

      // The phones in the Inside cards rise into their card as it crosses the
      // screen and sink a little as it leaves (15 December 2026). Tied to the
      // scroll, so it runs both ways and stops when the page stops.
      gsap.utils.toArray<HTMLElement>('.inside-phone').forEach(el => {
        gsap.fromTo(el, { y: 70 }, {
          y: -6, ease: 'none',
          scrollTrigger: { trigger: el.closest('.inside-card'), start: 'top 95%', end: 'bottom 35%', scrub: 0.6 },
        })
      })

      // The proof numbers count up once as they arrive. Anything that is not
      // a plain number above 1 (or already on screen at load) stays as the
      // server painted it, so the row can never show a wrong or empty stat.
      gsap.utils.toArray<HTMLElement>('.stat-num').forEach(el => {
        const target = Number(el.textContent)
        if (!Number.isFinite(target) || target <= 1) return
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.9) return
        const counter = { n: 0 }
        gsap.to(counter, {
          n: target,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => { el.textContent = String(Math.round(counter.n)) },
        })
      })
    })

    return () => ctx.revert()
  }, [])

  return null
}
