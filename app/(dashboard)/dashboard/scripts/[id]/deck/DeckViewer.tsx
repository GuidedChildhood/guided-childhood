'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { currentChildId } from '@/lib/children/current'
import Link from 'next/link'
import DigiAskLink from '@/components/digi/DigiAskLink'
import { sayThisParts, notThisParts, whyParts, sentences } from '@/lib/scripts/chunks'

type ScriptData = {
  sort_order: number
  title: string
  situation: string
  say_this: string
  not_this: string
  why_it_works: string
  tonight: string
  category: string | null
  stage_id: string
}

// Flat brand colour, and each colour means one thing (22 December 2026, Justin:
// "can we fix the AI look"): green for the two cards you do, red for the one
// you do not, ink for the reason. They were four pale blue and mint washes that
// said nothing and read as generated. The body is white so the words lead.
// Butter stays reserved for the primary action button.
const CARDS = [
  {
    key: 'say_this' as const,
    label: 'Say this',
    step: 1,
    header: 'var(--retro-green-dark)',
    bg: 'var(--white)',
    text: 'var(--white)',
    tip: 'Use these words tonight',
  },
  {
    key: 'not_this' as const,
    label: 'Not this',
    step: 2,
    header: 'var(--danger)',
    bg: 'var(--white)',
    text: 'var(--white)',
    tip: 'Easy to say, hard to come back from',
  },
  {
    key: 'why_it_works' as const,
    label: 'Why it works',
    step: 3,
    header: 'var(--ink)',
    bg: 'var(--white)',
    text: 'var(--white)',
    tip: 'The reason behind the approach',
  },
  {
    key: 'tonight' as const,
    label: 'Tonight',
    step: 4,
    header: 'var(--retro-green-dark)',
    bg: 'var(--white)',
    text: 'var(--white)',
    tip: 'One thing to do right now',
  },
]

type CardDef = typeof CARDS[number]

// ── DECK MOTION ──────────────────────────────────────────────────────────────
// Advancing a card: slow 3D flip to a green Done face, a beat to read it,
// then the card slides away revealing the next card already waiting beneath.
// Nothing runs under half a second. Reduced motion skips it all.
const FLIP_MS = 700
const HOLD_MS = 400
const SLIDE_MS = 600
const BACK_MS = 500

type Phase = 'rest' | 'flip' | 'slide' | 'back'

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

const CARD_SHADOW = 'var(--lift)'

function ScriptCardFace({ card, script, quiet }: { card: CardDef; script: ScriptData; quiet?: boolean }) {
  return (
    <div style={{
      background: card.bg,
      borderRadius: '28px',
      overflow: 'hidden',
      boxShadow: CARD_SHADOW,
      border: 'var(--edge)',
    }}>
      {/* Curved header band */}
      <div style={{
        background: card.header,
        padding: '20px 24px 20px',
        borderBottom: 'var(--edge)',
      }}>
        <div style={{ color: card.text, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '6px' }}>
          Step {card.step} of {CARDS.length}
        </div>
        <div style={{ color: card.text, fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '4px' }}>
          {card.label}
        </div>
        <div style={{ color: card.text, fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', fontWeight: 600 }}>
          {card.tip}
        </div>
      </div>

      {/* Card body: short lines, never one block. The words are the script's
          own, word for word; only how they are laid out changes. */}
      <div style={{ padding: '22px 20px 26px', background: card.bg, visibility: quiet ? 'hidden' : 'visible' }}>
        <CardBody card={card} text={script[card.key]} />
      </div>
    </div>
  )
}

const LINE: React.CSSProperties = {
  background: 'var(--cream)',
  border: 'var(--edge)',
  borderRadius: '18px',
  padding: '12px 16px',
  fontFamily: 'var(--font-body)',
  fontSize: 'clamp(17px, 4.4vw, 19px)',
  fontWeight: 700,
  lineHeight: 1.35,
  color: 'var(--ink)',
  margin: 0,
}

const SMALL_LABEL: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)',
}

function CardBody({ card, text }: { card: CardDef; text: string }) {
  if (card.key === 'say_this') {
    const { when, lines } = sayThisParts(text)
    return (
      <div data-script-lines style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {when && (
          <p style={{ margin: '0 0 2px', fontSize: 'var(--text-sm)', lineHeight: 1.4, color: 'var(--ink-soft)' }}>
            <span style={SMALL_LABEL}>When </span>{when}
          </p>
        )}
        {lines.map((l, i) => (
          <p key={i} style={{ ...LINE, borderBottomLeftRadius: '6px', alignSelf: 'flex-start' }}>{l}</p>
        ))}
      </div>
    )
  }
  if (card.key === 'not_this') {
    return (
      <div data-script-lines style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {notThisParts(text).map((l, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {i > 0 && <span style={SMALL_LABEL}>Or</span>}
            <p style={{ ...LINE, fontWeight: 600, fontStyle: 'italic', color: 'var(--danger)', borderBottomLeftRadius: '6px' }}>{l}</p>
          </div>
        ))}
      </div>
    )
  }
  if (card.key === 'why_it_works') {
    const { lead, rest } = whyParts(text)
    return (
      <div data-script-lines>
        <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 'clamp(18px, 4.6vw, 20px)', fontWeight: 700, lineHeight: 1.4, color: 'var(--ink)' }}>{lead}</p>
        {rest.length > 0 && (
          // The evidence is one tap away. The tap stays on the card, so it
          // opens the detail and does not move to the next step.
          <details onClick={e => e.stopPropagation()} style={{ marginTop: '14px' }}>
            <summary style={{ ...SMALL_LABEL, cursor: 'pointer', padding: '10px 0', minHeight: 44, display: 'flex', alignItems: 'center' }}>
              Read the research ▾
            </summary>
            {rest.map((p, i) => (
              <p key={i} style={{ margin: '0 0 12px', fontSize: 'var(--text-base)', lineHeight: 1.6, color: 'var(--ink)' }}>{p}</p>
            ))}
          </details>
        )}
      </div>
    )
  }
  // Tonight: each sentence is one thing to do, numbered.
  return (
    <ol data-script-lines style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {sentences(text).map((l, i) => (
        <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <span aria-hidden style={{
            flexShrink: 0, width: 30, height: 30, borderRadius: '50%', border: 'var(--edge)', background: 'var(--cream)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink)',
          }}>{i + 1}</span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(17px, 4.4vw, 19px)', fontWeight: 600, lineHeight: 1.4, color: 'var(--ink)', paddingTop: '3px' }}>{l}</span>
        </li>
      ))}
    </ol>
  )
}

function DoneFace() {
  return (
    <div style={{
      height: '100%',
      background: 'var(--white)',
      border: 'var(--edge)',
      borderRadius: '28px',
      boxShadow: CARD_SHADOW,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '14px',
    }}>
      <div style={{
        width: 76, height: 76, borderRadius: '50%',
        background: 'var(--retro-green-dark)', border: 'var(--edge)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 'var(--text-3xl)', color: 'var(--white)',
      }}>✓</div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700,
        letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--ink-soft)',
      }}>
        Done
      </div>
    </div>
  )
}

export default function DeckViewer({
  script,
  initialCompleted,
  categorySlug,
}: {
  script: ScriptData
  initialCompleted: boolean
  categorySlug: string | null
}) {
  const [cardIndex, setCardIndex] = useState(0)
  const [completed, setCompleted] = useState(initialCompleted)
  const [showCelebration, setShowCelebration] = useState(false)
  const [phase, setPhase] = useState<Phase>('rest')

  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)
  const animating = useRef(false)
  const reducedMotion = useRef(false)

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const navigate = useCallback(async (dir: 'next' | 'back') => {
    if (animating.current) return
    if (dir === 'back' && cardIndex === 0) return
    if (dir === 'next' && cardIndex >= CARDS.length) return

    // Leaving the completion view back to the last card is a plain swap
    if (dir === 'back' && cardIndex === CARDS.length) {
      setCardIndex(CARDS.length - 1)
      return
    }

    animating.current = true

    const commitNext = () => {
      if (cardIndex < CARDS.length - 1) {
        setCardIndex(i => i + 1)
      } else {
        setCardIndex(CARDS.length)
        if (!completed) {
          setCompleted(true)
          setShowCelebration(true)
          setTimeout(() => setShowCelebration(false), 2800)
          fetch('/api/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sort_order: script.sort_order , child_id: currentChildId() }),
          }).catch(() => {})
        }
      }
    }

    if (reducedMotion.current) {
      if (dir === 'next') commitNext()
      else setCardIndex(i => i - 1)
      animating.current = false
      return
    }

    if (dir === 'next') {
      setPhase('flip')
      await sleep(FLIP_MS + HOLD_MS)
      setPhase('slide')
      await sleep(SLIDE_MS)
      commitNext()
      setPhase('rest')
    } else {
      setPhase('back')
      await sleep(BACK_MS)
      setCardIndex(i => i - 1)
      setPhase('rest')
    }

    animating.current = false
  }, [cardIndex, completed, script.sort_order])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); navigate('next') }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); navigate('back') }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return
    const dx = touchStartX.current - e.changedTouches[0].clientX
    const dy = Math.abs(touchStartY.current - e.changedTouches[0].clientY)
    if (Math.abs(dx) > 44 && dy < 80) {
      navigate(dx > 0 ? 'next' : 'back')
    }
    touchStartX.current = null
    touchStartY.current = null
  }

  const card = CARDS[Math.min(cardIndex, CARDS.length - 1)]
  const isCompletionCard = cardIndex === CARDS.length
  // Most seeded categories have no category page, so Back always goes to the list.
  const backHref = '/dashboard/scripts'

  const underCard = phase === 'back'
    ? (cardIndex > 0 ? CARDS[cardIndex - 1] : undefined)
    : (cardIndex < CARDS.length - 1 ? CARDS[cardIndex + 1] : undefined)
  const underRaised = phase === 'slide' || phase === 'back'
  const exitMs = phase === 'back' ? BACK_MS : SLIDE_MS

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', padding: '20px 16px 48px', minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <Link
          href={backHref}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', marginBottom: '20px', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}
        >
          ← Back
        </Link>

        <h1 style={{ fontSize: 'clamp(1.1rem, 3.5vw, 1.4rem)', lineHeight: 1.2, letterSpacing: '-0.01em', marginBottom: '6px' }}>
          {script.title}
        </h1>
        {/* The situation is read once, on the first step. After that the
            card has the screen. */}
        {cardIndex === 0 && (
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', fontStyle: 'italic', margin: 0 }}>
            {script.situation}
          </p>
        )}
      </div>

      {/* Progress dots */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '24px' }}>
        {CARDS.map((_, i) => (
          <div key={i} style={{
            width: i === cardIndex ? 20 : 7,
            height: 7, borderRadius: 'var(--radius-pill)',
            background: i <= cardIndex ? 'var(--ink)' : 'var(--border)',
            transition: 'width 0.5s ease, background 0.5s ease',
          }} />
        ))}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginLeft: '8px', letterSpacing: '0.06em' }}>
          {isCompletionCard ? '✓ Done' : `${cardIndex + 1} of ${CARDS.length}`}
        </span>
      </div>

      {/* Card area */}
      <div
        style={{ flex: 1 }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {isCompletionCard ? (
          <CompletionCard script={script} backHref={backHref} />
        ) : (
          <div style={{ position: 'relative' }}>
            {/* Card stack: the next card waits visibly beneath the current one */}
            {underCard && (
              <div
                aria-hidden
                style={{
                  position: 'absolute', inset: 0, zIndex: 1,
                  transform: underRaised ? 'translateY(0) scale(1)' : 'translateY(26px) scale(0.965)',
                  transformOrigin: 'top center',
                  transition: underRaised ? `transform ${exitMs}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none',
                  overflow: 'hidden', borderRadius: '28px',
                  // Clipped to the top card's height, so while it waits it needs
                  // its own ink edge or its foot shows as a white sliver.
                  outline: underRaised ? undefined : 'var(--edge)', outlineOffset: -2,
                }}
              >
                <ScriptCardFace card={underCard} script={script} quiet={!underRaised} />
              </div>
            )}

            {/* Top card: flips to its Done face, then slides away */}
            <div style={{
              position: 'relative', zIndex: 2,
              perspective: '1400px',
              transform: phase === 'slide'
                ? 'translateX(-115%) rotate(-10deg)'
                : phase === 'back'
                  ? 'translateX(115%) rotate(10deg)'
                  : 'none',
              opacity: phase === 'slide' || phase === 'back' ? 0 : 1,
              transition: phase === 'slide' || phase === 'back'
                ? `transform ${exitMs}ms cubic-bezier(0.55, 0, 0.68, 0.35), opacity ${exitMs}ms ease`
                : 'none',
              marginBottom: '16px',
            }}>
              <div
                onClick={() => navigate('next')}
                style={{
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  transform: phase === 'flip' || phase === 'slide' ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: phase === 'flip'
                    ? `transform ${FLIP_MS}ms cubic-bezier(0.45, 0, 0.55, 1)`
                    : 'none',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                <div style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
                  <ScriptCardFace card={card} script={script} />
                </div>
                <div style={{
                  position: 'absolute', inset: 0,
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                }}>
                  <DoneFace />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation: one Next affordance, the single big butter button */}
      {!isCompletionCard && (
        <div style={{ display: 'flex', gap: '10px', marginTop: '24px', position: 'sticky', bottom: 0, zIndex: 5, padding: '12px 0 calc(12px + env(safe-area-inset-bottom))', background: 'var(--bg, #F9F7F6)' }}>
          {cardIndex > 0 && (
            <button
              onClick={() => navigate('back')}
              style={{
                padding: '14px 20px',
                background: 'var(--cream)',
                border: 'var(--edge)',
                borderRadius: 'var(--radius-btn)',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                letterSpacing: '0.06em',
                color: 'var(--ink)',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              ← Back
            </button>
          )}
          <button
            onClick={() => navigate('next')}
            style={{
              flex: 1,
              padding: '14px 20px',
              background: 'var(--terracotta)',
              border: 'none',
              borderRadius: 'var(--radius-btn)',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-sm)',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--ink)',
              cursor: 'pointer',
              boxShadow: '0 5px 0 var(--terracotta-dark)',
            }}
          >
            {cardIndex === CARDS.length - 1
              ? (completed ? 'Finish →' : 'Done →')
              : 'Next →'}
          </button>
        </div>
      )}

      {/* Completion celebration overlay */}
      {showCelebration && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(61, 106, 80, 0.92)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          animation: 'fadeInUp 0.5s ease',
        }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>✓</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-2xl)', color: '#fff', marginBottom: '8px', letterSpacing: '-0.02em' }}>
            Script complete
          </div>
          <p style={{ fontSize: 'var(--text-md)', color: 'rgba(255,255,255,0.8)', textAlign: 'center', maxWidth: '280px', lineHeight: 1.5 }}>
            You now know what to say, what not to say, and why it works.
          </p>
          <style>{`
            @keyframes fadeInUp {
              from { opacity: 0; transform: translateY(20px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      )}

    </div>
  )
}

function CompletionCard({
  script,
  backHref,
}: {
  script: ScriptData
  backHref: string
}) {
  const [worked, setWorked] = useState<'yes' | 'somewhat' | 'no' | null>(null)

  const sendWorked = (value: 'yes' | 'somewhat' | 'no') => {
    setWorked(value)
    fetch('/api/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sort_order: script.sort_order, worked: value , child_id: currentChildId() }),
    }).catch(() => {})
  }

  return (
    <div style={{ animation: 'gcCompletionIn 0.5s ease' }}>
      <style>{`
        @keyframes gcCompletionIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes gcCompletionIn {
            from { opacity: 1; transform: none; }
            to   { opacity: 1; transform: none; }
          }
        }
      `}</style>
      <div style={{
        background: 'var(--white)',
        border: 'var(--edge)',
        borderRadius: '28px',
        overflow: 'hidden',
        boxShadow: CARD_SHADOW,
        marginBottom: '16px',
      }}>
        <div style={{ background: 'var(--retro-green-dark)', padding: '20px 24px', borderBottom: 'var(--edge)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'var(--white)', border: 'var(--edge)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 'var(--text-lg)', color: 'var(--ink)',
          }}>✓</div>
          <div style={{ color: 'var(--white)', fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Script complete
          </div>
        </div>
        <div style={{ padding: '26px 24px', background: 'var(--white)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-soft)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px', fontWeight: 700 }}>
            Keep this in mind
          </div>
          <p style={{ fontSize: 'clamp(19px, 4vw, 22px)', fontWeight: 700, lineHeight: 1.5, color: 'var(--ink)', margin: 0, letterSpacing: '-0.01em' }}>
            {whyParts(script.why_it_works).lead}
          </p>
        </div>
      </div>

      {/* Did this work feedback — feeds DiGi so it knows what has actually helped */}
      <div style={{ background: '#fff', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '18px 20px', marginBottom: '16px' }}>
        {worked ? (
          <div style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 600 }}>
            ✓ Thanks, saved. DiGi will remember this next time.
          </div>
        ) : (
          <>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '10px' }}>
              Did this work for you?
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {([
                { value: 'yes' as const, label: 'Yes, it helped' },
                { value: 'somewhat' as const, label: 'Somewhat' },
                { value: 'no' as const, label: 'Not really' },
              ]).map(opt => (
                <button
                  key={opt.value}
                  onClick={() => sendWorked(opt.value)}
                  style={{
                    padding: '9px 14px', borderRadius: 'var(--radius-pill)',
                    border: 'var(--edge)', background: 'var(--cream)',
                    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600,
                    color: 'var(--ink)', cursor: 'pointer', letterSpacing: '.02em',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <Link
          href={backHref}
          className="btn btn-outline"
          style={{ flex: 1, textAlign: 'center', padding: '13px 18px', fontSize: 'var(--text-base)' }}
        >
          ← Back to list
        </Link>
        <DigiAskLink
          prompt={`I just read the script: ${script.title}. I want to adapt it for my situation.`}
          className="btn btn-gold"
          style={{ flex: 1, textAlign: 'center', padding: '13px 18px', fontSize: 'var(--text-base)' }}
        >
          Ask DiGi about this
        </DigiAskLink>
        <Link
          href="/dashboard/pathway"
          style={{
            flexBasis: '100%', textAlign: 'center', padding: '11px 0', textDecoration: 'none',
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
            letterSpacing: '0.06em', color: 'var(--terracotta-dark)',
          }}
        >
          This script just filled your passport, see it →
        </Link>
      </div>
    </div>
  )
}
