'use client'

import { useEffect, useRef, useState } from 'react'

// THE HERO FILM (15 December 2026).
//
// Justin, after a founder's landing page whose hero shows the app in use:
// "can we build one just as he does, showing the app and child's app being
// used by a human". Every screen is a recording or a capture of the real
// product with the example family (videos/2026-12-15-hero-film). The hands are
// generated and show no face; Justin chose that on the same day.
//
// Third cut, same day. Justin: "fit nicer in the home page", "should it just
// play once not repeat?", and more of the child's side. So:
//
// - The film fills the right half of the hero, edge to edge, the way the page
//   he pointed at does, instead of sitting in a small card.
// - It plays ONCE, when it comes into view, and stops on the Passport. A film
//   that loops beside a headline keeps pulling the eye off the button. The
//   round button plays it again.
// - The captions are drawn here, in step with the film, not baked into it, so
//   they are real text at any size and a screen reader can read them.
// - A browser will only start a film by itself with the sound off, so it
//   starts muted and the second button turns the music on.
// - A visitor who has asked their device for less motion gets the still.

// Start times follow the join in videos/2026-12-15-hero-film/build3.sh.
const CUES: { at: number; part: string; line: string }[] = [
  { at: 0, part: 'The problem', line: 'The same fight every day' },
  { at: 4.3, part: 'The fix', line: 'The words to say tonight' },
  { at: 8.4, part: 'The fix', line: 'Jobs done, stars on the way' },
  { at: 12.9, part: 'The fix', line: 'Stars become screen time' },
  { at: 15.05, part: 'The fix', line: 'A timer you both see' },
  { at: 17.4, part: 'The system', line: 'A check in until it is sorted' },
  { at: 21.9, part: 'The system', line: 'Lessons for their age' },
  { at: 24.85, part: 'The system', line: 'A Passport they earn' },
]

const ROUND: React.CSSProperties = {
  width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
  border: '1.5px solid var(--ink)', background: 'var(--white)', color: 'var(--ink)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0,
}

export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null)
  const box = useRef<HTMLElement>(null)
  const [still, setStill] = useState(false)
  const [sound, setSound] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [cue, setCue] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return }
    const v = ref.current
    const el = box.current
    if (!v || !el) return
    // Once, and only when most of it can be seen: on a phone the film sits
    // under the headline, and a film that plays once must not play unseen.
    let started = false
    const io = new IntersectionObserver(entries => {
      if (started || !entries[0]?.isIntersecting) return
      started = true
      v.play().catch(() => { /* the poster stays */ })
      io.disconnect()
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const onTime = () => {
    const t = ref.current?.currentTime ?? 0
    let i = 0
    for (let k = 0; k < CUES.length; k++) if (t >= CUES[k].at) i = k
    setCue(i)
  }

  const togglePlay = () => {
    const v = ref.current
    if (!v) return
    if (ended) { v.currentTime = 0; setEnded(false); v.play().catch(() => {}); return }
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = sound
    setSound(!sound)
  }

  const shown = still ? CUES[1] : CUES[cue]
  const playLabel = ended ? 'Play the film again' : playing ? 'Pause the film' : 'Play the film'

  return (
    <figure ref={box} data-hero-film className="hero-film" style={{ margin: 0, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <div className="hero-film-stage" style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, background: 'var(--cream)', overflow: 'hidden' }}>
        {still ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/hero-film/how-it-works.jpg" alt="The script card in the Guided Childhood app: Say this, with the words to use tonight" width={900} height={900} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        ) : (
          <video
            ref={ref}
            muted
            playsInline
            preload="metadata"
            poster="/hero-film/how-it-works.jpg"
            width={900}
            height={900}
            onTimeUpdate={onTime}
            onPlay={() => { setPlaying(true); setEnded(false) }}
            onPause={() => setPlaying(false)}
            onEnded={() => { setPlaying(false); setEnded(true) }}
            aria-label="The app in use: the same fight every day, the words to say tonight, jobs ticked off for stars, the timer your child sees, the check in until it is sorted, a lesson, and the Passport"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          >
            <source src="/hero-film/how-it-works.webm" type="video/webm" />
            <source src="/hero-film/how-it-works.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      <figcaption style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '14px clamp(16px, 3vw, 28px)',
        background: 'var(--white)', borderTop: '1px solid var(--border)',
      }}>
        <div aria-live="off" style={{ flex: '1 1 auto', minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: 2 }}>
            {shown.part}
          </div>
          <div data-hero-line style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, .9rem + .6vw, 1.35rem)', fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--ink)' }}>
            {shown.line}
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginTop: 3 }}>
            An example family. Real app screens.
          </div>
        </div>
        {!still && (
          <>
            <button type="button" data-hero-play onClick={togglePlay} aria-label={playLabel} style={ROUND}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {ended
                  ? <><path d="M4 12a8 8 0 1 0 2.6-5.9" fill="none" /><path d="M4 4v4.5h4.5" fill="none" /></>
                  : playing
                    ? <><rect x="6.5" y="5.5" width="3.5" height="13" rx="1" /><rect x="14" y="5.5" width="3.5" height="13" rx="1" /></>
                    : <path d="M8 5.5v13l10.5-6.5z" />}
              </svg>
            </button>
            <button type="button" data-hero-sound onClick={toggleSound} aria-pressed={sound} aria-label={sound ? 'Turn the music off' : 'Turn the music on'} style={{ ...ROUND, background: sound ? 'var(--butter, #F0C050)' : 'var(--white)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" />
                {sound
                  ? <><path d="M15.5 9a4.2 4.2 0 0 1 0 6" /><path d="M18 6.5a8 8 0 0 1 0 11" /></>
                  : <><path d="M16 9.5l5 5" /><path d="M21 9.5l-5 5" /></>}
              </svg>
            </button>
          </>
        )}
      </figcaption>
    </figure>
  )
}
