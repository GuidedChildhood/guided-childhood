'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Face from '@/components/daily/CheckFace'
import { BAND_WORDS } from '@/lib/concerns/outcome'
import type { HowLink } from '@/lib/asks/how-did-it-go'

// The page behind the five faces in the day one email. The face tapped in the
// email is saved as the page opens in a real, visible browser, so for the
// parent it is one tap. They can change it. Then one next step, chosen by how
// it went: help tonight on a hard one, the app on a better one.

const H1: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 5.5vw, 2.1rem)', fontWeight: 900,
  letterSpacing: '-0.03em', lineHeight: 1.12, color: 'var(--ink)', margin: '0 0 12px',
}
const P: React.CSSProperties = { fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.55, margin: '0 0 20px' }

function reply(band: number, from: number | null): string {
  if (band <= 2) return 'A hard night. The first go often is, and it is worth trying the same words once more before you change anything.'
  if (from !== null && band > from) return `You said ${BAND_WORDS[from - 1].toLowerCase()} last time and ${BAND_WORDS[band - 1].toLowerCase()} now.`
  if (band === 5) return 'Keep what you did. Check again in a week to see if it holds.'
  return 'Saved. Tap again after the next one and you will see whether it moves.'
}

export default function HowDidItGo({ link, label, words, first }: { link: HowLink; label: string; words: string; first: number }) {
  const [band, setBand] = useState(first)
  const [saved, setSaved] = useState<{ band: number; from: number | null } | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState<string | null>(null)
  const sent = useRef(false)

  const save = useCallback(async (n: number) => {
    setBand(n); setBusy(true); setFailed(null)
    const res = await fetch('/api/how-did-it-go', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...link, band: n }),
    }).catch(() => null)
    const data = await res?.json().catch(() => null)
    setBusy(false)
    if (!res?.ok) { setFailed(data?.error ?? 'That did not save. Tap a face to try again.'); return }
    setSaved({ band: n, from: data?.from ?? null })
  }, [link])

  useEffect(() => {
    if (!first || sent.current) return
    // A mail scanner that runs the page is not the parent.
    if (navigator.webdriver) return
    const go = () => {
      if (sent.current || document.visibilityState !== 'visible') return
      sent.current = true
      void save(first)
    }
    const t = setTimeout(go, 600)
    document.addEventListener('visibilitychange', go)
    return () => { clearTimeout(t); document.removeEventListener('visibilitychange', go) }
  }, [first, save])

  const hard = !!saved && saved.band <= 2
  return (
    <>
      <h1 style={H1}>{label}. How did it go?</h1>
      <p style={P}>{saved ? 'Saved. Tap another face if that is not right.' : 'Tap the face that fits. There is no wrong answer.'}</p>
      <div role="group" aria-label="How did it go" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 4 }}>
        {BAND_WORDS.map((w, i) => (
          <button key={w} type="button" disabled={busy} aria-pressed={band === i + 1} aria-label={w} onClick={() => save(i + 1)}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, minHeight: 96, padding: '8px 0', background: 'none', border: 'none', cursor: 'pointer' }}>
            <Face band={i + 1} filled={band === i + 1} past={false} size={48} />
            <span aria-hidden style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', lineHeight: 1.15, textAlign: 'center', color: 'var(--ink)' }}>{w}</span>
          </button>
        ))}
      </div>
      {failed && <p role="alert" style={{ ...P, fontWeight: 700, margin: '16px 0 0' }}>{failed}</p>}
      {saved && (
        <div role="status" style={{ borderTop: '2px solid var(--ink)', marginTop: 24, paddingTop: 20 }}>
          <p style={P}>{reply(saved.band, saved.from)}</p>
          <a className="btn btn-gold" href={hard ? words : '/dashboard'}>{hard ? 'Get more words for this' : 'See day one next to today'}</a>
        </div>
      )}
    </>
  )
}
