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

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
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
  border: '1.5px solid var(--ink-muted)', borderRadius: 'var(--radius-tile)', boxSizing: 'border-box',
}
const PAGE: React.CSSProperties = { position: 'absolute', width: 98, height: 'auto', borderRadius: 7, border: '1.5px solid var(--ink)', background: 'var(--white)' }
const NOTE: React.CSSProperties = { background: 'var(--white)', border: '1.5px solid var(--ink-muted)', borderRadius: 'var(--radius-tile)', padding: '14px 16px', margin: '8px 0 0' }
const TEXT_BUTTON: React.CSSProperties = {
  display: 'block', width: '100%', minHeight: 48, marginTop: 8, padding: '10px 0', background: 'none', border: 0, cursor: 'pointer',
  font: 'inherit', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3,
}
const LABEL: React.CSSProperties = { display: 'block', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', margin: '0 0 6px' }

export default function PhonePlanOffer({ stageId: fixedStage, childName: fixedName, email: knownEmail = '', from, next }: {
  /** Set on the result screen; left out on /free, where the parent picks. */
  stageId?: 1 | 2 | 3 | 4 | 5
  childName?: string
  email?: string
  from: 'result' | 'free'
  /** The next step, shown once the plan is theirs. Left out, the stage check. */
  next?: ReactNode
}) {
  const [stageId, setStageId] = useState<number | null>(fixedStage ?? null)
  const [name, setName] = useState(fixedName ?? '')
  const [email, setEmail] = useState(knownEmail)
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'already'>('idle')
  const [downloading, setDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  // Which field the message belongs to, so it sits beside the thing to fix.
  const [error, setError] = useState<{ at: 'stage' | 'email' | 'form'; text: string } | null>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const chipsRef = useRef<HTMLDivElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  // Seen once, when half the box is on the screen: without it there is no
  // knowing how many parents the emails and downloads came from.
  useEffect(() => {
    const el = boxRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return
      track('phone_plan_offer_seen', { from })
      io.disconnect()
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [from])

  const pickStage = fixedStage == null
  const who = (fixedName ?? '').trim()
  const consentWords = PHONE_PLAN_CONSENT[consentSourceFor(from)]

  function needStage(): number | null {
    if (stageId == null) {
      setError({ at: 'stage', text: 'Pick your child\u2019s age first.' })
      chipsRef.current?.querySelector('button')?.focus()
      return null
    }
    return stageId
  }

  async function emailIt(e: React.FormEvent) {
    e.preventDefault()
    const stage = needStage()
    if (stage == null) return
    const clean = email.trim().toLowerCase()
    if (!EMAIL_RE.test(clean)) {
      setError({ at: 'email', text: clean ? 'That email does not look right. Have another go.' : 'Add your email, or download the plan below.' })
      emailRef.current?.focus()
      return
    }
    setError(null)
    setState('sending')
    try {
      const res = await fetch('/api/phone-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean, stageId: stage, name, consent, from, ...pageAttribution() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) { setError({ at: 'form', text: 'That did not send. Download it below instead, or try again in a moment.' }); setState('idle'); return }
      track('phone_plan_emailed', { from, consent })
      setState(data.alreadySent ? 'already' : 'sent')
    } catch {
      setError({ at: 'form', text: 'That did not send. Download it below instead, or try again in a moment.' })
      setState('idle')
    }
  }

  async function download() {
    const stage = needStage()
    if (stage == null) return
    setError(null)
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
      setDownloaded(true)
    } catch {
      setError({ at: 'form', text: 'The download did not start. Try again in a moment.' })
    } finally {
      setDownloading(false)
    }
  }

  const box: React.CSSProperties = {
    background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)',
    borderRadius: 'var(--radius-card)', padding: 'clamp(20px, 5vw, 28px)', textAlign: 'left',
  }
  const shown = (stageId ?? 2) as 1 | 2 | 3 | 4 | 5
  const shownStage = STAGES.find(s => s.id === shown)!
  const sheet = `/printables/free/phone-plan-stage-${shown}.png`
  // One gold button at a time: on /free it is this one until the plan is theirs.
  const gold = pickStage && !downloaded
  const sent = state === 'sent' || state === 'already'
  const Err = ({ at, id }: { at: 'stage' | 'email' | 'form'; id: string }) => error?.at === at
    ? <p id={id} role="alert" style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--danger)', margin: '8px 0 0' }}>{error.text}</p>
    : null

  return (
    <div ref={boxRef} style={box} data-testid="phone-plan-offer">
      {/* What they get, before anything is asked of them: the real page one for
          this stage, and for the one picked on /free. */}
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', margin: '0 0 18px' }}>
        {/* Both pages, because page two, the words for tonight, is the draw. */}
        <div style={{ position: 'relative', flex: 'none', width: 122, height: 150 }}>
          <Image src="/printables/free/phone-plan-words.png" alt="" width={745} height={1053} sizes="112px"
            style={{ ...PAGE, right: 0, top: 8, transform: 'rotate(5deg)' }} />
          <Image key={sheet} src={sheet} alt={`Page one of the family phone plan for ${shownStage.ages.toLowerCase()}`} width={745} height={1053} sizes="112px"
            style={{ ...PAGE, left: 0, top: 0 }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', lineHeight: 1.2, color: 'var(--ink)', margin: '0 0 6px', overflowWrap: 'anywhere' }}>
            {who ? `${who}\u2019s family phone plan` : 'Two pages, yours to keep'}
          </p>
          <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.5, color: 'var(--ink-soft)', margin: 0 }}>
            The words to say tonight, where phones sleep, and a place for you both to sign. Print it, or fill it in on a screen. Free.
          </p>
        </div>
      </div>

      {pickStage && (
        <fieldset style={{ border: 0, padding: 0, margin: '0 0 16px', minWidth: 0 }}>
          <legend style={LABEL}>How old is your child?</legend>
          <div ref={chipsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
            {STAGES.map((s, i) => {
              const on = stageId === s.id
              return (
                <button key={s.id} type="button" aria-pressed={on} aria-describedby={error?.at === 'stage' ? 'pp-stage-error' : undefined} onClick={() => { setStageId(s.id); setError(null); setDownloaded(false); if (state !== 'sending') setState('idle') }}
                  style={{
                    minHeight: 48, padding: '10px 14px', borderRadius: 'var(--radius-tile)', cursor: 'pointer', font: 'inherit',
                    fontSize: 'var(--text-base)', fontWeight: 700, color: on ? 'var(--white)' : 'var(--ink)',
                    background: on ? 'var(--ink)' : 'var(--white)', border: `1.5px solid ${on ? 'var(--ink)' : 'var(--ink-muted)'}`,
                    gridColumn: i < 3 ? 'span 2' : 'span 3', paddingInline: 6,
                  }}>
                  {s.ages.replace(/^Ages /, '')}
                </button>
              )
            })}
          </div>
          <Err at="stage" id="pp-stage-error" />
        </fieldset>
      )}
      {pickStage && (
        <div style={{ margin: '0 0 16px' }}>
          <label htmlFor="pp-name" style={LABEL}>Their first name <span style={{ fontWeight: 400, color: 'var(--ink-soft)' }}>(optional)</span></label>
          <input id="pp-name" value={name} onChange={e => setName(e.target.value)} maxLength={24} autoComplete="off" placeholder="It goes on the plan" style={INPUT} />
        </div>
      )}

      {sent ? (
        <div role="status" style={NOTE}>
          <p style={{ fontWeight: 800, color: 'var(--ink)', margin: '0 0 4px' }}>
            {state === 'sent' ? 'It is on its way to your inbox.' : 'We sent this plan to that address already.'}
          </p>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: 0 }}>
            {state === 'sent' ? 'Look for \u201cYour family phone plan\u201d. Page 2 has the words for tonight.' : 'Look for \u201cYour family phone plan\u201d in your inbox, or download it again below.'}
          </p>
          <button type="button" onClick={() => { setState('idle'); setEmail('') }} style={{ ...TEXT_BUTTON, textAlign: 'left', width: 'auto' }}>Use a different address</button>
        </div>
      ) : (
        <form onSubmit={emailIt} noValidate>
          <label htmlFor="pp-email" style={LABEL}>Your email</label>
          <input ref={emailRef} id="pp-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"
            aria-invalid={error?.at === 'email' || undefined} aria-describedby={error?.at === 'email' ? 'pp-email-error' : undefined} style={INPUT} />
          <Err at="email" id="pp-email-error" />
          <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '12px 0 14px', cursor: 'pointer' }}>
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ width: 24, height: 24, flex: 'none', marginTop: 1, accentColor: 'var(--ink)' }} />
            <span style={{ fontSize: 'var(--text-base)', lineHeight: 1.5, color: 'var(--ink-soft)' }}>{consentWords} Optional: the plan comes either way.</span>
          </label>
          {/* Gold on /free, where this is the one thing to do. On the result
              page Start free is the only gold button, so this one is outlined. */}
          <button type="submit" disabled={state === 'sending'} className={gold ? 'btn btn-gold' : 'btn'}
            style={{ width: '100%', padding: '14px 20px', fontSize: 'var(--text-md)', opacity: state === 'sending' ? 0.7 : 1, ...(gold ? {} : { background: 'var(--white)', border: '2px solid var(--ink)', boxShadow: '0 5px 0 var(--ink)' }) }}>
            {state === 'sending' ? 'Sending' : 'Email me the plan'}
          </button>
        </form>
      )}

      <button type="button" onClick={download} disabled={downloading} style={{ ...TEXT_BUTTON, opacity: downloading ? 0.7 : 1 }}>
        {downloading ? 'Making your plan' : sent || downloaded ? 'Download it again' : 'Download it now, no email needed'}
      </button>
      <Err at="form" id="pp-form-error" />

      {downloaded && !sent && (
        <div role="status" style={NOTE}>
          <p style={{ fontWeight: 800, color: 'var(--ink)', margin: '0 0 4px' }}>Your plan has downloaded.</p>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: 0 }}>Page 2 has the words for tonight.</p>
        </div>
      )}
      {(sent || downloaded) && (
        <div style={{ marginTop: 12 }}>
          {next ?? <Link href="/starter-pack" className="btn btn-gold" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>Take the stage check</Link>}
        </div>
      )}
    </div>
  )
}
