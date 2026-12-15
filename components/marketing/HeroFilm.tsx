'use client'

import { useEffect, useRef, useState } from 'react'

// THE HERO FILM (15 December 2026).
//
// Justin, after a founder's landing page whose hero shows the app in use:
// "can we build one just as he does, showing the app and child's app being
// used by a human". Four steps of one worry, start to sorted: ask DiGi, the
// words to say, the child's timer, the check in that ends on "Sorted, off your
// list". Every screen is a recording of the real product with the example
// family (videos/2026-10-09-digi-shorts/assets/rec). The hands are generated
// and show no face; Justin chose that on the same day. The caption strip says
// "An example family. Real app screens." on every frame.
//
// Silent, looping, and it never starts for a visitor who has asked their
// device for less motion: they get the still, which is also what everyone sees
// until the film has loaded.
export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (calm.matches) { setStill(true); return }
    ref.current?.play().catch(() => { /* the poster stays */ })
  }, [])

  return (
    <figure data-hero-film style={{ margin: '0 auto', width: 'min(86vw, 400px)' }}>
      <div style={{
        borderRadius: 'var(--radius-card, 24px)', overflow: 'hidden', border: '2px solid var(--ink)',
        boxShadow: '0 6px 0 var(--ink)', background: 'var(--cream)', aspectRatio: '720 / 834',
      }}>
        {still ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/hero-film/how-it-works.jpg" alt="A parent asks DiGi what to say about screens going off, in the Guided Childhood app" width={720} height={834} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <video
            ref={ref}
            muted
            loop
            playsInline
            preload="metadata"
            poster="/hero-film/how-it-works.jpg"
            width={720}
            height={834}
            aria-label="Four steps in the app: ask DiGi what is hard, get the words to say, your child sees the timer, check in until it is sorted"
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
          >
            <source src="/hero-film/how-it-works.webm" type="video/webm" />
            <source src="/hero-film/how-it-works.mp4" type="video/mp4" />
          </video>
        )}
      </div>
    </figure>
  )
}
