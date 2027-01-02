'use client'

// "Email me my family phone plan" (2 January 2027). The free thing the stage
// check gives away: a printable plan for this child at their stage, built from
// the pathway's own words (lib/phone-plan). Two ways to have it, and neither
// needs the other:
//
//   Email it     the plan attached, whether or not the box is ticked. The box
//                is unticked and names us and email (PECR): ticked is the only
//                way into the lead emails.
//   Download it  straight to this device, no email at all, because the stage
//                check promises "no sign up".
//
// On the result screen the stage and the name come from the answers. On
// /free/phone-plan (the Saturday post, the DM auto reply) the parent picks the
// age, and a name is optional. POSTs only, so a child's name is never in a URL.

import { useState } from 'react'
import { STAGES } from '@/lib/content/stages'
import { PHONE_PLAN_CONSENT, consentSourceFor } from '@/lib/phone-plan/consent'
import { track } from '@/components/Analytics'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ATTRIBUTION_KEYS = ['src', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const

function pageAttribution(): Record<string, string> {
  const out: Record<string, string> = {}
  try {
    const q = new URLSearchParams(window.location.search)
    for (const k of ATTRIBUTION_KEYS) {
      const v = q.get(k)
      if (v && v.length <= 60) out[k] = v
    }
  } catch { /* no window */ }
  return out
}

const INPUT: React.CSSProperties = {
  width: '100%', minWidth: 0, padding: '13px 16px', fontSize: 'var(--text-md)',
  fontFamily: 'inherit', color: 'var(--ink)', background: 'var(--white)',
  border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', boxSizing: 'border-box',
}
const LABEL: React.CSSProperties = { display: 'block', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', margin: '0 0 6px' }

export default function PhonePlanOffer({ stageId: fixedStage, childName: fixedName, email: knownEmail = '', from }: {
  /** Set on the result screen; left out on /free, where the parent picks. */
  stageId?: 1 | 2 | 3 | 4 | 5
  childName?: string
  email?: string
  from: 'result' | 'free'
}) {
  const [stageId, setStageId] = useState<number | null>(fixedStage ?? null)
  const [name, setName] = useState(fixedName ?? '')
  const [email, setEmail] = useState(knownEmail)
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'already'>('idle')
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState('')

  const pickStage = fixedStage == null
  const who = (fixedName ?? '').trim()
  const consentWords = PHONE_PLAN_CONSENT[consentSourceFor(from)]

  function needStage(): number | null {
    if (stageId == null) { setError('Pick your child\u2019s age first.'); return null }
    return stageId
  }

  async function emailIt(e: React.FormEvent) {
    e.preventDefault()
    const stage = needStage()
    if (stage == null) return
    const clean = email.trim().toLowerCase()
    if (!EMAIL_RE.test(clean)) { setError('That email does not look right. Have another go.'); return }
    setError('')
    setState('sending')
    try {
      const res = await fetch('/api/phone-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean, stageId: stage, name, consent, from, ...pageAttribution() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) { setError('That did not send. Download it below instead, or try again in a moment.'); setState('idle'); return }
      track('phone_plan_emailed', { from, consent })
      setState(data.alreadySent ? 'already' : 'sent')
    } catch {
      setError('That did not send. Download it below instead, or try again in a moment.')
      setState('idle')
    }
  }

  async function download() {
    const stage = needStage()
    if (stage == null) return
    setError('')
    setDownloading(true)
    try {
      const res = await fetch('/api/phone-plan/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stageId: stage, name, from, ...pageAttribution() }),
      })
      if (!res.ok) throw new Error('pdf')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Family-phone-plan-${STAGES.find(s => s.id === stage)?.name ?? 'plan'}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
      track('phone_plan_downloaded', { from })
    } catch {
      setError('The download did not start. Try again in a moment.')
    } finally {
      setDownloading(false)
    }
  }

  const box: React.CSSProperties = {
    background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)',
    borderRadius: 'var(--radius-card)', padding: 'clamp(20px, 5vw, 28px)', textAlign: 'left',
  }

  return (
    <div style={box} data-testid="phone-plan-offer">
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', margin: '0 0 8px' }}>
        Free to print
      </p>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', lineHeight: 1.2, color: 'var(--ink)', margin: '0 0 8px' }}>
        {who ? `${who}\u2019s family phone plan` : 'Your family phone plan'}
      </p>
      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.6, color: 'var(--ink-soft)', margin: '0 0 18px' }}>
        What to agree now, where phones sleep, what to look out for and what comes next, in the words from {pickStage ? 'your child\u2019s stage' : 'this stage'}. Two pages for the fridge.
      </p>

      {pickStage && (
        <fieldset style={{ border: 0, padding: 0, margin: '0 0 16px' }}>
          <legend style={LABEL}>How old is your child?</legend>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {STAGES.map(s => {
              const on = stageId === s.id
              return (
                <button key={s.id} type="button" aria-pressed={on} onClick={() => { setStageId(s.id); setError('') }}
                  style={{
                    minHeight: 44, padding: '10px 14px', borderRadius: 'var(--radius-tile)', cursor: 'pointer', font: 'inherit',
                    fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)',
                    background: on ? 'var(--ink)' : 'var(--white)', border: `1.5px solid ${on ? 'var(--ink)' : 'var(--border)'}`,
                    ...(on ? { color: 'var(--white)' } : {}),
                  }}>
                  {s.ages.replace(/^Ages /, '')}
                </button>
              )
            })}
          </div>
        </fieldset>
      )}
      {pickStage && (
        <div style={{ margin: '0 0 16px' }}>
          <label htmlFor="pp-name" style={LABEL}>Their first name <span style={{ fontWeight: 400, color: 'var(--ink-soft)' }}>(optional, it goes on the plan)</span></label>
          <input id="pp-name" value={name} onChange={e => setName(e.target.value)} maxLength={24} autoComplete="off" placeholder="Your child" style={INPUT} />
        </div>
      )}

      {state === 'sent' || state === 'already' ? (
        <div role="status" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', padding: '14px 16px', margin: '0 0 12px' }}>
          <p style={{ fontWeight: 800, color: 'var(--ink)', margin: '0 0 4px' }}>
            {state === 'sent' ? 'It is on its way to your inbox.' : 'We sent this plan to that address already.'}
          </p>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: 0 }}>
            {state === 'sent' ? 'Look for "Your family phone plan". It can take a minute.' : 'Look for "Your family phone plan" in your inbox, or download it again below.'}
          </p>
        </div>
      ) : (
        <form onSubmit={emailIt} noValidate>
          <label htmlFor="pp-email" style={LABEL}>Your email</label>
          <input id="pp-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" style={INPUT} />
          <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '12px 0 14px', cursor: 'pointer' }}>
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ width: 22, height: 22, flex: 'none', marginTop: 1, accentColor: 'var(--ink)' }} />
            <span style={{ fontSize: 'var(--text-base)', lineHeight: 1.5, color: 'var(--ink-soft)' }}>{consentWords} Optional: the plan comes either way.</span>
          </label>
          <button type="submit" disabled={state === 'sending'} className="btn btn-gold" style={{ width: '100%', padding: '14px 20px', fontSize: 'var(--text-md)', opacity: state === 'sending' ? 0.7 : 1 }}>
            {state === 'sending' ? 'Sending' : 'Email me my family phone plan'}
          </button>
        </form>
      )}

      <button type="button" onClick={download} disabled={downloading} className="btn"
        style={{ width: '100%', marginTop: 10, padding: '13px 20px', fontSize: 'var(--text-md)', border: '1.5px solid var(--border)', background: 'var(--white)', opacity: downloading ? 0.7 : 1 }}>
        {downloading ? 'Making your plan' : 'Download it now'}
      </button>

      {error && <p role="alert" style={{ fontSize: 'var(--text-base)', color: 'var(--danger)', margin: '10px 0 0' }}>{error}</p>}
    </div>
  )
}
