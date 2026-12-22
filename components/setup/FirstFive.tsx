'use client'

import { useState } from 'react'
import Link from 'next/link'
import Face from '@/components/daily/CheckFace'
import { BANDS } from '@/components/daily/ConcernCheckIn'

// Tonight's words, one tap, then the offer. Why, and which rule it leaves
// alone, is in lib/setup/first-five.ts.
//
// One thing on the screen at a time, with one button. A phone shows the whole
// of each beat without a scroll, which is the lesson of question two's lost
// button on the stage check (19 December 2026).

type Beat = 'words' | 'ask' | 'saved'

const EYEBROW: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 8px',
}
const H1: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 5.5vw, 2.1rem)', fontWeight: 900,
  letterSpacing: '-0.03em', lineHeight: 1.12, color: 'var(--ink)', margin: '0 0 14px',
}
const BUTTON: React.CSSProperties = {
  width: '100%', minHeight: 56, padding: '15px 20px', border: 'none', cursor: 'pointer',
  borderRadius: 'var(--radius-btn)', background: 'var(--terracotta)', color: 'var(--ink)',
  boxShadow: '0 5px 0 var(--terracotta-dark)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
}

export default function FirstFive({ concern, childName, words, start = 'words' }: {
  concern: { id: string; label: string }
  childName: string | null
  /** Null when no script answers this worry: the words beat is skipped rather than filled with a near miss. */
  words: { sayThis: string } | null
  /** Fixture only, so each beat can be looked at. */
  start?: Beat
}) {
  const [beat, setBeat] = useState<Beat>(start === 'words' && !words ? 'ask' : start)
  const [band, setBand] = useState(0)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  async function tap(n: number) {
    if (busy) return
    setBand(n); setBusy(true); setFailed(false)
    const res = await fetch('/api/daily/concern-check', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ concernId: concern.id, score: BANDS[n - 1].score }),
    }).catch(() => null)
    if (!res?.ok) { setBusy(false); setBand(0); setFailed(true); return }
    // The list counts as seen, so tomorrow opens on the check in and not on
    // the day one tracker screen. Best effort: the score is already saved.
    await fetch('/api/checkin/confirm', { method: 'POST' }).catch(() => null)
    setBusy(false)
    setBeat('saved')
  }

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '24px 20px 40px' }}>
      {beat === 'words' && words && (
        <>
          <p style={EYEBROW}>Start here, for tonight</p>
          <h1 style={H1}>{concern.label}: what to say</h1>
          <div style={{ background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '18px', marginBottom: 14 }}>
            <p style={{ ...EYEBROW, color: 'var(--ink-soft)' }}>Say this</p>
            <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)', lineHeight: 1.55, color: 'var(--ink)' }}>
              &ldquo;{words.sayThis}&rdquo;
            </p>
          </div>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 18px' }}>
            Read it once now, then say it your own way tonight.
          </p>
          <button type="button" style={BUTTON} onClick={() => { setBeat('ask'); window.scrollTo({ top: 0 }) }}>
            Next, one quick question
          </button>
        </>
      )}

      {beat === 'ask' && (
        <>
          <p style={EYEBROW}>One tap</p>
          <h1 style={H1}>{concern.label}. How has it been{childName ? ` with ${childName}` : ''} this week?</h1>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 20px' }}>
            No right answer. This is your starting point, and every later day is measured against it.
          </p>
          <div role="group" aria-label="How has it been this week" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 4 }}>
            {BANDS.map((b, i) => (
              <button
                key={b.score} type="button" onClick={() => tap(i + 1)} disabled={busy} aria-label={b.label}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, minHeight: 96, padding: '8px 0',
                  background: 'none', border: 'none', cursor: 'pointer', opacity: busy && band !== i + 1 ? 0.5 : 1,
                }}
              >
                <Face band={i + 1} filled={band === i + 1} past={false} size={48} />
                <span aria-hidden style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', lineHeight: 1.15, textAlign: 'center', color: 'var(--ink)' }}>
                  {b.label}
                </span>
              </button>
            ))}
          </div>
          {failed && (
            <p role="alert" style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 700, lineHeight: 1.5, margin: '16px 0 0' }}>
              That did not save. Tap a face to try again.
            </p>
          )}
          <p style={{ textAlign: 'center', margin: '26px 0 0' }}>
            <Link href="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontSize: 'var(--text-base)', color: 'var(--ink-soft)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Not now, just look around
            </Link>
          </p>
        </>
      )}

      {beat === 'saved' && (
        <>
          <p style={EYEBROW}>Saved</p>
          <h1 style={H1}>That is your day one.</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '16px 18px', marginBottom: 16 }}>
            <Face band={band || 2} filled past={false} size={52} />
            <div>
              <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.3 }}>{BANDS[(band || 2) - 1].label}</p>
              <p style={{ margin: '2px 0 0', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>{concern.label}</p>
            </div>
          </div>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 18px' }}>
            Tap how it goes each day, and you will see day one next to where you are now before you pay anything.
          </p>
          {/* A full page load on purpose: the middleware decides whether the
              choice is still owed, and it reads the stamp this tap just made. */}
          <a href="/dashboard/choose?from=/dashboard/evening" style={{ ...BUTTON, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', boxSizing: 'border-box' }}>
            Choose how to carry on
          </a>
        </>
      )}
    </div>
  )
}
