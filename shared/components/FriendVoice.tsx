'use client'

// THE FRIEND SPEAKS (30 November 2026). One recorded line on a slide, played
// on a tap, never on its own: a teacher decides when a room hears a voice.
// The transcript sits under the button so nobody depends on hearing it.

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export default function FriendVoice({ voice, projector }: {
  voice: { src: string; who?: string; transcript: string }
  projector?: boolean
}) {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const who = voice.who ?? 'Orbit'
  // On a wall the button is pinned to the screen, and the slide it belongs to
  // glides in on a transform, which would carry a fixed child with it. So it
  // renders into the body there, once mounted.
  const [host, setHost] = useState<HTMLElement | null>(null)
  useEffect(() => { if (projector) setHost(document.body) }, [projector])

  // A new slide unmounts this, and the voice must stop with it.
  useEffect(() => () => { ref.current?.pause() }, [])

  const ui = (
    <div className="gc-voice">
      <audio ref={ref} src={voice.src} preload="none" onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      <button
        type="button"
        aria-pressed={playing}
        onClick={() => {
          const a = ref.current
          if (!a) return
          if (playing) { a.pause(); a.currentTime = 0 } else { void a.play() }
        }}
      >
        {playing ? `■ Stop ${who}` : `🔊 Hear ${who}`}
      </button>
      <span className="gc-sr">{voice.transcript}</span>
      <style>{`
        /* On a wall the slide already fills the screen (the three checks reach the
           edge), so the button pins in the top bar beside the star rather than below
           the fold. On a phone it sits under the slide. */
        .gc-voice { display: flex; justify-content: center; ${projector ? 'position: fixed; right: 116px; top: 22px; z-index: 1000;' : 'margin-top: 12px;'} }
        .gc-voice button {
          font-family: var(--font-display); font-weight: 800; font-size: ${projector ? '1.1rem' : 'var(--text-sm)'};
          color: var(--ink); background: var(--white); border: 1.5px solid var(--ink); border-radius: 16px;
          box-shadow: 0 4px 0 var(--ink); padding: ${projector ? '10px 22px' : '7px 16px'}; cursor: pointer; min-height: 44px;
        }
        .gc-voice button:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--ink); }
        .gc-voice button:focus-visible { outline: 3px solid var(--terracotta); outline-offset: 3px; }
        .gc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
      `}</style>
    </div>
  )
  if (projector) return host ? createPortal(ui, host) : null
  return ui
}
