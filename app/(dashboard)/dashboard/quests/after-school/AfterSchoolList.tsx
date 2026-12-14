'use client'

import { questDueToday } from '@/lib/quests/due'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import QRCode from 'qrcode'
import HappyIcon from '@/components/kid/HappyIcon'
import AfterSchoolChart from '@/components/quests/AfterSchoolChart'
import DayChart from '@/components/quests/DayChart'
import StarCutSheet from '@/components/quests/StarCutSheet'
import { HappyMasthead, WavyRule, Ribbon } from '@/components/kid/HappyNewsBits'
import JobsChartBoard, { type BoardRowExtra, type BoxState } from '@/components/quests/JobsChartBoard'
import type { PickerJob } from '@/components/quests/JobPicker'
import { jobIconFor } from '@/lib/quests/job-icon'
import { suggestJobs } from '@/lib/quests/job-suggestions'
import { starWeekStart } from '@/lib/quests/star-week'
import { STARTER_JOBS, chartTip, countdownForWeek, themeForWeek } from '@/lib/quests/chart-extras'
import ChartDecor from '@/components/quests/ChartDecor'
import {
  HOMEWORK_CHIPS, HOME_CHIPS, LIST_JOB_STARS, emojiForTitle, listFor, onList, chartSectionsFor, BONUS_PLACEHOLDER_ID, jobSections, chartSlot, weekDates, norm, chartDays, CHART_DAYS,
  type ChartSlot,
  type ListQuest, type ProposedTick,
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

type Child = { id: string; name: string; age_band?: string | null; date_of_birth?: string | null; chart_style?: string | null; no_phone?: boolean | null }
type Tick = { id: string; quest_id: string; child_id: string | null; tick_date: string; status: string }
type Quest = ListQuest & { stars?: number | null; schedule_days?: number[] | null; steps?: string[] | null }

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
const STEP_BTN: React.CSSProperties = {
  width: 44, height: 44, borderRadius: '50%', border: 'var(--edge)', background: 'var(--white)', cursor: 'pointer',
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1,
}
type WhenKey = 'weekdays' | 'daily' | 'weekend'
const WHEN: { key: WhenKey; label: string }[] = [
  { key: 'weekdays', label: 'School days' },
  { key: 'daily', label: 'Every day' },
  { key: 'weekend', label: 'Weekends' },
]
// Where in the day a job sits. It decides the job's section on the chart.
const SLOT_CHOICES: { key: ChartSlot; label: string }[] = [
  { key: 'morning', label: 'Before school' },
  { key: 'after', label: 'After school' },
  { key: 'evening', label: 'Before bed' },
  { key: 'other', label: 'Any time' },
  { key: 'bonus', label: 'Bonus' },
]
// The plain rows under "Or pick a common job", in the order of the day.
const COMMON_JOBS: { title: string; emoji: string; slot: ChartSlot }[] = [
  // Bedroom tidy is a before bed job here, as it is in the starter set.
  ...[...HOME_CHIPS.slice(0, 2), ...HOMEWORK_CHIPS, ...HOME_CHIPS.slice(2)].filter(c => c.title !== 'Bedroom tidy').map(c => ({ ...c, slot: 'after' as const })),
  ...STARTER_JOBS.filter(j => j.band === 'evening').map(j => ({ title: j.title, emoji: j.emoji, slot: 'evening' as const })),
]
const HOW_KEY = 'gc-chart-how-seen'
const PILL_BTN: React.CSSProperties = {
  minHeight: 40, padding: '7px 14px', borderRadius: 'var(--radius-pill)', border: 'var(--edge)', background: 'var(--white)',
  cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)', whiteSpace: 'nowrap',
}

function todayKey(): string {
  // The day key the child's tick and the screen gate use.
  return new Date().toISOString().slice(0, 10)
}

const DAY_SHORT: Record<string, string> = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' }

/** The Reminders style add row: a plus, one box, Add once something is typed. */
function AddRow({ id, value, onChange, onSubmit, placeholder, busy }: { id: string; value: string; onChange: (v: string) => void; onSubmit: () => void; placeholder: string; busy: boolean }) {
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit() }} style={ROW}>
      <span aria-hidden style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--butter)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0, boxSizing: 'border-box' }}>+</span>
      <label htmlFor={id} style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{placeholder}</label>
      <input
        id={id} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} maxLength={120} autoComplete="off"
        style={{ flex: 1, minWidth: 0, minHeight: 44, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)' }}
      />
      {value.trim() && (
        <button type="submit" className="btn btn-gold" disabled={busy} style={{ minHeight: 44, padding: '8px 16px', fontSize: 'var(--text-base)' }}>
          {busy ? 'Adding' : 'Add'}
        </button>
      )}
    </form>
  )
}

/**
 * Swipe a row left to take it off, the way Reminders and Mail do it (Justin,
 * 1 December 2026: "can we have like the Apple UX, swipe to delete task").
 * Sliding left uncovers a Take off button under the row; tapping it removes
 * the job. The swipe only uncovers, it never deletes by itself, because a
 * thumb scrolling the page slides sideways by accident and a job gone from a
 * child's app is not a small slip. Up and down still scrolls (pan-y). Edit
 * list stays as the way to do the same thing without a swipe.
 */
const SWIPE_OPEN = 104
function SwipeRow({ label, onRemove, disabled, children }: { label: string; onRemove: () => void; disabled?: boolean; children: React.ReactNode }) {
  const [x, setX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const start = useRef<{ x: number; y: number; from: number; horizontal: boolean | null } | null>(null)

  function onTouchStart(e: React.TouchEvent) {
    if (disabled) return
    const t = e.touches[0]
    start.current = { x: t.clientX, y: t.clientY, from: x, horizontal: null }
  }
  function onTouchMove(e: React.TouchEvent) {
    const s = start.current
    if (!s) return
    const t = e.touches[0]
    const dx = t.clientX - s.x, dy = t.clientY - s.y
    // Decide once whether this finger is swiping the row or scrolling the page.
    if (s.horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) s.horizontal = Math.abs(dx) > Math.abs(dy)
    if (!s.horizontal) return
    setDragging(true)
    setX(Math.max(-SWIPE_OPEN - 24, Math.min(0, s.from + dx)))
  }
  function onTouchEnd() {
    if (start.current?.horizontal) setX(prev => (prev < -SWIPE_OPEN / 2 ? -SWIPE_OPEN : 0))
    start.current = null
    setDragging(false)
  }
  const open = x <= -SWIPE_OPEN / 2

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <button
        type="button" onClick={() => { setX(0); onRemove() }} tabIndex={open ? 0 : -1} aria-hidden={!open} aria-label={`Take ${label} off`}
        style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: SWIPE_OPEN, minHeight: 44, border: 'none', borderLeft: 'var(--edge)', background: 'var(--coral-dark)', color: 'var(--white)', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)' }}
      >
        Take off
      </button>
      <div
        onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onTouchCancel={onTouchEnd}
        style={{ position: 'relative', background: 'inherit', transform: `translateX(${x}px)`, transition: dragging ? 'none' : 'transform 0.18s ease-out', touchAction: 'pan-y' }}
      >
        {children}
      </div>
    </div>
  )
}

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

export default function AfterSchoolList({ initialChild, initialTitle = null }: { initialChild: string | null; initialTitle?: string | null }) {
  const [children, setChildren] = useState<Child[]>([])
  const [quests, setQuests] = useState<Quest[]>([])
  const [ticks, setTicks] = useState<Tick[]>([])
  // This week's spendable stars and minutes per child, the same bank the
  // child's home and the timer read (lib/quests/bank.ts).
  const [banks, setBanks] = useState<Record<string, { balance: number; minutes: number }>>({})
  const [active, setActive] = useState<string | null>(null)
  // Child ids whose phone can be buzzed. Null until known, or if the read failed.
  const [alerts, setAlerts] = useState<string[] | null>(null)
  const [loading, setLoading] = useState(true)
  // A title on the URL (the learning page's Make it a job) waits in the add box.
  const [typed, setTyped] = useState(initialTitle ?? '')
  const [everyone, setEveryone] = useState(false)
  const [busy, setBusy] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [qr, setQr] = useState<string | null>(null)
  // The cut out star sheet prints after the chart unless this is turned off.
  const [withStars, setWithStars] = useState(true)
  const [showSheet, setShowSheet] = useState(false)
  const [ordering, setOrdering] = useState<ChartSlot | null>(null)
  // Today is the plain list; This week is the star grid.
  const [view, setView] = useState<'today' | 'week'>('today')
  const [editing, setEditing] = useState(false)
  const [picking, setPicking] = useState(false)
  const [addSlot, setAddSlot] = useState<ChartSlot>('after')
  // The three step explainer shows until a parent puts it away.
  const [how, setHow] = useState(false)
  useEffect(() => { try { setHow(window.localStorage.getItem(HOW_KEY) !== '1') } catch { setHow(true) } }, [])
  function hideHow() { setHow(false); try { window.localStorage.setItem(HOW_KEY, '1') } catch { /* private mode: it shows again next time */ } }

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/quests', { cache: 'no-store' })
      if (!res.ok) throw new Error('load')
      const d = await res.json()
      const kids: Child[] = (d.children ?? []).map((c: Child) => ({ id: c.id, name: c.name, age_band: c.age_band ?? null, date_of_birth: c.date_of_birth ?? null, chart_style: c.chart_style ?? null, no_phone: c.no_phone ?? null }))
      setAlerts(Array.isArray(d.alerts) ? d.alerts : null)
      setChildren(kids)
      setQuests(d.quests ?? [])
      setTicks(d.ticks ?? [])
      setBanks(Object.fromEntries(((d.banks ?? []) as { child_id: string; balance: number; minutes: number }[]).map(b => [b.child_id, { balance: b.balance ?? 0, minutes: b.minutes ?? 0 }])))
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
    // Any hash, not only #photo: the Print tile points at #chart and landed at the top.
    if (!loading && typeof window !== 'undefined' && window.location.hash.length > 1) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start' })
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
  const sections = useMemo(() => (active ? chartSectionsFor(quests, active) : []), [quests, active])
  // The big picture chart, kept on the child (migration 427). Shown at once,
  // put back if the save does not land.
  const picture = child?.chart_style === 'picture'
  const jobCount = sections.reduce((n, s) => n + s.rows.filter(r => r.id !== BONUS_PLACEHOLDER_ID).length, 0)
  // The day sheet (migration 428): the same field, so a child has one style.
  const day = child?.chart_style === 'day'
  const setStyle = async (next: 'standard' | 'picture' | 'day') => {
    if (!active) return
    const set = (v: string | null) => setChildren(cs => cs.map(c => (c.id === active ? { ...c, chart_style: v } : c)))
    const before = child?.chart_style ?? null
    set(next)
    const r = await fetch('/api/quests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'chart_style', child_id: active, chart_style: next }) }).catch(() => null)
    if (!r?.ok) set(before)
  }
  const togglePicture = () => setStyle(picture ? 'standard' : 'picture')
  const toggleDaySheet = () => setStyle(day ? 'standard' : 'day')
  // The same sections without the stand in bonus row: what can be ticked.
  const realSections = useMemo(() => jobSections(sections), [sections])
  const hasJobs = realSections.length > 0
  // Up to three jobs worth adding next, each with why (Justin, 12 December
  // 2026: offer which ones to add, and why). Leads with what the week lacks.
  const suggestions = useMemo(() => {
    if (!active) return []
    const titles = quests.filter(q => q.child_id === active || q.child_id === null).map(q => q.title)
    return suggestJobs({ ageBand: child?.age_band ?? null, titles })
  }, [quests, active, child?.age_band])
  const extras: Record<string, BoardRowExtra> = Object.fromEntries(quests.map(q => [q.id, { schedule: q.schedule, scheduleDays: q.schedule_days, blocksScreens: q.blocks_screens }]))
  const today = todayKey()
  const tickFor = (questId: string) => ticks.find(t => t.quest_id === questId && t.tick_date === today && (t.child_id === active || t.child_id === null))
  // Only the jobs due TODAY, which is the rule the timer itself uses
  // (time/start/route.ts). Counting every before screens job said "1 of 4"
  // on a day the timer would start after one.
  const gated = quests.filter(q => (q.child_id === active || q.child_id === null) && q.schedule !== 'once' && q.blocks_screens && questDueToday(q.schedule ?? 'daily', q.schedule_days))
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

  // Before screens is only the flag now. Which section a job sits in is its
  // time of day, set below, so a before bed job can hold screens too.
  async function setGate(q: Quest, on: boolean) {
    await patch(q, { blocks_screens: on })
  }

  // Time of day: the job's section on the chart, the print and the child's
  // reminders. After school turns before screens on, because that is what the
  // section promises; moving out of it turns it off, and the switch below can
  // put it back.
  async function setSlot(q: Quest, slot: ChartSlot) {
    await patch(q, {
      band: slot === 'morning' ? 'morning' : slot === 'evening' ? 'evening' : slot === 'after' ? 'after_school' : null,
      blocks_screens: slot === 'after',
      // The pink band at the foot: an extra, never a must, still a real job.
      is_bonus: slot === 'bonus',
    })
  }

  // The parent's own order (migration 417). The whole chart's rows are saved
  // top to bottom, so every surface that lists this child's jobs agrees.
  async function move(slot: ChartSlot, rowId: string, dir: -1 | 1) {
    if (busy) return
    const flat = realSections.map(sec => ({ key: sec.key, ids: sec.rows.map(r => r.id) }))
    const sec = flat.find(f => f.key === slot)
    if (!sec) return
    const i = sec.ids.indexOf(rowId)
    const j = i + dir
    if (i < 0 || j < 0 || j >= sec.ids.length) return
    ;[sec.ids[i], sec.ids[j]] = [sec.ids[j], sec.ids[i]]
    setBusy('order')
    const res = await fetch('/api/quests', {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order: flat.flatMap(f => f.ids) }),
    }).catch(() => null)
    if (!res?.ok) setError('The order did not save. Try again.')
    await load()
    setBusy(null)
  }

  // Start with the basics: the common set in one tap, for a child with no
  // jobs yet. One buzz for the lot.
  async function addStarters() {
    if (!active || busy) return
    setBusy('starters'); setError(null)
    let ok = 0
    for (const j of STARTER_JOBS) {
      const res = await fetch('/api/quests', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: j.title, emoji: j.emoji, stars: LIST_JOB_STARS, schedule: j.schedule, ...(j.schedule_days ? { schedule_days: j.schedule_days } : {}), band: j.band, blocks_screens: j.blocks_screens, child_id: active, quiet: true }),
      }).catch(() => null)
      if (res?.ok) ok += 1
    }
    if (ok > 0) {
      fetch('/api/quests/ping', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: active, message: `Your star chart is ready with ${ok} jobs. Tick them off as you go.` }),
      }).catch(() => {})
    }
    await load()
    setBusy(null)
    if (ok === 0) { setError('That did not save. Check your connection and try again.'); return }
    flash(`${ok} jobs added. Change the order, add your own or take any off.`)
  }

  async function setSchedule(q: Quest, when: WhenKey) {
    await patch(q, { schedule: when, schedule_days: null })
  }

  // Chosen days (Sunday 0 to Saturday 6), for the jobs that are weekly rather
  // than daily: rooms checked on Saturday, a project on Tuesday and Thursday.
  // Emptying the picker goes back to every day, never to a job due on no day.
  async function toggleDay(q: Quest, dow: number) {
    const base = q.schedule_days?.length ? q.schedule_days : chartDays(q.schedule, null).map((due, i) => due ? (i + 1) % 7 : -1).filter(d => d >= 0)
    const next = base.includes(dow) ? base.filter(d => d !== dow) : [...base, dow]
    await patch(q, next.length === 0 || next.length === 7 ? { schedule: 'daily', schedule_days: null } : { schedule_days: next.sort() })
  }

  // The little steps a big job is made of (migration 224). The child sees them
  // as a checklist under the job; the stars stay on the whole job.
  async function saveSteps(q: Quest, steps: string[]) {
    const clean = steps.map(x => x.trim().replace(/\s+/g, ' ').slice(0, 60)).filter(Boolean).slice(0, 5)
    await patch(q, { steps: clean.length ? clean : null })
  }

  async function setStars(q: Quest, stars: number) {
    await patch(q, { stars: Math.min(10, Math.max(1, stars)) })
  }

  async function patch(q: Quest, body: Record<string, unknown>) {
    setBusy(q.id)
    const res = await fetch('/api/quests', {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quest_id: q.id, ...body }),
    }).catch(() => null)
    if (!res?.ok) setError('That did not save. Try again.')
    await load()
    setBusy(null)
  }

  // One way in for every add: the typed box and the common rows. After school
  // jobs hold screens on school days; the rest are daily and hold nothing.
  async function addJob(title: string, emoji: string | undefined, slot: ChartSlot) {
    if (slot === 'after') { await add(title, emoji); return }
    await addOther({ title, emoji: emoji ?? emojiForTitle(title), stars: 1, schedule: 'daily', scheduleDays: null, band: slot === 'morning' ? 'morning' : slot === 'evening' ? 'evening' : null, bonus: slot === 'bonus' })
  }

  // Any other job: typed, or picked from the ideas for the child's age. It
  // lands on the chart's second section unless the idea itself belongs after
  // school, and on the child's app the same moment.
  async function addOther(job: PickerJob & { bonus?: boolean }): Promise<boolean> {
    const clean = job.title.trim().replace(/\s+/g, ' ').slice(0, 120)
    if (!clean || !active || busy) return false
    if (quests.some(q => (q.child_id === active || q.child_id === null) && norm(q.title) === norm(clean))) {
      flash(`${clean} is already on the chart`); return false
    }
    setBusy('add-other'); setError(null)
    const res = await fetch('/api/quests', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: clean, emoji: job.emoji || emojiForTitle(clean), stars: job.stars || 1, schedule: job.schedule === 'once' ? 'daily' : job.schedule, schedule_days: job.scheduleDays, band: job.band, child_id: active, ...(job.bonus ? { is_bonus: true } : {}) }),
    }).catch(() => null)
    await load()
    setBusy(null)
    if (!res?.ok) { setError('That did not save. Check your connection and try again.'); return false }
    setTyped('')
    flash(`${clean} added for ${name}`)
    return true
  }

  // A box on the chart. Empty: mark that day done (the dated approve, the
  // same path the photo uses). Dashed: the child ticked it, say yes. Filled:
  // take it back, for a slip of the thumb.
  async function tapBox(rowId: string, dayIdx: number, state: BoxState | undefined) {
    if (!active || busy) return
    const date = thisWeek[dayIdx]
    if (!date) return
    const tick = ticks.find(t => t.quest_id === rowId && t.tick_date === date && (t.child_id === active || t.child_id === null) && (t.status === 'approved' || t.status === 'pending'))
    const key = `${rowId}|${dayIdx}`
    setBusy(key); setError(null)
    const body = state === 'approved' && tick
      ? { tick_id: tick.id, decision: 'take_back' }
      : state === 'pending' && tick
        ? { tick_id: tick.id, decision: 'approve' }
        : date === today
          // Today is the ordinary Mark done: the child hears that one job,
          // a screen gift is paid back, the day star and the streak count.
          ? { quest_id: rowId, child_id: active }
          : { child_id: active, source: 'app', ticks: [{ quest_id: rowId, tick_date: date }] }
    const res = await fetch('/api/quests/approve', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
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

  // A job's settings: time of day, days, before screens, stars, take off.
  // One copy, used under a row in the Today list and on the week grid.
  const settingsFor = (rowId: string) => {
            const q = quests.find(x => x.id === rowId)
            if (!q) return null
            const days = q.schedule_days?.length ? 'days' : (q.schedule ?? 'daily')
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div role="radiogroup" aria-label={`Time of day for ${q.title}`} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
                  {SLOT_CHOICES.map(c => {
                    const on = chartSlot(q) === c.key
                    return (
                      <button
                        key={c.key} type="button" role="radio" aria-checked={on} disabled={busy === q.id}
                        onClick={() => { if (!on) setSlot(q, c.key) }}
                        style={{ minHeight: 44, borderRadius: 'var(--radius-pill)', cursor: 'pointer', border: 'var(--edge)', background: on ? 'var(--butter)' : 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)' }}
                      >
                        {c.label}
                      </button>
                    )
                  })}
                </div>
                <div role="radiogroup" aria-label={`When ${q.title} is due`} style={{ display: 'flex', gap: 4, padding: 4, background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)' }}>
                  {WHEN.map(w => {
                    const on = days === w.key
                    return (
                      <button
                        key={w.key} type="button" role="radio" aria-checked={on} disabled={busy === q.id}
                        onClick={() => setSchedule(q, w.key)}
                        style={{ flex: 1, minHeight: 44, borderRadius: 'var(--radius-pill)', cursor: 'pointer', border: on ? 'var(--edge)' : '2px solid transparent', background: on ? 'var(--butter)' : 'transparent', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)' }}
                      >
                        {w.label}
                      </button>
                    )
                  })}
                </div>
                {/* Or just some days: the weekly jobs (1 December 2026). */}
                <div role="group" aria-label={`Which days ${q.title} is due`} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
                  {CHART_DAYS.map((d, i) => {
                    const on = chartDays(q.schedule, q.schedule_days)[i]
                    return (
                      <button
                        key={d} type="button" aria-pressed={on} aria-label={`${d}, ${on ? 'on' : 'off'}`} disabled={busy === q.id}
                        onClick={() => toggleDay(q, (i + 1) % 7)}
                        style={{ minHeight: 44, borderRadius: 12, cursor: 'pointer', border: on ? 'var(--edge)' : '1.5px solid var(--ink-light)', background: on ? 'var(--butter)' : 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xs)', color: on ? 'var(--ink)' : 'var(--ink-muted)', padding: 0 }}
                      >
                        {d}
                      </button>
                    )
                  })}
                </div>
                <StepsEditor key={`${q.id}:${(q.steps ?? []).join('|')}`} steps={q.steps ?? []} title={q.title} busy={busy === q.id} onSave={steps => saveSteps(q, steps)} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 700 }}>Before screens</span>
                  <Switch on={!!q.blocks_screens} label={`${q.title} comes before screens`} onClick={() => setGate(q, !q.blocks_screens)} disabled={busy === q.id} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 700 }}>Stars each time</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <button type="button" aria-label={`One star less for ${q.title}`} disabled={busy === q.id || (q.stars ?? 1) <= 1} onClick={() => setStars(q, (q.stars ?? 1) - 1)} style={STEP_BTN}>−</button>
                    <span style={{ minWidth: 28, textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)' }}>{q.stars ?? 1}</span>
                    <button type="button" aria-label={`One star more for ${q.title}`} disabled={busy === q.id || (q.stars ?? 1) >= 10} onClick={() => setStars(q, (q.stars ?? 1) + 1)} style={STEP_BTN}>+</button>
                  </span>
                </div>
                <button
                  type="button" onClick={() => remove(q)} disabled={busy === q.id}
                  style={{ alignSelf: 'flex-start', minHeight: 44, background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--coral-dark)' }}
                >
                  Take {q.title} off
                </button>
              </div>
            )
  }

  if (loading) return <div style={{ height: 240, opacity: 0.35 }} aria-hidden />

  if (children.length === 0) {
    return (
      <div style={{ maxWidth: 620, margin: '0 auto', padding: '22px 16px 48px' }}>
        <h1 style={{ fontSize: 'clamp(1.8rem, 6vw, 2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', margin: '0 0 8px' }}>Jobs and star chart</h1>
        <p style={BODY}>Add a child on Quests first, then their chart lives here.</p>
        <Link href="/dashboard/quests" className="btn btn-gold" style={{ marginTop: 16, textDecoration: 'none' }}>Go to Quests</Link>
      </div>
    )
  }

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
  const tip = chartTip(child?.age_band, starWeekStart())
  const theme = themeForWeek(starWeekStart())

  return (
    <div style={{ maxWidth: 620, margin: '0 auto', padding: '22px 16px 64px' }}>
      <Link href={`/dashboard/quests${active ? `?child=${active}` : ''}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em', margin: '-10px 0 2px' }}>
        ← Quests
      </Link>
      {/* The Happy News front page (Justin, 1 December 2026: "make it happy
          news"). The same paper masthead as the star chart builder, so the
          page a parent opens every day wears the look he approved there. */}
      <HappyMasthead
        tone="paper"
        kicker="The Star Chart Times"
        title="Jobs and star chart"
        sub="Every job on one chart, after school first. Tick it here, in the app or on the fridge."
        style={{ margin: '0 0 10px' }}
      />
      {/* This month's Happy News decoration, the same three drawings that
          print on the chart (Justin, 1 December 2026: "themes for each month
          on print out and app"). */}
      <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 14px' }}>
        <ChartDecor motifs={theme.motifs} size={22} unit="px" />
        <span style={{ whiteSpace: 'nowrap' }}>{theme.name} chart</span>
        <ChartDecor motifs={theme.motifs} size={22} unit="px" flip />
      </p>

      {/* The iOS segmented control: one segment per child. */}
      {children.length > 1 && (
        <div role="tablist" aria-label="Whose list" style={{ display: 'flex', gap: 4, padding: 4, background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)', marginBottom: 14, overflowX: 'auto' }}>
          {children.map(c => {
            const on = c.id === active
            return (
              <button
                key={c.id} role="tab" aria-selected={on}
                onClick={() => { setActive(c.id); setOpen(null); try { const u = new URL(window.location.href); u.searchParams.set('child', c.id); window.history.replaceState(null, '', u) } catch { /* the tab still switched */ } }}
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

      {/* Time allowed, in one card (Justin, 1 December 2026: "super easy to
          run and see time allowed"). The minutes the agreed stars are worth,
          and what the before screens jobs are doing to the timer today. It
          opens the timer. Two cards said this in two halves before. */}
      {active && hasJobs && (
        <Link href={`/dashboard/quests/timer?child=${active}`} role="status" style={{
          ...GROUP, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', marginBottom: 12, textDecoration: 'none', color: 'var(--ink)',
          background: allDone || gated.length === 0 ? 'var(--tint-green)' : 'var(--butter-lt)',
        }}>
          <span aria-hidden style={{ width: 48, height: 48, borderRadius: 'var(--radius-tile)', background: 'var(--white)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <HappyIcon name={allDone || gated.length === 0 ? 'tv' : 'lock'} size={32} />
          </span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', lineHeight: 1.2 }}>
              {banks[active] ? `${banks[active].minutes} minutes of screen time ready` : 'Screen time'}
            </span>
            <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2, lineHeight: 1.4 }}>
              {gated.length === 0
                ? `Nothing holds ${name}'s screens today.`
                : allDone
                  ? `Before screens jobs all done. ${child?.name ?? 'They'} can start the timer.`
                  : `${gatedDone} of ${gated.length} before screens jobs done. The timer waits for the rest.`}
              {banks[active] ? ` From ${banks[active].balance} ${banks[active].balance === 1 ? 'star' : 'stars'} this week.` : ''}
            </span>
          </span>
          <span aria-hidden style={{ fontWeight: 900 }}>›</span>
        </Link>
      )}

      {/* A yes that cannot buzz, said out loud. The alert to a child's phone
          only works once that phone has turned alerts on, and until now a
          parent had no way to know it had not. Never for a child with no
          phone of their own. */}
      {active && child && !child.no_phone && alerts && !alerts.includes(active) && (
        <p data-alerts-off role="note" style={{ ...BODY, fontSize: 'var(--text-sm)', color: 'var(--ink)', background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 14px', margin: '0 0 12px' }}>
          <strong>Alerts are off on {name}&apos;s phone,</strong> so your yes will not buzz there. Open {name}&apos;s app on their phone, scroll to the bottom, tap Turn on alerts and choose Allow. Alerts stay quiet from 7pm to 7am.
        </p>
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

      {/* The paper chart, back into the app, near the top (Justin, 1 December
          2026: "if printed, take a picture, upload here and it will update
          the app and the time to the timer and the passport"). It used to be
          the last card on a long page, with a Sunday banner pointing down at
          it. Now it sits under the time it adds to, any day of the week. */}
      {active && hasJobs && <ChartPhoto key={active} childId={active} name={name} sunday={sunday} onSaved={load} />}

      {/* Explains as it goes (Justin, 1 December 2026). Three steps, put
          away with one tap and never shown again on this phone. */}
      {how && (
        <div style={{ ...GROUP, padding: '14px 16px', marginTop: 14, background: 'var(--cream)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
            <p style={{ ...EYEBROW, margin: 0 }}>How it works</p>
            <button type="button" onClick={hideHow} style={{ minHeight: 44, padding: '0 6px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--terracotta-dark)' }}>Got it</button>
          </div>
          {[
            { head: 'Pick the jobs', text: `Tap a common job or type your own. Each one lands on ${name}'s app and on the chart you print.` },
            { head: 'Tick the stars', text: `${child?.name ?? 'Your child'} ticks a job in their app and you say yes, or you tap the star here, or they colour the paper chart and you snap a photo. Any mix works, and a day only counts once.` },
            { head: 'Stars become screen time', text: `Every agreed star adds minutes to ${name}'s timer and fills their passport. Before screens jobs hold the timer until they are done.` },
          ].map((step, i) => (
            <div key={step.head} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '8px 0' }}>
              <span aria-hidden style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: 'var(--ink)', color: 'var(--white)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900 }}>{i + 1}</span>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2 }}>{step.head}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.45 }}>{step.text}</span>
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Start with the basics: offered, never added silently, because the
          after school ones hold the screen timer. */}
      {active && !hasJobs && (
        <div style={{ ...GROUP, padding: 16, marginTop: 14, background: 'var(--butter-lt)' }}>
          <h2 style={H2}>Start with the basics</h2>
          <p style={{ ...BODY, marginBottom: 10 }}>The jobs most families begin with, in the order the day runs. Add them in one tap, then change anything.</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {STARTER_JOBS.map(j => (
              <li key={j.title} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>
                <HappyIcon name={jobIconFor(j.emoji, j.title)} size={24} />
                <span style={{ flex: 1, minWidth: 0 }}>{j.title}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>{j.schedule === 'weekend' ? 'Weekend' : j.band === 'evening' ? 'Evening' : j.band === 'morning' ? 'Before school' : 'After school'}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={addStarters} disabled={!!busy} className="btn btn-gold" style={{ minHeight: 52, padding: '12px 20px', fontSize: 'var(--text-md)' }}>
            {busy === 'starters' ? 'Adding' : `Add these ${STARTER_JOBS.length} for ${name}`}
          </button>
        </div>
      )}

      {active && hasJobs && !everyone && suggestions.length > 0 && (
        <div style={{ ...GROUP, marginTop: 14 }}>
          <div style={{ padding: '14px 14px 4px' }}>
            <h2 style={{ ...H2, margin: 0 }}>Worth adding for {name}</h2>
            <p style={{ ...BODY, fontSize: 'var(--text-sm)' }}>Picked for their age and what the list is missing.</p>
          </div>
          {suggestions.map(j => (
            <div key={j.title} style={{ ...ROW, borderTop: HAIRLINE, alignItems: 'flex-start' }}>
              <span style={{ paddingTop: 2 }}><HappyIcon name={jobIconFor(j.emoji, j.title)} size={26} /></span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{j.title}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45 }}>{j.reason}</span>
              </span>
              <button type="button" disabled={!!busy} aria-label={`Add ${j.title}`} style={PILL_BTN}
                onClick={() => addOther({ title: j.title, emoji: j.emoji, stars: j.stars, schedule: j.schedule, scheduleDays: null, band: j.band ?? null })}>Add</button>
            </div>
          ))}
        </div>
      )}

      {/* ── The jobs. Today is a plain list; This week is the star grid. ──
          Justin, 1 December 2026: "still too complicated and not easy to
          reorder... just type, add, delete, order, with status." Greenlight's
          Chores (Mobbin) is the shape: one list, one status per row, add your
          own first, suggestions as plain rows. */}
      <div style={{ ...GROUP, marginTop: 18 }}>
        <AddRow id="asl-add" value={typed} onChange={setTyped} busy={busy === 'add' || busy === 'add-other'}
          placeholder={`Type a job for ${everyone ? 'everyone' : name}`}
          onSubmit={() => addJob(typed, undefined, addSlot)} />
        <div style={{ ...ROW, minHeight: 0, padding: '0 14px 12px', gap: 10, flexWrap: 'wrap' }}>
          <label htmlFor="asl-slot" style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', fontWeight: 700 }}>Goes in</label>
          <select
            id="asl-slot" value={addSlot} onChange={e => setAddSlot(e.target.value as ChartSlot)}
            style={{ minHeight: 44, padding: '6px 10px', borderRadius: 'var(--radius-tile)', border: 'var(--edge)', background: 'var(--white)', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink)' }}
          >
            {SLOT_CHOICES.map(c => <option key={c.key} value={c.key}>{c.key === 'after' ? 'After school, before screens' : c.label}</option>)}
          </select>
        </div>
        <button
          type="button" onClick={() => setPicking(v => !v)} aria-expanded={picking}
          style={{ ...ROW, width: '100%', borderTop: HAIRLINE, borderLeft: 'none', borderRight: 'none', borderBottom: 'none', background: 'var(--white)', cursor: 'pointer', justifyContent: 'space-between', textAlign: 'left' }}
        >
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>Or pick a common job</span>
          <span aria-hidden style={{ fontSize: 'var(--text-lg)', color: 'var(--ink-muted)', transform: picking ? 'rotate(90deg)' : 'none' }}>›</span>
        </button>
        {picking && (
          <div>
            {COMMON_JOBS.filter(c => !(active && quests.some(q => (q.child_id === active || q.child_id === null) && norm(q.title) === norm(c.title)))).map(c => (
              <div key={c.title} style={{ ...ROW, borderTop: HAIRLINE }}>
                <HappyIcon name={jobIconFor(c.emoji, c.title)} size={26} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{c.title}</span>
                  <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>{c.slot === 'after' ? 'After school, before screens' : 'Before bed'}</span>
                </span>
                <button type="button" onClick={() => addJob(c.title, c.emoji, c.slot)} disabled={!!busy} aria-label={`Add ${c.title}`} style={PILL_BTN}>Add</button>
              </div>
            ))}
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
                  <button type="button" onClick={() => copyFrom(c.id)} disabled={!!busy} style={PILL_BTN}>{busy === 'copy' ? 'Copying' : 'Copy'}</button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {hasJobs && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 4px' }}>
          <div role="tablist" aria-label="How to see the jobs" style={{ flex: 1, display: 'flex', gap: 4, padding: 4, background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)' }}>
            {([['today', 'Today'], ['week', 'This week']] as const).map(([key, label]) => (
              <button
                key={key} type="button" role="tab" aria-selected={view === key} onClick={() => { setView(key); setEditing(false); setOpen(null) }}
                style={{ flex: 1, minHeight: 44, borderRadius: 'var(--radius-pill)', cursor: 'pointer', border: view === key ? 'var(--edge)' : '2px solid transparent', background: view === key ? 'var(--butter)' : 'transparent', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', color: 'var(--ink)' }}
              >
                {label}
              </button>
            ))}
          </div>
          {view === 'today' && (
            <button type="button" aria-pressed={editing} onClick={() => { setEditing(v => !v); setOpen(null) }} style={{ ...PILL_BTN, minHeight: 44, background: editing ? 'var(--butter)' : 'var(--white)' }}>
              {editing ? 'Done' : 'Edit list'}
            </button>
          )}
        </div>
      )}

      {view === 'today' && hasJobs && (
        <>
          {editing && <p style={{ ...GROUP_FOOT, margin: '8px 4px 0' }}>Tap the arrows to move a job, or the cross to take it off. Tap Done when you are happy.</p>}
          {realSections.map(sec => (
            <div key={sec.key}>
              <p style={{ ...GROUP_HEAD, margin: '16px 4px 8px' }}>{sec.title}</p>
              <div style={GROUP}>
                {sec.rows.map((r, i) => {
                  const q = quests.find(x => x.id === r.id)
                  if (!q) return null
                  const due = todayIdx >= 0 ? r.days[todayIdx] : true
                  const tick = tickFor(r.id)
                  const state: BoxState | undefined = tick?.status === 'approved' ? 'approved' : tick?.status === 'pending' ? 'pending' : undefined
                  const isOpen = open === r.id
                  const key = `${r.id}|${todayIdx}`
                  return (
                    <div key={r.id} style={{ borderTop: i === 0 ? 'none' : HAIRLINE, background: state === 'approved' ? 'var(--tint-green)' : 'var(--white)' }}>
                      <SwipeRow label={r.title} onRemove={() => remove(q)} disabled={editing || !!busy}>
                      <div style={{ ...ROW, gap: 10, background: state === 'approved' ? 'var(--tint-green)' : 'var(--white)' }}>
                        {editing ? (
                          <button type="button" aria-label={`Take ${r.title} off`} onClick={() => remove(q)} disabled={!!busy}
                            style={{ flexShrink: 0, width: 44, height: 44, borderRadius: '50%', border: 'var(--edge)', background: 'var(--pastel-pink)', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1 }}>
                            <span aria-hidden>✕</span>
                          </button>
                        ) : (
                          <button
                            type="button" disabled={!due || busy === key}
                            aria-label={!due ? `${r.title}, not due today` : state === 'approved' ? `${r.title}, done. Tap to take back` : state === 'pending' ? `${r.title}, ticked by ${name}. Tap to say yes` : `${r.title}, to do. Tap to mark done`}
                            onClick={() => tapBox(r.id, todayIdx, state)}
                            style={{
                              flexShrink: 0, width: 44, height: 44, borderRadius: '50%', cursor: due ? 'pointer' : 'default', padding: 0,
                              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              border: state === 'pending' ? '2.5px dashed var(--ink)' : 'var(--edge)', opacity: due ? 1 : 0.35,
                              background: state === 'approved' ? 'var(--retro-green)' : state === 'pending' ? 'var(--butter)' : 'var(--white)',
                              fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: state === 'approved' ? 'var(--white)' : 'var(--ink)', lineHeight: 1,
                            }}
                          >
                            <span aria-hidden>{state === 'approved' ? '✓' : state === 'pending' ? '?' : ''}</span>
                          </button>
                        )}
                        <button
                          type="button" onClick={() => setOpen(isOpen ? null : r.id)} aria-expanded={isOpen} disabled={editing}
                          style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, background: 'none', border: 'none', padding: 0, cursor: editing ? 'default' : 'pointer', textAlign: 'left' }}
                        >
                          <HappyIcon name={jobIconFor(r.emoji, r.title)} size={26} />
                          <span style={{ flex: 1, minWidth: 0 }}>
                            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2, overflowWrap: 'anywhere' }}>{r.title}</span>
                            <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                              {!due ? 'Not today' : state === 'approved' ? 'Done today' : state === 'pending' ? `${child?.name ?? 'They'} ticked it. Tap the circle to say yes` : q.blocks_screens ? 'To do, before screens' : 'To do'}
                            </span>
                          </span>
                          {!editing && <span aria-hidden style={{ fontSize: 'var(--text-lg)', color: 'var(--ink-muted)', transform: isOpen ? 'rotate(90deg)' : 'none' }}>›</span>}
                        </button>
                        {editing && ([-1, 1] as const).map(dir => {
                          const off = dir === -1 ? i === 0 : i === sec.rows.length - 1
                          return (
                            <button key={dir} type="button" disabled={off || !!busy} aria-label={`Move ${r.title} ${dir === -1 ? 'up' : 'down'}`}
                              onClick={() => move(sec.key as ChartSlot, r.id, dir)}
                              style={{ flexShrink: 0, width: 44, height: 44, borderRadius: '50%', border: 'var(--edge)', background: off ? 'var(--cream)' : 'var(--butter)', opacity: off ? 0.4 : 1, cursor: off ? 'default' : 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1 }}>
                              <span aria-hidden>{dir === -1 ? '↑' : '↓'}</span>
                            </button>
                          )
                        })}
                      </div>
                      </SwipeRow>
                      {isOpen && !editing && <div style={{ padding: '0 14px 14px' }}>{settingsFor(r.id)}</div>}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
          <p style={GROUP_FOOT}>
            Tap a circle to tick today. Swipe a job left to take it off. Ticks from {name}&apos;s app wait here for your yes, and a photo of the paper chart lands here too. A day only ever counts once.
          </p>
        </>
      )}

      {view === 'week' && hasJobs && (
        <>
          <div style={{ marginTop: 14 }}>
            <JobsChartBoard
              sections={realSections}
              live={live}
              todayIdx={todayIdx}
              extras={extras}
              busyKey={busy}
              openRow={open}
              onOpen={setOpen}
              onBox={tapBox}
              ordering={ordering}
              onOrdering={setOrdering}
              onMove={move}
              renderSettings={settingsFor}
              renderFoot={() => null}
            />
          </div>
          <p style={GROUP_FOOT}>
            The whole week, the same grid that prints. Tap a star to mark a day done, tap it again to take it back.
          </p>
        </>
      )}

      {/* The Planet Friend's bubble: one "I can" line from this child's own
          stage of the lessons, new each week. The same one prints on the
          chart, so the fridge and the app ask the same thing. */}
      {child && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tip.img} alt={tip.friend} width={72} height={72} style={{ objectFit: 'contain', flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0, background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '12px 14px' }}>
            <p style={{ ...EYEBROW, color: 'var(--ink-muted)', margin: '0 0 4px' }}>{tip.friend}&apos;s online challenge this week</p>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25, margin: 0 }}>&ldquo;{tip.line}&rdquo;</p>
            <p style={{ ...BODY, fontSize: 'var(--text-sm)', marginTop: 4 }}>From the lesson {tip.lesson}. It prints on {name}&apos;s chart too, so you can ask about it at tea.</p>
          </div>
        </div>
      )}

      {/* ── Print: the same chart on paper ───────────────────────────── */}
      <div style={{ margin: '30px 0 12px', textAlign: 'center' }}>
        <WavyRule style={{ marginBottom: 12 }} />
        <Ribbon>For the fridge</Ribbon>
      </div>
      <div id="chart" style={{ ...GROUP, padding: 16 }}>
        <p style={{ ...BODY, marginBottom: 12 }}>
          The same chart on one A4 sheet, with {name}&apos;s jobs in the same order. Colour a star in or stick one on, then snap a photo of it any day and the stars land here.
        </p>
        <div style={{ ...ROW, padding: '0 2px', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>Add the stars to cut out</span>
          <Switch on={withStars} label="Add the stars to cut out" onClick={() => setWithStars(v => !v)} />
        </div>
        {/* The big picture chart, for a child who cannot read yet (Justin,
            1 December 2026). Kept per child, so it is still on next week and
            on Print everyone. */}
        <div style={{ ...ROW, padding: '0 2px', justifyContent: 'space-between', marginTop: 6 }}>
          <span style={{ minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>Big pictures for {name}</span>
            <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.35 }}>
              {picture && jobCount > 8
                ? `For a child who cannot read yet. ${name} has ${jobCount} jobs: eight or fewer keeps the pictures big.`
                : 'For a child who cannot read yet: a big drawing and big words for each job.'}
            </span>
          </span>
          <Switch on={picture} label={`Big pictures for ${name}`} onClick={togglePicture} disabled={!active} />
        </div>
        {/* The day sheet (Justin, 3 December 2026): one day on the page and
            one circle a job. Either this or big pictures, never both. */}
        <div style={{ ...ROW, padding: '0 2px', justifyContent: 'space-between', marginTop: 6 }}>
          <span style={{ minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>One day at a time for {name}</span>
            <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.35 }}>
              Morning, home from school, bedtime: one sheet for today, one circle for each job. Wipe it clean and use it again. A photo still fills in the app.
            </span>
          </span>
          <Switch on={day} label={`One day at a time for ${name}`} onClick={toggleDaySheet} disabled={!active} />
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
          <Link href={`/dashboard/quests/after-school/print?child=${active ?? ''}&print=1${withStars ? '' : '&stars=0'}`} className="btn btn-gold" style={{ textDecoration: 'none', minHeight: 52, padding: '12px 22px', fontSize: 'var(--text-md)' }}>
            Print {name}&apos;s chart
          </Link>
          {children.length > 1 && (
            <Link href={`/dashboard/quests/after-school/print?print=1${withStars ? '' : '&stars=0'}`} className="btn btn-outline" style={{ textDecoration: 'none', minHeight: 52, padding: '12px 22px', fontSize: 'var(--text-md)' }}>
              Print everyone
            </Link>
          )}
        </div>
        <button
          type="button" onClick={() => setShowSheet(v => !v)} aria-expanded={showSheet}
          style={{ marginTop: 10, minHeight: 44, background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--terracotta-dark)' }}
        >
          {showSheet ? 'Hide the sheet' : 'See the sheet before printing'}
        </button>
        {showSheet && active && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8 }}>
            <div style={{ maxWidth: 420, width: '100%', margin: '0 auto', border: 'var(--edge)', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--lift)', background: 'var(--white)' }}>
              {day
                ? <DayChart name={child?.name ?? 'Your child'} sections={sections} qr={qr} live={live} today={(new Date().getDay() + 6) % 7} week={starWeekStart()} friend={tip ? { name: tip.friend, img: tip.img } : undefined} />
                : <AfterSchoolChart name={child?.name ?? 'Your child'} sections={sections} week={starWeekStart()} qr={qr} live={live} tip={tip} dateOfBirth={child?.date_of_birth} picture={picture} />}
            </div>
            {withStars && !day && (
              <div style={{ maxWidth: 420, width: '100%', margin: '0 auto', border: 'var(--edge)', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--lift)', background: 'var(--white)' }}>
                <StarCutSheet name={child?.name ?? 'Your child'} sections={sections} countdown={!!countdownForWeek(starWeekStart(), child?.date_of_birth)} />
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  )
}

// ── Break a job into steps ──────────────────────────────────────────────
//
// Justin, 1 December 2026: homework "with ability to break down what they need
// to do, like daily reading record, maths, spelling". A job has carried up to
// five steps since migration 224 and the child's app draws them as a checklist
// under the job, but the page parents use since PR 1795 had no way to set
// them. Jomo's picker again: suggestions first, type your own, one Save.
const STEP_IDEAS: { test: RegExp; steps: string[] }[] = [
  { test: /homework|google classroom/i, steps: ['Reading record', 'Spelling', 'Maths'] },
  { test: /read/i, steps: ['Read for ten minutes', 'Record signed'] },
  { test: /bedroom|room/i, steps: ['Clothes away', 'Floor clear', 'Bed made'] },
  { test: /bag|shoes|coat/i, steps: ['Shoes away', 'Coat on the hook', 'Bag emptied'] },
]

function StepsEditor({ steps, title, busy, onSave }: { steps: string[]; title: string; busy: boolean; onSave: (steps: string[]) => void }) {
  const [draft, setDraft] = useState<string[]>(steps)
  const [typed, setTyped] = useState('')
  const ideas = (STEP_IDEAS.find(i => i.test.test(title))?.steps ?? []).filter(x => !draft.includes(x))
  const dirty = draft.join('|') !== steps.join('|')
  const full = draft.length >= 5
  const addStep = (x: string) => {
    const clean = x.trim().replace(/\s+/g, ' ').slice(0, 60)
    if (!clean || full || draft.includes(clean)) return
    setDraft(d => [...d, clean]); setTyped('')
  }
  return (
    <div style={{ borderTop: HAIRLINE, paddingTop: 10 }}>
      <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 700, margin: '0 0 2px' }}>Break it into steps</p>
      <p style={{ ...BODY, fontSize: 'var(--text-sm)', margin: '0 0 8px' }}>Up to five. They show as a little checklist under the job in the app.</p>
      {draft.map((x, i) => (
        <div key={x} style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 44 }}>
          <span aria-hidden style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--butter)', border: 'var(--edge)', display: 'inline-grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xs)', flexShrink: 0 }}>{i + 1}</span>
          <span style={{ flex: 1, minWidth: 0, fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink)', overflowWrap: 'anywhere' }}>{x}</span>
          <button type="button" aria-label={`Take the step ${x} off`} onClick={() => setDraft(d => d.filter(y => y !== x))} style={{ minWidth: 44, minHeight: 44, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-muted)', fontWeight: 900, fontSize: 'var(--text-md)' }}>×</button>
        </div>
      ))}
      {!full && ideas.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '4px 0 8px' }}>
          {ideas.map(x => (
            <button key={x} type="button" onClick={() => addStep(x)} style={{ ...PILL_BTN, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--ink)', cursor: 'pointer' }}>
              {x} <span aria-hidden style={{ fontWeight: 900, color: 'var(--terracotta-dark)' }}>+</span>
            </button>
          ))}
        </div>
      )}
      {!full && (
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={typed} onChange={e => setTyped(e.target.value)} maxLength={60}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addStep(typed) } }}
            placeholder="Add a step" aria-label={`Add a step to ${title}`}
            style={{ flex: 1, minWidth: 0, minHeight: 44, padding: '8px 12px', borderRadius: 'var(--radius-tile)', border: 'var(--edge)', background: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink)' }}
          />
          <button type="button" onClick={() => addStep(typed)} disabled={!typed.trim()} style={{ ...PILL_BTN, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)', cursor: 'pointer', opacity: typed.trim() ? 1 : 0.5 }}>Add</button>
        </div>
      )}
      {dirty && (
        <button type="button" className="btn btn-gold" disabled={busy} onClick={() => onSave(draft)} style={{ marginTop: 10, minHeight: 44 }}>
          {draft.length === 0 ? 'Save with no steps' : `Save ${draft.length} ${draft.length === 1 ? 'step' : 'steps'}`}
        </button>
      )}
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

/**
 * The photo streak, said kindly (round 4, Justin: "yes photo streak works").
 * The first week is a start, not a one; nothing is ever said about a week
 * that was missed. The same count prints on next week's sheet.
 */
function streakLine(n: number, name: string): string {
  if (n <= 1) return `Week one collected. Snap ${name}'s chart again next Sunday to start a streak.`
  return `That's ${n} Sundays in a row. ${name}'s streak prints on next week's chart.`
}

function ChartPhoto({ childId, name, sunday = false, onSaved }: { childId: string; name: string; sunday?: boolean; onSaved: () => Promise<void> | void }) {
  const input = useRef<HTMLInputElement>(null)
  const [state, setState] = useState<'idle' | 'reading' | 'review' | 'saving' | 'done'>('idle')
  const [minutes, setMinutes] = useState(0)
  const [proposed, setProposed] = useState<ProposedTick[]>([])
  const [keep, setKeep] = useState<Set<string>>(new Set())
  const [message, setMessage] = useState<string | null>(null)
  const [saved, setSaved] = useState(0)
  const [streak, setStreak] = useState(0)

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
        setStreak(0)
        setMessage('We could not make out the chart. Try again flat on a table, in good light, with the whole sheet in the photo.')
        setState('idle'); return
      }
      const ticks: ProposedTick[] = d.ticks ?? []
      setStreak(Number(d.streak) || 0)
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
    setMinutes(Number(d.minutes ?? 0))
    setProposed([])
    setState('done')
    await onSaved()
  }

  const byDay = proposed.reduce<Record<string, ProposedTick[]>>((acc, t) => { (acc[t.day] ??= []).push(t); return acc }, {})

  return (
    <div id="photo" style={{ ...CARD, marginTop: 0, marginBottom: 12, scrollMarginTop: 20 }}>
      <p style={EYEBROW}>{sunday ? 'It is Sunday: chart photo day' : 'Using the printed chart?'}</p>
      <h2 style={H2}>Snap the paper chart</h2>
      <p style={{ ...BODY, marginBottom: 12 }}>
        Take a photo of {name}&apos;s chart, any day. We read the stars, you check them, and they go straight into the app: minutes on the timer, and {name}&apos;s passport kept up to date. Chart only in the photo, no people. It is read once and never saved.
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
              {saved} star{saved === 1 ? '' : 's'} added from the paper chart. {minutes > 0 ? `${name} has earned ${minutes} minutes of screen time, ready on the timer.` : `The minutes are on ${name}'s timer.`} The passport is up to date and their phone has been told.
            </p>
          )}
          {streak > 0 && (state === 'done' || message) && (
            <p role="status" style={{ ...BODY, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ink)', fontWeight: 700, background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 14px', marginBottom: 12 }}>
              <HappyIcon name="star" size={22} /> {streakLine(streak, name)}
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
