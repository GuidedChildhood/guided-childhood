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
// Second cut, same day: problem, solution, system, with music. A browser will
// only start a film by itself with the sound off, so it plays muted and the
// round button turns the music on. Looping, and it never starts for a visitor who has asked their
// device for less motion: they get the still, which is also what everyone sees
// until the film has loaded.
export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null)
  const [still, setStill] = useState(false)
  const [sound, setSound] = useState(false)

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (calm.matches) { setStill(true); return }
    ref.current?.play().catch(() => { /* the poster stays */ })
  }, [])

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = sound
    if (!sound) v.play().catch(() => {})
    setSound(!sound)
  }

  return (
    <figure data-hero-film style={{ margin: '0 auto', width: 'min(86vw, 400px)' }}>
      <div style={{
        borderRadius: 'var(--radius-card, 24px)', overflow: 'hidden', border: '2px solid var(--ink)',
        boxShadow: '0 6px 0 var(--ink)', background: 'var(--cream)', aspectRatio: '720 / 834', position: 'relative',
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
            aria-label="The app in use: the same fight every day, the words to say tonight, the timer your child sees, the check in until it is sorted, a lesson, and the Passport"
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
          >
            <source src="/hero-film/how-it-works.webm" type="video/webm" />
            <source src="/hero-film/how-it-works.mp4" type="video/mp4" />
          </video>
        )}
        {!still && (
          <button
            type="button"
            data-hero-sound
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label={sound ? 'Turn the music off' : 'Turn the music on'}
            style={{
              position: 'absolute', top: 10, right: 10, width: 44, height: 44, borderRadius: '50%',
              border: '2px solid var(--ink)', background: sound ? 'var(--butter, #F0C050)' : 'var(--cream)',
              boxShadow: '0 3px 0 var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', padding: 0, color: 'var(--ink)',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" />
              {sound
                ? <><path d="M15.5 9a4.2 4.2 0 0 1 0 6" /><path d="M18 6.5a8 8 0 0 1 0 11" /></>
                : <><path d="M16 9.5l5 5" /><path d="M21 9.5l-5 5" /></>}
            </svg>
          </button>
        )}
      </div>
    </figure>
  )
}
