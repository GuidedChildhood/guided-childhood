'use client'

import { useRef, useState } from 'react'
import { HAPPY } from '@/components/kid/HappyNewsBits'
import { CRAYON } from '@/components/printables/drawn/HappyPaper'
import KidBackLink from '@/components/kid/KidBackLink'
import { playKidSound } from '@/lib/sound/kidSounds'
import KidShowGrownUp, { type ShowProps } from '@/components/kid/KidShowGrownUp'
import type { SituationKey, HelpLine } from '@/lib/kid/ask-before-tap'
import { SHOW_KEY, SHOW_LABEL } from '@/lib/kid/show-grown-up'
import { MAX_WORRY_CHARS } from '@/lib/kid/ask-box'

// Ask before you tap, the child's screen (DiGi feature F). Two views on one
// page: pick the one that fits, then the answer with Tell my grown up.
//
// The list is Ro's "pick the one that fits your situation" and Brainly's big
// icon cards (Mobbin, 30 November 2026), drawn in the child app's crayon tiles
// so it sits beside the home tiles rather than looking like a form.
//
// THE ANSWER VIEW, top to bottom: the Friend's kind first line, the steps (on a
// photo, stranger or mean answer the first is "You are not in trouble", set as
// its own band so it is the first thing read), Tell my grown up as the one
// primary button, then the help lines. Nothing on this screen is a verdict and
// nothing is a punishment; the steps are what to do, never what they did wrong.
//
// TELL ME WHAT IS HAPPENING (DiGi feature G, only when askBox is true, which
// the page sets only when the KID_ASK_BOX flag AND the parent's toggle are on).
// A box under the tiles, DoorDash's one soft "Describe the issue" field with
// Waymo's what happens to this line right under it (Mobbin, 30 November 2026),
// so the promise sits where the typing happens. The words go to the classify
// route, a key comes back, and the box is emptied. The key opens F's own
// reviewed answer with Show my grown up as the button. "none" or any failure
// keeps the tiles and says so kindly. No file input exists here, by design.

export type TapAnswer = {
  key: SituationKey
  label: string
  emoji: string
  headline: string
  steps: string[]
  tellHint: string
  help: HelpLine[]
}

type Theme = { bg: string; ink: string; inkSoft: string; inkMuted: string; panel: string; panelBorder: string; shadow: string }

const INK = HAPPY.ink
const EDGE: React.CSSProperties = { background: 'var(--white)', border: `2px solid ${INK}`, borderRadius: 'var(--radius-card)', boxShadow: `0 4px 0 ${INK}` }
const LABEL: React.CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }

type Sent = 'idle' | 'sending' | 'told' | 'failed'

type Asked = 'idle' | 'asking' | 'none'

export default function KidAskBeforeTap({ token, childName, friend, answers, theme, initialOpen = null, initialTold = false, askBox = false, initialFromBox = false, initialNone = false, show = null, initialShow = false }: {
  token: string
  childName: string
  friend: { name: string; img: string }
  answers: TapAnswer[]
  theme: Theme
  /** Dev fixture only: land on one answer, or on the told state. */
  initialOpen?: SituationKey | null
  initialTold?: boolean
  /** Tell me what is happening (feature G). Both switches on, decided server side. */
  askBox?: boolean
  /** Dev fixture only: land on an answer as if the box matched it, or on the none state. */
  initialFromBox?: boolean
  initialNone?: boolean
  /** "I need to show you something", the seventh tile (22 December 2026). */
  show?: ShowProps | null
  /** Land on it: the fixture, and a child coming back to one they have sent. */
  initialShow?: boolean
}) {
  const [openKey, setOpenKey] = useState<SituationKey | null>(initialOpen)
  const [sent, setSent] = useState<Record<string, Sent>>(initialOpen && initialTold ? { [initialOpen]: 'told' } : {})
  const [showing, setShowing] = useState(!!show && initialShow)
  const open = showing ? null : answers.find(a => a.key === openKey) ?? null
  // Which answer the box found, so its button says Show my grown up.
  const [fromBox, setFromBox] = useState<SituationKey | null>(initialOpen && initialFromBox ? initialOpen : null)
  const [worry, setWorry] = useState('')
  const [asked, setAsked] = useState<Asked>(initialNone ? 'none' : 'idle')
  const tilesRef = useRef<HTMLDivElement>(null)

  async function findAnswer() {
    const text = worry.trim()
    if (text.length < 2 || asked === 'asking') return
    playKidSound('tap')
    setAsked('asking')
    let key: string = 'none'
    try {
      const res = await fetch('/api/kid/ask-box', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, text }),
      })
      const body = await res.json().catch(() => null)
      key = typeof body?.key === 'string' ? body.key : 'none'
    } catch { /* none */ }
    // The words are not kept, not even on this screen.
    setWorry('')
    const match = answers.find(a => a.key === key)
    if (match) {
      setAsked('idle')
      setFromBox(match.key)
      setOpenKey(match.key)
      try { window.scrollTo({ top: 0 }) } catch { /* old browsers */ }
    } else {
      setAsked('none')
      try { tilesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) } catch { /* old browsers */ }
    }
  }

  function choose(key: SituationKey | null) {
    playKidSound('tap')
    setFromBox(null)
    setAsked('idle')
    setShowing(false)
    setOpenKey(key)
    try { window.scrollTo({ top: 0 }) } catch { /* old browsers */ }
  }

  function openShow() {
    playKidSound('tap')
    setAsked('idle')
    setShowing(true)
    try { window.scrollTo({ top: 0 }) } catch { /* old browsers */ }
  }

  async function tell(key: SituationKey, via: 'tap' | 'box' = 'tap') {
    if (sent[key] === 'sending' || sent[key] === 'told') return
    playKidSound('tap')
    setSent(s => ({ ...s, [key]: 'sending' }))
    try {
      const res = await fetch('/api/kid/ask-before-tap', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        // Key and time only. Show my grown up adds where it came from, never
        // the words: they were cleared the moment the box was answered.
        body: JSON.stringify(via === 'box' ? { token, situation: key, via } : { token, situation: key }),
      })
      const body = await res.json().catch(() => null)
      // Read the body, not the status: "your message is in their app" is only said when
      // the server says the alert is saved.
      setSent(s => ({ ...s, [key]: res.ok && body?.told ? 'told' : 'failed' }))
    } catch {
      setSent(s => ({ ...s, [key]: 'failed' }))
    }
  }

  return (
    <div style={{ minHeight: '100dvh', background: theme.bg, padding: '22px 16px calc(96px + env(safe-area-inset-bottom, 0px))', fontFamily: 'var(--font-body)' }}>
      <div style={{ maxWidth: '560px', margin: '0 auto' }}>
        <div style={{ marginBottom: '16px' }}>
          {open || showing ? (
            <button type="button" onClick={() => choose(null)} style={{ background: 'none', border: 'none', padding: '8px 0', minHeight: 44, cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: theme.inkSoft }}>
              ‹ Pick a different one
            </button>
          ) : (
            <KidBackLink href={`/k/${token}`} color={theme.inkSoft} fontSize="var(--text-base)" />
          )}
        </div>

        {/* The Friend, who is the one asking. */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={friend.img} alt={friend.name} width={72} height={72} style={{ width: 72, height: 72, objectFit: 'contain', flexShrink: 0 }} />
          <div style={{ minWidth: 0 }}>
            <p style={{ ...LABEL, color: theme.inkMuted, margin: '0 0 4px' }}>Ask {friend.name}</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.6rem, 7vw, 2rem)', color: theme.ink, letterSpacing: '-0.02em', lineHeight: 1.08, margin: 0 }}>
              {showing ? SHOW_LABEL : open ? open.label : 'Ask before you tap'}
            </h1>
          </div>
        </div>

        {showing && show && <KidShowGrownUp token={token} show={show} />}

        {!open && !showing && (
          <>
            <p style={{ fontSize: 'var(--text-md)', color: theme.inkSoft, lineHeight: 1.55, margin: '0 0 18px' }}>
              Not sure about something{childName ? `, ${childName}` : ''}? Pick the one that fits. I will tell you what to do, and you can tell your grown up with one tap.
            </p>

            {asked === 'none' && (
              <div role="status" data-ask-none style={{ ...EDGE, padding: '14px 16px', marginBottom: '14px' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: INK, lineHeight: 1.4, margin: 0 }}>
                  Thank you for telling me. I am not sure which one that is, so pick the closest one below, or go and find your grown up.
                </p>
              </div>
            )}

            {answers.length > 0 ? (
              <div ref={tilesRef} style={{ display: 'flex', flexDirection: 'column', gap: '12px', scrollMarginTop: 16 }}>
                {answers.map(a => (
                  <button key={a.key} type="button" className="kid-tile" data-situation={a.key} onClick={() => choose(a.key)}
                    style={{ ...EDGE, display: 'flex', alignItems: 'center', gap: '14px', width: '100%', minHeight: 72, padding: '12px 14px', cursor: 'pointer', textAlign: 'left', color: INK, boxSizing: 'border-box' }}>
                    <span aria-hidden style={{ flexShrink: 0, width: 50, height: 50, borderRadius: '50%', background: CRAYON.paper, border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xl)' }}>
                      {a.emoji}
                    </span>
                    <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', lineHeight: 1.2 }}>
                      {a.label}
                    </span>
                    <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink-muted)' }}>›</span>
                  </button>
                ))}
                {/* No reason asked: for the child who cannot name it. Butter,
                    so it does not read as a seventh kind of worry. */}
                {show && (
                  <button type="button" className="kid-tile" data-situation={SHOW_KEY} onClick={openShow}
                    style={{ ...EDGE, background: CRAYON.butter, display: 'flex', alignItems: 'center', gap: '14px', width: '100%', minHeight: 72, padding: '12px 14px', cursor: 'pointer', textAlign: 'left', color: INK, boxSizing: 'border-box' }}>
                    <span aria-hidden style={{ flexShrink: 0, width: 50, height: 50, borderRadius: '50%', background: 'var(--white)', border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xl)' }}>🙋</span>
                    <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', lineHeight: 1.2 }}>{SHOW_LABEL}</span>
                    <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: INK }}>›</span>
                  </button>
                )}
              </div>
            ) : (
              <a href={`/k/${token}/tell`} style={{ ...EDGE, display: 'block', padding: '16px', textDecoration: 'none', color: INK, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)' }}>
                Telling a grown up ›
              </a>
            )}

            {askBox && answers.length > 0 && (
              <form data-ask-box onSubmit={e => { e.preventDefault(); findAnswer() }}
                style={{ ...EDGE, marginTop: '20px', padding: '16px' }}>
                <label htmlFor="ask-box" style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: INK, lineHeight: 1.25, margin: '0 0 4px' }}>
                  Tell me what is happening
                </label>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 10px' }}>
                  Cannot find it? Write it in your own words and I will find the right one.
                </p>
                <textarea id="ask-box" value={worry} maxLength={MAX_WORRY_CHARS} rows={3}
                  onChange={e => setWorry(e.target.value)} disabled={asked === 'asking'}
                  autoComplete="off" autoCorrect="on" spellCheck
                  placeholder="Someone in my game said..."
                  style={{ display: 'block', width: '100%', boxSizing: 'border-box', minHeight: 96, resize: 'vertical', padding: '12px 14px', background: CRAYON.paper, color: INK, border: `2px solid ${INK}`, borderRadius: 12, fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', lineHeight: 1.5 }} />
                <p data-ask-private style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '8px 0 12px' }}>
                  What you write is not saved and nobody reads it, not even your grown up. It is only used to find your answer, then it is gone.
                </p>
                <button type="submit" disabled={asked === 'asking' || worry.trim().length < 2}
                  style={{ width: '100%', minHeight: 56, background: HAPPY.butter, color: INK, border: `2px solid ${INK}`, borderRadius: 16, boxShadow: `0 5px 0 ${INK}`, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', cursor: asked === 'asking' ? 'wait' : 'pointer', opacity: worry.trim().length < 2 && asked !== 'asking' ? 0.6 : 1 }}>
                  {asked === 'asking' ? 'Finding it…' : 'Find my answer'}
                </button>
              </form>
            )}

            <div style={{ marginTop: '20px', background: theme.panel, border: `1.5px solid ${theme.panelBorder}`, borderRadius: 'var(--radius-card)', padding: '16px' }}>
              <div style={{ ...LABEL, color: theme.inkMuted, marginBottom: '6px' }}>If none of these fit</div>
              <p style={{ fontSize: 'var(--text-md)', color: theme.ink, lineHeight: 1.55, margin: 0 }}>
                Tell a grown up you trust. Childline is free on <a href="tel:08001111" style={{ color: theme.ink, fontWeight: 800 }}>0800 1111</a>, any time of day or night.
              </p>
            </div>
          </>
        )}

        {open && (
          <AnswerView a={open} state={sent[open.key] ?? 'idle'} onTell={() => tell(open.key, fromBox === open.key ? 'box' : 'tap')} theme={theme} token={token} fromBox={fromBox === open.key} />
        )}
      </div>
    </div>
  )
}

function AnswerView({ a, state, onTell, theme, token, fromBox = false }: { a: TapAnswer; state: Sent; onTell: () => void; theme: Theme; token: string; fromBox?: boolean }) {
  const lead = /^you are not in trouble/i.test(a.steps[0] ?? '') ? a.steps[0] : null
  const rest = lead ? a.steps.slice(1) : a.steps
  return (
    <div>
      {/* From the box: say which one was picked, so a wrong match is one tap
          from the tiles. */}
      {fromBox && (
        <p data-from-box style={{ fontSize: 'var(--text-base)', color: theme.inkSoft, lineHeight: 1.5, margin: '0 0 10px' }}>
          I think this is the one. If it is not, tap Pick a different one.
        </p>
      )}

      {/* First, before anything else, since 1 December 2026: with the Tell
          button pinned, the smallest phone has room for one block above it,
          and "You are not in trouble" is the one a child must not miss. */}
      {lead && (
        <div data-not-in-trouble style={{ background: CRAYON.green, border: `2px solid ${INK}`, borderRadius: 'var(--radius-card)', padding: '14px 18px', marginBottom: '14px' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: INK, lineHeight: 1.2, margin: 0 }}>{lead}</p>
        </div>
      )}

      {/* The Friend's first line, as a speech bubble. */}
      <div style={{ ...EDGE, padding: '16px 18px', marginBottom: '14px' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: INK, lineHeight: 1.35, margin: 0 }}>{a.headline}</p>
      </div>

      <ol style={{ listStyle: 'none', padding: 0, margin: '0 0 18px' }}>
        {rest.map((s, i) => (
          <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '12px' }}>
            <span aria-hidden style={{ flexShrink: 0, width: 32, height: 32, borderRadius: '50%', background: CRAYON.butter, border: `2px solid ${INK}`, boxSizing: 'border-box', color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)' }}>
              {i + 1}
            </span>
            <span style={{ minWidth: 0, fontSize: 'var(--text-md)', color: theme.ink, lineHeight: 1.5, fontWeight: 600, paddingTop: 4 }}>{s}</span>
          </li>
        ))}
      </ol>

      {/* The one primary action. Once told, the words say only what we know
          (22 December 2026): the message is saved in the parent's app. We do
          not know that anyone has read it, and a child told "your grown up
          knows" may stop looking for one. */}
      {state === 'told' ? (
        <div role="status" data-told style={{ background: CRAYON.green, border: `2px solid ${INK}`, borderRadius: 16, padding: '18px', marginBottom: '18px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: INK, margin: '0 0 6px' }}>Your message is in their app ✓</p>
          <p style={{ fontSize: 'var(--text-base)', color: INK, lineHeight: 1.5, margin: 0 }}>
            {fromBox ? 'It says what it is about, not what you wrote. ' : 'It says what you picked. '}
            They may not have seen it yet, so go and find them if you can.
          </p>
          <p style={{ fontSize: 'var(--text-base)', color: INK, lineHeight: 1.5, margin: '8px 0 0' }}>
            If nobody comes, tell another grown up you trust, or ring Childline free on <a href="tel:08001111" style={{ color: INK, fontWeight: 800, whiteSpace: 'nowrap' }}>0800 1111</a>.
          </p>
        </div>
      ) : (
        // PINNED (Justin, 1 December 2026): on a small phone the button sat
        // under the steps, past the first screen, so a child had to scroll to
        // find the one thing to do. Sticky, not fixed: it rides just above the
        // tab bar (--kid-tabs-h, published by KidTabBar) while the steps are
        // read, then settles into its own place in the page, so it never
        // covers Childline or Report Remove underneath.
        // A fragment, not a wrapper: sticky only moves inside its parent, so
        // the button's parent has to be the whole answer, not this block.
        <>
          <p style={{ fontSize: 'var(--text-base)', color: theme.inkSoft, lineHeight: 1.5, margin: '0 0 10px', textAlign: 'center' }}>{a.tellHint}</p>
          {/* Only the button is pinned, so on the smallest phone it takes one
              thumb's height and leaves the Friend's words and "You are not
              in trouble" readable above it. */}
          <div data-tell-bar style={{
            position: 'sticky', bottom: 'calc(var(--kid-tabs-h, 0px) + 8px)', zIndex: 5,
            borderRadius: 18, boxShadow: '0 -4px 14px rgba(26, 26, 46, 0.12)',
          }}>
            <button type="button" data-tell onClick={onTell} disabled={state === 'sending'}
              style={{ width: '100%', minHeight: 64, background: HAPPY.butter, color: INK, border: `2px solid ${INK}`, borderRadius: 16, boxShadow: `0 5px 0 ${INK}`, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', cursor: state === 'sending' ? 'wait' : 'pointer' }}>
              {state === 'sending' ? 'Telling them…' : fromBox ? 'Show my grown up' : 'Tell my grown up'}
            </button>
          </div>
          {state === 'failed' && (
            <p role="alert" style={{ fontSize: 'var(--text-base)', color: theme.ink, fontWeight: 700, lineHeight: 1.5, margin: '10px 0 0', textAlign: 'center' }}>
              That did not send. Go and find your grown up, or tap again.
            </p>
          )}
          <div aria-hidden style={{ height: 18 }} />
        </>
      )}

      {a.help.length > 0 && (
        <div style={{ background: theme.panel, border: `1.5px solid ${theme.panelBorder}`, borderRadius: 'var(--radius-card)', padding: '16px', marginBottom: '14px' }}>
          <div style={{ ...LABEL, color: theme.inkMuted, marginBottom: '10px' }}>Other people who can help</div>
          {a.help.map(h => (
            <div key={h.key} style={{ marginBottom: '12px' }}>
              <a href={h.href} style={{ display: 'inline-block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: theme.ink, textDecoration: 'underline', textUnderlineOffset: 3, padding: '4px 0', overflowWrap: 'anywhere' }}>
                {h.name}: {h.label}
              </a>
              <p style={{ fontSize: 'var(--text-base)', color: theme.inkSoft, lineHeight: 1.5, margin: '2px 0 0', overflowWrap: 'anywhere' }}>
                {h.line}
                {h.web && <> <a href={h.web.href} style={{ color: theme.ink, fontWeight: 700 }}>{h.web.label}</a></>}
              </p>
            </div>
          ))}
        </div>
      )}

      <a href={`/k/${token}/tell`} style={{ display: 'block', padding: '10px 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: theme.inkSoft, textAlign: 'center' }}>
        Not sure what to say? The words are here ›
      </a>
    </div>
  )
}
