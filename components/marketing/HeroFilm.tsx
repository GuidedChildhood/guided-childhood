'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import HeroPhoto from '@/components/marketing/HeroPhoto'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'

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
// - The film is a neat rounded window beside the headline (fourth pass: "it
//   takes up too much screen with the video"), about 440 wide at most.
// - It plays ONCE, when it comes into view, and stops on the Passport. A film
//   that loops beside a headline keeps pulling the eye off the button. The
//   round button plays it again.
// - The captions are drawn here, in step with the film, not baked into it, so
//   they are real text at any size and a screen reader can read them.
// - A browser will only start a film by itself with the sound off, so it
//   starts muted and the second button turns the music on.
// - A visitor who has asked their device for less motion gets the still.

// THE WARMTH (Justin, 15 December 2026, asking whether the first homepage was
// better than the film). The film explains the product but shows hands and
// screens, no faces. So two things from the old hero came back:
// - The film opens on the family photo for a beat before the app screens
//   start, so the first thing a parent sees is what all of this is for.
// - Three Planet Friends peek over the top of the window.
const INTRO_MS = 1900
const INTRO = { part: 'The goal', line: 'More of this, less of the fight' }

// Start times follow the join in videos/2026-12-15-hero-film/build4.sh.
const CUES: { at: number; part: string; line: string }[] = [
  { at: 0, part: 'The problem', line: 'Tell DiGi what is hard' },
  { at: 5.1, part: 'The fix', line: 'The words to say tonight' },
  { at: 9.0, part: 'The fix', line: 'Settings, step by step' },
  { at: 11.95, part: 'The fix', line: 'Jobs done in real life' },
  { at: 16.65, part: 'The fix', line: 'Stars become screen time' },
  { at: 18.2, part: 'The fix', line: 'A timer you start together' },
  { at: 22.3, part: 'The system', line: 'A check in until it is sorted' },
  { at: 26.8, part: 'The system', line: 'A real lesson for their age' },
  { at: 28.0, part: 'The system', line: 'Mapped to the framework schools use' },
  { at: 31.7, part: 'The system', line: 'A Passport they earn' },
]

// THE NOTIFICATIONS (Justin, 15 December 2026, after the banners that pop over
// the film on the page he admires: "I like the notification pop ups so we
// could utilise this effect"). Each one is a push the app really sends, in
// its real words, with the example family's names, shown while the film is on
// the thing that causes it:
//   words: app/api/cron/script-week/route.ts
//   jobs:  app/api/cron/job-reminders/route.ts
//   done:  lib/kid/day-store.ts
// Change the wording there and it must change here.
const NOTES: { from: number; to: number; title: string; body: string }[] = [
  { from: 5.5, to: 8.7, title: 'Your words for this week 💬', body: '“The hard bit is always the stopping, so let’s decide the stopping before we start.” Tap for what to say if they push back.' },
  { from: 14.6, to: 17.6, title: 'Ava is waiting for your yes', body: 'One job ticked today. One tap and the star lands.' },
  { from: 23.0, to: 26.0, title: 'Ava finished all five today 🌟', body: 'Your jobs, A lesson, Ten minutes reading, Homework done, Move about.' }, // design-ok: the real push title, emoji and all (lib/kid/day-store.ts)
]

// WHAT DIGI CHECKS (Justin, 15 December 2026: glass pop ups "saying checking
// the science, peer review data, checking parent feedback loop, AI with child
// philosophy guard rails, not the Wild West"). While the film shows DiGi
// thinking, these stack up over it. Each line is one DiGi itself shows while
// it thinks (components/digi/ThinkingReassurance.tsx), where every line was
// checked against what the code does. Reword there first, then here.
const CHECKS_FROM = 2.5
const CHECKS_TO = 5.3
const CHECKS: { at: number; line: string }[] = [
  { at: 2.5, line: 'Checking our reviewed research first' },
  { at: 3.1, line: 'What worked for other families' },
  { at: 3.7, line: 'Never a flat yes or no' },
  { at: 4.3, line: 'Every answer is checked afterwards' },
]

const ROUND: React.CSSProperties = {
  width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
  border: '1.5px solid var(--ink)', background: 'var(--white)', color: 'var(--ink)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0,
}

export default function HeroFilm({ photo, photoAlt }: { photo: string; photoAlt: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const box = useRef<HTMLElement>(null)
  const [still, setStill] = useState(false)
  const [sound, setSound] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [cue, setCue] = useState(0)
  const [note, setNote] = useState(-1)
  const [intro, setIntro] = useState(true)
  const [now, setNow] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return }
    const v = ref.current
    const el = box.current
    if (!v || !el) return
    // Once, and only when most of it can be seen: on a phone the film sits
    // under the headline, and a film that plays once must not play unseen.
    let started = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(entries => {
      if (started || !entries[0]?.isIntersecting) return
      started = true
      // The photo holds for a beat, then the film takes over.
      timer = setTimeout(() => { setIntro(false); v.play().catch(() => { /* the poster stays */ }) }, INTRO_MS)
      io.disconnect()
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); if (timer) clearTimeout(timer) }
  }, [])

  const onTime = () => {
    const t = ref.current?.currentTime ?? 0
    let i = 0
    for (let k = 0; k < CUES.length; k++) if (t >= CUES[k].at) i = k
    setCue(i)
    setNow(t)
    setNote(NOTES.findIndex(n => t >= n.from && t < n.to))
  }

  const togglePlay = () => {
    const v = ref.current
    if (!v) return
    setIntro(false)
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

  const shown = still ? CUES[1] : intro ? INTRO : CUES[cue]
  const playLabel = ended ? 'Play the film again' : playing ? 'Pause the film' : 'Play the film'

  return (
    <figure ref={box} data-hero-film className="hero-film" style={{ margin: 0, minWidth: 0 }}>
      {!still && NOTES.map((n, i) => (
        <div key={n.title} className="hero-note" data-on={note === i && !ended} aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" width={36} height={36} style={{ borderRadius: 9, flexShrink: 0 }} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              <span>Guided Childhood</span><span style={{ textTransform: 'none', letterSpacing: 0 }}>now</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14.5, lineHeight: 1.25, color: 'var(--ink)', marginTop: 1 }}>{n.title}</div>
            <div style={{ fontSize: 13, lineHeight: 1.35, color: 'var(--ink-soft)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{n.body}</div>
          </div>
        </div>
      ))}
      {!still && (
        <div className="hero-checks" aria-hidden>
          {CHECKS.map(c => (
            <div key={c.line} className="hero-check" data-on={!ended && !intro && now >= c.at && now < CHECKS_TO && now >= CHECKS_FROM}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              {c.line}
            </div>
          ))}
        </div>
      )}
      <div className="hero-friends" aria-hidden>
        {STAGE_CHARACTERS.slice(0, 3).map((c, i) => (
          <Image key={c.key} src={c.cutout} alt="" width={512} height={512} sizes="64px" style={{ width: 62, height: 62, objectFit: 'contain', marginLeft: i ? -12 : 0, transform: `rotate(${[-7, 3, 9][i]}deg)` }} />
        ))}
      </div>
      <div className="hero-film-card">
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
            aria-label="The app in use: the same fight every day, the words to say tonight, jobs ticked off for stars, the timer you start together, the check in until it is sorted, a lesson mapped to the framework schools use, and the Passport"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          >
            <source src="/hero-film/how-it-works.webm" type="video/webm" />
            <source src="/hero-film/how-it-works.mp4" type="video/mp4" />
          </video>
        )}
        {!still && (
          <div className="hero-intro" data-on={intro} aria-hidden={!intro}>
            <HeroPhoto src={photo} alt={photoAlt} sizes="(max-width: 960px) 90vw, 470px" priority />
          </div>
        )}
      </div>

      <figcaption style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
        background: 'var(--white)', borderTop: '1px solid var(--border)',
      }}>
        <div aria-live="off" style={{ flex: '1 1 auto', minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: 2 }}>
            {shown.part}
          </div>
          <div data-hero-line style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--ink)' }}>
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
      </div>
    </figure>
  )
}
