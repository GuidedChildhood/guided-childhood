'use client'

import { useState } from 'react'
import { joinAreaWaitlist } from './actions'
import { addRememberedSource } from './RememberSource'

// For a school outside the launch region: one line to say where, one email,
// and a person replies when the area is in. Nothing else is sent.

export default function AreaWaitlist({ defaultWhere }: { defaultWhere: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setState('sending')
    const fd = new FormData(e.currentTarget)
    addRememberedSource(fd)
    const result = await joinAreaWaitlist(fd)
    if (result.ok) setState('done')
    else { setError(result.error); setState('idle') }
  }

  if (state === 'done') {
    return <p role="status" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', fontWeight: 700 }}>Thank you. We will write once, when your area is in.</p>
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-2)', alignItems: 'end' }}>
      <div>
        <label htmlFor="wait-where" style={label}>Your school or area</label>
        <input id="wait-where" name="where" className="input" defaultValue={defaultWhere} maxLength={200} required />
      </div>
      <div>
        <label htmlFor="wait-email" style={label}>Work email</label>
        <input id="wait-email" name="email" type="email" className="input" maxLength={200} required placeholder="name@school.sch.uk" />
      </div>
      <button type="submit" className="btn btn-outline" disabled={state === 'sending'} style={{ justifyContent: 'center', minHeight: '48px' }}>
        {state === 'sending' ? 'Sending…' : 'Tell me when it is in'}
      </button>
      {error && <p role="alert" style={{ gridColumn: '1 / -1', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--danger)' }}>{error}</p>}
    </form>
  )
}

const label: React.CSSProperties = {
  display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600,
  letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px',
}
