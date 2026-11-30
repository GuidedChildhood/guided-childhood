'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import HappyIcon from '@/components/kid/HappyIcon'
import { jobIconFor } from '@/lib/quests/job-icon'
import {
  HOMEWORK_CHIPS, HOME_CHIPS, LIST_JOB_STARS, emojiForTitle, listFor, onList,
  type ListChip, type ListQuest, type ProposedTick,
} from '@/lib/quests/after-school'

// The After school list, the parent's side (Justin, 30 November 2026).
//
// The shape is from the Mobbin pass: Jomo's habit picker (one box, one tap
// suggestions, your own typed the same way, one Add), Life Reset's grouped
// chips, Stoic's "blocked until you check in" line, and Duolingo's daily
// quests complete moment. In our butter, ink and Nunito.
//
// Every job here is an ordinary quest (lib/quests/after-school.ts), so the
// child sees it in their own app, ticks it, the parent approves, and the
// screen gate that already exists lets the timer start once the list is done.
// Nothing on this page grants or refuses screens itself: it shows what the
// gate will do and gives the parent the controls to change it.

type Child = { id: string; name: string }
type Tick = { id: string; quest_id: string; child_id: string | null; tick_date: string; status: string }
type Quest = ListQuest & { stars?: number | null }

const CARD: React.CSSProperties = {
  background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)',
  padding: 18, marginBottom: 16,
}
const EYEBROW: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em',
  textTransform: 'uppercase', color: 'var(--terracotta-dark)', margin: '0 0 8px',
}
const H2: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)',
  letterSpacing: '-0.01em', lineHeight: 1.15, margin: '0 0 6px',
}
const BODY: React.CSSProperties = { fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: 0 }
const SMALL_BTN: React.CSSProperties = {
  minHeight: 44, padding: '8px 14px', borderRadius: 'var(--radius-tile)', border: 'var(--edge)', background: 'var(--white)',
  boxShadow: '0 3px 0 var(--ink)', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800,
  fontSize: 'var(--text-sm)', color: 'var(--ink)', whiteSpace: 'nowrap',
}

function todayKey(): string {
  // The day key the child's tick and the screen gate use.
  return new Date().toISOString().slice(0, 10)
}

function isWeekend(): boolean {
  const d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short' }).format(new Date())
  return d === 'Sat' || d === 'Sun'
}

const DAY_SHORT: Record<string, string> = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri' }

export default function AfterSchoolList({ initialChild }: { initialChild: string | null }) {
  const [children, setChildren] = useState<Child[]>([])
  const [quests, setQuests] = useState<Quest[]>([])
  const [ticks, setTicks] = useState<Tick[]>([])
  const [active, setActive] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [typed, setTyped] = useState('')
  const [everyone, setEveryone] = useState(false)
  const [busy, setBusy] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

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

  const child = children.find(c => c.id === active) ?? null
  const name = child?.name && child.name !== 'Your child' ? child.name : 'your child'
  const list = useMemo(() => (active ? listFor(quests, active) : []), [quests, active])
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

  async function setGate(q: Quest, on: boolean) {
    setBusy(q.id)
    // A job that is on the list only because it was flagged before screens
    // moves into the after school band as the flag comes off, so the toggle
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
  const allDone = gated.length > 0 && gatedDone === gated.length

  return (
    <div style={{ maxWidth: 620, margin: '0 auto', padding: '22px 16px 56px' }}>
      <Link href="/dashboard/quests" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em', margin: '-10px 0 4px' }}>
        ← Quests
      </Link>
      <p className="eyebrow" style={{ marginBottom: 4 }}>Before screens</p>
      <h1 style={{ fontSize: 'clamp(1.9rem, 6.5vw, 2.4rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 8px' }}>
        After school list
      </h1>
      <p style={{ ...BODY, fontSize: 'var(--text-md)', marginBottom: 18 }}>
        Homework and home jobs for each child, every school day. When they are ticked and you say yes, the screen timer can start.
      </p>

      {/* Child tabs across the top. */}
      <div role="tablist" aria-label="Whose list" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6, marginBottom: 16 }}>
        {children.map(c => {
          const on = c.id === active
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(c.id)}
              style={{
                flexShrink: 0, minHeight: 48, padding: '10px 20px', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                border: 'var(--edge)', background: on ? 'var(--butter)' : 'var(--white)', boxShadow: on ? 'var(--lift)' : 'none',
                fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)',
              }}
            >
              {c.name}
            </button>
          )
        })}
      </div>

      {/* The Stoic line: what the gate will do today, said plainly. */}
      {list.length > 0 && (
        <div role="status" style={{
          ...CARD, display: 'flex', alignItems: 'center', gap: 14,
          background: weekend ? 'var(--cream)' : allDone ? 'var(--tint-green)' : 'var(--butter-lt)',
          borderColor: allDone && !weekend ? 'var(--retro-green)' : 'var(--ink)',
        }}>
          <span aria-hidden style={{ width: 52, height: 52, borderRadius: 'var(--radius-tile)', background: 'var(--white)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <HappyIcon name={allDone || weekend ? 'tv' : 'lock'} size={34} />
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
              <p style={{ ...BODY, marginTop: 3 }}>The screen timer waits until each one is ticked and you have said yes.</p>
            )}
          </div>
        </div>
      )}

      {note && (
        <div role="status" style={{
          display: 'flex', alignItems: 'center', gap: 8, background: 'var(--retro-green)', color: 'var(--white)',
          borderRadius: 'var(--radius-tile)', padding: '12px 15px', marginBottom: 14,
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
        }}>
          <span aria-hidden>✓</span> {note}
        </div>
      )}
      {error && (
        <p role="alert" style={{ ...BODY, color: 'var(--ink)', fontWeight: 700, background: 'var(--pastel-pink)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 14px', marginBottom: 14 }}>
          {error}
        </p>
      )}

      {/* One box, one Add, the chips underneath. */}
      <div style={CARD}>
        <form onSubmit={e => { e.preventDefault(); add(typed) }}>
          <label htmlFor="asl-add" style={{ ...H2, display: 'block' }}>
            {everyone ? 'Add a job for everyone' : `Add a job for ${name}`}
          </label>
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            <input
              id="asl-add"
              value={typed}
              onChange={e => setTyped(e.target.value)}
              placeholder="Type a job, or tap one below"
              maxLength={120}
              autoComplete="off"
              style={{
                flex: '1 1 220px', minWidth: 0, minHeight: 52, padding: '12px 14px', borderRadius: 'var(--radius-tile)',
                border: 'var(--edge)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', background: 'var(--white)',
              }}
            />
            <button type="submit" className="btn btn-gold" disabled={!typed.trim() || busy === 'add'} style={{ flex: '0 0 auto', minHeight: 52, padding: '12px 22px', fontSize: 'var(--text-md)', opacity: typed.trim() ? 1 : 0.55 }}>
              {busy === 'add' ? 'Adding' : 'Add'}
            </button>
          </div>
        </form>

        {children.length > 1 && (
          <button
            type="button"
            role="switch"
            aria-checked={everyone}
            onClick={() => setEveryone(v => !v)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 12, minHeight: 44, padding: '6px 14px 6px 6px',
              borderRadius: 'var(--radius-pill)', border: 'var(--edge)', background: everyone ? 'var(--butter)' : 'var(--white)', cursor: 'pointer',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)',
            }}
          >
            <span aria-hidden style={{ width: 30, height: 30, borderRadius: '50%', border: 'var(--edge)', background: everyone ? 'var(--ink)' : 'var(--white)', color: 'var(--white)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-sm)' }}>
              {everyone ? '✓' : ''}
            </span>
            Add for everyone
          </button>
        )}

        {[{ label: 'Homework', chips: HOMEWORK_CHIPS }, { label: 'Home', chips: HOME_CHIPS }].map(group => (
          <div key={group.label} style={{ marginTop: 18 }}>
            <p style={EYEBROW}>{group.label}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {group.chips.map(c => {
                const on = chipOn(c)
                return (
                  <button
                    key={c.title}
                    type="button"
                    onClick={() => add(c.title, c.emoji)}
                    disabled={on || busy === 'add'}
                    aria-label={on ? `${c.title}, on the list` : `Add ${c.title}`}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7, minHeight: 44, padding: '8px 14px 8px 10px',
                      borderRadius: 'var(--radius-pill)', border: 'var(--edge)', cursor: on ? 'default' : 'pointer',
                      background: on ? 'var(--cream)' : 'var(--white)', opacity: on ? 0.7 : 1,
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
      </div>

      {/* The list itself. */}
      <div style={CARD}>
        <p style={EYEBROW}>{name}&apos;s list</p>
        {list.length === 0 ? (
          <p style={BODY}>Nothing yet. Tap a few above, or type your own. They land on {name}&apos;s app straight away.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {list.map(q => {
              const tick = tickFor(q.id)
              const done = tick?.status === 'approved'
              const waiting = tick?.status === 'pending'
              return (
                <li key={q.id} style={{ border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 12px 10px', background: done ? 'var(--tint-green)' : 'var(--white)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <HappyIcon name={jobIconFor(q.emoji, q.title)} size={30} />
                    <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25, overflowWrap: 'anywhere' }}>
                      {q.title}
                    </span>
                    {weekend ? null : done ? (
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', color: 'var(--retro-green-dark)', whiteSpace: 'nowrap' }}>Done ✓</span>
                    ) : waiting ? (
                      <button onClick={() => approve(q, tick)} disabled={busy === q.id} style={{ ...SMALL_BTN, background: 'var(--butter)' }}>Ticked. Say yes</button>
                    ) : (
                      <button onClick={() => approve(q)} disabled={busy === q.id} style={SMALL_BTN}>Mark done</button>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={!!q.blocks_screens}
                      onClick={() => setGate(q, !q.blocks_screens)}
                      disabled={busy === q.id}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}
                    >
                      <span aria-hidden style={{ width: 44, height: 26, borderRadius: 'var(--radius-pill)', border: 'var(--edge)', background: q.blocks_screens ? 'var(--retro-green)' : 'var(--cream)', position: 'relative', flexShrink: 0, boxSizing: 'border-box' }}>
                        <span style={{ position: 'absolute', top: 2, left: q.blocks_screens ? 20 : 2, width: 18, height: 18, borderRadius: '50%', background: 'var(--white)', border: 'var(--edge)', boxSizing: 'border-box', transition: 'left 0.15s' }} />
                      </span>
                      {q.blocks_screens ? 'Before screens' : 'Does not hold screens'}
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(q)}
                      disabled={busy === q.id}
                      aria-label={`Take ${q.title} off the list`}
                      style={{ minHeight: 44, background: 'none', border: 'none', padding: '0 4px', cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'underline', textUnderlineOffset: 3 }}
                    >
                      Take off
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {/* The fridge. */}
      <div style={CARD}>
        <p style={EYEBROW}>On the fridge</p>
        <h2 style={H2}>Print the week</h2>
        <p style={{ ...BODY, marginBottom: 14 }}>One A4 sheet per child, Monday to Friday, a star box each day. A QR code on it brings you back here.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href={`/dashboard/quests/after-school/print?child=${active ?? ''}`} className="btn btn-gold" style={{ textDecoration: 'none', minHeight: 52, padding: '12px 20px', fontSize: 'var(--text-md)' }}>
            Print {name}&apos;s sheet
          </Link>
          {children.length > 1 && (
            <Link href="/dashboard/quests/after-school/print" className="btn btn-outline" style={{ textDecoration: 'none', minHeight: 52, padding: '12px 20px', fontSize: 'var(--text-md)' }}>
              Print everyone
            </Link>
          )}
        </div>
      </div>

      {active && list.length > 0 && <ChartPhoto key={active} childId={active} name={name} onSaved={load} />}

      <Link href="/dashboard/printables/star-chart" style={{ display: 'flex', justifyContent: 'center', minHeight: 44, alignItems: 'center', marginTop: 8, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink-soft)' }}>
        Want the full weekly star chart instead? Open the chart builder
      </Link>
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
