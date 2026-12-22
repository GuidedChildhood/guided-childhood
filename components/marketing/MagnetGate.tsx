'use client'

// The email gate on a lead magnet page. The page above it is free and
// public; this is where the free printable is handed over in exchange for
// an email. On submit it saves the lead onto the same list the starter
// quiz fills, emails the download, and reveals a download button right
// away so the parent never has to leave to get value. One calm box, in
// the warm system, no dashes in any copy.

import { useState } from 'react'
import Link from 'next/link'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Which post sent this visitor, read from the page's own address (11 November
// 2026, the free tasters). A Saturday post links to /free/<slug>?src=ig or
// with utm_* on it; this hands those on in the POST body so the claim is
// counted against the post. Only these five keys travel, and the server cleans
// each one to a slug (shared/utm.ts), so nothing about the person can ride
// along. The email itself only ever goes in the body, never in an address.
const ATTRIBUTION_KEYS = ['src', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const
function pageAttribution(): Record<string, string> {
  const out: Record<string, string> = {}
  try {
    const q = new URLSearchParams(window.location.search)
    for (const k of ATTRIBUTION_KEYS) {
      const v = q.get(k)
      if (v && v.length <= 60) out[k] = v
    }
  } catch { /* no window, no attribution */ }
  return out
}

export default function MagnetGate({
  slug, heading, sub, consentLabel,
}: {
  slug: string
  heading: string
  sub: string
  /** The words beside the optional box. A taster page names its five day series. */
  consentLabel?: string
}) {
  const [email, setEmail] = useState('')
  // Optional and unticked (PECR, 13 November 2026): the printable goes out
  // either way; only a tick enrols the address in the tips emails.
  const [tips, setTips] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')
  const [download, setDownload] = useState('')
  // The other prints of the same printable (Letter, ink saver, booklet), when it has them.
  const [files, setFiles] = useState<{ label: string; href: string }[]>([])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const clean = email.trim().toLowerCase()
    if (!EMAIL_RE.test(clean)) { setError('That email does not look right. Have another go.'); return }
    setError('')
    setState('sending')
    try {
      const res = await fetch('/api/magnet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean, slug, consent: tips, ...pageAttribution() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) { setError('Something went wrong. Try again in a moment.'); setState('idle'); return }
      setDownload(data.download || `/api/magnet/${slug}/pdf`)
      setFiles(Array.isArray(data.files) ? data.files : [])
      setState('done')
    } catch {
      setError('Something went wrong. Try again in a moment.')
      setState('idle')
    }
  }

  const box: React.CSSProperties = {
    background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)',
    borderRadius: 'var(--radius-card)', padding: '26px 24px', textAlign: 'center',
  }

  if (state === 'done') {
    return (
      <div style={box}>
        <div style={{ fontSize: 'var(--text-3xl)', lineHeight: 1, marginBottom: '10px' }}>🎁</div>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 8px' }}>
          Your printable is ready
        </p>
        <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.6, color: 'var(--ink-soft)', margin: '0 auto 18px', maxWidth: 380 }}>
          We have popped a copy in your inbox too, in case you want it later.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={download} target="_blank" rel="noopener noreferrer" className="btn btn-gold" style={{ padding: '13px 26px', fontSize: 'var(--text-md)' }}>
            Download the printable
          </a>
          <Link href="/starter-pack" className="btn" style={{ padding: '13px 26px', fontSize: 'var(--text-md)', border: '1.5px solid var(--border)' }}>
            See the free plan
          </Link>
        </div>
        {files.length > 0 && (
          <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '16px 0 0' }}>
            Also here:{' '}
            {files.map((f, i) => (
              <span key={f.href}>
                <a href={f.href} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', fontWeight: 700 }}>{f.label}</a>
                {i < files.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </p>
        )}
      </div>
    )
  }

  return (
    <div style={box}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 6px' }}>
        {heading}
      </p>
      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.6, color: 'var(--ink-soft)', margin: '0 auto 16px', maxWidth: 400 }}>
        {sub}
      </p>
      <form onSubmit={submit} style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', maxWidth: 440, margin: '0 auto' }}>
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          aria-label="Your email"
          style={{
            flex: '1 1 200px', minWidth: 0, padding: '13px 16px', fontSize: 'var(--text-md)',
            fontFamily: 'var(--font-body, inherit)', color: 'var(--ink)',
            background: '#fff', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', outline: 'none',
          }}
        />
        <button type="submit" disabled={state === 'sending'} className="btn btn-gold" style={{ padding: '13px 24px', fontSize: 'var(--text-md)', opacity: state === 'sending' ? 0.7 : 1 }}>
          {state === 'sending' ? 'Sending...' : 'Send it to me'}
        </button>
      </form>
      <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', justifyContent: 'center', maxWidth: 440, margin: '14px auto 0', textAlign: 'left', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={tips}
          onChange={(e) => setTips(e.target.checked)}
          style={{ width: 22, height: 22, flex: 'none', marginTop: 1, accentColor: 'var(--ink)' }}
        />
        <span style={{ fontSize: 'var(--text-base)', lineHeight: 1.5, color: 'var(--ink-soft)' }}>
          {consentLabel ?? 'Also send me five short notes, one a week: something researchers found, and what to say at home. Optional, and you can stop them any time.'}
        </span>
      </label>
      {error && (
        <p style={{ fontSize: 'var(--text-base)', color: 'var(--danger)', margin: '10px 0 0' }}>{error}</p>
      )}
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', margin: '12px 0 0' }}>
        Free, just your email. The printable comes either way.
      </p>
    </div>
  )
}
