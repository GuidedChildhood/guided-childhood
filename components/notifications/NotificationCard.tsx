'use client'

import { useState } from 'react'
import Link from 'next/link'
import DigiCharacter from '@gc/shared/components/DigiCharacter'
import { NOTIFS_CHANGED_EVENT } from '@/components/dashboard/NotificationsBell'
import type { Notification } from '@/lib/notifications/collect'

// One notification card. A DiGi nudge is an informational step in, so opening
// it counts as handled: on tap it marks the prompt read (keepalive, so it
// lands even as the page navigates away) and it is gone from the bell next
// time. A school reminder clears right here without leaving the page: a weekly
// routine is cleared for the week (acknowledged, kept for next time), a one off
// is cleared for good. The others (approve, a child's ask) clear when the
// parent actually does the thing on the target page, not on a stray tap.

const KIND_LABEL: Record<Notification['kind'], string> = {
  approve: 'Approve', ask: 'A request', digi: 'DiGi', school: 'School', device: 'Device time',
  screen: 'Screen time ask', win: 'A win', tell: 'Your child told you',
}

function ctaLabel(n: Notification): string {
  if (n.kind === 'approve') return 'Approve the stars'
  if (n.kind === 'ask') return 'See the request'
  if (n.kind === 'device' || n.kind === 'screen') return 'See the timer'
  if (n.kind === 'win') return 'Send a well done'
  if (n.kind === 'tell') return 'What to say'
  if (n.kind === 'digi' && n.cta) return n.cta
  if (n.kind === 'digi') return n.href.includes('/printables') ? 'Open Printables' : n.href.includes('/lessons') ? 'Open Lessons' : 'Talk it through'
  return 'Open'
}

/** A child's Tell my grown up, opened by the parent. Best effort, keepalive so
 *  it lands as the page navigates to DiGi. */
export function markToldSeen(notificationId: string) {
  // "I need to show you something" tells the child when it is opened, so only
  // the page itself says so, once it is on screen (MarkShowOpened). A tap that
  // never lands must not tell a child somebody has seen it.
  if (notificationId.startsWith('show-')) return
  try {
    fetch('/api/notifications/told', {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: notificationId.replace(/^tell-/, '') }), keepalive: true,
    }).catch(() => {})
    notifsChanged()
  } catch { /* the link still opens */ }
}

function notifsChanged() {
  try { window.dispatchEvent(new Event(NOTIFS_CHANGED_EVENT)) } catch { /* SSR safety */ }
}

function CardShell({ n, children }: { n: Notification; children: React.ReactNode }) {
  const isDigi = n.kind === 'digi'
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '11px' }}>
        <span style={{
          flexShrink: 0, width: 48, height: 48, borderRadius: 'var(--radius-tile)',
          background: n.urgent ? '#FDECEC' : isDigi ? 'var(--terracotta-lt)' : 'var(--cream)',
          border: 'var(--edge)', boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xl)',
        }}>
          {isDigi ? <DigiCharacter mood="speak" size={32} once /> : n.icon}
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: n.urgent ? '#B93B3F' : 'var(--terracotta-dark)' }}>
              {KIND_LABEL[n.kind]}
            </span>
            {n.urgent && <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#E5484D', display: 'inline-block' }} />}
          </span>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.3, marginTop: '3px' }}>
            {n.title}
          </span>
        </span>
      </div>
      <Teaser text={n.body} whole={n.kind === 'tell'} />
      {children}
    </>
  )
}

// A teaser, not the whole thing (Justin, 30 November 2026: "the alert should
// be shrunk to expand to see all text otherwise too much"). A DiGi news card
// carried fourteen lines, so one alert filled the phone. Mobbin agrees across
// Slack, Reddit, Expedia and Luma: two lines of body, then a tap for the rest.
// Short bodies (a school reminder, "a timer is running") show whole and get no
// toggle, because a "Read more" that reveals nothing is a broken promise.
//
// Never a child asking for help (Justin, 22 December 2026: "Show them in
// full"). On a phone the photo alert stopped at "Ask what it is before you
// look. If it i...", which hid the one line that keeps a parent from looking.
const TEASER_CHARS = 110

function Teaser({ text, whole = false }: { text: string; whole?: boolean }) {
  const [open, setOpen] = useState(false)
  const long = !whole && text.length > TEASER_CHARS
  const toggle = (e: React.MouseEvent) => {
    // The card is a link; reading more must not open it.
    e.preventDefault()
    e.stopPropagation()
    setOpen(o => !o)
  }
  return (
    <div style={{ margin: '0 0 14px' }}>
      <p style={{
        fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: 0, whiteSpace: 'pre-line',
        ...(long && !open ? { display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' } : {}),
      }}>
        {text}
      </p>
      {long && (
        <button onClick={toggle} aria-expanded={open} style={{
          background: 'none', border: 'none', padding: '6px 0', minHeight: 44, cursor: 'pointer',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)',
          textDecoration: 'underline', textUnderlineOffset: 3,
        }}>
          {open ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  )
}

const cardStyle = (n: Notification): React.CSSProperties => ({
  display: 'block', textDecoration: 'none', background: '#fff',
  border: `2px solid ${n.urgent ? '#E5484D' : 'var(--ink)'}`,
  borderRadius: 'var(--radius-card)', padding: '18px 18px 16px',
  boxShadow: n.urgent ? '0 4px 0 #B93B3F' : 'var(--lift)',
})

const pill = (n: Notification): React.CSSProperties => ({
  display: 'inline-flex', alignItems: 'center', gap: '7px',
  background: n.urgent ? '#E5484D' : 'var(--terracotta)', color: n.urgent ? '#fff' : 'var(--ink)',
  borderRadius: 'var(--radius-tile)', padding: '10px 16px', border: 'none', cursor: 'pointer',
  fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
  boxShadow: n.urgent ? '0 4px 0 #B93B3F' : '0 4px 0 var(--terracotta-dark)',
})

export default function NotificationCard({ n }: { n: Notification }) {
  const [cleared, setCleared] = useState(false)
  const [busy, setBusy] = useState(false)
  if (cleared) return null

  // School reminders clear in place. A weekly routine is acknowledged for the
  // week and kept; a one off is done for good. Either way the card folds away
  // and the bell re-counts at once.
  if (n.kind === 'school') {
    const id = n.id.replace(/^school-/, '')
    const clearIt = async () => {
      if (busy) return
      setBusy(true)
      setCleared(true)
      notifsChanged()
      try {
        await fetch('/api/school/actions', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(n.recurring ? { id, clear_today: true } : { id, status: 'done' }),
        })
      } catch { /* the card is already gone locally, it reconciles on reload */ }
    }
    return (
      <div style={cardStyle(n)}>
        <CardShell n={n}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button onClick={clearIt} disabled={busy} style={pill(n)}>
              {n.recurring ? 'Clear for this week ✓' : 'Got it, clear ✓'}
            </button>
            <Link href="/dashboard/school" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>
              Open school
            </Link>
          </div>
        </CardShell>
      </div>
    )
  }

  // THE CHILD'S SIDE OF THE LINK, ACTED ON IN PLACE (13 October 2026).
  // A screen time ask says yes here, through the same route the timer page
  // uses, so the child's Start lights up without the parent hunting for it.
  // A win sends a well done the child reads on their home. Both optimistic,
  // like approve: the decision is made, the card folds, the bell re-counts.
  if (n.kind === 'screen' || n.kind === 'win') {
    const act = async (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (busy) return
      setBusy(true)
      setCleared(true)
      notifsChanged()
      try {
        if (n.kind === 'screen') {
          await fetch('/api/quests/time/request', {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: n.id.replace(/^screen-/, ''), status: 'approved' }),
          })
        } else {
          await fetch('/api/kid/well-done', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ childId: n.childId, ref: n.ref }),
          })
        }
      } catch { /* gone locally, reconciles on reload */ }
    }
    return (
      <div style={cardStyle(n)}>
        <CardShell n={n}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button onClick={act} disabled={busy} style={pill(n)}>
              {n.kind === 'screen' ? 'Say yes ✓' : 'Send a well done ⭐'}
            </button>
            <Link href={n.href} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>
              {n.kind === 'screen' ? 'Open the timer' : n.ref?.startsWith('lesson:') ? 'See their lessons' : 'See their week'}
            </Link>
          </div>
        </CardShell>
      </div>
    )
  }

  // Approve lands the stars HERE.
  //
  // Justin: "can we make this approve button actually approve instead of going
  // to jobs page". The button said "Approve the stars" and approved nothing: it
  // navigated to the manage board, where the parent had to find the same job
  // again and press a second, different button. A button that names an action
  // and performs a navigation is the thing this whole hub was built to stop.
  //
  // Both flavours of approve carry the row id in the notification id already,
  // because the feed builds them as `tick-<id>` and `printable-<id>`, so there
  // is nothing new to plumb and each goes to the endpoint the board already
  // uses. The child gets the same push either way, since that lives in the
  // route rather than in whichever screen the parent tapped.
  //
  // Optimistic: the card folds away at once and the bell re-counts, because a
  // parent tapping approve has decided, and a spinner on a decision that has
  // already been made just makes the app feel slow. A failure reconciles on the
  // next load, when the tick is still pending and the card is simply back.
  if (n.kind === 'approve') {
    const isPrintable = n.id.startsWith('printable-')
    const rowId = n.id.replace(/^(tick|printable)-/, '')
    const approve = async (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (busy) return
      setBusy(true)
      setCleared(true)
      notifsChanged()
      try {
        await fetch(isPrintable ? '/api/printables/confirm' : '/api/quests/approve', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(isPrintable
            ? { id: rowId, decision: 'confirm' }
            : { tick_id: rowId, decision: 'approve' }),
        })
      } catch { /* gone locally, reconciles on reload */ }
    }
    return (
      <div style={cardStyle(n)}>
        <CardShell n={n}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button onClick={approve} disabled={busy} style={pill(n)}>
              {isPrintable ? 'Confirm the stars ✓' : 'Approve the stars ✓'}
            </button>
            {/* The board is still one tap away for a parent who wants to look
                before they say yes, or who wants to say no. */}
            <Link href={n.href} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>
              Open the board
            </Link>
          </div>
        </CardShell>
      </div>
    )
  }

  // Everything else: the whole card is the link. A DiGi nudge marks itself
  // acted as it opens, so it clears from the bell.
  const isDigi = n.kind === 'digi'
  const onClick = () => {
    // Ask before you tap: opening it is the parent seeing it, so it leaves
    // Home and the bell (DiGi feature F).
    if (n.kind === 'tell') { markToldSeen(n.id); return }
    if (!isDigi) return
    const id = n.id.replace(/^digi-/, '')
    try {
      fetch('/api/digi/prompts', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: 'acted' }), keepalive: true,
      }).catch(() => {})
      notifsChanged()
    } catch { /* clearing is best effort, the link still opens */ }
  }

  // Not for me.
  //
  // A DiGi nudge only ever cleared by being TAPPED, which marks it acted. So
  // the only way to make one go away was to open it, and a parent who read the
  // card and decided it was not for them had no way of saying so. Justin: "we
  // should also have an option to dismiss these notifications."
  //
  // The route has taken status 'dismissed' since it was written and nothing on
  // this screen ever sent it. Same shape as the six other things found today:
  // the capability existed and had no way to be reached.
  //
  // Dismissed, not acted, so the two stay distinguishable in the data. A parent
  // waving one away is useful signal about what DiGi should raise next, and
  // recording it as acted would quietly teach it the opposite lesson.
  const dismiss = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (busy) return
    setBusy(true)
    setCleared(true)
    notifsChanged()
    try {
      await fetch('/api/digi/prompts', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: n.id.replace(/^digi-/, ''), status: 'dismissed' }),
      })
    } catch { /* gone locally, reconciles on reload */ }
  }

  return (
    <div style={{ position: 'relative' }}>
      <Link href={n.href} onClick={onClick} style={cardStyle(n)}>
        <CardShell n={n}>
          <span style={pill(n)}>
            {ctaLabel(n)}
            <span style={{ fontSize: 'var(--text-md)' }} aria-hidden>→</span>
          </span>
        </CardShell>
      </Link>
      {isDigi && (
        <button
          onClick={dismiss}
          aria-label="Not for me, hide this"
          style={{
            position: 'absolute', top: 10, right: 12, background: 'none', border: 'none',
            cursor: 'pointer', color: 'var(--ink-light)', fontSize: 'var(--text-base)', padding: '6px 8px', lineHeight: 1,
          }}
        >
          ✕
        </button>
      )}
    </div>
  )
}
