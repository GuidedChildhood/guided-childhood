'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import HappyIcon from '@/components/kid/HappyIcon'
import ShareQrButton from '@/components/quests/ShareQrButton'
import { questDueToday } from '@/lib/quests/due'
import { STAR_MINUTES } from '@/lib/quests/templates'

// What needs doing, today, in one card.
//
// Justin, 1 December 2026: Quests "needs to be super simple to see what needs
// doing: to nudge, to print, the jobs to add, what needs doing, or to update
// from the fridge". Quests already had the status board, the gate banner, the
// shortcuts and the settings list, and every one of them is right, but none of
// them answers the first question a parent arrives with: what do I do now?
//
// At most five rows. Each is one line and one button, in the order it costs
// somebody something to ignore:
//
//   1. ticks waiting for a yes      a child has done their part
//   2. jobs left today, per child   one nudge to their app, or tick with them
//   3. a child with no jobs         the chart cannot start without one
//   4. Sunday                       the fridge chart comes back into the app
//   5. the chart itself             add, tick and print, always the last row
//
// monday.com's count tiles and Things' Today list agree: the answer to "what
// now" is a short list of verbs, not a dashboard. Nothing here is a new rule;
// every row reads /api/quests and links to the page that owns the thing.

type Child = { id: string; name: string }
type Quest = { id: string; child_id: string | null; title: string; schedule: string | null; schedule_days: number[] | null }
type Tick = { quest_id: string; child_id: string | null; status: string; tick_date: string }

type Row = {
  key: string
  icon: 'star' | 'jobs' | 'lock' | 'camera' | 'print' | 'ask'
  title: string
  sub: string
  action: { label: string; href?: string; onClick?: () => void; done?: boolean }
  tone?: 'urgent' | 'plain'
}

function ukToday(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date())
}

export default function QuestsToday({ timeAsks = 0 }: {
  /** Children asking for screen time right now. A person is waiting, so it leads. */
  timeAsks?: number
} = {}) {
  const [rows, setRows] = useState<Row[] | null>(null)
  const [nudged, setNudged] = useState<Record<string, string>>({})
  // Whether there is a chart to print at all: a child, and at least one job.
  const [canPrint, setCanPrint] = useState(false)
  // Every child by name, for the app code row at the foot of the card.
  const [family, setFamily] = useState<Child[]>([])

  const nudge = useCallback(async (child: Child, left: number, first: string) => {
    setNudged(n => ({ ...n, [child.id]: 'Sending' }))
    const res = await fetch('/api/quests/ping', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ child_id: child.id, message: left === 1 ? `One job left today: ${first}.` : `${left} jobs left today. Next up: ${first}.` }),
    }).catch(() => null)
    const d = res?.ok ? await res.json().catch(() => ({})) : null
    // Said honestly: a nudge that reached no phone must not read as sent.
    const out = !d ? 'Did not send' : d.reason === 'quiet_hours' ? 'Quiet hours' : d.reason === 'no_subscription' ? 'No phone set up' : 'Reminded'
    setNudged(n => ({ ...n, [child.id]: out }))
  }, [])

  useEffect(() => {
    let live = true
    fetch('/api/quests', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (!live || !d) return
        const kids: Child[] = (d.children ?? []).filter((c: Child) => c.name && c.name !== 'Your child')
        const quests: Quest[] = d.quests ?? []
        const ticks: Tick[] = d.ticks ?? []
        const linked = new Set<string>((d.links ?? []).map((l: { child_id: string }) => l.child_id))
        const today = ukToday()
        const out: Row[] = []
        const five = new Map<string, { done: number; total: number }>(((d.fiveADay ?? []) as { child_id: string; done: number; total: number }[]).map(f => [f.child_id, f]))
        // Their five a day, said after the job: "2 of 5 done today".
        const fiveLine = (id: string) => { const f = five.get(id); return f ? ` Five a day: ${f.done} of ${f.total}.` : '' }

        if (timeAsks > 0) {
          out.push({
            key: 'asks', icon: 'ask', tone: 'urgent',
            title: timeAsks === 1 ? 'Someone is asking for screen time' : `${timeAsks} are asking for screen time`,
            sub: 'They cannot start until you answer.',
            action: { label: 'Answer', href: '/dashboard/quests/timer' },
          })
        }
        const waiting = ticks.filter(t => t.status === 'pending')
        if (waiting.length > 0) {
          const who = [...new Set(waiting.map(t => kids.find(k => k.id === t.child_id)?.name).filter(Boolean))] as string[]
          out.push({
            key: 'waiting', icon: 'star', tone: 'urgent',
            title: waiting.length === 1 ? 'One tick is waiting for your yes' : `${waiting.length} ticks are waiting for your yes`,
            sub: who.length === 1 ? `${who[0]} has done their part. One tap and the stars land.` : 'They have done their part. One tap each and the stars land.',
            action: { label: 'Say yes', href: '/dashboard/quests/manage?tab=agree' },
          })
        }

        for (const k of kids) {
          const theirs = quests.filter(q => q.child_id === k.id || q.child_id === null)
          if (theirs.length === 0) {
            out.push({
              key: `none-${k.id}`, icon: 'jobs',
              title: `${k.name} has no jobs yet`,
              sub: 'Pick a few and their chart starts today.',
              action: { label: 'Add jobs', href: `/dashboard/quests/after-school?child=${k.id}` },
            })
            continue
          }
          const handled = new Set(ticks.filter(t => t.tick_date === today && t.child_id === k.id && t.status !== 'rejected').map(t => t.quest_id))
          const left = theirs.filter(q => questDueToday(q.schedule ?? 'daily', q.schedule_days) && !handled.has(q.id))
          if (left.length === 0) {
            const f = five.get(k.id)
            // Good news is worth one line too: it is why a parent opens this.
            out.push({
              key: `done-${k.id}`, icon: 'star',
              title: `${k.name} has done today's jobs`,
              sub: f ? `Five a day: ${f.done} of ${f.total} done.` : 'Nothing left on their list today.',
              action: { label: 'See chart', href: `/dashboard/quests/after-school?child=${k.id}` },
            })
            continue
          }
          const hasApp = linked.has(k.id)
          out.push({
            key: `left-${k.id}`, icon: hasApp ? 'ask' : 'jobs',
            title: left.length === 1 ? `${k.name} has one job left today` : `${k.name} has ${left.length} jobs left today`,
            sub: `${left.length === 1 ? left[0].title : `${left[0].title}, then ${left.length - 1} more`}.${fiveLine(k.id)}`,
            action: hasApp
              ? { label: 'Remind', onClick: () => nudge(k, left.length, left[0].title) }
              : { label: 'Tick with them', href: `/dashboard/quests/after-school?child=${k.id}` },
          })
        }

        const sunday = new Date(`${today}T12:00:00Z`).getUTCDay() === 0
        if (sunday && quests.length > 0) {
          out.push({
            key: 'fridge', icon: 'camera',
            title: 'Snap the fridge chart',
            sub: 'One photo and the paper week is in the app.',
            action: { label: 'Open', href: '/dashboard/quests/after-school#photo' },
          })
        }

        if (kids.length > 0) {
          out.push({
            key: 'chart', icon: 'print',
            title: 'Jobs and star chart',
            sub: 'Add a job, tick a day, or print this week for the fridge.',
            action: { label: 'Open', href: '/dashboard/quests/after-school' },
          })
        }
        setCanPrint(kids.length > 0 && quests.length > 0)
        setFamily(kids.filter(k => k.name && k.name !== 'Your child'))
        setRows(out.slice(0, 5))
      })
      .catch(() => { if (live) setRows([]) })
    return () => { live = false }
  }, [nudge, timeAsks])

  if (!rows || rows.length === 0) return null
  const nothingDue = rows.every(r => r.key === 'chart' || r.key.startsWith('done-'))

  return (
    <section aria-label="What needs doing today" style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift-deep)', overflow: 'hidden', marginBottom: 16 }}>
      <div aria-hidden style={{ height: 8, background: 'var(--butter)', borderBottom: 'var(--edge)' }} />
      {/* Print, top right, always in reach (Justin, 1 December 2026). The
          chart row is the last of five, so a family of three with jobs left
          never saw it: the cap cut it off. One tap opens every child's fridge
          chart with the print sheet up, the same door as Print everyone. */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '10px 16px 8px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.15, margin: 0, minWidth: 0 }}>
          {nothingDue ? 'All caught up today' : 'To do today'}
        </h2>
        {canPrint && (
          <Link href="/dashboard/quests/after-school/print?print=1" aria-label="Print the fridge star charts" style={{
            flexShrink: 0, minHeight: 44, padding: '6px 12px', borderRadius: 'var(--radius-tile)', textDecoration: 'none',
            border: 'var(--edge)', background: 'var(--butter)', boxShadow: '0 3px 0 var(--butter-dark)',
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)',
          }}>
            <HappyIcon name="print" size={20} />
            Print charts
          </Link>
        )}
      </div>
      {/* The whole exchange, once, where a parent starts. */}
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4, margin: 0, padding: '0 16px 10px' }}>
        One star is {STAR_MINUTES} minutes of screen time. Before screens jobs come first.
      </p>
      {rows.map(r => {
        const id = r.key.startsWith('left-') ? r.key.slice(5) : ''
        const said = id ? nudged[id] : undefined
        const btn: React.CSSProperties = {
          flexShrink: 0, minHeight: 44, minWidth: 76, padding: '8px 14px', borderRadius: 'var(--radius-tile)', cursor: 'pointer',
          border: 'var(--edge)', background: r.tone === 'urgent' ? 'var(--butter)' : 'var(--white)', textDecoration: 'none',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)',
          boxShadow: r.tone === 'urgent' ? '0 3px 0 var(--butter-dark)' : 'none',
        }
        return (
          <div key={r.key} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px', borderTop: '1px solid var(--ink-light)' }}>
            <span aria-hidden style={{ width: 40, height: 40, borderRadius: 'var(--radius-tile)', background: r.tone === 'urgent' ? 'var(--butter-lt)' : 'var(--cream)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <HappyIcon name={r.icon} size={24} />
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25, overflowWrap: 'anywhere' }}>{r.title}</span>
              <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4, overflowWrap: 'anywhere' }}>{r.sub}</span>
            </span>
            {r.action.href ? (
              <Link href={r.action.href} style={btn}>{r.action.label}</Link>
            ) : (
              <button type="button" onClick={r.action.onClick} disabled={!!said} aria-live="polite" style={{ ...btn, opacity: said ? 0.7 : 1 }}>
                {said ?? r.action.label}
              </button>
            )}
          </div>
        )
      })}
      {/* Each child's app code, always in the same place (Justin, 1 December
          2026: "can't easily find app set up link for Olga"). The handover
          card above the board only ever names one child and goes once they
          are linked, so a second phone or a lost link had nowhere to start.
          One tap per child opens the same code and link as everywhere else. */}
      {family.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, padding: '10px 16px 12px', borderTop: '1px solid var(--ink-light)', background: 'var(--cream)' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', marginRight: 2 }}>
            Their app code
          </span>
          {family.map(k => (
            <ShareQrButton
              key={k.id} childId={k.id} childName={k.name} label={k.name}
              style={{ minHeight: 44, padding: '6px 14px', borderRadius: 'var(--radius-tile)', border: 'var(--edge)', background: 'var(--white)', boxShadow: 'none', fontWeight: 800, fontSize: 'var(--text-base)' }}
            />
          ))}
        </div>
      )}
    </section>
  )
}
