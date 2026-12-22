'use client'

import { useState } from 'react'
import Link from 'next/link'
import Face from '@/components/daily/CheckFace'
import { BANDS } from '@/components/daily/ConcernCheckIn'

// Two moments, one component. DAY ONE is only given: the words for the first
// worry and what to say when the child pushes back. THE FIRST CHECK IN comes
// once they have had an evening to try it: one tap, then the offer. Why, and
// which rule it leaves alone, is in lib/setup/first-five.ts.
//
// Until 22 December 2026 the tap came straight after the words. Justin: "I'm a
// little worried that check in asks things as they jump in, as this does not
// entice sign ups with value."
//
// One thing on the screen at a time, with one button.

type Beat = 'words' | 'ask' | 'saved'

const H1: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 5.5vw, 2.1rem)', fontWeight: 900,
  letterSpacing: '-0.03em', lineHeight: 1.12, color: 'var(--ink)', margin: '0 0 14px',
}
const BUTTON: React.CSSProperties = {
  width: '100%', minHeight: 56, padding: '15px 20px', border: 'none', cursor: 'pointer',
  borderRadius: 'var(--radius-btn)', background: 'var(--terracotta)', color: 'var(--ink)',
  boxShadow: '0 5px 0 var(--terracotta-dark)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
}

export default function FirstFive({ concern, childName, words, script = null, digiHref = null, start = 'words' }: {
  concern: { id: string; label: string }
  childName: string | null
  /** Null when no script answers this worry: the words beat is skipped rather than filled with a near miss. */
  words: { sayThis: string; pushBack: string | null } | null
  /** The script those words come from, so the check in can ask about it. */
  script?: { sortOrder: number; childId: string | null } | null
  /** For a worry in their own words that no script answers: DiGi, with the question already written. */
  digiHref?: string | null
  /** Fixture only, so each beat can be looked at. */
  start?: Beat
}) {
  const [beat, setBeat] = useState<Beat>(start === 'words' && !words && !digiHref ? 'ask' : start)
  const [band, setBand] = useState(0)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  // The words count as read, which puts the check in on the path for this
  // evening (lib/pathway/daily-tasks.ts). Best effort: a failed stamp shows
  // these words once more, and never holds a parent on the page.
  async function tryIt(to = '/dashboard/evening') {
    if (busy) return
    setBusy(true)
    await Promise.all([
      fetch('/api/checkin/confirm', { method: 'POST' }).catch(() => null),
      // These words count as opened, so they stay with the worry at every check
      // in until it is sorted (lib/checkin/script-in-play.ts).
      script ? fetch('/api/completions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sort_order: script.sortOrder, child_id: script.childId }),
      }).catch(() => null) : null,
    ])
    window.location.assign(to)
  }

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
          <h1 style={H1}>{concern.label}: say this tonight</h1>
          <div style={{ background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '18px', marginBottom: 20 }}>
            <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)', lineHeight: 1.55, color: 'var(--ink)' }}>
              &ldquo;{words.sayThis}&rdquo;
            </p>
          </div>
          {words.pushBack && (
            <>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 8px' }}>
                If {childName ?? 'they'} push{childName ? 'es' : ''} back
              </h2>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.6, margin: '0 0 22px', whiteSpace: 'pre-line' }}>{words.pushBack}</p>
            </>
          )}
          <button type="button" style={{ ...BUTTON, opacity: busy ? 0.6 : 1 }} disabled={busy} onClick={() => tryIt()}>
            I will try it tonight
          </button>
        </>
      )}

      {beat === 'words' && !words && digiHref && (
        <>
          <h1 style={H1}>{concern.label}: get the words for tonight</h1>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.55, margin: '0 0 22px' }}>
            This one is yours, so DiGi writes the words for {childName ?? 'your child'}. Your question is ready to send.
          </p>
          <button type="button" style={{ ...BUTTON, opacity: busy ? 0.6 : 1 }} disabled={busy} onClick={() => tryIt(digiHref)}>
            Get my words
          </button>
          <p style={{ textAlign: 'center', margin: '18px 0 0' }}>
            {/* No stamp: they have not had any words, so this waits for them. */}
            <Link href="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontSize: 'var(--text-base)', color: 'var(--ink-soft)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Not now, take me to my path
            </Link>
          </p>
        </>
      )}

      {beat === 'ask' && (
        <>
          <h1 style={H1}>{concern.label}. How did it go{childName ? ` with ${childName}` : ''}?</h1>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 20px' }}>
            One tap. Not tried the words yet? Say how it is now, and we start from there.
          </p>
          <div role="group" aria-label="How did it go" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 4 }}>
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
              Not now, take me to my path
            </Link>
          </p>
        </>
      )}

      {beat === 'saved' && (
        <>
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
          <a href="/dashboard/choose?from=/dashboard" style={{ ...BUTTON, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', boxSizing: 'border-box' }}>
            Choose how to carry on
          </a>
        </>
      )}
    </div>
  )
}
