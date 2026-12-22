'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { enablePush, isApplePhoneOrTablet, pushSupport } from '@/lib/push/enable'
import { getDeviceId } from '@/lib/push/device-id'

// ONE QUESTION, STRAIGHT AFTER THE PLAN CHOICE (22 December 2026).
//
// The day one score is only worth something if there is a day two, and nothing
// in the first minutes asked for the alert that brings a parent back to give
// it: the card sat low on Home and the install banner waited for a second
// visit. So it is asked once, here, when they have just seen what it is for
// and the payment question is already behind them.
//
// An iPhone cannot show alerts until the app is on the home screen, so there
// the two steps come first and nothing pretends otherwise.

type View = 'checking' | 'ask' | 'iphone' | 'on' | 'no'

const H1: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 5.5vw, 2.1rem)', fontWeight: 900,
  letterSpacing: '-0.03em', lineHeight: 1.12, color: 'var(--ink)', margin: '0 0 12px',
}
const TEXT: React.CSSProperties = { fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 22px' }
const BUTTON: React.CSSProperties = {
  width: '100%', minHeight: 56, padding: '15px 20px', border: 'none', cursor: 'pointer', boxSizing: 'border-box',
  display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none',
  borderRadius: 'var(--radius-btn)', background: 'var(--terracotta)', color: 'var(--ink)',
  boxShadow: '0 5px 0 var(--terracotta-dark)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
}
const QUIET: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, marginTop: 16,
  fontSize: 'var(--text-base)', color: 'var(--ink-soft)', textDecoration: 'underline', textUnderlineOffset: '3px',
}

export default function EveningAsk({ userId, start }: { userId: string; /** Fixture only. */ start?: View }) {
  const [view, setView] = useState<View>(start ?? 'checking')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (start) return
    const s = pushSupport()
    if (s.ok) setView(Notification.permission === 'granted' ? 'on' : 'ask')
    else setView(s.reason === 'ios-needs-install' && isApplePhoneOrTablet() ? 'iphone' : 'no')
  }, [start])

  async function yes() {
    if (busy) return
    setBusy(true); setMessage(null)
    const out = await enablePush(
      subscription => fetch('/api/push/subscribe', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ subscription, userId, deviceId: getDeviceId() }),
      }),
      endpoint => fetch('/api/push/subscribe', {
        method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endpoint }),
      }),
    )
    setBusy(false)
    if (out.ok) setView('on')
    else setMessage(out.message)
  }

  if (view === 'checking') return <div style={{ minHeight: 320 }} />

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '28px 20px 40px' }}>
      <img src="/digi-squad/DiGi-star-3d.png" alt="" width={64} height={64} style={{ display: 'block', marginBottom: 14 }} />
      {view === 'ask' && (
        <>
          <h1 style={H1}>Shall I ask how tonight went?</h1>
          <p style={TEXT}>One message in the evening. One tap, and you will see day one next to today.</p>
          <button type="button" style={{ ...BUTTON, opacity: busy ? 0.6 : 1 }} onClick={yes} disabled={busy}>{busy ? 'Turning on' : 'Yes, remind me'}</button>
          {message && <p role="alert" style={{ ...TEXT, fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 700, margin: '16px 0 0' }}>{message}</p>}
          <Link href="/dashboard" style={QUIET}>{message ? 'Carry on without it' : 'Not now'}</Link>
        </>
      )}
      {view === 'iphone' && (
        <>
          <h1 style={H1}>Put us on your home screen</h1>
          <p style={TEXT}>On an iPhone that is what lets me ask how tonight went.</p>
          <ol style={{ listStyle: 'none', margin: '0 0 22px', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Tap the Share button in your browser', 'Choose Add to Home Screen, then Add', 'Open us from the new icon and turn on reminders'].map((t, i) => (
              <li key={t} style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 14px', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4 }}>
                <span aria-hidden style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--terracotta)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontWeight: 900 }}>{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          <Link href="/dashboard" style={BUTTON}>Carry on</Link>
        </>
      )}
      {view === 'on' && (
        <>
          <h1 style={H1}>Done. I will ask in the evening.</h1>
          <p style={TEXT}>Never late at night, and you can turn it off in your phone settings whenever you like.</p>
          <Link href="/dashboard" style={BUTTON}>See today</Link>
        </>
      )}
      {view === 'no' && (
        <>
          <h1 style={H1}>You are all set.</h1>
          <p style={TEXT}>This browser cannot show reminders, so open us on your phone tomorrow evening and tap how it went.</p>
          <Link href="/dashboard" style={BUTTON}>See today</Link>
        </>
      )}
    </div>
  )
}
