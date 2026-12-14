'use client'

import { useState } from 'react'
import { joinAreaWaitlist } from './actions'
import { addRememberedSource } from './RememberSource'

// For a school not yet in the checker: one line to say which, one email. Justin
// hears within fifteen minutes (lib/checker/drain.ts, waitlist alert), adds the
// school, and the checklist follows. Nothing else is sent (Justin, 11 December
// 2026: no need to name the five areas, as long as a school that asks gets added).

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
    return <p role="status" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', fontWeight: 700 }}>Thank you. We are adding your school now, and we will email you its checklist as soon as it is ready.</p>
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-2)', alignItems: 'end' }}>
      <div>
        <label htmlFor="wait-where" style={label}>Your school</label>
        <input id="wait-where" name="where" className="input" defaultValue={defaultWhere} maxLength={200} required />
      </div>
      <div>
        <label htmlFor="wait-email" style={label}>Work email</label>
        <input id="wait-email" name="email" type="email" className="input" maxLength={200} required placeholder="name@school.sch.uk" />
      </div>
      <button type="submit" className="btn btn-outline" disabled={state === 'sending'} style={{ justifyContent: 'center', minHeight: '48px' }}>
        {state === 'sending' ? 'Sending…' : 'Add my school'}
      </button>
      {error && <p role="alert" style={{ gridColumn: '1 / -1', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--danger)' }}>{error}</p>}
    </form>
  )
}

const label: React.CSSProperties = {
  display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600,
  letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px',
}
