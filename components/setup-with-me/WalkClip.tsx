'use client'

import { useEffect, useRef } from 'react'

import { WALK_CLIP } from '@/lib/setup-with-me/clips'

import css from './DigiWalk.module.css'

// A SHORT SILENT CLIP OF THE REAL WALK (7 December 2026).
//
// Justin: "can you use animations of actually doing it on the app". So the
// door into the walk shows the walk: a step read and ticked, the next one
// checked with a photo, DiGi saying it looks right. Every frame is the real
// screen with the made up family (scripts/walk-clips.mjs records them from
// /dev/setup-walk), and the line under it says so.
//
// It costs a page nothing until it is looked at: the still is a small image,
// the film is fetched and played only once the clip is on screen, and it
// stops when it scrolls away. A parent who has asked for less motion gets the
// still and the controls to play it themselves.
export default function WalkClip({ walkKey, name }: { walkKey: string; name: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.controls = true; return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.5 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <figure className={css.clip}>
      <video
        ref={ref} muted loop playsInline preload="none"
        poster={`/walk-clips/${walkKey}.webp`} width={WALK_CLIP.width} height={WALK_CLIP.height}
        aria-label={`A silent clip of the ${name} walk in the app: one step is ticked, the next is checked with a photo.`}
      >
        <source src={`/walk-clips/${walkKey}.mp4`} type="video/mp4" />
      </video>
      <figcaption>The real walk in the app. The family is made up.</figcaption>
    </figure>
  )
}
