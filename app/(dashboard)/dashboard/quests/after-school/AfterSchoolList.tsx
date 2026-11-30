'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import QRCode from 'qrcode'
import HappyIcon from '@/components/kid/HappyIcon'
import AfterSchoolChart from '@/components/quests/AfterSchoolChart'
import StarCutSheet from '@/components/quests/StarCutSheet'
import { jobIconFor } from '@/lib/quests/job-icon'
import { scheduleLabel } from '@/lib/quests/due'
import { canPrintHere } from '@/lib/kid/print-anywhere'
import { starWeekStart } from '@/lib/quests/star-week'
import {
  HOMEWORK_CHIPS, HOME_CHIPS, LIST_JOB_STARS, emojiForTitle, listFor, onList, chartSectionsFor, weekDates,
  type ListChip, type ListQuest, type ProposedTick,
} from '@/lib/quests/after-school'

// The After school list, the parent's side.
//
// Round 1 (30 November 2026): Jomo's one box and one tap suggestions, Life
// Reset's grouped chips, Stoic's "blocked until you check in" line.
//
// Round 2, the same evening. Justin: "this all needs to be one beautiful
// chart... all on one page for jobs and easy to use... Apple style UX... make
// sure preview and print button works." So the page is now one scroll in the
// shape of an iOS grouped list (WHOOP's plan overview on Mobbin: a section per
// kind of job, each job a row), and the chart is previewed live at the bottom
// of the same page, exactly as it prints, with Print beside it. Every job the
// child has is on that chart, the After school section first.
//
// Every job here is an ordinary quest (lib/quests/after-school.ts), so the
// child sees it in their own app, ticks it, the parent approves, and the screen
// gate that already exists lets the timer start once the list is done. Nothing
// on this page grants or refuses screens itself.

type Child = { id: string; name: string }
type Tick = { id: string; quest_id: string; child_id: string | null; tick_date: string; status: string }
type Quest = ListQuest & { stars?: number | null; schedule_days?: number[] | null }

// The iOS grouped list, in our ink and butter: a small header outside the
// card, rows inside it with hairlines between.
const GROUP: React.CSSProperties = {
  background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)',
  overflow: 'hidden', marginBottom: 8,
}
const GROUP_HEAD: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em',
  textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '26px 4px 8px',
}
const GROUP_FOOT: React.CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.45, margin: '0 4px 6px' }
const ROW: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 12, minHeight: 60, padding: '10px 14px' }
const HAIRLINE = '1px solid var(--ink-light)'
const BODY: React.CSSProperties = { fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: 0 }
const H2: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)',
  letterSpacing: '-0.01em', lineHeight: 1.15, margin: '0 0 6px',
}
const CARD: React.CSSProperties = { ...GROUP, padding: 18, marginTop: 26 }
const EYEBROW: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em',
  textTransform: 'uppercase', color: 'var(--terracotta-dark)', margin: '0 0 8px',
}
const PILL_BTN: React.CSSProperties = {
  minHeight: 40, padding: '7px 14px', borderRadius: 'var(--radius-pill)', border: 'var(--edge)', background: 'var(--white)',
  cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)', whiteSpace: 'nowrap',
}

function todayKey(): string {
  // The day key the child's tick and the screen gate use.
  return new Date().toISOString().slice(0, 10)
}

function isWeekend(): boolean {
  const d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short' }).format(new Date())
  return d === 'Sat' || d === 'Sun'
}

const DAY_SHORT: Record<string, string> = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' }

function Switch({ on, label, onClick, disabled }: { on: boolean; label: string; onClick: () => void; disabled?: boolean }) {
  // The button is the full 44px tap target; the drawn switch sits inside it.
  return (
    <button
      type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} disabled={disabled}
      style={{ width: 56, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', flexShrink: 0, cursor: 'pointer', padding: 0 }}
    >
      <span aria-hidden style={{ width: 52, height: 32, borderRadius: 'var(--radius-pill)', border: 'var(--edge)', background: on ? 'var(--retro-green)' : 'var(--cream)', position: 'relative', boxSizing: 'border-box', display: 'block' }}>
        <span style={{ position: 'absolute', top: 2, left: on ? 22 : 2, width: 24, height: 24, borderRadius: '50%', background: 'var(--white)', border: 'var(--edge)', boxSizing: 'border-box', transition: 'left 0.15s' }} />
      </span>
    </button>
  )
}

export default function AfterSchoolList({ initialChild }: { initialChild: string | null }) {
  const [children, setChildren] = useState<Child[]>([])
  const [quests, setQuests] = useState<Quest[]>([])
  const [ticks, setTicks] = useState<Tick[]>([])
  const [active, setActive] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [typed, setTyped] = useState('')
  const [everyone, setEveryone] = useState(false)
  const [busy, setBusy] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [qr, setQr] = useState<string | null>(null)
  // The cut out star sheet prints after the chart unless this is turned off.
  const [withStars, setWithStars] = useState(true)
  // A4 for most kitchens, A3 for a bigger chart on the fridge.
  const [paper, setPaper] = useState<'a4' | 'a3'>('a4')

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/quests', { cache: 'no-store' })
      if (!res.ok) throw new Error('load')
      const d = await res.json()
      const kids: Child[] = (d.children ?? []).map((c: { id: string; name: string }) => ({ id: c.id, name: c.name }))
      setChildren(kids)
      setQuests(d.quests ?? [])
      setTicks(d.ticks ?? [])
      setActive(prev => prev ?? (kids.some(k => k.id === initialChild) ? initialChild : kids[0]?.id ?? null))
      setError(null)
    } catch {
      setError('Could not load the list. Check your connection and refresh.')
    }
    setLoading(false)
  }, [initialChild])

  useEffect(() => { load() }, [load])

  // Arriving from the QR code on the fridge print lands on the photo card.
  useEffect(() => {
    if (!loading && typeof window !== 'undefined' && window.location.hash === '#photo') {
      document.getElementById('photo')?.scrollIntoView({ block: 'start' })
    }
  }, [loading])

  // The preview carries the same QR code the printed sheet does.
  useEffect(() => {
    if (!active || typeof window === 'undefined') return
    let live = true
    QRCode.toString(`${window.location.origin}/dashboard/quests/after-school?child=${encodeURIComponent(active)}#photo`, {
      type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1A1A2E', light: '#FFFFFF' }, // hex-ok: QR code SVG string, a custom property cannot reach inside it
    }).then(s => { if (live) setQr(s) }).catch(() => { if (live) setQr(null) })
    return () => { live = false }
  }, [active])

  const child = children.find(c => c.id === active) ?? null
  const name = child?.name && child.name !== 'Your child' ? child.name : 'your child'
  const list = useMemo(() => (active ? listFor(quests, active) : []), [quests, active])
  const sections = useMemo(() => (active ? chartSectionsFor(quests, active) : []), [quests, active])
  const others = sections.find(s => s.key === 'other')?.rows ?? []
  const today = todayKey()
  const tickFor = (questId: string) => ticks.find(t => t.quest_id === questId && t.tick_date === today && (t.child_id === active || t.child_id === null))
  const gated = list.filter(q => q.blocks_screens)
  const gatedDone = gated.filter(q => tickFor(q.id)?.status === 'approved').length

  function flash(msg: string) {
    setNote(msg)
    window.setTimeout(() => setNote(n => (n === msg ? null : n)), 3200)
  }

  async function add(title: string, emoji?: string) {
    const clean = title.trim().replace(/\s+/g, ' ').slice(0, 120)
    if (!clean || !active || busy) return
    const targets = everyone ? children : children.filter(c => c.id === active)
    const fresh = targets.filter(c => !onList(quests, c.id, clean))
    if (fresh.length === 0) { flash(`${clean} is already on the list`); return }
    setBusy('add'); setError(null)
    let ok = 0
    for (const c of fresh) {
      const res = await fetch('/api/quests', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: clean, emoji: emoji ?? emojiForTitle(clean), stars: LIST_JOB_STARS,
          schedule: 'weekdays', band: 'after_school', blocks_screens: true, child_id: c.id,
          // One buzz per child for the add, sent below, not one per job.
          quiet: true,
        }),
      }).catch(() => null)
      if (res?.ok) {
        ok += 1
        fetch('/api/quests/ping', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ child_id: c.id, message: `New on your after school list: ${clean}. It comes before screens.` }),
        }).catch(() => {})
      }
    }
    await load()
    setBusy(null)
    if (ok === 0) { setError('That did not save. Check your connection and try again.'); return }
    setTyped('')
    flash(everyone && fresh.length > 1 ? `${clean} added for everyone` : `${clean} added for ${fresh[0].name}`)
  }

  // "Same as Alma": a brother or sister's list copied across in one tap, then
  // the parent takes off what does not fit. Justin's three share most of their
  // home jobs, so this saves the most typing of anything on the page. Only
  // jobs not already on this child's list are copied, with their own
  // before screens setting, and the child hears one buzz for the lot.
  async function copyFrom(fromId: string) {
    if (!active || busy) return
    const from = children.find(c => c.id === fromId)
    const fresh = listFor(quests, fromId).filter(q => q.child_id === fromId && !onList(quests, active, q.title))
    if (!from || fresh.length === 0) return
    setBusy('copy'); setError(null)
    let ok = 0
    for (const q of fresh) {
      const res = await fetch('/api/quests', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: q.title, emoji: q.emoji ?? emojiForTitle(q.title), stars: q.stars ?? LIST_JOB_STARS,
          schedule: 'weekdays', band: 'after_school', blocks_screens: q.blocks_screens !== false, child_id: active, quiet: true,
        }),
      }).catch(() => null)
      if (res?.ok) ok += 1
    }
    if (ok > 0) {
      fetch('/api/quests/ping', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: active, message: `Your after school list has ${ok} new job${ok === 1 ? '' : 's'}. They come before screens.` }),
      }).catch(() => {})
    }
    await load()
    setBusy(null)
    if (ok === 0) { setError('That did not copy. Check your connection and try again.'); return }
    flash(`Copied ${ok} job${ok === 1 ? '' : 's'} from ${from.name}. Tap any that do not fit to take them off.`)
  }

  async function setGate(q: Quest, on: boolean) {
    setBusy(q.id)
    // A job that is on the list only because it was flagged before screens
    // moves into the after school band as the flag comes off, so the switch
    // never makes a row vanish under the parent's thumb.
    const res = await fetch('/api/quests', {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quest_id: q.id, blocks_screens: on, ...(q.band !== 'after_school' ? { band: 'after_school' } : {}) }),
    }).catch(() => null)
    if (!res?.ok) setError('That did not save. Try again.')
    await load()
    setBusy(null)
  }

  async function remove(q: Quest) {
    setBusy(q.id)
    const res = await fetch('/api/quests', {
      method: 'DELETE', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quest_id: q.id }),
    }).catch(() => null)
    if (!res?.ok) setError('That did not come off. Try again.')
    setOpen(null)
    await load()
    setBusy(null)
  }

  async function approve(q: Quest, tick?: Tick) {
    setBusy(q.id)
    const res = await fetch('/api/quests/approve', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tick ? { tick_id: tick.id, decision: 'approve' } : { quest_id: q.id, child_id: active }),
    }).catch(() => null)
    if (!res?.ok) setError('That did not save. Try again.')
    await load()
    setBusy(null)
  }

  // The print page asks for the dialog as soon as it opens. Inside an
  // installed iPhone app no dialog can open at all (lib/kid/print-anywhere),
  // so there the same link opens in Safari, which can print.
  function safariIfNeeded(e: React.MouseEvent<HTMLAnchorElement>) {
    if (canPrintHere()) return
    e.preventDefault()
    window.open(e.currentTarget.href, '_blank', 'noopener')
  }

  if (loading) return <div style={{ height: 240, opacity: 0.35 }} aria-hidden />

  if (children.length === 0) {
    return (
      <div style={{ maxWidth: 620, margin: '0 auto', padding: '22px 16px 48px' }}>
        <h1 style={{ fontSize: 'clamp(1.8rem, 6vw, 2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', margin: '0 0 8px' }}>After school list</h1>
        <p style={BODY}>Add a child on Quests first, then their list lives here.</p>
        <Link href="/dashboard/quests" className="btn btn-gold" style={{ marginTop: 16, textDecoration: 'none' }}>Go to Quests</Link>
      </div>
    )
  }

  const chipOn = (c: ListChip) => (everyone ? children.every(k => onList(quests, k.id, c.title)) : !!active && onList(quests, active, c.title))
  const weekend = isWeekend()
  // The live chart: this star week's ticks laid onto the same grid that
  // prints, so the app and the fridge show one chart. Approved fills the
  // box, a tick waiting on a yes goes dashed.
  const thisWeek = weekDates(starWeekStart())
  const live: Record<string, 'approved' | 'pending'> = {}
  for (const t of ticks) {
    const day = thisWeek.indexOf(t.tick_date)
    if (day < 0 || (t.child_id !== active && t.child_id !== null)) continue
    if (t.status === 'approved' || t.status === 'pending') live[`${t.quest_id}|${day}`] = t.status
  }
  const todayIdx = thisWeek.indexOf(today)
  const sunday = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short' }).format(new Date()) === 'Sun'
  const allDone = gated.length > 0 && gatedDone === gated.length

  return (
    <div style={{ maxWidth: 620, margin: '0 auto', padding: '22px 16px 64px' }}>
      <Link href="/dashboard/quests" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em', margin: '-10px 0 2px' }}>
        ← Quests
      </Link>
      <h1 style={{ fontSize: 'clamp(2rem, 7vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 6px' }}>
        After school list
      </h1>
      <p style={{ ...BODY, fontSize: 'var(--text-md)', marginBottom: 16 }}>
        The jobs that come before screens, and one star chart for the fridge.
      </p>

      {/* The iOS segmented control: one segment per child. */}
      {children.length > 1 && (
        <div role="tablist" aria-label="Whose list" style={{ display: 'flex', gap: 4, padding: 4, background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)', marginBottom: 14, overflowX: 'auto' }}>
          {children.map(c => {
            const on = c.id === active
            return (
              <button
                key={c.id} role="tab" aria-selected={on}
                onClick={() => { setActive(c.id); setOpen(null) }}
                style={{
                  flex: '1 0 auto', minHeight: 44, padding: '8px 16px', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                  border: on ? 'var(--edge)' : '2px solid transparent', background: on ? 'var(--butter)' : 'transparent',
                  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)',
                }}
              >
                {c.name}
              </button>
            )
          })}
        </div>
      )}

      {/* The Stoic line: what the gate will do today, said plainly. */}
      {list.length > 0 && (
        <div role="status" style={{
          ...GROUP, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
          background: weekend ? 'var(--cream)' : allDone ? 'var(--tint-green)' : 'var(--butter-lt)',
          borderColor: allDone && !weekend ? 'var(--retro-green)' : 'var(--ink)',
        }}>
          <span aria-hidden style={{ width: 48, height: 48, borderRadius: 'var(--radius-tile)', background: 'var(--white)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <HappyIcon name={allDone || weekend ? 'tv' : 'lock'} size={32} />
          </span>
          <div style={{ minWidth: 0 }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.2, margin: 0 }}>
              {weekend
                ? 'Weekend. The list is back on Monday.'
                : gated.length === 0
                  ? `Nothing on ${name}'s list holds screens today.`
                  : allDone
                    ? `All done. Screens unlocked for ${name}.`
                    : `${gatedDone} of ${gated.length} done today`}
            </p>
            {!weekend && gated.length > 0 && !allDone && (
              <p style={{ ...BODY, fontSize: 'var(--text-sm)', marginTop: 2 }}>The screen timer waits until each one is ticked and you have said yes.</p>
            )}
          </div>
        </div>
      )}

      {note && (
        <div role="status" style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--retro-green)', color: 'var(--white)', borderRadius: 'var(--radius-tile)', padding: '12px 15px', margin: '12px 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>
          <span aria-hidden>✓</span> {note}
        </div>
      )}
      {error && (
        <p role="alert" style={{ ...BODY, color: 'var(--ink)', fontWeight: 700, background: 'var(--pastel-pink)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 14px', margin: '12px 0' }}>
          {error}
        </p>
      )}

      {/* Sunday is when the paper week comes back into the app. */}
      {sunday && list.length > 0 && (
        <a href="#photo" style={{ ...GROUP, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', marginTop: 12, background: 'var(--butter)', textDecoration: 'none', color: 'var(--ink)' }}>
          <span aria-hidden style={{ width: 48, height: 48, borderRadius: 'var(--radius-tile)', background: 'var(--white)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <HappyIcon name="camera" size={32} />
          </span>
          <span style={{ minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', lineHeight: 1.2 }}>It&apos;s Sunday. Snap the fridge chart</span>
            <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2 }}>One photo and {name}&apos;s week updates here, then print next week&apos;s.</span>
          </span>
        </a>
      )}

      {/* ── After school, before screens ─────────────────────────────── */}
      <p style={GROUP_HEAD}>After school, before screens</p>
      <div style={GROUP}>
        {list.map((q, i) => {
          const tick = tickFor(q.id)
          const done = tick?.status === 'approved'
          const waiting = tick?.status === 'pending'
          const isOpen = open === q.id
          return (
            <div key={q.id} style={{ borderTop: i === 0 ? 'none' : HAIRLINE, background: done ? 'var(--tint-green)' : 'var(--white)' }}>
              <div style={ROW}>
                <button
                  type="button" onClick={() => setOpen(isOpen ? null : q.id)} aria-expanded={isOpen}
                  style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', minHeight: 44 }}
                >
                  <HappyIcon name={jobIconFor(q.emoji, q.title)} size={30} />
                  <span style={{ minWidth: 0 }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25, overflowWrap: 'anywhere' }}>{q.title}</span>
                    <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                      {q.blocks_screens ? 'Before screens' : 'Does not hold screens'}
                    </span>
                  </span>
                </button>
                {weekend ? null : done ? (
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', color: 'var(--retro-green-dark)', whiteSpace: 'nowrap' }}>Done ✓</span>
                ) : waiting ? (
                  <button onClick={() => approve(q, tick)} disabled={busy === q.id} style={{ ...PILL_BTN, background: 'var(--butter)' }}>Say yes</button>
                ) : (
                  <button onClick={() => approve(q)} disabled={busy === q.id} style={PILL_BTN}>Mark done</button>
                )}
              </div>
              {isOpen && (
                <div style={{ padding: '0 14px 12px 56px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 600 }}>Holds screens until done</span>
                    <Switch on={!!q.blocks_screens} label={`${q.title} holds screens`} onClick={() => setGate(q, !q.blocks_screens)} disabled={busy === q.id} />
                  </div>
                  <button
                    type="button" onClick={() => remove(q)} disabled={busy === q.id}
                    style={{ alignSelf: 'flex-start', minHeight: 44, background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--coral-dark)' }}
                  >
                    Take {q.title} off the list
                  </button>
                </div>
              )}
            </div>
          )
        })}

        {/* The Reminders style add row, always the last row of the list. */}
        <form onSubmit={e => { e.preventDefault(); add(typed) }} style={{ ...ROW, borderTop: list.length ? HAIRLINE : 'none' }}>
          <span aria-hidden style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--butter)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0, boxSizing: 'border-box' }}>+</span>
          <label htmlFor="asl-add" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
            {everyone ? 'Add a job for everyone' : `Add a job for ${name}`}
          </label>
          <input
            id="asl-add" value={typed} onChange={e => setTyped(e.target.value)}
            placeholder={everyone ? 'Add a job for everyone' : `Add a job for ${name}`}
            maxLength={120} autoComplete="off"
            style={{ flex: 1, minWidth: 0, minHeight: 44, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)' }}
          />
          {typed.trim() && (
            <button type="submit" className="btn btn-gold" disabled={busy === 'add'} style={{ minHeight: 40, padding: '8px 16px', fontSize: 'var(--text-base)' }}>
              {busy === 'add' ? 'Adding' : 'Add'}
            </button>
          )}
        </form>
        {children.length > 1 && (
          <div style={{ ...ROW, borderTop: HAIRLINE, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>Add for everyone</span>
            <Switch on={everyone} label="Add for everyone" onClick={() => setEveryone(v => !v)} />
          </div>
        )}
        {active && children.filter(c => c.id !== active).map(c => {
          const missing = listFor(quests, c.id).filter(q => q.child_id === c.id && !onList(quests, active, q.title)).length
          if (missing === 0) return null
          return (
            <div key={c.id} style={{ ...ROW, borderTop: HAIRLINE, justifyContent: 'space-between' }}>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>Same as {c.name}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>{missing} job{missing === 1 ? '' : 's'} {name} does not have yet</span>
              </span>
              <button type="button" onClick={() => copyFrom(c.id)} disabled={!!busy} style={PILL_BTN}>
                {busy === 'copy' ? 'Copying' : 'Copy'}
              </button>
            </div>
          )
        })}
      </div>
      <p style={GROUP_FOOT}>Every school day. Tap a job to change it. They land on {everyone ? 'every child' : `${name}'s`} app straight away.</p>

      {/* One tap suggestions, grouped. */}
      {[{ label: 'Homework', chips: HOMEWORK_CHIPS }, { label: 'Home', chips: HOME_CHIPS }].map(group => (
        <div key={group.label} style={{ marginTop: 14 }}>
          <p style={{ ...GROUP_HEAD, margin: '0 4px 8px' }}>{group.label}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {group.chips.map(c => {
              const on = chipOn(c)
              return (
                <button
                  key={c.title} type="button" onClick={() => add(c.title, c.emoji)} disabled={on || busy === 'add'}
                  aria-label={on ? `${c.title}, on the list` : `Add ${c.title}`}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 7, minHeight: 44, padding: '8px 14px 8px 10px',
                    borderRadius: 'var(--radius-pill)', border: 'var(--edge)', cursor: on ? 'default' : 'pointer',
                    background: on ? 'var(--cream)' : 'var(--white)', opacity: on ? 0.65 : 1,
                    fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink)',
                  }}
                >
                  <HappyIcon name={jobIconFor(c.emoji, c.title)} size={22} />
                  {c.title}
                  <span aria-hidden style={{ fontWeight: 900, color: on ? 'var(--retro-green)' : 'var(--terracotta-dark)' }}>{on ? '✓' : '+'}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* ── Their other jobs ──────────────────────────────────────────── */}
      <p style={GROUP_HEAD}>{name}&apos;s other jobs</p>
      <div style={GROUP}>
        {others.length === 0 ? (
          <p style={{ ...BODY, padding: '14px 16px' }}>No other jobs yet. Anything you add on Manage jobs shows here and on the chart.</p>
        ) : others.map((r, i) => {
          const q = quests.find(x => x.id === r.id)
          return (
            <div key={r.id} style={{ ...ROW, borderTop: i === 0 ? 'none' : HAIRLINE }}>
              <HappyIcon name={jobIconFor(r.emoji, r.title)} size={28} />
              <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', overflowWrap: 'anywhere' }}>{r.title}</span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>{q ? scheduleLabel(q.schedule ?? null, q.schedule_days ?? null) : ''}</span>
            </div>
          )
        })}
      </div>
      <p style={GROUP_FOOT}>
        These go on the chart after the After school section. <Link href={`/dashboard/quests/manage?child=${active ?? ''}`} style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>Change them on Manage jobs</Link>
      </p>

      {/* ── The chart: live here, blank on the printed copy ───────────── */}
      <p style={GROUP_HEAD}>{name}&apos;s chart this week</p>
      <div id="chart" style={{ ...GROUP, padding: 16, background: 'var(--cream)' }}>
        <p style={{ ...BODY, fontSize: 'var(--text-sm)', maxWidth: 420, margin: '0 auto 12px' }}>
          Live as {name} does the jobs: a coloured star is done and agreed, a dashed one is ticked and waiting for your yes. The printed copy comes out blank, ready for the fridge.
        </p>
        <div style={{ maxWidth: 420, margin: '0 auto', border: 'var(--edge)', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--lift)', background: 'var(--white)' }}>
          {active && <AfterSchoolChart name={child?.name ?? 'Your child'} sections={sections} week={starWeekStart()} qr={qr} live={live} today={todayIdx >= 0 ? todayIdx : undefined} />}
        </div>
        {withStars && active && (
          <div style={{ maxWidth: 420, margin: '14px auto 0', border: 'var(--edge)', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--lift)', background: 'var(--white)' }}>
            <StarCutSheet name={child?.name ?? 'Your child'} sections={sections} />
          </div>
        )}
        <div style={{ ...ROW, maxWidth: 420, margin: '12px auto 0', padding: '6px 4px', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>Add the stars to cut out</span>
          <Switch on={withStars} label="Add the stars to cut out" onClick={() => setWithStars(v => !v)} />
        </div>
        <div style={{ ...ROW, maxWidth: 420, margin: '0 auto', padding: '6px 4px', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>Paper</span>
          <span role="radiogroup" aria-label="Paper size" style={{ display: 'inline-flex', gap: 4, padding: 3, background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)' }}>
            {([['a4', 'A4'], ['a3', 'A3, bigger']] as const).map(([key, label]) => (
              <button
                key={key} type="button" role="radio" aria-checked={paper === key} onClick={() => setPaper(key)}
                style={{ minHeight: 44, padding: '6px 14px', borderRadius: 'var(--radius-pill)', border: paper === key ? 'var(--edge)' : '2px solid transparent', background: paper === key ? 'var(--butter)' : 'transparent', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)' }}
              >
                {label}
              </button>
            ))}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 16 }}>
          <Link href={`/dashboard/quests/after-school/print?child=${active ?? ''}&print=1${withStars ? '' : '&stars=0'}${paper === 'a3' ? '&paper=a3' : ''}`} onClick={safariIfNeeded} className="btn btn-gold" style={{ textDecoration: 'none', minHeight: 52, padding: '12px 22px', fontSize: 'var(--text-md)' }}>
            Print {name}&apos;s chart
          </Link>
          {children.length > 1 && (
            <Link href={`/dashboard/quests/after-school/print?print=1${withStars ? '' : '&stars=0'}${paper === 'a3' ? '&paper=a3' : ''}`} onClick={safariIfNeeded} className="btn btn-outline" style={{ textDecoration: 'none', minHeight: 52, padding: '12px 22px', fontSize: 'var(--text-md)' }}>
              Print everyone
            </Link>
          )}
        </div>
      </div>
      <p style={GROUP_FOOT}>
        {withStars
          ? `The chart, then a sheet of stars cut to fit its boxes: one for every job on every day it is due. ${paper === 'a3' ? 'A3 prints everything bigger; pick A3 in the print box too.' : 'The QR code brings you back here.'}`
          : `One ${paper === 'a3' ? 'A3' : 'A4'} sheet, every job, After school first. The QR code brings you back here.`}
      </p>

      {active && list.length > 0 && <ChartPhoto key={active} childId={active} name={name} onSaved={load} />}
    </div>
  )
}

// ── Photo of the chart ──────────────────────────────────────────────────

/** Shrink a phone photo before it leaves the device: smaller, faster, and no full resolution original sent. */
async function shrink(file: File): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image()
      i.onload = () => resolve(i)
      i.onerror = reject
      i.src = url
    })
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(img.naturalWidth * scale)
    canvas.height = Math.round(img.naturalHeight * scale)
    canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.82)
  } finally {
    URL.revokeObjectURL(url)
  }
}

function ChartPhoto({ childId, name, onSaved }: { childId: string; name: string; onSaved: () => Promise<void> | void }) {
  const input = useRef<HTMLInputElement>(null)
  const [state, setState] = useState<'idle' | 'reading' | 'review' | 'saving' | 'done'>('idle')
  const [proposed, setProposed] = useState<ProposedTick[]>([])
  const [keep, setKeep] = useState<Set<string>>(new Set())
  const [message, setMessage] = useState<string | null>(null)
  const [saved, setSaved] = useState(0)

  const keyOf = (t: ProposedTick) => `${t.quest_id}|${t.date}`

  async function onFile(file: File | undefined) {
    if (!file) return
    setState('reading'); setMessage(null)
    try {
      const image = await shrink(file)
      const res = await fetch('/api/quests/after-school/photo', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: childId, image, media_type: 'image/jpeg' }),
      })
      const d = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(String(d.error ?? 'read'))
      if (!d.readable) {
        setMessage('We could not make out the chart. Try again flat on a table, in good light, with the whole sheet in the photo.')
        setState('idle'); return
      }
      const ticks: ProposedTick[] = d.ticks ?? []
      if (ticks.length === 0) {
        setMessage(`No new filled boxes on ${name}'s chart since the last update. Everything already matches.`)
        setState('idle'); return
      }
      setProposed(ticks)
      setKeep(new Set(ticks.map(keyOf)))
      setState('review')
    } catch {
      setMessage('That photo did not go through. Check your connection and try again.')
      setState('idle')
    } finally {
      if (input.current) input.current.value = ''
    }
  }

  async function confirm() {
    const chosen = proposed.filter(t => keep.has(keyOf(t)))
    if (chosen.length === 0) { setState('idle'); setProposed([]); return }
    setState('saving')
    const res = await fetch('/api/quests/approve', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ child_id: childId, ticks: chosen.map(t => ({ quest_id: t.quest_id, tick_date: t.date })) }),
    }).catch(() => null)
    if (!res?.ok) { setMessage('Those ticks did not save. Try again.'); setState('review'); return }
    const d = await res.json().catch(() => ({}))
    setSaved(Number(d.approved ?? chosen.length))
    setProposed([])
    setState('done')
    await onSaved()
  }

  const byDay = proposed.reduce<Record<string, ProposedTick[]>>((acc, t) => { (acc[t.day] ??= []).push(t); return acc }, {})

  return (
    <div id="photo" style={{ ...CARD, scrollMarginTop: 20 }}>
      <p style={EYEBROW}>Paper week into the app</p>
      <h2 style={H2}>Add a photo of the chart</h2>
      <p style={{ ...BODY, marginBottom: 6 }}>
        Take a photo of {name}&apos;s fridge sheet and we will read which stars are filled in. You check them before anything is saved.
      </p>
      <p style={{ ...BODY, fontWeight: 700, color: 'var(--ink)', marginBottom: 14 }}>
        Photograph the chart only, no people in the frame. The photo is read once and thrown away, never saved.
      </p>

      {state === 'review' ? (
        <div>
          {Object.entries(byDay).map(([day, items]) => (
            <div key={day} style={{ marginBottom: 12 }}>
              <p style={{ ...EYEBROW, color: 'var(--ink-muted)', marginBottom: 6 }}>{day}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {items.map(t => {
                  const on = keep.has(keyOf(t))
                  return (
                    <label key={keyOf(t)} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 48, padding: '8px 12px', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', background: on ? 'var(--butter-lt)' : 'var(--white)', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => setKeep(prev => { const n = new Set(prev); if (n.has(keyOf(t))) n.delete(keyOf(t)); else n.add(keyOf(t)); return n })}
                        style={{ width: 22, height: 22, accentColor: 'var(--retro-green)', flexShrink: 0 }}
                      />
                      <span style={{ flex: 1, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{t.title}</span>
                      <span aria-hidden style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)' }}>{DAY_SHORT[t.day] ?? t.day}</span>
                    </label>
                  )
                })}
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
            <button onClick={confirm} className="btn btn-gold" disabled={keep.size === 0} style={{ minHeight: 52, padding: '12px 20px', fontSize: 'var(--text-md)', opacity: keep.size ? 1 : 0.55 }}>
              Confirm {keep.size} tick{keep.size === 1 ? '' : 's'}
            </button>
            <button onClick={() => { setProposed([]); setState('idle') }} className="btn btn-outline" style={{ minHeight: 52, padding: '12px 20px', fontSize: 'var(--text-md)' }}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {state === 'done' && (
            <p role="status" style={{ ...BODY, color: 'var(--ink)', fontWeight: 700, background: 'var(--tint-green)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 14px', marginBottom: 12 }}>
              {saved} tick{saved === 1 ? '' : 's'} saved. {name}&apos;s stars are in, and their phone has been told.
            </p>
          )}
          {message && (
            <p role="status" style={{ ...BODY, color: 'var(--ink)', background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 14px', marginBottom: 12 }}>
              {message}
            </p>
          )}
          <input
            ref={input}
            id={`asl-photo-${childId}`}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={e => onFile(e.target.files?.[0])}
            style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
          />
          <button
            onClick={() => input.current?.click()}
            disabled={state === 'reading' || state === 'saving'}
            className="btn btn-gold"
            style={{ minHeight: 52, padding: '12px 20px', fontSize: 'var(--text-md)' }}
          >
            <HappyIcon name="camera" size={24} /> {state === 'reading' ? 'Reading the chart' : state === 'saving' ? 'Saving' : 'Add a photo of the chart'}
          </button>
        </>
      )}
    </div>
  )
}
