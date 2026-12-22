'use client'

import { useEffect, useState } from 'react'
import { PROMISE_WORDS, promiseDate, type PromiseKind } from '@/lib/kid/show-grown-up'

// The parent's promise behind "I need to show you something" (22 December
// 2026), one per child. The whole promise is on screen before the button, in
// the words the child will read, because a parent should know exactly what
// they are giving their word to. The shape is Ladder's and Flo's commit screen
// (Mobbin, 22 December 2026): the words, then one button that says them.
//
// Taking it back is as easy as making it. A promise a parent cannot keep is
// worse than none.

type Standing = { kind: PromiseKind; madeAt: string } | null

export default function ShowPromise({ childId, childName, initial = null }: {
  childId: string
  childName: string
  /** Dev fixture only: draw a state without asking the server. */
  initial?: { offer: PromiseKind; promise: Standing } | null
}) {
  const [offer, setOffer] = useState<PromiseKind | null>(initial?.offer ?? null)
  const [promise, setPromise] = useState<Standing>(initial?.promise ?? null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const who = childName && childName !== 'Your child' ? childName : 'your child'

  useEffect(() => {
    if (initial) return
    let live = true
    fetch(`/api/children/show-promise?child=${encodeURIComponent(childId)}`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (live && d?.offer) { setOffer(d.offer); setPromise(d.promise ?? null) } })
      .catch(() => { /* nothing drawn */ })
    return () => { live = false }
  }, [childId, initial])

  if (!offer) return null

  async function save(on: boolean) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/children/show-promise', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child: childId, on }),
      })
      const body = await res.json().catch(() => null)
      if (!res.ok || !body?.ok || !!body.promise !== on) throw new Error('save failed')
      setPromise(body.promise)
    } catch {
      setError('That did not save. Try again in a moment.')
    } finally {
      setBusy(false)
    }
  }

  // Made at five, and now nine: the old promise still stands, and the one for
  // their age is offered under it.
  const grown = promise !== null && promise.kind !== offer

  return (
    <section data-show-promise-setting style={{ background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '16px', margin: '16px 0 0' }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.25, margin: '0 0 6px' }}>
        {promise ? `Your promise to ${who}` : `Make ${who} a promise`}
      </h3>
      <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>
        {promise
          ? `You made it on ${promiseDate(promise.madeAt)}. It shows in their app when they tap I need to show you something.`
          // The Children's Commissioner names it as one reason, and script 9654
          // cites it. Under eights are not promised anything about a phone.
          : `${offer === 'no_take' ? 'Fear of losing the phone is one reason children keep quiet. ' : ''}This shows in their app when they tap I need to show you something.`}
      </p>
      {promise && (
        <Quote words={PROMISE_WORDS[promise.kind]} />
      )}
      {(!promise || grown) && (
        <>
          {grown && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 700, lineHeight: 1.5, margin: '0 0 8px' }}>They are older now. This one fits their age:</p>}
          <Quote words={PROMISE_WORDS[offer]} />
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>
            Only promise it if you can keep it. You can take it back here.
          </p>
          <button type="button" className="btn btn-green" data-promise-make onClick={() => save(true)} disabled={busy} style={{ width: '100%', minHeight: 48, fontSize: 'var(--text-md)' }}>
            {busy ? 'Saving...' : 'I promise'}
          </button>
        </>
      )}
      {promise && (
        <button type="button" data-promise-back onClick={() => save(false)} disabled={busy}
          style={{ display: 'block', minHeight: 44, background: 'none', border: 'none', padding: '8px 0', marginTop: grown ? 8 : 0, cursor: 'pointer', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
          Take it back
        </button>
      )}
      {error && <p role="alert" style={{ margin: '8px 0 0', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)' }}>{error}</p>}
    </section>
  )
}

function Quote({ words }: { words: string }) {
  return (
    <blockquote style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '14px 16px', margin: '0 0 12px', fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.55 }}>
      “{words}”
    </blockquote>
  )
}
