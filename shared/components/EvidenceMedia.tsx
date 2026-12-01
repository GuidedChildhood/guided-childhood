'use client'

// THE REAL EVIDENCE ON A SCENARIO POST (30 November 2026).
//
// The deepfakes lesson asked a class "real or made?" about a clip, a photo and
// a voice note it never showed them: three emoji stood in. This is the made up
// thing itself. Two rules hold it:
//
//   1. Every item is of an invented person, made for this lesson, and says so
//      on its face. A badge in the corner, always, because a still lifted off
//      the wall must not travel as if it were real.
//   2. The class looks before it is told. The giveaways stay hidden until the
//      teacher presses Show the giveaways, then land one by one.

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import type { ScenarioSlide } from '../lesson-slides'

type Media = NonNullable<ScenarioSlide['media']>

function reduced(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function EvidenceMedia({ media, projector }: { media: Media; projector?: boolean }) {
  const [open, setOpen] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!open || !listRef.current || reduced()) return
    const items = listRef.current.querySelectorAll('li')
    const tl = gsap.timeline()
    tl.fromTo(items, { opacity: 0, y: 12, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.4, ease: 'power2.out' })
    return () => { tl.kill() }
  }, [open])

  const tells = media.tells ?? []

  return (
    <div className="gc-evidence" data-evidence={media.kind}>
      <div className="gc-evidence-frame">
        {media.kind === 'image' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.src} alt={media.alt} className="gc-evidence-media" />
        )}
        {media.kind === 'video' && (
          <video src={media.src} className="gc-evidence-media" controls playsInline preload="metadata" aria-label={media.alt} />
        )}
        {media.kind === 'audio' && (
          <div className="gc-evidence-voice">
            <span aria-hidden className="gc-evidence-wave">
              {[40, 70, 55, 90, 35, 75, 60, 95, 45, 80, 50, 65, 30, 85, 55].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
            </span>
            <audio src={media.src} controls preload="metadata" aria-label={media.alt} />
          </div>
        )}
        <span className="gc-evidence-badge">Made for this lesson</span>
      </div>

      {tells.length > 0 && (
        <div className="gc-evidence-tells">
          {!open ? (
            <button type="button" className="gc-evidence-btn" onClick={() => setOpen(true)}>
              🔍 Show the giveaways
            </button>
          ) : (
            <ul ref={listRef} aria-live="polite">
              {tells.map(t => <li key={t}>{t}</li>)}
            </ul>
          )}
        </div>
      )}

      <style>{`
        .gc-evidence { margin: 4px 0 12px; }
        /* Beside the post's text on a wall: a fixed column, because the row
           sizes the picture's column from its content and a 100% wide picture
           has no content width of its own. */
        .gc-postpic .gc-evidence { width: clamp(260px, 28vw, 440px); margin: 0; }
        .gc-postpic .gc-evidence-media { max-height: 44vh; }
        .gc-evidence-frame { position: relative; border-radius: var(--radius-tile); overflow: hidden; background: var(--ink); }
        .gc-evidence-media { display: block; width: 100%; max-height: ${projector ? '52vh' : '420px'}; object-fit: contain; background: var(--ink); }
        .gc-evidence-voice { display: flex; flex-direction: ${projector ? 'row' : 'column'}; justify-content: center; align-items: center; gap: ${projector ? '18px' : '10px'}; padding: ${projector ? '40px 20px 16px' : '18px 14px'}; background: var(--stage-2); }
        .gc-evidence-wave { display: flex; align-items: center; gap: 5px; height: ${projector ? '44px' : '36px'}; flex-shrink: 0; }
        .gc-evidence-wave i { display: block; width: ${projector ? '8px' : '5px'}; border-radius: 4px; background: var(--ink); }
        .gc-evidence-voice audio { width: 100%; max-width: 420px; }
        .gc-evidence-badge {
          position: absolute; top: 8px; right: 8px; padding: 4px 10px; border-radius: var(--radius-pill);
          background: var(--butter); color: var(--ink); font-family: var(--font-mono); font-weight: 700;
          font-size: ${projector ? '14px' : '11px'}; letter-spacing: 0.08em; text-transform: uppercase;
        }
        .gc-evidence-tells { margin-top: 10px; text-align: center; }
        .gc-evidence-btn {
          font-family: var(--font-display); font-weight: 800; font-size: ${projector ? '1.15rem' : 'var(--text-sm)'};
          color: var(--ink); background: var(--white); border: 1.5px solid var(--ink); border-radius: 16px;
          box-shadow: 0 4px 0 var(--ink); padding: ${projector ? '10px 22px' : '8px 16px'}; cursor: pointer; min-height: 44px;
        }
        .gc-evidence-btn:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--ink); }
        .gc-evidence-btn:focus-visible { outline: 3px solid var(--terracotta); outline-offset: 3px; }
        .gc-evidence-tells ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .gc-evidence-tells li {
          font-family: var(--font-body); font-weight: 700; font-size: ${projector ? '1.1rem' : 'var(--text-sm)'};
          color: var(--ink); background: var(--butter-lt); border: 1.5px solid var(--butter); border-radius: var(--radius-pill);
          padding: 6px 14px;
        }
      `}</style>
    </div>
  )
}
