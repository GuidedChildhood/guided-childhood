'use client'

import { bandForQuest, type JobBand } from '@/lib/quests/job-time'
import { byChartOrder } from '@/lib/quests/after-school'
import { jobIconFor } from '@/lib/quests/job-icon'
import HappyIcon, { type HappyIconName } from '@/components/kid/HappyIcon'
import { useEffect, useRef, useState } from 'react'
import KidTickBurst from './KidTickBurst'
import { playKidSound } from '@/lib/sound/kidSounds'
import { TIMER_RULE } from '@/lib/quests/device-time'

// The ONE Today list: everything a child must do today, in one place, ticked
// in one flow. The family jobs due today (quest_ticks underneath, exactly as
// before), the Learn item (the next lesson for their stage) and the Move item
// (a real world thing, ticked on this device in localStorage), each with its
// stars. When a gift of screen time is still owed, one warm row asks for a
// job to say thanks, never a telling off. Under the list sits the quiet
// device rule, so the child always knows what using any screen means here.
//
// This replaces the old three surfaces (the Daily Three, the My jobs tile
// and the separate My to do today list) as presentation only: the engines
// (the localStorage day record and quest_ticks) are untouched.

// The Move ideas, banded by stage so a five year old and a fifteen year old
// each get something that fits. One idea a day, rotating through the list.
const MOVE_IDEAS: Record<number, { emoji: string; title: string }[]> = {
  1: [
    { emoji: '🌳', title: '20 minutes outside' },
    { emoji: '💧', title: 'Drink a big glass of water' },
    { emoji: '🕺', title: 'Dance to one whole song' },
    { emoji: '🧱', title: 'Build something with your hands' },
    { emoji: '⭐', title: 'Do ten big star jumps' },
    { emoji: '🍽️', title: 'Help set the table' },
  ],
  2: [
    { emoji: '🌳', title: '20 minutes outside' },
    { emoji: '💧', title: 'Drink a big glass of water' },
    { emoji: '🚲', title: 'Ride, scoot or run round the block' },
    { emoji: '🤸', title: 'Stretch tall, then touch your toes ten times' },
    { emoji: '📚', title: 'Read a real book for ten minutes' },
    { emoji: '🐕', title: 'Play outside with a pet or a friend' },
  ],
  3: [
    { emoji: '🌳', title: '20 minutes outside' },
    { emoji: '💧', title: 'Drink a big glass of water' },
    { emoji: '🏃', title: 'A quick run or a fast walk' },
    { emoji: '🤸', title: 'A five minute stretch break' },
    { emoji: '🎧', title: 'One song, eyes closed, just listening' },
    { emoji: '🥪', title: 'Make your own snack from scratch' },
  ],
  4: [
    { emoji: '🌳', title: '20 minutes outside, no phone' },
    { emoji: '💧', title: 'Drink a big glass of water' },
    { emoji: '🏋️', title: 'Ten minutes of proper exercise' },
    { emoji: '🧘', title: 'Five slow breaths, shoulders down' },
    { emoji: '🍳', title: 'Cook or prep one real thing' },
    { emoji: '🚶', title: 'Walk somewhere you usually get a lift' },
  ],
  5: [
    { emoji: '🌳', title: '20 minutes outside, no phone' },
    { emoji: '💧', title: 'Drink a big glass of water' },
    { emoji: '🏋️', title: 'A real workout, your choice' },
    { emoji: '🧘', title: 'Ten minutes fully offline, on purpose' },
    { emoji: '🍳', title: 'Cook something proper' },
    { emoji: '😴', title: 'Screens away an hour before bed tonight' },
  ],
}

// The same day record the Daily Three kept, so nothing a child already
// ticked is ever lost by this rework.
const DAY_STORE_KEY = 'gc_kid_daily3'

type DayRecord = { date: string; move: boolean; learn: boolean; celebrated: boolean }

function localDateKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function loadDay(dateKey: string): DayRecord {
  const empty: DayRecord = { date: dateKey, move: false, learn: false, celebrated: false }
  try {
    const raw = localStorage.getItem(DAY_STORE_KEY)
    if (!raw) return empty
    const rec = JSON.parse(raw) as DayRecord
    return rec.date === dateKey ? rec : empty
  } catch { return empty }
}

function saveDay(rec: DayRecord) {
  try { localStorage.setItem(DAY_STORE_KEY, JSON.stringify(rec)) } catch { /* private mode, the tick still shows now */ }
}

export type TodayQuest = { id: string; title: string; emoji: string; stars: number; blocks_screens?: boolean; is_family_job?: boolean; steps?: string[] | null; band?: string | null; sort_order?: number | null; created_at?: string | null; is_bonus?: boolean | null }

const BAND_ORDER: Record<JobBand, number> = { morning: 0, after_school: 1, evening: 2 }

export default function KidTodayList({
  childName, stageId, buddyName, buddyImg, buddyIsStar,
  learnTitle = null, learnEmoji = null, learnStars = null, learnDoneLive = false, allLessonsDone = false, onLearnTap = () => {},
  quests, ticks, onToggleQuest, burstQuestId,
  giftStarsOwed = 0,
  newQuestCount = 0,
  inkSoft,
  onCelebrate,
  jobsOnly = false,
  onSwapAsk,
}: {
  childName: string
  stageId: number
  buddyName: string
  buddyImg: string
  buddyIsStar: boolean
  learnTitle?: string | null
  learnEmoji?: string | null
  learnStars?: number | null
  learnDoneLive?: boolean
  allLessonsDone?: boolean
  onLearnTap?: () => void
  quests: TodayQuest[]
  ticks: Record<string, string>
  onToggleQuest: (quest: TodayQuest) => void
  burstQuestId: string | null
  giftStarsOwed?: number
  /** Jobs added since this child last opened their app. */
  newQuestCount?: number
  inkSoft: string
  onCelebrate: () => void
  /**
   * Just the jobs and the pay back row, no Learn and no Move. This is the
   * jobs page's shape (the reorder, step 2): the five a day already carries
   * the lesson and the moving about as steps of the day, so repeating them
   * under the job list here would rebuild the exact duplication the home
   * screen just lost.
   */
  jobsOnly?: boolean
  /**
   * When set, an unticked job offers a quiet "swap this job" line under the
   * card. Justin, 11 August 2026: a child should be able to negotiate a job
   * to a different task, "gives them more control". Only the jobs page
   * passes it, so the home screen's list stays as calm as it is.
   */
  onSwapAsk?: (quest: TodayQuest) => void
}) {
  // null until mounted so the first client paint matches the server; the
  // date driven bits settle right after, same pattern as the school banner.
  const [now, setNow] = useState<Date | null>(null)
  const [moveDone, setMoveDone] = useState(false)
  const [learnStored, setLearnStored] = useState(false)
  const [celebrated, setCelebrated] = useState(false)
  const [moveBurst, setMoveBurst] = useState(false)

  useEffect(() => {
    const d = new Date()
    setNow(d)
    const rec = loadDay(localDateKey(d))
    setMoveDone(rec.move)
    setLearnStored(rec.learn)
    setCelebrated(rec.celebrated)
  }, [])

  const learnDone = learnDoneLive || learnStored

  // A lesson finished in this session sticks to today, so a refresh keeps
  // the Learn row ticked even though the server only knows lessons ever done.
  useEffect(() => {
    if (!now || !learnDoneLive || learnStored) return
    const rec = loadDay(localDateKey(now))
    saveDay({ ...rec, learn: true })
    setLearnStored(true)
  }, [now, learnDoneLive, learnStored])

  // A tick only counts while it is waiting or approved. A "not yet" from the
  // grown up (status rejected) is a job still to do: counting it, as a plain
  // truthy check did until the 13 October 2026 audit, could throw the all
  // done party over a job the grown up had just sent back.
  const counts = (q: TodayQuest) => Boolean(ticks[q.id]) && ticks[q.id] !== 'rejected'
  const jobsTicked = quests.filter(counts).length
  const jobsAllDone = quests.every(counts)
  const allDone = jobsAllDone && (jobsOnly || (learnDone && moveDone))
  const total = quests.length + (jobsOnly ? 0 : 2)
  const doneCount = jobsTicked + (jobsOnly ? 0 : Number(learnDone) + Number(moveDone))

  // The one big celebration, once per day, when the last row lands.
  useEffect(() => {
    if (!now || !allDone || celebrated) return
    const rec = loadDay(localDateKey(now))
    saveDay({ ...rec, learn: rec.learn || learnDone, move: rec.move || moveDone, celebrated: true })
    setCelebrated(true)
    onCelebrate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, allDone, celebrated])

  function tickMove() {
    if (moveDone || !now) return
    setMoveDone(true)
    const rec = loadDay(localDateKey(now))
    saveDay({ ...rec, move: true })
    playKidSound('star')
    setMoveBurst(true)
    setTimeout(() => setMoveBurst(false), 900)
  }

  // The buddy's one line: time of day aware, moving along with the list.
  const hour = now ? now.getHours() : null
  const tod = hour === null ? 'Hi' : hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening'
  const left = total - doneCount
  const line =
    allDone ? 'All done. Superstar.'
    : doneCount === 0 ? 'One thing at a time.'
    : left === 1 ? 'Nearly there. One to go.'
    : `${doneCount} done. ${left} to go.`

  // Today's Move idea rotates by the day of the year, banded by stage.
  const band = Math.min(5, Math.max(1, stageId))
  const ideas = MOVE_IDEAS[band]
  const dayOfYear = now ? Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000) : 0
  const moveIdea = ideas[dayOfYear % ideas.length]

  const buddyFace = (size: number) => (
    <span style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: '#FFF7E8', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff', boxShadow: '0 2px 0 rgba(26,26,46,0.15)' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {buddyIsStar
        ? <img src={buddyImg} alt="" style={{ width: Math.round(size * 0.68), height: Math.round(size * 0.68) }} />
        : <img src={buddyImg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />}
    </span>
  )

  // One row shape for everything: a small mono eyebrow saying what kind of
  // thing it is, the big title, the stars, and the round tick mark that shows
  // its state. Jobs tick straight into quest_ticks through onToggleQuest,
  // Learn opens the lesson, Move ticks locally.
  type Row = {
    key: string
    kind: string
    emoji: string
    /** A job's own drawing, the same one the parent's list and the chart show. */
    icon?: HappyIconName
    title: string
    sub: string
    state: 'todo' | 'waiting' | 'done'
    /** The grown up said not yet: still a job to do, with a gentle word. */
    notYet?: boolean
    tappable: boolean
    burst: boolean
    beforeScreens: boolean
    onTap: () => void
  }

  // Once the grown up gives the final approval the job leaves the list for
  // good: the child gets the celebration pop and the stars land in the bank,
  // and the list stays only the things still to do or waiting. The done count
  // above still includes them, so progress never looks like it went backwards.
  const jobRows: Row[] = [...quests]
    .filter(q => ticks[q.id] !== 'approved')
    // THE SAME ORDER AS THE CHART (3 December 2026). Justin, with the child's
    // list beside the parent's: "seems a clash here". There was. This list put
    // every before screens job first, so at half past nine in the morning a
    // child saw five after school jobs and no morning one, while the fridge
    // chart and the parent's Quests both start with the morning. Now it is
    // the order of the day, then the parent's own order inside each part of
    // it, then a bonus job last: one order on all three.
    .sort((a, b) => (Number(Boolean(a.is_bonus)) - Number(Boolean(b.is_bonus)))
      || (BAND_ORDER[bandForQuest(a)] - BAND_ORDER[bandForQuest(b)])
      || byChartOrder(a, b))
    .map(q => {
      const st = ticks[q.id]
      const state: Row['state'] = st === 'approved' ? 'done' : st === 'pending' ? 'waiting' : 'todo'
      // The grown up said not yet. It stays a job to do, tappable to tick
      // again, but it says so kindly instead of quietly looking untouched, so
      // the child knows the tick was seen and another go is welcome.
      const notYet = st === 'rejected'
      // A family job never talks in stars: it is one of the jobs we all do for
      // each other, and pricing it is exactly what the flag exists to avoid.
      const familyJob = Boolean(q.is_family_job)
      return {
        key: q.id,
        kind: familyJob ? 'Family job' : 'Job',
        emoji: q.emoji,
        // The drawn icon, never the phone's own emoji: the parent's list and
        // the chart draw this job this way, and a trainer that is grey on one
        // screen and coral on the other reads as two different jobs.
        icon: jobIconFor(q.emoji, q.title),
        title: q.title,
        sub: state === 'done' ? (familyJob ? 'Done! Thank you for doing your bit ❤️' : 'Done! Stars landed ⭐')
          : state === 'waiting' ? 'With your grown up now, nothing to do'
          : notYet ? 'Your grown up said not quite yet. Tick it again when it is done'
          : familyJob ? 'One of the jobs we all do for each other'
          : `Worth ${q.stars} star${q.stars === 1 ? '' : 's'}`,
        state,
        notYet,
        tappable: state !== 'done',
        burst: burstQuestId === q.id,
        beforeScreens: Boolean(q.blocks_screens) && state !== 'done',
        onTap: () => onToggleQuest(q),
      }
    })

  const learnRow: Row = {
    key: 'learn',
    kind: 'Learn',
    emoji: learnDone ? '🏆' : (learnEmoji ?? '🧠'),
    title: learnDone
      ? (allLessonsDone && !learnDoneLive ? 'Every lesson done' : 'Lesson done')
      : (learnTitle ?? 'A lesson for you'),
    sub: learnDone
      ? 'Big brain. Stars with your grown up ⭐'
      : learnStars ? `2 minutes · worth ${learnStars} star${learnStars === 1 ? '' : 's'}` : '2 minutes of clever',
    state: learnDone ? 'done' : 'todo',
    tappable: !learnDone,
    burst: false,
    beforeScreens: false,
    onTap: onLearnTap,
  }

  const moveRow: Row = {
    key: 'move',
    kind: 'Move',
    emoji: moveDone ? '🌟' : moveIdea.emoji,
    title: moveDone ? 'Moved and done' : moveIdea.title,
    sub: moveDone ? 'Your body says thank you.' : 'Away from the screen, then tap it done',
    state: moveDone ? 'done' : 'todo',
    tappable: !moveDone,
    burst: moveBurst,
    beforeScreens: false,
    onTap: tickMove,
  }

  const rows = jobsOnly ? jobRows : [...jobRows, learnRow, moveRow]

  // Jobs already sent to the grown up need nothing from the child, so they
  // fold behind one quiet button instead of filling the top of the page. The
  // count keeps them visible, the tap brings them back for a look.
  const waitingRows = rows.filter(r => r.state === 'waiting')
  const [waitingOpen, setWaitingOpen] = useState(false)
  // A tick that has just landed must be seen to land. The row used to leave
  // into a closed drawer, so a child tapped and their job simply vanished.
  // When the waiting count goes up in this sitting the drawer opens itself.
  const waitingSeen = useRef(waitingRows.length)
  useEffect(() => {
    if (waitingRows.length > waitingSeen.current) setWaitingOpen(true)
    waitingSeen.current = waitingRows.length
  }, [waitingRows.length])

  // Step ticks are scaffolding, held only on this screen for this sitting:
  // they carry no stars and write nothing, so losing them on a reload costs
  // the child nothing. The big tick on the job is the only thing that pays.
  const [stepTicks, setStepTicks] = useState<Record<string, boolean>>({})

  // A finished row takes a bow, then leaves: a short celebratory beat with
  // the gold tick and the burst, then the list closes up behind it. The done
  // count above keeps the credit, so nothing ever looks lost. Rows that were
  // already done when the page opened skip straight to gone.
  const [parting, setParting] = useState<Record<string, boolean>>({})
  const prevDoneRef = useRef<Record<string, boolean>>({})
  useEffect(() => {
    for (const r of rows) {
      const was = prevDoneRef.current[r.key]
      if (r.state === 'done' && was === false) {
        const key = r.key
        setParting(p => ({ ...p, [key]: true }))
        setTimeout(() => setParting(p => { const n = { ...p }; delete n[key]; return n }), 1900)
      }
      prevDoneRef.current[r.key] = r.state === 'done'
    }
  })
  const activeRows = rows.filter(r => r.state === 'todo' || (r.state === 'done' && parting[r.key]))

  const rowCard = (r: Row) => {
    const done = r.state === 'done'
    const waiting = r.state === 'waiting'
    // The swap line: only a real, unticked job can be traded, and only where
    // the page opted in. Outside the card's tap target, because a mis-tap
    // that TICKS the job a child was trying to swap teaches them not to try.
    const swapQuest = onSwapAsk && r.kind === 'Job' && r.state === 'todo'
      ? quests.find(q => q.id === r.key)
      : undefined
    // The steps checklist (migration 224): a big job chunked into little
    // ticks, the one chart the scaffolding literature actually likes. Ticked
    // locally as the child goes, no stars per step, the big tick above stays
    // the only thing that pays. Outside the tap target like the swap line.
    const stepQuest = r.state === 'todo' && (r.kind === 'Job' || r.kind === 'Family job')
      ? quests.find(q => q.id === r.key && (q.steps?.length ?? 0) > 0)
      : undefined
    return (
      <div key={r.key}>
      <button
        onClick={r.onTap}
        disabled={!r.tappable}
        style={{
          display: 'flex', alignItems: 'center', gap: 14, width: '100%', textAlign: 'left',
          background: done ? 'var(--tint-sage)' : waiting ? '#FFF7E0' : '#fff',
          border: waiting ? '1.5px dashed var(--terracotta)' : 'none',
          borderRadius: 'var(--radius-card)', padding: '15px 17px',
          cursor: r.tappable ? 'pointer' : 'default',
          boxShadow: done ? '0 2px 0 rgba(0,0,0,0.10)' : waiting ? 'none' : '0 5px 0 rgba(0,0,0,0.18)',
          transform: done ? 'translateY(3px)' : 'none',
          transition: 'all 0.15s ease',
          animation: r.burst ? 'kid-pop 0.5s ease' : done ? 'kid-done-leave 1.9s ease forwards' : undefined,
        }}
      >
        <span style={{ fontSize: 'var(--text-2xl)', flexShrink: 0, opacity: waiting ? 0.85 : 1, display: 'inline-flex' }}>{r.icon ? <HappyIcon name={r.icon} size={36} /> : r.emoji}</span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: done ? 'var(--ink-muted)' : 'var(--terracotta-dark)' }}>
            {r.kind}
          </span>
          <span style={{
            display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'var(--text-xl)', color: 'var(--ink)', lineHeight: 1.25, marginTop: 1,
            textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.6 : 1,
          }}>
            {r.title}
          </span>
          <span style={{ display: 'block', fontSize: 'var(--text-md)', fontWeight: 600, color: waiting ? 'var(--terracotta-dark)' : 'var(--ink-muted)', marginTop: 2, lineHeight: 1.35 }}>
            {r.sub}
            {r.notYet && (
              <span style={{
                display: 'inline-block', marginLeft: 8, verticalAlign: 'middle',
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                background: 'var(--tint-sage)', color: 'var(--ink)',
                borderRadius: 'var(--radius-pill)', padding: '2px 8px',
              }}>
                🌱 Have another go
              </span>
            )}
            {r.beforeScreens && (
              <span style={{
                display: 'inline-block', marginLeft: 8, verticalAlign: 'middle',
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                background: 'var(--terracotta-lt)', color: 'var(--terracotta-dark)',
                border: '1px solid var(--terracotta)', borderRadius: 'var(--radius-pill)', padding: '2px 8px',
              }}>
                📵 Before screens
              </span>
            )}
          </span>
        </span>
        <span style={{
          width: 40, height: 40, borderRadius: '50%', flexShrink: 0, position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: done ? 'var(--terracotta)' : waiting ? 'var(--terracotta-lt)' : 'var(--cream)',
          border: done ? 'none' : waiting ? '1.5px solid var(--terracotta)' : '2.5px dashed var(--ink-light)',
          fontSize: 'var(--text-lg)',
        }}>
          {done ? '✓' : waiting ? '⏳' : ''}
          {r.burst && <KidTickBurst />}
        </span>
      </button>
      {stepQuest && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '7px 17px 0' }}>
          {(stepQuest.steps ?? []).map((step, i) => {
            const key = `${stepQuest.id}:${i}`
            const on = Boolean(stepTicks[key])
            return (
              <button
                key={key}
                onClick={() => setStepTicks(p => ({ ...p, [key]: !p[key] }))}
                aria-pressed={on}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  // A full 44px target: these are tapped by five year olds.
                  minHeight: 44, padding: '8px 14px', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                  fontSize: 'var(--text-base)', fontWeight: 700,
                  background: on ? 'var(--tint-sage)' : '#fff',
                  color: on ? 'var(--ink-muted)' : 'var(--ink)',
                  border: on ? '1.5px solid transparent' : '1.5px dashed var(--ink-light)',
                  textDecoration: on ? 'line-through' : 'none',
                }}
              >
                {on ? '✓' : '○'} {step}
              </button>
            )
          })}
          {(stepQuest.steps ?? []).length > 0 && (stepQuest.steps ?? []).every((_, i) => stepTicks[`${stepQuest.id}:${i}`]) && (
            <span role="status" style={{ flexBasis: '100%', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.35 }}>
              All steps done. Now tap the big tick.
            </span>
          )}
        </div>
      )}
      {swapQuest && (
        <button
          onClick={() => onSwapAsk?.(swapQuest)}
          style={{
            display: 'block', margin: '7px 17px 0', background: 'none', border: 'none',
            cursor: 'pointer', padding: 0, fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em',
            textTransform: 'uppercase', color: inkSoft,
            textDecoration: 'underline', textUnderlineOffset: '3px',
          }}
        >
          🔁 Ask to swap this job
        </button>
      )}
      </div>
    )
  }

  // The concertina peek: a slim one line card for a job still waiting its turn,
  // stacked just behind the one being done now so a long day folds into a tidy
  // deck instead of a page long scroll. Each still taps to tick, but the eye
  // rests on the top card, one thing at a time. The slight overlap and the
  // stepped shadow give the folded, do the next one feel.
  const peekCard = (r: Row, idx: number) => (
    <button
      key={r.key}
      onClick={r.onTap}
      disabled={!r.tappable}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left',
        background: '#fff', border: 'none', borderRadius: 'var(--radius-btn)', padding: '12px 15px',
        marginTop: idx === 0 ? '11px' : '-7px', position: 'relative', zIndex: 40 - idx,
        cursor: r.tappable ? 'pointer' : 'default',
        boxShadow: '0 4px 0 rgba(0,0,0,0.12)',
      }}
    >
      <span style={{ fontSize: 'var(--text-xl)', flexShrink: 0, display: 'inline-flex' }}>{r.icon ? <HappyIcon name={r.icon} size={30} /> : r.emoji}</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        {/* Two lines before anything is cut. A one line chop turned "Shoes on
            and by the door" into "Shoes on and by th…" on a phone, and a child
            cannot do a job they cannot read the second half of. */}
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2,
          overflow: 'hidden',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        }}>
          {r.title}
        </span>
        {r.notYet && (
          <span style={{
            display: 'block', marginTop: 2, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
            fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--terracotta-dark)',
          }}>
            🌱 Have another go
          </span>
        )}
      </span>
      {r.beforeScreens && <span aria-hidden style={{ fontSize: 'var(--text-base)', flexShrink: 0 }}>📵</span>}
      <span style={{
        width: 30, height: 30, borderRadius: '50%', flexShrink: 0,
        background: 'var(--cream)', border: '2px dashed var(--ink-light)',
      }} />
    </button>
  )

  // Fold into the concertina as soon as the day is more than a short list, so a
  // busy day never fills the whole screen. The one being done now stays full
  // size, the next few peek behind it, and anything past that is counted in the
  // line underneath rather than drawn, so ten jobs take no more room than five.
  const CONCERTINA_AT = 3
  const MAX_PEEKS = 4
  const concertina = activeRows.length > CONCERTINA_AT
  const peeks = activeRows.slice(1, 1 + MAX_PEEKS)
  const tucked = Math.max(0, activeRows.length - 1 - peeks.length)

  return (
    <div id="my-todo" style={{ marginBottom: '18px', scrollMarginTop: '12px' }}>
      {/* The buddy's one line above the list. */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        {buddyFace(52)}
        <div style={{
          background: '#fff', borderRadius: '4px 16px 16px 16px', padding: '9px 14px',
          border: '1.5px solid rgba(26,26,46,0.08)', boxShadow: '0 3px 0 rgba(26,26,46,0.08)',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.35 }}>
            {tod} {childName}. {line}
          </span>
        </div>
      </div>

      {/* Something new arrived.
          A parent adding a job on their own phone had no way of telling the
          child, and the child had no way of noticing: the new job simply
          appeared in the list looking exactly like the five that were already
          there. Justin: "where is the add notification, it should be on first
          glance for child". So it is, above the list, before the count.
          The push already fires on add, but a push needs permission and a
          child who never granted it saw nothing at all. This works either way,
          which is why it lives in the app and not only in the notification. */}
      {newQuestCount > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 11,
          background: 'var(--terracotta)', borderRadius: 'var(--radius-btn)',
          padding: '13px 15px', marginBottom: 12,
          boxShadow: '0 4px 0 var(--terracotta-dark)',
        }}>
          <span aria-hidden style={{ fontSize: 'var(--text-xl)', lineHeight: 1, flexShrink: 0 }}>✨</span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>
            {newQuestCount === 1 ? 'A new job just arrived!' : `${newQuestCount} new jobs just arrived!`}
          </span>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: inkSoft }}>
          Today
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: inkSoft }}>
          {doneCount} of {total}
        </span>
      </div>

      {/* Screen time had ahead of the jobs (lib/quests/debt.ts). One warm row
          while any of it is still owed, with the number, because a child can
          only watch a number go down if they are shown it. */}
      {giftStarsOwed > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14,
          background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)',
          borderRadius: 'var(--radius-card)', padding: '13px 17px', marginBottom: '12px',
        }}>
          <span style={{ fontSize: 'var(--text-2xl)', flexShrink: 0 }}>💛</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>
              {giftStarsOwed} star{giftStarsOwed === 1 ? '' : 's'} to pay back
            </span>
            <span style={{ display: 'block', fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--ink-soft)', marginTop: 2 }}>
              for screen time you already had. Each job you do pays some back, then your stars are yours again
            </span>
          </span>
        </div>
      )}

      {allDone ? (
        // The proud strip: the day is done, the list gets out of the way.
        <div style={{
          display: 'flex', alignItems: 'center', gap: 13,
          background: 'var(--tint-sage)', borderRadius: 'var(--radius-card)', padding: '15px 18px',
          border: '1.5px solid rgba(26,26,46,0.08)', boxShadow: '0 5px 0 rgba(26,26,46,0.12)',
        }}>
          <span style={{ fontSize: 'var(--text-3xl)', lineHeight: 1, flexShrink: 0 }}>🏅</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.15 }}>
              Today is done
            </span>
            <span style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', marginTop: 2 }}>
              {jobsOnly ? `Every single job. Amazing work ${childName}!` : `Every job, plus Learn and Move. Amazing work ${childName}!`}
            </span>
          </span>
          {buddyFace(54)}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
          {concertina ? (
            // The one being done now sits full size; the rest fold behind it as
            // a tidy peek deck, worked down one at a time.
            <div>
              {rowCard(activeRows[0])}
              {peeks.map((r, i) => peekCard(r, i))}
              <p style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', color: inkSoft, margin: '12px 0 0' }}>
                {tucked > 0
                  ? `${activeRows.length - 1} more to go, ${tucked} tucked behind`
                  : `${activeRows.length - 1} more, one at a time`}
              </p>
            </div>
          ) : (
            activeRows.map(rowCard)
          )}
          {waitingRows.length > 0 && (
            <>
              <button
                onClick={() => setWaitingOpen(o => !o)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                  width: '100%', background: 'rgba(255,255,255,0.55)', border: '1.5px dashed rgba(26,26,46,0.35)',
                  borderRadius: 'var(--radius-btn)', padding: '12px 16px', cursor: 'pointer',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                  ⏳ With your grown up · {waitingRows.length}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
                  {waitingOpen ? 'Hide' : 'Show'}
                </span>
              </button>
              {waitingOpen && waitingRows.map(rowCard)}
            </>
          )}
        </div>
      )}

      {/* The device rule, quiet but always here: what using any screen means. */}
      <p style={{ textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', fontWeight: 600, color: inkSoft, lineHeight: 1.55, margin: '12px 6px 0' }}>
        {TIMER_RULE}
      </p>
    </div>
  )
}
