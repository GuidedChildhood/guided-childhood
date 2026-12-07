'use client'

import { useEffect, useRef, useState } from 'react'
import { currentChildId } from '@/lib/children/current'
import Link from 'next/link'
import { DEVICES, type DeviceKey, minutesToStars, deviceLabel, deviceEmoji } from '@/lib/quests/device-time'
import DevicePickerChips, { type DevicePick } from '@/components/devices/DevicePickerChips'
import TimeTiersCard from '@/components/quests/TimeTiersCard'
import type { FamilyDevice } from '@/lib/devices/family'
import { dailyGuide, wouldExceedGuide } from '@/lib/quests/daily-guide'
import { bandLabelFor } from '@/lib/quests/screen-balance'
import PushPrompt from '@/components/push/PushPrompt'
import HappyIcon from '@/components/kid/HappyIcon'
import NudgeReceipt from '@/components/quests/NudgeReceipt'

// The parent's screen time control, one card per child. When a child has time
// running it shows the same countdown the child sees, and warns the parent
// with an alarm and a plain line the moment it hits zero, straight into setting
// the next quests. When nothing is running the parent can grant time on any
// device, spending the child's earned stars by default, or a bonus for a treat.

type Session = { id: string; child_id: string; device: DeviceKey; minutes: number; stars: number; ends_at: string; started_at: string; deviceName?: string | null }
type DeviceRequest = { id: string; device: DeviceKey; minutes: number; deviceName?: string | null }
type DeviceWeek = { device: DeviceKey; minutes: number; sessions: number }
// Add minutes to the block that is running (5 December 2026). Stars pay
// first; what they cannot cover is owed and the next jobs pay it back
// (app/api/quests/time/extend, lib/quests/debt.ts). Said before the tap, so
// the cost is never a surprise.
function AddMinutes({ kid, onChange }: { kid: Kid; onChange: () => void }) {
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const rate = kid.starMinutes ?? 5
  const steps = [rate, rate * 2, rate * 3].filter(m => m <= 60)
  async function add(m: number) {
    if (busy) return
    setBusy(true); setNote(null)
    try {
      const r = await fetch('/api/quests/time/extend', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ childId: kid.id, minutes: m }) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) setNote(d.error === 'no timer running' ? 'That timer has finished. Start a new one below.' : 'That did not add. Try again.')
      else {
        setNote(d.starsOwed > 0
          ? `${m} minutes added. ${d.starsUsed > 0 ? `${d.starsUsed} star${d.starsUsed === 1 ? '' : 's'} used, ` : ''}${d.starsOwed} star${d.starsOwed === 1 ? '' : 's'} owed: ${kid.name}'s next jobs pay it back.`
          : `${m} minutes added, ${d.starsUsed} star${d.starsUsed === 1 ? '' : 's'} used.`)
        onChange()
      }
    } catch { setNote('That did not add. Try again.') }
    setBusy(false)
  }
  return (
    <div style={{ marginTop: 11 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={{ flexBasis: '100%', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>Add time</span>
        {steps.map(m => (
          <button key={m} type="button" disabled={busy} onClick={() => add(m)} aria-label={`Add ${m} minutes for ${kid.name}`} style={{ minHeight: 44, minWidth: 64, padding: '0 14px', borderRadius: 'var(--radius-btn)', border: 'var(--edge)', background: 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', cursor: busy ? 'default' : 'pointer', opacity: busy ? 0.6 : 1 }}>
            +{m} min
          </button>
        ))}
      </div>
      <p role="status" style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4, margin: '6px 0 0' }}>
        {note ?? `Uses ${kid.name}'s stars first. Anything short is owed, and their next jobs pay it back.`}
      </p>
    </div>
  )
}

export type Kid = { id: string; name: string; balance: number; starMinutes?: number; session: Session | null; trust: string; request: DeviceRequest | null; ageBand?: string | null; usedToday?: number; recommended?: number; week?: DeviceWeek[]; sessionsToday?: number; giftOwed?: number; agreedAt?: string | null; jobsLeft?: { count: number; first: string | null } }

// How a grant pays for itself: their earned stars (the default), a gift that
// jobs pay back later, or a free bonus with no strings at all.
const GRANT_MODES: { key: 'stars' | 'gift' | 'bonus'; label: string; hint: string }[] = [
  { key: 'stars', label: 'Spend their stars', hint: 'The default. Earned time, the deal as agreed.' },
  { key: 'gift', label: 'Gift it', hint: 'Starts now, no stars spent. Jobs pay it back later.' },
  { key: 'bonus', label: 'Free bonus', hint: 'A treat with no strings. Spends nothing, owes nothing.' },
]

const TRUST_LEVELS: { key: string; label: string; hint: string }[] = [
  { key: 'ask', label: 'Ask first', hint: 'They ask with one tap, you get a ping, and your yes starts their timer. The default.' },
  { key: 'watch', label: 'They start, you watch', hint: 'They start it themselves, you get the ping and the live countdown.' },
  { key: 'trusted', label: 'Trusted', hint: 'They start it themselves, a lighter touch, no ping each time.' },
]

// The pending ask, answered in one tap: device and minutes named, yes or not
// yet. Shared by the screen time card and the locked banner on the quests
// page, so the answer is always one tap from wherever the parent is looking.
export type FamilyDeal = { lines: string[]; signed: boolean } | null

export function PendingAskBox({ childName, request, exceedsGuide, busy, onApprove, onDecline, starMinutes, deal }: {
  childName: string
  request: { device: DeviceKey; minutes: number; deviceName?: string | null }
  exceedsGuide: boolean
  busy: boolean
  onApprove: () => void
  onDecline: () => void
  /** THIS child's star rate (migration 225), so the star count in the copy
   *  matches what the spend will actually charge. Defaults to the deployment
   *  rate for callers that cannot supply it. */
  starMinutes?: number
  /**
   * The family deal at the moment of the yes: the two lines the child is
   * looking at on their side (when screens go off, how time is earned), or
   * null when the family has not made one yet. Undefined means the caller
   * does not know, and nothing is said either way.
   */
  deal?: FamilyDeal
}) {
  return (
    <div style={{ border: '1.5px solid var(--terracotta)', background: 'var(--terracotta-lt)', borderRadius: 'var(--radius-tile)', padding: '11px 13px', marginBottom: '11px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', marginBottom: '2px' }}>
        {deviceEmoji(request.device)} {childName} is asking for {request.minutes} minutes
      </div>
      <div style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', marginBottom: '9px' }}>
        That is {minutesToStars(request.minutes, starMinutes)} star{minutesToStars(request.minutes, starMinutes) === 1 ? '' : 's'} on {request.deviceName ?? `the ${deviceLabel(request.device)}`}. Your yes takes the stars now, and {childName} taps Start when they are at the screen.
      </div>
      {/* Saying yes here past the day's guide is a treat, named warmly
          before the tap so the parent grants it knowingly. Never a block. */}
      {exceedsGuide && (
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '0 0 9px' }}>
          This takes {childName}{' '}past today&apos;s guide for their age, so it goes down as a treat.
        </p>
      )}
      {/* The deal, said at the yes. The same two lines the child sees while
          asking, so the answer and the ask are read against one agreement.
          No deal yet is not silence: it is the one moment a family is most
          likely to want one, so it points there. */}
      {deal !== undefined && (
        deal && deal.lines.length > 0 ? (
          <p data-deal style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '0 0 9px' }}>
            <strong style={{ color: 'var(--ink)', fontWeight: 800 }}>Your deal:</strong> {deal.lines.join(' · ')}{deal.signed ? '' : ' (not signed by both yet)'}.{' '}
            <Link href="/dashboard/agreement" style={{ color: 'var(--terracotta-dark)', fontWeight: 700, textDecoration: 'none' }}>See it</Link>
          </p>
        ) : (
          <p data-deal style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '0 0 9px' }}>
            No family deal yet.{' '}
            <Link href="/dashboard/agreement" style={{ color: 'var(--terracotta-dark)', fontWeight: 700, textDecoration: 'none' }}>Make the deal</Link>
          </p>
        )
      )}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={onApprove} disabled={busy} style={{ flex: 1, padding: '10px', borderRadius: 'var(--radius-tile)', border: 'none', cursor: busy ? 'default' : 'pointer', background: 'var(--terracotta)', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', boxShadow: '0 3px 0 var(--terracotta-dark)' }}>Yes ⭐</button>
        <button onClick={onDecline} disabled={busy} style={{ flexShrink: 0, padding: '10px 15px', borderRadius: 'var(--radius-tile)', border: 'var(--edge)', background: '#fff', cursor: busy ? 'default' : 'pointer', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink-soft)' }}>Not yet</button>
      </div>
    </div>
  )
}

const MINUTE_PRESETS = [15, 30, 45, 60]

function fmt(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function ParentDeviceTime({ userId }: { userId?: string }) {
  const [kids, setKids] = useState<Kid[] | null>(null)
  // The family deal, from the same feed. Undefined until the first answer.
  const [deal, setDeal] = useState<FamilyDeal | undefined>(undefined)
  const audioRef = useRef<AudioContext | null>(null)
  // The rising tone is best effort, so the reliable end of timer signal is the
  // push. If notifications are not on yet, offer to turn them on right here
  // where the timer lives, so a parent watching TV across the room still hears
  // the alarm. Cleared once granted, so a set up parent never sees it.
  const [alarmOff, setAlarmOff] = useState(false)
  useEffect(() => {
    try {
      if (typeof Notification !== 'undefined' && 'serviceWorker' in navigator) {
        setAlarmOff(Notification.permission !== 'granted')
      }
    } catch { /* no notifications api on this browser */ }
  }, [])

  async function load() {
    try {
      const r = await fetch('/api/quests/time/active')
      const d = await r.json()
      setKids(d.children ?? [])
      if ('deal' in d) setDeal((d.deal as FamilyDeal) ?? null)
    } catch { setKids([]) }
  }
  useEffect(() => {
    load()
    // Poll often enough that a child stopping early clears the parent's live
    // timer within a few seconds, not up to twenty, so both sides agree.
    const t = setInterval(load, 8000)
    return () => clearInterval(t)
  }, [])

  // The same rising alarm the child hears, best effort: browsers only allow it
  // once the parent has tapped something, so the push is the reliable warning
  // and this is the bonus when the board is already open and touched.
  function alarm() {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = audioRef.current ?? new AC()
      audioRef.current = ctx
      if (ctx.state === 'suspended') void ctx.resume()
      const now = ctx.currentTime
      ;[0, 0.5, 1].forEach((t, i) => {
        const osc = ctx.createOscillator(); const gain = ctx.createGain()
        osc.frequency.setValueAtTime(660 + i * 220, now + t)
        gain.gain.setValueAtTime(0.0001, now + t)
        gain.gain.exponentialRampToValueAtTime(0.3, now + t + 0.04)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + t + 0.42)
        osc.connect(gain).connect(ctx.destination)
        osc.start(now + t); osc.stop(now + t + 0.45)
      })
    } catch { /* no audio */ }
    try { navigator.vibrate?.([300, 120, 300]) } catch { /* no haptics */ }
  }

  if (kids === null || kids.length === 0) return null

  return (
    // scrollMarginTop so the sticky header does not sit over the card when the
    // bell's See the timer link lands here.
    <div id="screen-time" style={{ background: '#fff', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-card)', padding: '20px', marginTop: '24px', scrollMarginTop: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
        <span aria-hidden style={{ width: 42, height: 42, borderRadius: 'var(--radius-tile)', background: 'var(--terracotta-lt)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box' }}>
          <HappyIcon name="time" size={32} />
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>Screen time</span>
      </div>
      <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 10px' }}>
        Set device time for each child. You both get the alarm when it is up.
      </p>
      {/* No label of our own above this.
          It used to carry a mono "Turn on the timer alarm" heading, printed
          whenever Notification.permission was not granted. But PushPrompt
          returns null on an ordinary desktop tab that holds no subscription,
          which is precisely the case Justin was looking at on Chrome, so the
          heading rendered with nothing at all underneath it: a label that
          looked like a button, did nothing, and could not be pressed.
          PushPrompt writes its own card, its own explanation and its own
          button in every state where it has something to say, so the heading
          was never carrying information anyway. Gone, and the dead button with
          it. */}
      {userId && alarmOff && (
        <div style={{ marginBottom: '14px' }}>
          <PushPrompt userId={userId} />
        </div>
      )}
      <details style={{ marginBottom: '16px' }}>
        <summary style={{ cursor: 'pointer', listStyle: 'none', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--terracotta-dark)' }}>
          How does screen time work? ›
        </summary>
        <ol style={{ margin: '10px 0 0', padding: '0 0 0 4px', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {([
            ['wins', 'They earn stars by doing quests. One star is worth five minutes of screen time.'],
            ['time', 'You pick a device and how long here, and it spends those stars. Or flip on bonus to gift free minutes.'],
            ['phonebed', 'The countdown runs on their phone and yours at the same time, so you both see it ticking down.'],
            ['cheer', 'When it reaches zero, both phones get the alarm. Then it is time to agree the next quests.'],
          ] as const).map(([icon, text]) => (
            <li key={text} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
              <span aria-hidden style={{ width: 34, height: 34, borderRadius: '50%', background: '#fff', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box' }}>
                <HappyIcon name={icon} size={24} />
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </details>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* A child asking for time pops to the top, then a child with a timer
            running, so the thing that needs the parent is always first. */}
        {[...kids]
          // Then the child whose page you came from (?child=), so opening
          // the timer from Olga's jobs shows Olga first, not the eldest.
          .sort((a, b) => ((b.request ? 4 : b.session ? 2 : 0) + (b.id === currentChildId() ? 1 : 0)) - ((a.request ? 4 : a.session ? 2 : 0) + (a.id === currentChildId() ? 1 : 0)))
          .map(k => (
            <ChildRow key={k.id} kid={k} onChange={load} onAlarm={alarm} deal={deal} />
          ))}
      </div>
    </div>
  )
}

// Exported so ref-timer-nudge can render one row with a made up child. The
// jobs left banner only appears for a real parent whose real child has real
// unticked jobs, which is not a state any fixture could reach through the API,
// and a layout nobody can look at is a layout nobody has checked.
export function ChildRow({ kid, onChange, onAlarm, deal }: { kid: Kid; onChange: () => void; onAlarm: () => void; deal?: FamilyDeal }) {
  // The screens this family actually owns, so the grant names one rather than
  // picking an emoji out of four categories. Empty falls back to the four.
  const [pick, setPick] = useState<DevicePick>({ kind: 'tablet', familyDeviceId: null })
  const [homeDevices, setHomeDevices] = useState<FamilyDevice[]>([])
  const device = pick.kind
  const [minutes, setMinutes] = useState(30)
  const [mode, setMode] = useState<'stars' | 'gift' | 'bonus'>('stars')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [remaining, setRemaining] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const firedRef = useRef(false)
  // The last running session we were counting down, so when it vanishes from a
  // poll we can tell whether the child handed it back early or the clock simply
  // ran out.
  const lastRunRef = useRef<{ endsAt: number; startedAt: number; planned: number; device: DeviceKey; deviceName?: string | null } | null>(null)
  // A calm note when the child stopped early, shown on the open board so a
  // parent looking at it is told, not just the push when the app is closed.
  const [stoppedNote, setStoppedNote] = useState<{ mins: number; device: DeviceKey; deviceName?: string | null } | null>(null)

  // The house's screens. The first tablet is preselected because that is what
  // this picker always defaulted to; with a list it is now a particular one.
  useEffect(() => {
    let on = true
    fetch(`/api/devices/family${currentChildId() ? `?child=${currentChildId()}` : ''}`)
      .then(r => r.json())
      .then((d: { devices?: FamilyDevice[] }) => {
        if (!on) return
        const live = (d.devices ?? []).filter(x => !x.retiredAt)
        setHomeDevices(live)
        const first = live.find(x => x.kind === 'tablet') ?? live[0]
        if (first) setPick({ kind: first.kind, familyDeviceId: first.id })
      })
      .catch(() => {})
    return () => { on = false }
  }, [])

  // "on the tablet" but "on Ella's iPad": a named screen takes no article.
  const namedScreen = pick.familyDeviceId
    ? homeDevices.find(d => d.id === pick.familyDeviceId) ?? null
    : null
  const grantScreen = namedScreen ? namedScreen.label : `the ${deviceLabel(device)}`

  // Live countdown from the running session, ticking every second, alarming
  // once when it reaches zero.
  useEffect(() => {
    if (!kid.session) {
      // A running timer just disappeared. If its planned end is still in the
      // future, the child stopped watching early, so surface it here too. When
      // the end has already passed the clock ran out and the time up flow and
      // the push have that covered.
      const last = lastRunRef.current
      if (last && Date.now() < last.endsAt - 1500) {
        const used = Math.max(1, Math.min(Math.round(last.planned), Math.ceil((Date.now() - last.startedAt) / 60000)))
        setStoppedNote({ mins: used, device: last.device, deviceName: last.deviceName ?? null })
      }
      lastRunRef.current = null
      setRemaining(null); setFinished(false); firedRef.current = false
      return
    }
    // A fresh timer is running: remember it and clear any old stopped note.
    lastRunRef.current = {
      endsAt: new Date(kid.session.ends_at).getTime(),
      startedAt: new Date(kid.session.started_at).getTime(),
      planned: kid.session.minutes,
      device: kid.session.device,
      deviceName: kid.session.deviceName ?? null,
    }
    setStoppedNote(null)
    const end = new Date(kid.session.ends_at).getTime()
    firedRef.current = false
    const tick = () => {
      const left = end - Date.now()
      setRemaining(left)
      if (left <= 0 && !firedRef.current) {
        firedRef.current = true
        setFinished(true)
        onAlarm()
        setTimeout(onChange, 1500)
      }
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [kid.session, onAlarm, onChange])

  const cost = mode === 'stars' ? minutesToStars(minutes, kid.starMinutes) : 0
  const tooPoor = mode === 'stars' && kid.balance < cost

  async function start() {
    if (busy || tooPoor) return
    setBusy(true); setErr(null)
    try {
      const r = await fetch('/api/quests/time/parent-start', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childId: kid.id, device, familyDeviceId: pick.familyDeviceId, minutes, bonus: mode === 'bonus', gift: mode === 'gift' }),
      })
      const d = await r.json()
      if (!r.ok) { setErr(d.error === 'not enough stars' ? 'Not enough stars for that' : 'Could not start, try again'); setBusy(false); return }
      onChange()
    } catch { setErr('Could not start, try again') }
    setBusy(false)
  }

  // Ask first: the yes marks the ask approved and pings the child, whose own
  // Start button begins the timer, so minutes never tick away on a screen
  // nobody is looking at. Not yet declines it warmly.
  const [answered, setAnswered] = useState<'yes' | null>(null)
  const [jobsLeftAfterYes, setJobsLeftAfterYes] = useState(0)
  // One nudge per view. A parent tapping Remind three times should not buzz
  // their child three times, which is the fault we spent yesterday removing.
  const [nudged, setNudged] = useState(false)
  // The Remind has landed, so its receipt can read it (13 October 2026).
  const [nudgeLanded, setNudgeLanded] = useState(false)
  async function approveRequest() {
    if (!kid.request || busy) return
    setBusy(true); setErr(null)
    try {
      const r = await fetch('/api/quests/time/request', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: kid.request.id, status: 'approved' }) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) { setErr('Could not send the yes, try again'); setBusy(false); return }
      setJobsLeftAfterYes(Number(d.jobsLeft) || 0)
      setAnswered('yes')
      onChange()
    } catch { setErr('Could not send the yes, try again') }
    setBusy(false)
  }
  async function declineRequest() {
    if (!kid.request || busy) return
    setBusy(true)
    try {
      await fetch('/api/quests/time/request', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: kid.request.id, status: 'declined' }) })
      onChange()
    } catch { /* non blocking */ }
    setBusy(false)
  }
  async function setTrust(level: string) {
    try {
      await fetch('/api/quests/time/trust', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ childId: kid.id, trust: level }) })
      onChange()
    } catch { /* non blocking */ }
  }

  // Running: show the countdown, and the time up state with the next step.
  if (kid.session && remaining !== null && (remaining > 0 || finished)) {
    const total = kid.session.minutes * 60000
    const pct = Math.max(0, Math.min(100, ((total - Math.max(0, remaining)) / total) * 100))
    const up = remaining <= 0
    return (
      <div style={{ border: `1.5px solid ${up ? '#E5484D' : 'var(--terracotta)'}`, background: up ? '#FDECEC' : 'var(--terracotta-lt)', borderRadius: 'var(--radius-btn)', padding: '14px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
            {deviceEmoji(kid.session.device)} {kid.name}
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: up ? '15px' : '1.4rem', color: up ? '#B93B3F' : 'var(--ink)' }}>
            {up ? 'Time is up' : fmt(remaining)}
          </span>
        </div>
        {!up ? (
          <>
          <div style={{ height: '7px', borderRadius: 'var(--radius-pill)', background: 'rgba(26,26,46,0.10)', overflow: 'hidden', marginTop: '9px' }}>
            <div style={{ height: '100%', borderRadius: 'var(--radius-pill)', background: 'var(--terracotta)', width: `${pct}%`, transition: 'width 1s linear' }} />
          </div>
          <AddMinutes kid={kid} onChange={onChange} />
          </>
        ) : (
          <Link href="#quest-board" onClick={onChange} style={{ display: 'inline-block', marginTop: '9px', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: '#B93B3F', textDecoration: 'none' }}>
            Set {kid.name}&apos;s next quests →
          </Link>
        )}
      </div>
    )
  }

  // Idle: the grant control.
  return (
    <div style={{ border: 'var(--edge)', borderRadius: 'var(--radius-btn)', padding: '14px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '10px' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{kid.name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--terracotta-dark)' }}>⭐ {kid.balance}</span>
      </div>

      {/* The child handed the device back before the time was up. Their timer
          stopped, and so did this one, so a parent watching the board is told
          the same thing the push says, with the minutes that were recorded. */}
      {stoppedNote && (
        <div style={{ border: '1.5px solid var(--terracotta)', background: 'var(--terracotta-lt)', borderRadius: 'var(--radius-tile)', padding: '11px 13px', marginBottom: '11px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>
              ⏹️ {kid.name} has stopped watching
            </span>
            <button onClick={() => setStoppedNote(null)} style={{ flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.04em', color: 'var(--ink-muted)' }}>
              OK
            </button>
          </div>
          <div style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.45, marginTop: '2px' }}>
            {stoppedNote.mins} minute{stoppedNote.mins === 1 ? '' : 's'} on {stoppedNote.deviceName ?? `the ${deviceLabel(stoppedNote.device)}`} recorded, on today's balance. The rest of the stars went back.
          </div>
        </div>
      )}

      {/* Stars still owed for screen time nothing paid for (lib/quests/debt.ts).
          One plain line: what is owed and how it gets paid. */}
      {(kid.giftOwed ?? 0) > 0 && (
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--terracotta-dark)', margin: '0 0 9px' }}>
          {kid.giftOwed} star{kid.giftOwed === 1 ? '' : 's'} owed for screen time: the next jobs pay it back
        </p>
      )}

      {/* Ask first: the child is waiting on a yes. */}
      {kid.request && (
        <PendingAskBox
          childName={kid.name}
          request={kid.request}
          exceedsGuide={wouldExceedGuide(kid.ageBand ?? null, kid.usedToday ?? 0, kid.request.minutes)}
          busy={busy}
          onApprove={approveRequest}
          onDecline={declineRequest}
          starMinutes={kid.starMinutes}
          deal={deal}
        />
      )}
      {/* The yes is away: one calm line while the child taps Start. When jobs
          are still to do today, the same soft nudge the child gets shows here,
          so both sides are told to finish those first. Never a block. */}
      {!kid.request && answered === 'yes' && !kid.session && (
        <p style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', background: 'var(--tint-sage)', borderRadius: '11px', padding: '9px 12px', margin: '0 0 11px', lineHeight: 1.45 }}>
          {jobsLeftAfterYes > 0
            ? `✅ Yes sent. ${kid.name} still has ${jobsLeftAfterYes} job${jobsLeftAfterYes === 1 ? '' : 's'} to do today, so we have asked them to finish those first, then tap Start.`
            : `✅ Yes sent. ${kid.name} taps Start on their screen and the countdown shows here too.`}
        </p>
      )}

      {/* ── START IS THE FIRST THING, AND IT IS BIG (25 September 2026) ─────
          Justin, on this card on his phone: "no easy way to know here start
          timer ... why is starting timer not option? Needs to be super
          obvious, simple, and remind parent and child it is the way to use
          the system." Start was at the very foot of the card, under the who
          starts setting, the time tiers card, the device chips, the minutes
          and three ways to pay, so on a phone it was two screens below the
          jobs banner and read as not there at all.
          The references agree on the shape (Jomo, Brink, the iOS timer): one
          length, one big Start, and everything else folded away under it. So
          the rule first, in one line, then the screen and the minutes, then
          the button. How it is paid defaults to stars and folds away; who
          starts it and the time tiers are settings, folded into their own
          section below. */}
      <div data-start-block style={{ background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '13px 13px 14px', margin: '0 0 12px' }}>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '0 0 10px', fontWeight: 500 }}>
          <strong style={{ color: 'var(--ink)', fontWeight: 800 }}>Every screen goes through the timer.</strong>{' '}
          {kid.name} asks on their app, or asks you and you start it here, so jobs are checked and the minutes count in the balance.
        </p>
        {/* JOBS LEFT, BEFORE THE TIMER STARTS. Inside the start block since 25
            September 2026, one compact line right above the button, so the
            nudge is still read at the moment of starting without pushing the
            button below the fold.

            Justin, 8 August 2026: "when they ask to watch tv or use device give
            them the nudge to do tasks to unlock timer."
            The child's own app has said this for a while: ask for screens with
            jobs outstanding and KidAskBanner answers "finish PE kit first". The
            grown up's timer said nothing, so the rule the child is held to did
            not exist on the screen where the time is actually granted.
            ScreenGateBanner covers it only for jobs flagged "before screens", and
            almost nobody sets that flag, so for most families it never appears.
            Deliberately NOT a block. Start stays exactly where it was and does
            exactly what it did: non negotiable one is that this product never
            allows or denies, it shows the pathway and the grown up decides. This
            is the fact and a one tap nudge, nothing more. */}
        {/* ── AND AT THE MOMENT THEY ASK (10 September 2026) ──────────────
            Justin: "check during that if job not done on day set then has alert
            in child's phone and parents when device time is requested."

            The child's half was already covered: KidAskBanner says it, and the
            chores first gate names the jobs. The parent's half was here and
            hidden by !kid.request, so this banner showed on a quiet board and
            disappeared the instant a request arrived. The one screen where a
            grown up is deciding about screen time was the one that did not
            mention the undone job.

            Still never a block, per non negotiable one. While a request is live
            the Remind button goes: the child is asking right now and the answer
            below IS the reply, so a nudge would be talking over them. */}
        {!kid.session && (kid.jobsLeft?.count ?? 0) > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
            background: '#fff', border: '1.5px solid var(--terracotta)',
            borderRadius: 'var(--radius-tile)', padding: '8px 10px', margin: '0 0 11px',
          }}>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4, flex: 1, minWidth: 160 }}>
              {kid.name} has {kid.jobsLeft!.count} job{kid.jobsLeft!.count === 1 ? '' : 's'} left today
              {kid.jobsLeft!.first ? `, starting with ${kid.jobsLeft!.first}` : ''}.
            </span>
            {!kid.request && <button
              onClick={async () => {
                if (nudged) return
                setNudged(true)
                try {
                  await fetch('/api/quests/nudge', {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ childId: kid.id }),
                  })
                  setNudgeLanded(true)
                } catch { setNudged(false) }
              }}
              disabled={nudged}
              style={{
                background: nudged ? 'var(--tint-sage)' : '#fff', border: '1.5px solid var(--terracotta)',
                borderRadius: 'var(--radius-pill)', padding: '6px 12px', cursor: nudged ? 'default' : 'pointer',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)',
                color: 'var(--ink)', flexShrink: 0,
              }}
            >
              {nudged ? 'Nudged ✓' : `Remind ${kid.name}`}
            </button>}
            {nudgeLanded && <NudgeReceipt childId={kid.id} name={kid.name} sentAt={1} />}
          </div>
        )}
        <div style={{ marginBottom: '9px' }}>
          <DevicePickerChips devices={homeDevices} fallback={DEVICES} value={pick} onChange={setPick} />
        </div>
        <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
          {MINUTE_PRESETS.map(m => (
            <button key={m} onClick={() => setMinutes(m)} aria-pressed={minutes === m} style={{
              flex: '1 1 0', minWidth: 0, padding: '10px 2px', borderRadius: '12px', cursor: 'pointer', whiteSpace: 'nowrap',
              fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', fontWeight: 800,
              background: minutes === m ? 'var(--terracotta-lt)' : '#fff',
              color: minutes === m ? 'var(--ink)' : 'var(--ink-muted)',
              border: minutes === m ? '2px solid var(--ink)' : 'var(--edge)',
            }}>{m} min</button>
          ))}
        </div>

        {/* The treat note, said at the button now that the guide bar sits
            below it. Never a block: the grown up decides. */}
        {wouldExceedGuide(kid.ageBand ?? null, kid.usedToday ?? 0, minutes) && (
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '0 0 9px' }}>
            This takes {kid.name} past today's guide for their age, so it goes down as a treat.
          </p>
        )}

        {err && <p style={{ fontSize: 'var(--text-base)', color: '#B93B3F', margin: '0 0 8px' }}>{err}</p>}

        <button onClick={start} disabled={busy || tooPoor} style={{
          width: '100%', padding: '15px 14px', borderRadius: 16, border: 'var(--edge)',
          cursor: busy || tooPoor ? 'default' : 'pointer', opacity: tooPoor ? 0.55 : 1,
          background: 'var(--terracotta)', color: 'var(--ink)',
          fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
          boxShadow: busy || tooPoor ? 'none' : '0 5px 0 var(--terracotta-dark)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <span aria-hidden style={{ fontSize: '0.9em' }}>▶</span>
          {busy ? 'Starting…'
            : tooPoor ? `Needs ${cost} stars`
            : mode === 'gift' ? `Gift ${minutes} min on ${grantScreen}`
            : mode === 'bonus' ? `Give ${minutes} min on ${grantScreen}`
            : `Start ${minutes} min`}
        </button>
        {!tooPoor && mode === 'stars' && (
          <p style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', margin: '9px 0 0' }}>
            {cost} star{cost === 1 ? '' : 's'} from {kid.name}&apos;s {kid.balance} · on {grantScreen}
          </p>
        )}
      {/* How this grant pays: stars by default, a gift with a pay back, or a
          free bonus. Folded away, because stars is the deal as agreed and the
          other two are the exception. Opens itself when stars fall short. */}
      <details open={tooPoor || mode !== 'stars'} style={{ marginTop: '11px' }}>
        <summary style={{ cursor: 'pointer', listStyle: 'none', textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--terracotta-dark)' }}>
          Gift it or give a bonus instead ›
        </summary>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '9px' }}>
        {GRANT_MODES.map(m => (
          <button key={m.key} onClick={() => setMode(m.key)} aria-pressed={mode === m.key} style={{
            textAlign: 'left', padding: '8px 11px', borderRadius: '11px', cursor: 'pointer',
            background: mode === m.key ? 'var(--terracotta-lt)' : '#fff',
            border: mode === m.key ? '2px solid var(--terracotta)' : 'var(--edge)',
          }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{m.label}</span>
            <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>{m.hint}</span>
          </button>
        ))}
      </div>
      </details>
      {/* Short this week is an offer, not a wall.
          Justin: "screen timer can be sent and can always send their stars into
          debit, but let parents know maybe check jobs or add another to keep
          the balance healthy."
          The button used to say "Needs 4 stars" and simply stop, which reads as
          the app refusing a decision that was never the app's to make. The way
          through already existed one tab across: a gift starts now, spends
          nothing, and the next approved job settles it. So say that, and say
          the honest thing about the balance in the same breath. */}
        {tooPoor && (
        <div style={{
          background: 'var(--tint-sage)', border: 'var(--edge)',
          borderRadius: 'var(--radius-tile)', padding: '12px 14px', margin: '9px 0 0',
        }}>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5, marginBottom: '8px' }}>
            {kid.name} is {cost - kid.balance} star{cost - kid.balance === 1 ? '' : 's'} short this week. You can still send it as a gift, and the next job {kid.name} does pays it back.
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setMode('gift')}
              style={{
                background: 'var(--terracotta)', border: 'none', borderRadius: 'var(--radius-tile)',
                padding: '9px 15px', cursor: 'pointer', color: 'var(--ink)',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                boxShadow: '0 3px 0 var(--terracotta-dark)',
              }}
            >
              Send it as a gift 💛
            </button>
            {/* The other half of Justin's note: the balance is low for a reason,
                and the fix is jobs rather than a smaller number here. */}
            <Link href="/dashboard/quests/after-school" style={{
              display: 'inline-flex', alignItems: 'center', background: 'var(--white)',
              border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '9px 15px',
              textDecoration: 'none', color: 'var(--ink)',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)',
            }}>
              Check the jobs
            </Link>
          </div>
        </div>
      )}
        {mode === 'gift' && (
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '7px 0 0' }}>
          The gift starts now and {minutesToStars(minutes, kid.starMinutes)} star{minutesToStars(minutes, kid.starMinutes) === 1 ? '' : 's'} of jobs pay it back later. The next job they finish settles it.
        </p>
      )}

      </div>

      {/* The timer rule this child agreed on their first run, locked in and
          visible on both sides. */}
      {kid.agreedAt && (
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0 0 9px' }}>
          {kid.name} agreed the timer rule on {new Date(kid.agreedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.{' '}
          <Link href="/dashboard/agreement" style={{ color: 'var(--terracotta-dark)', fontWeight: 700, textDecoration: 'none' }}>
            See the agreement →
          </Link>
        </p>
      )}

      {/* Today's guide: how much this child has already had against the age
          banded recommendation, so a grant is made with the day in view. A
          soft steer, never a block. */}
      <DailyGuideLine name={kid.name} usedToday={kid.usedToday ?? 0} recommended={kid.recommended ?? 0} ageBand={kid.ageBand ?? null} addingMinutes={minutes} sessionsToday={kid.sessionsToday ?? 0} jobsLeft={kid.jobsLeft?.count ?? 0} />

      {/* The settings for this child, folded away: who starts the timer and
          their three kinds of time. Set once, changed rarely, so they sit
          under the one thing done every day rather than above it. */}
      <details style={{ marginBottom: '11px', background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 12px' }}>
        <summary style={{ cursor: 'pointer', listStyle: 'none', fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ink)' }}>
          {kid.name}&apos;s timer settings <span style={{ fontWeight: 700, color: 'var(--ink-muted)' }}>· {TRUST_LEVELS.find(l => l.key === kid.trust)?.label ?? 'Ask first'} ›</span>
        </summary>
        <div style={{ marginTop: '11px' }}>
      {/* Who starts the timer: how much this child does alone, more as they
          grow. Easy to find, one plain line per option. */}
      <div style={{ marginBottom: '12px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ink)' }}>
          Who starts the timer? <span style={{ fontWeight: 700, color: 'var(--terracotta-dark)' }}>{TRUST_LEVELS.find(l => l.key === kid.trust)?.label ?? 'Ask first'}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '9px' }}>
          {TRUST_LEVELS.map(l => (
            <button key={l.key} onClick={() => setTrust(l.key)} aria-pressed={kid.trust === l.key} style={{
              textAlign: 'left', padding: '8px 11px', borderRadius: '11px', cursor: 'pointer',
              background: kid.trust === l.key ? 'var(--terracotta-lt)' : '#fff',
              border: kid.trust === l.key ? '2px solid var(--terracotta)' : 'var(--edge)',
            }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{l.label}</span>
              <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>{l.hint}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Their time, three kinds: the free baseline, the earned stars, and the
          protected windows. Per child, so siblings keep their own bedtimes. */}
      <TimeTiersCard childId={kid.id} childName={kid.name} />

        </div>
      </details>

      <WhereTheTimeGoes name={kid.name} ageBand={kid.ageBand ?? null} week={kid.week ?? []} />
    </div>
  )
}

// The week's screen time by device, heaviest first, so a parent can see at a
// glance where the time actually goes. Under the heaviest device sits one age
// calibrated line in the balance philosophy: what screens displace matters
// more than the clock, and jobs on the quest board earn the time. One line,
// one link, never a lecture.
function WhereTheTimeGoes({ name, ageBand, week }: { name: string; ageBand: string | null; week: DeviceWeek[] }) {
  if (week.length === 0) return null
  const heaviest = week[0]
  const band = bandLabelFor(ageBand)
  const advice: Record<DeviceKey, string> = {
    console: `Gaming carries most of ${name}'s screen time. At age ${band} keep sleep, movement and real mates first.`,
    tv: `TV carries most of ${name}'s screen time. At age ${band} keep play and sleep in first place.`,
    phone: `The phone carries most of ${name}'s screen time. At age ${band} shorter sittings with real breaks work best.`,
    tablet: `The tablet carries most of ${name}'s screen time. At age ${band} keep making and moving around it.`,
    computer: `The computer carries most of ${name}'s screen time. At age ${band} it is worth knowing how much is making and how much is watching.`,
  }
  return (
    <div style={{ marginTop: '12px', background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '11px 13px' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '7px' }}>
        Where the time goes · last 7 days
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {week.map(w => (
          <div key={w.device} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: 'var(--text-md)', flexShrink: 0 }}>{deviceEmoji(w.device)}</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', flexShrink: 0 }}>{deviceLabel(w.device)}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-soft)', marginLeft: 'auto' }}>
              {w.minutes} min this week · {w.sessions} session{w.sessions === 1 ? '' : 's'}
            </span>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '8px 0 0' }}>
        {advice[heaviest.device]}{' '}
        <Link href="/dashboard/lessons" style={{ color: 'var(--terracotta-dark)', fontWeight: 700, textDecoration: 'none' }}>
          Healthy balance lessons →
        </Link>
      </p>
    </div>
  )
}

// The day's recommended viewing at a glance: a slim bar of used against the
// age banded guide, the day's sittings, one plain line, and a warm treat note
// when the minutes about to be granted would take the child past the guide for
// the day. Always a soft steer, never a limit that blocks the parent.
export function DailyGuideLine({ name, usedToday, recommended, ageBand, addingMinutes, sessionsToday, jobsLeft = 0 }: {
  name: string; usedToday: number; recommended: number; ageBand: string | null; addingMinutes: number; sessionsToday: number
  /** Jobs due today and not yet done, so the line can say there is room to earn more. */
  jobsLeft?: number
}) {
  const g = dailyGuide(ageBand, usedToday)
  if (recommended <= 0) return null
  const willTreat = wouldExceedGuide(ageBand, usedToday, addingMinutes)
  // Under the guide the line used to say nothing at all, so the bar was a
  // number without a meaning. Justin, 14 September 2026: both sides need to
  // know when they are "getting to recommended use and if there is scope to
  // earn more time". Nearly there from three quarters; and while jobs are
  // still to do, that they are the way to earn more. Same read as the child's
  // card, so the two phones agree.
  const underLine = g.status === 'under' && !willTreat
    ? `${g.pct >= 75 ? `Nearly at today's guide, ${g.remaining} min left` : `${g.remaining} min of today's guide left`}${jobsLeft > 0 ? `. ${jobsLeft} job${jobsLeft === 1 ? '' : 's'} still to do could earn more` : ''}.`
    : null
  const accent = g.status === 'over' ? '#C0533E' : g.status === 'reached' ? 'var(--terracotta-dark)' : 'var(--retro-green)'
  return (
    <div style={{ marginBottom: '11px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: '4px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
          Today, age {g.bandLabel}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: accent }}>
          {g.used} of ~{recommended} min
        </span>
      </div>
      <div style={{ height: 6, borderRadius: 'var(--radius-pill)', background: 'rgba(26,26,46,0.08)', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${g.pct}%`, borderRadius: 'var(--radius-pill)', background: accent, transition: 'width 0.4s ease' }} />
      </div>
      {sessionsToday > 0 && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginTop: '4px' }}>
          {sessionsToday} session{sessionsToday === 1 ? '' : 's'} today
        </div>
      )}
      {underLine && (
        <p data-guide-line style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '6px 0 0' }}>{underLine}</p>
      )}
      {(g.status !== 'under' || willTreat) && (
        <p data-guide-line style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '6px 0 0' }}>
          {g.status === 'over'
            ? `That is ${g.overBy} min over today's guide. Anything more is a treat, your call.`
            : g.status === 'reached'
            ? `They have had their recommended time today. More is a treat, your call.`
            : `This takes ${name} past today's guide for their age, so it goes down as a treat.`}
        </p>
      )}
    </div>
  )
}
