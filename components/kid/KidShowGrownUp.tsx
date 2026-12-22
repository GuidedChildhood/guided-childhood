'use client'

import { useEffect, useState } from 'react'
import { HAPPY } from '@/components/kid/HappyNewsBits'
import { CRAYON } from '@/components/printables/drawn/HappyPaper'
import { playKidSound } from '@/lib/sound/kidSounds'
import {
  SHOW_KEY, PROMISE_WORDS, promiseBy, beforeTap, showsThreat, showsStatus, statusWords,
  THREAT_LEAD, THREAT_STEPS, LITTLE_GO_NOW, type PromiseKind, type ShowState,
} from '@/lib/kid/show-grown-up'
import { ALERT_DEDUPE_MINUTES } from '@/lib/kid/ask-before-tap'

// "I need to show you something", the child's screen (22 December 2026). The
// words are fixed and approved: lib/kid/show-grown-up.ts.
//
// THE BUTTON IS NOT PINNED, unlike Tell my grown up. The line above it says when
// not to press it, because the person at the other end could be the person
// hurting them. A pinned button can be pressed before that line has been on
// the screen. This one is reached only by passing it.
//
// THE STATUS says what we know and nothing more, the way Atoms says "has not
// accepted your invite yet" (Mobbin, 22 December 2026), with one difference:
// it never tells a child to wait. While it is on screen it asks every ten
// seconds whether anyone has opened it.

const INK = HAPPY.ink
const EDGE: React.CSSProperties = { background: 'var(--white)', border: `2px solid ${INK}`, borderRadius: 'var(--radius-card)', boxShadow: `0 4px 0 ${INK}` }
const BODY: React.CSSProperties = { fontSize: 'var(--text-md)', color: INK, lineHeight: 1.5, margin: 0 }
const POLL_MS = 10_000

export type ShowProps = {
  stage: string
  parentName: string | null
  promise: { kind: PromiseKind; madeAt: string } | null
  state: ShowState
  sentAt: string | null
}

/** The approved words, with Childline and 999 as links a thumb can press. Where
 *  a line names Childline with no number, the name is the link. */
function WithCalls({ text }: { text: string }) {
  return (
    <>
      {text.split(text.includes('0800 1111') ? /(0800 1111|999)/ : /(Childline|999)/).map((part, i) => part === '0800 1111' || part === 'Childline' || part === '999'
        ? <a key={i} href={part === '999' ? 'tel:999' : 'tel:08001111'} style={{ color: INK, fontWeight: 800, whiteSpace: 'nowrap', display: 'inline-block', padding: '4px 0' }}>{part}</a>
        : part)}
    </>
  )
}

export default function KidShowGrownUp({ token, show }: { token: string; show: ShowProps }) {
  const [state, setState] = useState<ShowState>(show.state)
  const [sentAt, setSentAt] = useState<string | null>(show.sentAt)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  // Worked out after mount, so the server and the phone never disagree.
  const [canSend, setCanSend] = useState(show.state === 'none')

  const status = showsStatus(show.stage)
  const waiting = status && (state === 'saved' || state === 'unopened')

  useEffect(() => {
    const check = () => setCanSend(state === 'none' || !sentAt || Date.now() - new Date(sentAt).getTime() > ALERT_DEDUPE_MINUTES * 60_000)
    check()
    const id = setInterval(check, 15_000)
    return () => clearInterval(id)
  }, [state, sentAt])

  useEffect(() => {
    if (!waiting) return
    let live = true
    const ask = () => {
      if (document.hidden) return
      fetch(`/api/kid/show-status?token=${encodeURIComponent(token)}`)
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (live && (d?.state === 'saved' || d?.state === 'unopened' || d?.state === 'opened')) setState(d.state)
        })
        .catch(() => { /* what is on screen is still true */ })
    }
    const id = setInterval(ask, POLL_MS)
    document.addEventListener('visibilitychange', ask)
    return () => { live = false; clearInterval(id); document.removeEventListener('visibilitychange', ask) }
  }, [waiting, token])

  async function send() {
    if (sending) return
    playKidSound('tap')
    setSending(true)
    setFailed(false)
    try {
      const res = await fetch('/api/kid/ask-before-tap', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, situation: SHOW_KEY }),
      })
      const body = await res.json().catch(() => null)
      if (!res.ok || !body?.told) throw new Error('not saved')
      setState('saved')
      setSentAt(new Date().toISOString())
      try { window.scrollTo({ top: 0 }) } catch { /* old browsers */ }
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  const before = beforeTap(show.parentName)
  const sent = state !== 'none'

  return (
    <div>
      {sent && (
        <div role="status" data-show-status={state} style={{ ...EDGE, background: state === 'opened' ? CRAYON.green : CRAYON.butter, padding: '18px', marginBottom: '14px' }}>
          <p style={{ ...BODY, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.4 }}>
            {status ? <WithCalls text={statusWords(state, show.parentName)} /> : LITTLE_GO_NOW}
          </p>
        </div>
      )}

      {showsThreat(show.stage) && (
        <div data-show-threat style={{ background: CRAYON.green, border: `2px solid ${INK}`, borderRadius: 'var(--radius-card)', padding: '14px 18px', marginBottom: '14px' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: INK, lineHeight: 1.25, margin: '0 0 4px' }}>{THREAT_LEAD}</p>
          <p style={{ ...BODY, fontWeight: 600 }}>{THREAT_STEPS}</p>
        </div>
      )}

      {show.promise && (
        <figure data-show-promise={show.promise.kind} style={{ ...EDGE, padding: '16px 18px', margin: '0 0 14px' }}>
          <blockquote style={{ ...BODY, fontWeight: 600 }}>“{PROMISE_WORDS[show.promise.kind]}”</blockquote>
          <figcaption style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.4, marginTop: 8 }}>{promiseBy(show.parentName, show.promise.madeAt)}</figcaption>
        </figure>
      )}

      {canSend && (
        <>
          <div data-show-before style={{ background: CRAYON.paper, border: `2px solid ${INK}`, borderRadius: 'var(--radius-card)', padding: '16px 18px', marginBottom: '16px' }}>
            <p style={BODY}>{before.who}</p>
            <p style={{ ...BODY, marginTop: 8 }}>
              <strong>{before.not}</strong> <WithCalls text={before.childline} />
            </p>
            <p style={{ ...BODY, marginTop: 8 }}><WithCalls text={before.danger} /></p>
          </div>
          <button type="button" data-show-send onClick={send} disabled={sending}
            style={{ width: '100%', minHeight: 64, background: HAPPY.butter, color: INK, border: `2px solid ${INK}`, borderRadius: 16, boxShadow: `0 5px 0 ${INK}`, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', cursor: sending ? 'wait' : 'pointer' }}>
            {sending ? 'Telling them…' : 'Show my grown up'}
          </button>
          {failed && (
            <p role="alert" style={{ ...BODY, fontWeight: 700, marginTop: 12, textAlign: 'center' }}>
              That did not send. Go and find your grown up, or tap again.
            </p>
          )}
        </>
      )}
    </div>
  )
}
