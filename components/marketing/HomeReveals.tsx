'use client'

import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText)
}

// The house curve (design-tells.md, bouncy-ease): power2.out, 0.6s or less.
const EASE = 'power2.out'

// Drives every element marked .fu on the marketing page, and since
// 17 December 2026 the homepage's phase 2 motion (plans/2026-12-17-homepage-
// finish-notes.md, "Motion (phase 2)", approved by Justin that day).
//
// The rules every effect here keeps:
// - One gsap.context, one gsap.matchMedia. Nothing runs unless the reader
//   allows motion, so with reduced motion every section is simply finished.
// - Content is fully visible without JavaScript: anything hidden is hidden
//   here, by the script, never by a stylesheet.
// - Nothing above the fold at load is ever hidden or moved, except the hero
//   friends' drift, which starts from where they are painted and only moves
//   once the reader scrolls.
// - Transform and opacity only (the gold road is a stroke offset, the one
//   paint property, on a 3px line).
// - One moving thing per screen: an element with its own motion is left out
//   of the fade batch.
export default function HomeReveals() {
  useLayoutEffect(() => {
    // The header's hairline and faint shadow only once the page has moved
    // 8px. Painted with the hairline, so without JavaScript it is there.
    const header = document.querySelector<HTMLElement>('.home-header')
    const onScroll = () => { if (header) header.dataset.top = String(window.scrollY < 8) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const below = (el: Element, f = 0.9) => el.getBoundingClientRect().top > window.innerHeight * f

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // The headings below the fold reveal by line. SplitText keeps the
        // words in the DOM (it sets aria-label on the heading and hides the
        // line wrappers from readers), and autoSplit re-splits on resize and
        // once the fonts land, so a line never breaks in the wrong place.
        const heads = gsap.utils.toArray<HTMLElement>('.home-main h2').filter(h => !h.closest('#hero') && below(h))
        heads.forEach(h => {
          SplitText.create(h, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'h2-line',
            autoSplit: true,
            onSplit: self => gsap.from(self.lines, {
              yPercent: 100, duration: 0.6, ease: EASE, stagger: 0.08,
              scrollTrigger: { trigger: h, start: 'top 88%', once: true },
            }),
          })
        })

        // The fade batch. The hero never animates (it is painted solid and
        // still), and nothing on screen at load is hidden then shown again.
        // Headings and anything with its own motion are left out.
        const rest = gsap.utils.toArray<HTMLElement>('.fu')
          .filter(el => !el.closest('#hero') && !heads.includes(el) && below(el))
        if (rest.length) {
          gsap.set(rest, { opacity: 0, y: 22 })
          ScrollTrigger.batch(rest, {
            start: 'top 88%',
            once: true,
            // The stagger is capped at 0.4s for the whole batch: a jump down
            // the page (a nav link, a fast fling) enters dozens at once, and a
            // flat 0.09s each left the last ones blank for seconds.
            onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: Math.min(0.09, 0.4 / batch.length), clearProps: 'transform,opacity' }),
          })
        }

        // The three hero Planet Friends drift on separate planes as the hero
        // scrolls away. They start where they are painted, so nothing on the
        // first screen moves until the reader does. Never the film, the cover
        // or the H1.
        gsap.utils.toArray<HTMLElement>('#hero .hero-friends img').forEach((el, i) => {
          gsap.to(el, {
            y: [-8, -16, -24][i] ?? -8, ease: 'none',
            scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
          })
        })

        // The result phone arrives with a small scale, tied to the scroll.
        // Its box is laid out at full size, so nothing around it moves.
        const phone = document.querySelector<HTMLElement>('.result-phone')
        if (phone && below(phone, 1)) {
          gsap.fromTo(phone, { scale: 0.94, y: 24 }, {
            scale: 1, y: 0, ease: 'none',
            scrollTrigger: { trigger: phone, start: 'top 98%', end: 'top 55%', scrub: 0.6 },
          })
        }

        // The phones in the Inside cards rise into their card as it crosses
        // the screen and sink a little as it leaves (15 December 2026).
        gsap.utils.toArray<HTMLElement>('.inside-phone').forEach(el => {
          gsap.fromTo(el, { y: 70 }, {
            y: -6, ease: 'none',
            scrollTrigger: { trigger: el.closest('.inside-card'), start: 'top 95%', end: 'bottom 35%', scrub: 0.6 },
          })
        })

        // The DiGi conversation plays once at 80 per cent of the screen: the
        // parent's message, DiGi typing, then the answer. Every bubble keeps
        // its box while hidden, so the card never changes size.
        const convo = document.querySelector<HTMLElement>('.digi-convo')
        if (convo && below(convo)) {
          const ask = convo.querySelector('.digi-ask')
          const typing = convo.querySelector<HTMLElement>('.digi-typing')
          const answer = convo.querySelector<HTMLElement>('.digi-answer')
          if (ask && typing && answer) {
            gsap.set([ask, answer], { opacity: 0, y: 10 })
            gsap.timeline({ scrollTrigger: { trigger: convo, start: 'top 80%', once: true } })
              .to(ask, { opacity: 1, y: 0, duration: 0.45, ease: EASE })
              // The dots sit where the answer will appear, over its reserved box.
              .set(typing, { display: 'flex', top: answer.offsetTop })
              .fromTo(typing, { opacity: 0 }, { opacity: 1, duration: 0.2 })
              .to(typing, { opacity: 0, duration: 0.2 }, '+=1')
              .set(typing, { display: 'none' })
              .to(answer, { opacity: 1, y: 0, duration: 0.5, ease: EASE })
          }
        }

        // The proof numbers count up once as they arrive. Anything that is
        // not a plain number above 1 (or on screen at load) stays as painted.
        gsap.utils.toArray<HTMLElement>('.stat-num').forEach(el => {
          const target = Number(el.textContent)
          if (!Number.isFinite(target) || target <= 1 || !below(el)) return
          const counter = { n: 0 }
          gsap.to(counter, {
            n: target, duration: 0.6, ease: EASE,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => { el.textContent = String(Math.round(counter.n)) },
          })
        })
      })

      // Wide screens: the stamps land one by one as the passport book crosses
      // the screen, tied to the scroll so they run both ways and stop when
      // the page stops; the cover's gold foil line draws first. The gold road
      // draws through the five stage cards the same way.
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        const book = document.querySelector<HTMLElement>('.passport-book')
        if (book && below(book)) {
          gsap.timeline({ scrollTrigger: { trigger: book, start: 'top 80%', end: 'center 50%', scrub: 0.6 } })
            .fromTo('.pp-foil', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.6 })
            .fromTo('.pp-stamp', { opacity: 0, scale: 1.3, rotation: -8 }, { opacity: 1, scale: 1, rotation: 0, ease: EASE, duration: 0.5, stagger: 0.35 }, 0.2)
        }

        const road = document.querySelector<HTMLElement>('.stage-road')
        if (road && getComputedStyle(road).display !== 'none' && below(road)) {
          gsap.fromTo('.stage-road-path', { strokeDashoffset: 1 }, {
            // autoRound off: the path length is normalised to 1, and the
            // default whole pixel rounding would make it jump from hidden to
            // drawn in one step.
            strokeDashoffset: 0, ease: 'none', autoRound: false,
            scrollTrigger: { trigger: road, start: 'top 75%', end: 'top 35%', scrub: 0.6 },
          })
        }
      })

      // Phones: the stamps land once, in a short stagger, as the page arrives.
      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        const stamps = gsap.utils.toArray<HTMLElement>('.pp-stamp')
        if (!stamps.length || !below(stamps[0])) return
        gsap.set(stamps, { opacity: 0, scale: 1.3, rotation: -8 })
        gsap.to(stamps, {
          opacity: 1, scale: 1, rotation: 0, duration: 0.45, ease: EASE, stagger: 0.12,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: stamps[0], start: 'top 80%', once: true },
        })
      })
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      ctx.revert()
    }
  }, [])

  return null
}
