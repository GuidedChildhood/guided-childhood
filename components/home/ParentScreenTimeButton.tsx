'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import HappyIcon from '@/components/kid/HappyIcon'
import { HAPPY } from '@/components/kid/HappyNewsBits'

// ── SCREEN TIME, ONE TAP FROM HOME (7 December 2026) ────────────────────────
//
// Justin: "a prominent use screen time timer button on child app and parents
// ... wired into time available and starts the timer when pressed on both
// apps ... can drive a lot from there."
//
// The parent's timer page already starts, approves and adds time. It was
// three taps from Home. This is the door: one row for the child Home is
// showing, read from the same feed the timer page reads
// (/api/quests/time/active), so the minutes here are the minutes there.
//
// It says the true state in one line and never refuses: with no stars the
// timer can still be started, and the line says the stars are then owed and
// the next jobs pay them back (lib/quests/debt.ts).

export type ScreenTimeKid = {
  id: string
  name: string | null
  balance: number
  starMinutes: number
  session: { ends_at?: string | null } | null
  request: { minutes?: number | null } | null
  giftOwed: number
  jobsLeft: { count: number; first: string | null }
}

export function screenTimeLine(k: ScreenTimeKid, now: number = Date.now()): { title: string; sub: string; action: string } {
  const who = k.name && k.name !== 'Your child' ? k.name : 'Your child'
  const owed = k.giftOwed > 0 ? ` ${k.giftOwed} ${k.giftOwed === 1 ? 'star is' : 'stars are'} owed, and the next jobs pay that back first.` : ''
  if (k.session) {
    const left = k.session.ends_at ? Math.max(0, Math.round((new Date(k.session.ends_at).getTime() - now) / 60000)) : null
    return { title: `${who}'s timer is running`, sub: `${left != null ? `${left} min left.` : ''}${owed}`.trim(), action: 'See the timer' }
  }
  if (k.request) {
    return { title: `${who} is asking for screen time`, sub: `${k.request.minutes ? `${k.request.minutes} min.` : ''}${owed}`.trim(), action: 'Answer' }
  }
  const ready = k.balance * k.starMinutes
  if (ready > 0) return { title: `${who} has ${ready} min ready`, sub: owed.trim(), action: 'Start screen time' }
  const earn = k.jobsLeft.count > 0
    ? `${k.jobsLeft.count === 1 ? 'One job' : `${k.jobsLeft.count} jobs`} left today would earn some${k.jobsLeft.first ? `, starting with ${k.jobsLeft.first}` : ''}.`
    : 'A job earns some.'
  return {
    title: `${who} has no time ready`,
    sub: `${earn} You can still start it. The stars are then owed until jobs pay them back.${owed}`,
    action: 'Start screen time',
  }
}

export default function ParentScreenTimeButton({ childId = null }: { childId?: string | null }) {
  const [kid, setKid] = useState<ScreenTimeKid | null>(null)

  useEffect(() => {
    let off = false
    fetch('/api/quests/time/active')
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (off || !d?.children?.length) return
        const list = d.children as ScreenTimeKid[]
        setKid(list.find(c => c.id === childId) ?? list[0])
      })
      .catch(() => {})
    return () => { off = true }
  }, [childId])

  // Nothing until the feed answers: a row that guesses the minutes is worse
  // than a row that arrives a moment later.
  if (!kid) return null
  return <ParentScreenTimeRow kid={kid} />
}

export function ParentScreenTimeRow({ kid }: { kid: ScreenTimeKid }) {
  const line = screenTimeLine(kid)
  return (
    // The line, then one full width action under it: at phone width a button
    // beside the words squeezed them into a column one word wide.
    <Link
      data-parent-screen-time
      href={`/dashboard/quests/timer?child=${kid.id}`}
      style={{
        display: 'block', textDecoration: 'none',
        background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--lift)', padding: '14px 16px 18px', marginBottom: 16, color: 'var(--ink)',
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span aria-hidden style={{
          width: 44, height: 44, borderRadius: '50%', flexShrink: 0, background: HAPPY.butter,
          border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <HappyIcon name="time" size={28} />
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', lineHeight: 1.2 }}>
            {line.title}
          </span>
          {line.sub && (
            <span style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--ink-soft)', lineHeight: 1.4, marginTop: 3 }}>
              {line.sub}
            </span>
          )}
        </span>
      </span>
      <span style={{
        display: 'block', textAlign: 'center', marginTop: 12,
        background: HAPPY.butter, color: HAPPY.ink, border: `2px solid ${HAPPY.ink}`,
        borderRadius: 16, boxShadow: `0 5px 0 ${HAPPY.ink}`, padding: '12px 12px',
        fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
      }}>
        {line.action}
      </span>
    </Link>
  )
}
