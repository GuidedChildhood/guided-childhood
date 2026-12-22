'use client'

// "One note a week" (22 December 2026): the way to stay in touch for a parent
// who isn't ready for the stage check. One box and one button. The button and
// the line under it say exactly what follows, so asking is the consent and
// there is nothing extra to tick (PECR, the same reasoning as CourseOffer).
//
// The letter is the pitch. It is the opening of a real note, read from the same
// file the email is built from, so the box can never promise something the inbox
// doesn't get. The button is ink, not gold: gold stays with the stage check.
// Layout from Quartz's email box on Mobbin (one line, one field, one button).

import { useState } from 'react'
import { NOTES } from '@/lib/email/note-content'
import type { NoteId } from '@/lib/email/note-plan'
import css from './NoteOffer.module.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function NoteOffer({ from, show = 'endings' }: {
  /** Which page this is on, saved with a new lead. Lower case words joined by hyphens. */
  from: string
  /** The note to show the opening of, and to send first. */
  show?: NoteId
}) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')
  const note = NOTES[show]
  const id = `note-offer-${from}`

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (state === 'sending') return
    const clean = email.trim().toLowerCase()
    if (!EMAIL_RE.test(clean)) { setError('Check the email address and try again.'); return }
    setError('')
    setState('sending')
    try {
      const res = await fetch('/api/note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean, from, first: show }),
      })
      if (!res.ok) throw new Error('not saved')
      setState('done')
    } catch {
      setError('That didn’t save. Try again in a moment.')
      setState('idle')
    }
  }

  return (
    <section className={`${css.offer} no-print`} aria-labelledby={id}>
      <div>
        <h2 id={id} className={css.title}>Not ready to start? Have a note a week.</h2>
        {state === 'done' ? (
          <p className={css.done} role="status">
            Look in your inbox in the next few minutes. If the first one isn&rsquo;t there, check your junk folder.
          </p>
        ) : (
          <>
            <p className={css.lead}>Five short emails from Justin. Each has one thing researchers found, one thing to try, and the words to say.</p>
            <form onSubmit={submit} className={css.form} noValidate>
              <input
                type="email" inputMode="email" autoComplete="email" placeholder="you@email.com" aria-label="Your email"
                aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined}
                value={email} onChange={e => { setEmail(e.target.value); if (error) setError('') }} className={css.input}
              />
              <button type="submit" className={css.button} data-track={`note-offer-${from}`} disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending' : 'Send me the notes'}
              </button>
            </form>
            {error && <p id={`${id}-error`} role="alert" className={css.error}>{error}</p>}
            <p className={css.small}>One a week for five weeks, then they stop. Every one has a stop link.</p>
          </>
        )}
      </div>
      <div className={css.letter}>
        <p className={css.subject}>{note.subject}</p>
        <p className={css.text}>{note.paragraphs[0]}</p>
        <p className={css.text}>{note.paragraphs[1]}</p>
      </div>
    </section>
  )
}
