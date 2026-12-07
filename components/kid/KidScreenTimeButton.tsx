'use client'

import HappyIcon from '@/components/kid/HappyIcon'
import { HAPPY } from '@/components/kid/HappyNewsBits'

// ── THE ONE BUTTON, AT THE TOP (7 December 2026) ────────────────────────────
//
// Justin: "a prominent use screen time timer button ... if a child asks they
// can readily have a request screen time button that is wired into time
// available ... or if no time, how to earn it or request debt time with
// parent ok, and the app reminds them they need to bring this back to
// positive. Super simple, prominent."
//
// Everything it leads to already existed: the ask page, the timer, the owed
// stars ledger. What was missing was the door. The My time card sits under
// the day's jobs, so a child who came for screen time scrolled to find it,
// and the stars they owed were only said on the jobs page.
//
// So this is one button and at most two short lines, the first thing on
// Today. It never locks: with nothing in the bank it still asks, says which
// job earns some, and says plainly that a yes is paid back with jobs.

export default function KidScreenTimeButton({
  minutesReady, live, owedStars, earnJob, grownUp, onUse, jobsHref,
}: {
  minutesReady: number
  /** A timer is running right now. */
  live: boolean
  /** Stars still owed for screen time already had. */
  owedStars: number
  /** The first job still to do today, and the minutes it earns. */
  earnJob: { title: string; minutes: number } | null
  grownUp: string
  onUse: () => void
  jobsHref: string
}) {
  const label = live ? 'Back to my timer' : minutesReady > 0 ? 'Use my screen time' : 'Ask for screen time'
  const sub = live
    ? 'Your timer is running'
    : minutesReady > 0
      ? `${minutesReady} min ready`
      : `No time ready yet. ${grownUp} decides`
  return (
    <section data-screen-time-button style={{ marginBottom: 16 }}>
      <button
        type="button"
        onClick={onUse}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
          padding: '14px 16px', background: HAPPY.butter, color: HAPPY.ink,
          border: `2px solid ${HAPPY.ink}`, borderRadius: 16, cursor: 'pointer',
          boxShadow: `0 5px 0 ${HAPPY.ink}`,
        }}
      >
        <span aria-hidden style={{
          width: 52, height: 52, borderRadius: '50%', flexShrink: 0, background: 'var(--white)',
          border: `2px solid ${HAPPY.ink}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <HappyIcon name="time" size={32} />
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', lineHeight: 1.15 }}>
            {label}
          </span>
          <span data-screen-time-sub style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.3, marginTop: 2 }}>
            {sub}
          </span>
        </span>
        <span aria-hidden style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)' }}>›</span>
      </button>

      {/* How to earn it, only while the bank is empty and a job is waiting. */}
      {!live && minutesReady === 0 && earnJob && (
        <a data-screen-time-earn href={jobsHref} style={{
          display: 'block', marginTop: 10, textDecoration: 'none',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: HAPPY.ink, lineHeight: 1.35,
        }}>
          Do {earnJob.title} to earn {earnJob.minutes} min ›
        </a>
      )}

      {/* Back to positive: the number, so a child can watch it go down. */}
      {owedStars > 0 && (
        <p data-screen-time-owed style={{
          margin: '10px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'var(--text-base)', color: 'var(--terracotta-dark)', lineHeight: 1.35,
        }}>
          {owedStars} {owedStars === 1 ? 'star' : 'stars'} to pay back for time you already had. Each job pays some back.
        </p>
      )}
    </section>
  )
}
