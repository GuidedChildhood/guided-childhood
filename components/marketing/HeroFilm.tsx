'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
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
// - Three Planet Friends peek over the top of the window.
//
// THE COVER FIRST (Justin, 17 December 2026: the drawn thumbnail "did work",
// copy how it works). The window opens on the cover, the five Planet Friends
// and their ages from 4 to 16 (public/hero-film/how-it-works.jpg), as a
// priority image so it is also the hero's LCP. It holds for a beat, then the
// film plays from FILM_START: the first seconds of the film were the logo on
// near empty cream, so the film now starts on its first full line, "gets your
// child ready for social media by 16". The family photo intro that opened
// the window before is gone; the cover does its job.
const INTRO_MS = 1600
// ON A PHONE IT WAITS TO BE ASKED (31 December 2026). Justin: "I think the film
// on the phone is a bit over powering." It ran for over a minute on its own
// under the button, with pop ups over it, and filled the screen a parent
// scrolls to first. Stacked under the words it is now a short card that says
// what it is and how long, and it plays on a tap. Beside the words, on a wide
// screen, nothing has changed.
const STACKED = '(max-width: 960px)'
// 17 December 2026: that near empty opening is now cut from the film itself
// (videos/2026-12-15-hero-film/build11.sh), so the film plays from its first
// frame again and the cover still comes first.
const FILM_START = 0
const COVER_ALT = 'Explore Guided Childhood from 4 to 16: the five Planet Friends, one for each stage, with the ages each one covers'

// Start times follow the join in videos/2026-12-15-hero-film/build11.sh (the sixth cut re-finished
// the fifth as cards on cream, cut on a half second grid; the seventh adds the recap).
//
// THE FIFTH CUT (Justin, 16 December 2026): open on the check in that
// remembers what was tried, keep finding the next thing until the worry comes
// off the list, show the path a family walks each day, and end on how a child
// learns social media before 16. Every line names something on the screen
// under it at that moment.
// THE SEVENTH CUT (16 December 2026). Justin asked for Apple's own demo films
// as the reference. Two things came from them, as structure only: one or two
// words of each line carry the accent colour (`em`), and a three panel recap
// sits before the Passport (videos/2026-12-15-hero-film/build7.sh).
const CUES: { at: number; part: string; line: string; em?: string }[] = [
  // THE NINTH CUT (Justin, 16 December 2026): after the opening comes the
  // path, and every part is opened from its stop on the path. It ends on the
  // small passport from the passport page, opening a page a stage. The years
  // named under each page are the ones the passport page itself shows
  // (components/passport/PassportPicture.tsx: Reception, Year 3, 7, 10, 12).
  // Starts follow the join in videos/2026-12-15-hero-film/build9.sh.
  // The film opens on the real homepage in a hand, and the thumb presses its
  // button (Justin, 16 December 2026). Everything after it moved three seconds.
  // The first four and a half seconds (make-intro.mjs): the logo, what we do,
  // then the apps we have a guide for. Justin, 16 December 2026, after a reel
  // that opens that way: "the first second needs to be attention grabbing".
  // THE ELEVENTH CUT (17 December 2026): the film opens on the homepage as it
  // is now (PR 2055, PR 2060), the first line says each step (the one line
  // story in THE-STORY.md), and the logo alone on cream is cut from the film,
  // so every cue below moved a second earlier (build11.sh).
  { at: 0, part: 'Guided Childhood', line: 'Ready for each step, up to 16', em: 'each step' },
  { at: 2, part: 'Every app', line: 'A guide for each app they ask for', em: 'each app' },
  { at: 3.5, part: 'Start here', line: 'From first tablet to first phone', em: 'first phone' },
  { at: 6.5, part: 'The fight', line: 'Sound familiar?', em: 'familiar' },
  { at: 9, part: 'The way out', line: 'Here is how it works', em: 'how it works' },
  { at: 10.5, part: 'Every step', line: 'One path, ten minutes at a time', em: 'ten minutes' },
  { at: 13.5, part: 'Check in', line: 'We remember what you tried', em: 'remember' },
  { at: 17, part: 'Check in', line: 'Still hard? It stays on your list', em: 'stays on your list' },
  { at: 20, part: 'Fix it', line: 'DiGi finds the next thing to try', em: 'the next thing' },
  { at: 26, part: 'Fix it', line: 'The words to say tonight', em: 'words to say' },
  { at: 29.5, part: 'Fix it', line: 'Jobs done in real life', em: 'real life' },
  { at: 33, part: 'Fix it', line: 'Stars become screen time', em: 'screen time' },
  { at: 35.5, part: 'Sorted', line: 'Going great, and it comes off your list', em: 'comes off your list' },
  { at: 40, part: 'Learn', line: 'Lessons by age and key stage', em: 'age and key stage' },
  { at: 43.5, part: 'Learn', line: 'A quick check after each one', em: 'quick check' },
  { at: 46, part: 'The Passport', line: 'A page for every stage, by school year', em: 'by school year' },
  { at: 50, part: 'In short', line: 'One loop, all the way to 16', em: 'all the way to 16' },
  { at: 53, part: 'The Passport', line: 'The Passport, page by page', em: 'page by page' },
  { at: 54.1, part: 'The Passport', line: 'First steps, from Reception', em: 'Reception' },
  { at: 55.4, part: 'The Passport', line: 'Good habits, from Year 3', em: 'Year 3' },
  { at: 56.7, part: 'The Passport', line: 'Asking questions, from Year 7', em: 'Year 7' },
  { at: 58, part: 'The Passport', line: 'Making choices, from Year 10', em: 'Year 10' },
  { at: 59.3, part: 'The Passport', line: 'Ready at sixteen, from Year 12', em: 'Year 12' },
  // THE GOAL, in Justin's words: the law holds social media back until 16, so
  // on that day they have been taught and prepared. No cliff edge.
  { at: 60.6, part: 'The goal', line: 'Social media opens at 16. No cliff edge.', em: 'No cliff edge.' },
  // THE TENTH CUT (Justin, 16 December 2026): the ending is "more like a CTA,
  // check your child's stage". "Ready at 16" with a squiggle under it, four
  // glass notifications with the platforms' marks and a tick
  // (videos/2026-12-15-hero-film/make-fin.mjs), then the homepage's own
  // button. The ticks name what a family has done, never that a child is
  // safe. Once the film has ended the window is a link.
  { at: 62.9, part: 'By then', line: 'Secure settings done, taught what to watch out for', em: 'what to watch out for' },
  { at: 67.1, part: 'Start here', line: 'Check your child\u2019s stage', em: 'your child\u2019s stage' },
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
  { from: 27.4, to: 29.3, title: 'Your words for this week 💬', body: '“The hard bit is always the stopping, so let’s decide the stopping before we start.” Tap for what to say if they push back.' },
  { from: 31.5, to: 32.9, title: 'Ava is waiting for your yes', body: 'One job ticked today. One tap and the star lands.' },
]

// WHAT DIGI CHECKS (Justin, 15 December 2026: glass pop ups "saying checking
// the science, peer review data, checking parent feedback loop, AI with child
// philosophy guard rails, not the Wild West"). While the film shows DiGi
// thinking, these stack up over it. Each line is one DiGi itself shows while
// it thinks (components/digi/ThinkingReassurance.tsx), where every line was
// checked against what the code does. Reword there first, then here.
const CHECKS_FROM = 23.5
const CHECKS_TO = 25.9
const CHECKS: { at: number; line: string }[] = [
  { at: 23.7, line: 'Checking our reviewed research first' },
  { at: 24.2, line: 'Your own family history' },
  { at: 24.7, line: 'Never a flat yes or no' },
  { at: 25.2, line: 'Every answer is checked afterwards' },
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
  const [note, setNote] = useState(-1)
  const [intro, setIntro] = useState(true)
  const [now, setNow] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return }
    if (window.matchMedia(STACKED).matches) return
    const v = ref.current
    const el = box.current
    if (!v || !el) return
    // Once, and only when a good part of it can be seen: on a phone the film
    // sits under the headline, and a film that plays once must not play unseen.
    // A third rather than most since 17 December 2026: on a small phone the
    // square sits half under the fold, and at 60 per cent it never started.
    let begun = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(entries => {
      if (begun || !entries[0]?.isIntersecting) return
      begun = true
      // The photo holds for a beat, then the film takes over.
      timer = setTimeout(() => {
        try { v.currentTime = FILM_START } catch { /* not seekable yet: it plays from the start */ }
        setIntro(false)
        v.play().catch(() => { /* the cover stays */ })
      }, INTRO_MS)
      io.disconnect()
    }, { threshold: 0.35 })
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
    setStarted(true)
    setIntro(false)
    if (ended) { v.currentTime = FILM_START; setEnded(false); v.play().catch(() => {}); return }
    if (v.paused) { if (v.currentTime < FILM_START) v.currentTime = FILM_START; v.play().catch(() => {}) }
    else v.pause()
  }

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = sound
    setSound(!sound)
  }

  const shown: { part: string; line: string; em?: string } = still ? CUES[9] : intro ? CUES[0] : CUES[cue]
  const emAt = shown.em ? shown.line.indexOf(shown.em) : -1
  const playLabel = ended ? 'Play the film again' : playing ? 'Pause the film' : 'Play the film'

  return (
    <figure ref={box} data-hero-film data-started={started} className="hero-film" style={{ margin: 0, minWidth: 0 }}>
      {!still && NOTES.map((n, i) => (
        <div key={n.title} className="hero-note" data-on={note === i && !ended} aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" width={36} height={36} style={{ borderRadius: 9, flexShrink: 0 }} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              <span>Guided Childhood</span><span style={{ textTransform: 'none', letterSpacing: 0 }}>now</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.25, color: 'var(--ink)', marginTop: 1 }}>{n.title}</div>
            <div style={{ fontSize: 'var(--text-sm)', lineHeight: 1.35, color: 'var(--ink-soft)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{n.body}</div>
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
      {/* data-cut marks the stretch where the film is running. Its close ups
          were filmed with the app's own header running off the top, so while
          it plays a short cream fade sits along the top edge: the window's
          edge reads as a frame and no line of text is sliced by it. The cover
          and the reduced motion still are whole pictures and get no fade. */}
      <div className="hero-film-stage" data-cut={!still && !intro && !ended} style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, background: 'var(--cream)', overflow: 'hidden' }}>
        {still ? (
          <Image src="/hero-film/how-it-works.jpg" alt={COVER_ALT} width={900} height={900} sizes="(max-width: 960px) 90vw, 440px" priority style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        ) : (
          <video
            ref={ref}
            muted
            playsInline
            preload="none"
            poster="/hero-film/how-it-works.jpg"
            width={900}
            height={900}
            onTimeUpdate={onTime}
            onPlay={() => { setPlaying(true); setEnded(false) }}
            onPause={() => setPlaying(false)}
            onEnded={() => { setPlaying(false); setEnded(true) }}
            aria-label="The app in use: the nightly screen fight, the words to say tonight, jobs ticked off for stars, the timer you start together, the check in until it is sorted, a lesson mapped to the framework schools use, the Passport, and a button to check your child's stage"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          >
            <source src="/hero-film/how-it-works.webm" type="video/webm" />
            <source src="/hero-film/how-it-works.mp4" type="video/mp4" />
          </video>
        )}
        {ended && (
          // The film stops on its own button, so the whole window is that button.
          <Link href="/starter-pack" data-track="home-film-cta" aria-label="Check your child's stage" style={{ position: 'absolute', inset: 0, zIndex: 2 }} />
        )}
        {!still && !started && (
          // The whole cover is the button, on a phone only (globals.css).
          <button type="button" className="hero-film-tap" onClick={togglePlay} data-track="home-film-play" aria-label="Watch how it works, about a minute" />
        )}
        {!still && (
          <div className="hero-intro" data-on={intro} aria-hidden={!intro}>
            <Image src="/hero-film/how-it-works.jpg" alt={COVER_ALT} width={900} height={900} sizes="(max-width: 960px) 90vw, 440px" priority style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
      </div>

      {!still && !started && (
        <button type="button" className="hero-film-ask" onClick={togglePlay} data-track="home-film-play">
          <span aria-hidden className="hero-film-ask-dot">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg>
          </span>
          <span style={{ minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--ink)' }}>Watch how it works</span>
            <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2 }}>About a minute. Real app screens.</span>
          </span>
        </button>
      )}
      <figcaption className="hero-film-cap" style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
        background: 'var(--white)', borderTop: '1px solid var(--border)',
      }}>
        <div aria-live="off" style={{ flex: '1 1 auto', minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--stage-1-text)', marginBottom: 2 }}>
            {shown.part}
          </div>
          <div data-hero-line style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--ink)' }}>
            {emAt < 0 || !shown.em ? shown.line : <>{shown.line.slice(0, emAt)}<span style={{ color: 'var(--stage-1-text)' }}>{shown.em}</span>{shown.line.slice(emAt + shown.em.length)}</>}
          </div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 3 }}>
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
            <button type="button" data-hero-sound onClick={toggleSound} aria-pressed={sound} aria-label={sound ? 'Turn the music off' : 'Turn the music on'} style={{ ...ROUND, background: sound ? 'var(--terracotta)' : 'var(--white)' }}>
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
