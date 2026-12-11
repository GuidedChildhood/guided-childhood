'use client'

import { useState } from 'react'
import Link from 'next/link'
import { requestChecklist } from '../actions'
import { addRememberedSource } from '../RememberSource'

// "Email me the checklist." A work email, an optional role and ONE unticked
// box for rule change emails. The PDF goes whether or not the box is ticked
// (it is what they asked for); the box only starts a double opt in, so nobody
// is added to anything until they click the link in a second email (spec 2.2,
// migration 396's rule: a free download is never a condition of marketing).

const label: React.CSSProperties = {
  display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600,
  letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px',
}

export default function EmailForm({ urn, schoolName, consentText }: { urn: number; schoolName: string; consentText: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')
  const [emailError, setEmailError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = e.currentTarget
    const fd = new FormData(form)
    const email = String(fd.get('email') ?? '').trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError(email ? 'That does not look like an email address.' : 'The email the checklist should go to.')
      form.querySelector<HTMLElement>('[name="email"]')?.focus()
      return
    }
    setEmailError('')
    setState('sending')
    addRememberedSource(fd)
    const result = await requestChecklist(fd)
    if (result.ok) setState('done')
    else { setError(result.error); setState('idle') }
  }

  if (state === 'done') {
    return (
      <div role="status" style={{ background: 'var(--white)', border: '2px solid var(--terracotta)', borderRadius: 'var(--radius-card)', padding: '24px', textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', marginBottom: '8px' }}>On its way</h3>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, maxWidth: '440px', margin: '0 auto' }}>
          Check your inbox in a few minutes. If you ticked the box, a second email asks you to confirm, and nothing more comes until you do.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '24px', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <input type="hidden" name="urn" value={urn} />
      <input type="hidden" name="school_name" value={schoolName} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-3)' }}>
        <div>
          <label style={label} htmlFor="checker-email">Work email</label>
          <input className="input" id="checker-email" name="email" type="email" required maxLength={200} placeholder="name@school.sch.uk" aria-invalid={!!emailError} aria-describedby={emailError ? 'checker-email-err' : undefined} />
          {emailError && <p id="checker-email-err" role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--danger)', marginTop: '6px' }}>{emailError}</p>}
        </div>
        <div>
          <label style={label} htmlFor="checker-role">Your role (optional)</label>
          <select className="input" id="checker-role" name="role" defaultValue="">
            <option value="">Choose if you like</option>
            <option value="headteacher">Headteacher</option>
            <option value="dsl">Designated safeguarding lead</option>
            <option value="pshe_lead">PSHE or RSHE lead</option>
            <option value="computing_lead">Computing lead</option>
            <option value="governor">Governor</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <label style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start', fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, cursor: 'pointer', minHeight: '44px' }}>
        <input type="checkbox" name="wants_updates" value="yes" style={{ width: '22px', height: '22px', marginTop: '1px', flexShrink: 0, accentColor: 'var(--terracotta-dark)' }} />
        <span>{consentText}</span>
      </label>
      {error && (
        <div role="alert" style={{ padding: '12px 16px', background: 'var(--danger-bg)', border: '1px solid var(--danger-border)', borderRadius: 'var(--radius-tile)', color: 'var(--danger)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{error}</div>
      )}
      <button type="submit" className="btn btn-gold" disabled={state === 'sending'} style={{ justifyContent: 'center' }}>
        {state === 'sending' ? 'Sending…' : 'Email me the checklist'}
      </button>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textAlign: 'center', lineHeight: 1.5 }}>
        Your email and role, nothing else. <Link href="/privacy" style={{ color: 'var(--ink)', fontWeight: 700 }}>How we handle it</Link>.
      </p>
    </form>
  )
}
