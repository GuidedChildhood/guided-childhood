'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { STEPS, type StepKey, dayWord } from '@/lib/kid/five-a-day'
import { playKidSound } from '@/lib/sound/kidSounds'
import { resolveTheme, type KidTheme } from '@/lib/kid/theme'
import KidStepSheet from '@/components/kid/KidStepSheet'
import { Ribbon } from '@/components/kid/HappyNewsBits'
import KidWeekCalendar from '@/components/kid/KidWeekCalendar'
import KidMission from '@/components/kid/KidMission'
import type { MissionRow } from '@/lib/kid/mission'
import HappyIcon, { type HappyIconName } from '@/components/kid/HappyIcon'
import { CRAYON } from '@/components/printables/drawn/HappyPaper'

// Each step's drawn icon (the Happy Newspaper pass). Steps without one keep
// their emoji.
const STEP_ICON: Partial<Record<StepKey, HappyIconName>> = {
  jobs: 'jobs', lesson: 'lessons', quiz: 'quiz', balance: 'balance', ask: 'ask', reading: 'read',
  homework: 'homework', printable: 'print', move: 'move', maths: 'maths', tidy: 'tidy', make: 'make',
  kind: 'kind', talk: 'tell', grownup_break: 'phonebed',
}
import { KID_DAY_EVENT, type PrintableTick } from '@/lib/kid/print-anywhere'

// WHY THIS STEP, IN ONE LINE (25 September 2026). Justin: the home screen
// should run a child through the five "step by step" with "encouragement for
// safe device use". Each step already says WHAT to do (its hint). This says
// why it is part of a good day with screens in it, under the live step only,
// so there is one line of encouragement at a time rather than five.
const STEP_CHEER: Partial<Record<StepKey, string>> = {
  jobs: 'Jobs first, then screens. Every job you finish earns stars for your timer.',
  lesson: 'Knowing how screens work keeps you the boss of them.',
  quiz: 'A quick brain check. Being smart online starts here.',
  balance: 'A good day has some screen and lots of real life.',
  ask: 'Your ideas count. Asking is how the deal stays fair.',
  reading: 'Screens off, book open. Your brain loves a story.',
  homework: 'Homework first, then screen time with nothing hanging over you.',
  printable: 'Hands busy, screen off. That is a proper break.',
  move: 'Your body needs a break from screens. Go and move!',
  maths: 'Numbers in your head, not on a screen.',
  tidy: 'A tidy room makes a calm head.',
  make: 'Making beats scrolling. What will you make today?',
  kind: 'Being kind offline makes you kinder online too.',
  talk: 'Talking with your grown up is how you stay safe online.',
  grownup_break: 'Phones down together. Grown ups need a break too.',
}

// The five a day card: the whole of a child's day, one step at a time.
//
// Justin, 9 August 2026: "Tap to open one at a time: do the first, the second
// appears, and so on. Not five open rows at once."
//
// So the card shows ONE live step. Done steps shrink to slim ticked lines
// above it so the climb stays visible, the live step is the big obvious
// thing, and what is still to come stays hidden behind a quiet count: the
// next one appears the moment this one lands. Finch's goal list is the
// reference from the Mobbin sweep for this build (one card leads, the rest
// wait), translated into butter, ink and Nunito. The original Duolingo Daily
// Quests shape (all five open at once) is what this replaces.
//
// What this deliberately does NOT do:
//
//   No countdown. Duolingo puts a timer on the panel because the pressure drives
//   daily return. A clock on a child's chores turns a habit into an exam, and
//   the ICO Children's Code names exactly that kind of engineered urgency.
//
//   No loss language. Nothing here says a streak is at risk. The run is shown
//   when it exists and is silent when it does not.

export type DayState = {
  /** The UK date this row is for, so the celebration is remembered per day. */
  day?: string
  steps: StepKey[]
  done: StepKey[]
  complete: boolean
  streak: number
  /**
   * Today's sticker, from the day's own row (migration 284). Optional because
   * the printable tick event carries a day without one, and an absent answer
   * must read as "not yet" rather than as an empty slot on a finished day.
   */
  sticker?: boolean
}

// Whether the takeover has already played for a given day.
//
// Wrapped because a child's phone can refuse localStorage entirely (private
// mode, a locked down device), and a throw here would take the whole list down
// with it. Unreadable storage means "not celebrated", which errs towards
// showing a child their moment twice rather than never.
const CELEBRATED_KEY = 'gc.kid.celebrated'

function celebratedToday(day?: string): boolean {
  if (!day) return false
  try { return window.localStorage.getItem(CELEBRATED_KEY) === day } catch { return false }
}

function rememberCelebrated(day?: string) {
  if (!day) return
  // One day at a time. Yesterday's value is simply overwritten, so nothing
  // accumulates on the device.
  try { window.localStorage.setItem(CELEBRATED_KEY, day) } catch { /* nothing to remember it with */ }
}

// TODAY'S STICKER.
//
// One a day, for finishing the day, and it is the day's own fact: the row
// carries it, so a child who refreshes, or who finished on the lesson page and
// came back, still finds it here. See migration 284 and lib/kid/day-store.
//
// The empty slot is drawn, not hidden. A prize you cannot see is not something
// anybody works towards, which is the same lesson the locked sticker tiles
// taught on this screen in August: the shape has to be there first. It is
// quiet, though. No red, no countdown, nothing that says a thing is at risk.
function DaySticker({ earned, size = 34 }: { earned: boolean; size?: number }) {
  return (
    <span
      role="img"
      aria-label={earned ? "Today's sticker, earned" : "Today's sticker, not yet"}
      style={{
        flexShrink: 0, width: size, height: size, borderRadius: '50%',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontSize: Math.round(size * 0.5), lineHeight: 1,
        background: earned ? '#fff' : 'rgba(26,26,46,0.05)',
        border: earned ? '2.5px solid var(--terracotta-dark)' : '2px dashed rgba(26,26,46,0.18)',
        boxShadow: earned ? '0 3px 0 var(--terracotta-dark)' : 'none',
        filter: earned ? 'none' : 'grayscale(1)',
        opacity: earned ? 1 : 0.5,
      }}
    >
      <span aria-hidden>⭐</span>
    </span>
  )
}

// EACH DAY DONE, SHOWN. Justin, 14 September 2026: "each day done shows
// clearly done." The only always visible week row read job ticks, so one
// tick drew a full day. This one reads the day's own row and sits under the
// five a day in both its states, so a finished Tuesday is still a finished
// Tuesday on Thursday. Drawn by KidWeekCalendar since the Kenji note the
// same afternoon: the child's Friend on every full day, never a yellow tick.
function WeekDone({ week, friend }: { week: { letter: string; earned: boolean; isToday: boolean }[]; friend: { name: string; img: string } | null }) {
  const today = week.findIndex(d => d.isToday)
  const days = week.map((d, i) => ({ letter: d.letter, done: d.earned, isToday: d.isToday, ahead: today >= 0 && i > today }))
  const n = week.filter(d => d.earned).length
  return (
    <div data-week-done style={{ marginTop: 10 }}>
      <KidWeekCalendar
        days={days}
        friend={friend}
        title="My week"
        count={{ n, word: n === 1 ? 'full day' : 'full days' }}
        line={n === 0 ? 'A fresh week. Finish today and your Friend lands here.' : n >= 5 ? `${n} full days. Your Friend is everywhere!` : `${n} full day${n === 1 ? '' : 's'} so far. Keep going.`}
      />
    </div>
  )
}

// The seam with the masthead: square top corners and no top edge, so the
// masthead's own bottom edge is the one line between the greeting and the day.
const JOIN_TOP = { borderTop: 'none', borderTopLeftRadius: 0, borderTopRightRadius: 0 } as const

export default function KidFiveADay({
  token,
  childName,
  jobsAllDone,
  jobsProgress,
  newQuestCount = 0,
  readingMinutes,
  moveJobs,
  onOpenJobs,
  onDayComplete,
  initialState = null,
  theme,
  onStateChange,
  weekDone = null,
  weekFriend = null,
  mission = null,
  asksPending = 0,
  jobsLeft = [],
  jobsStarsLeft = 0,
  joined = false,
  jobs = [],
  onTickJob,
}: {
  /**
   * TODAY'S JOBS, ON THE DAY ITSELF (Justin, 6 December 2026: "make sure
   * child's app has simple day tasks now on day to do"). The jobs row above
   * only named them and sent a child to another page to tick one. Now each
   * job due today is its own simple row here, ticked in place, with what it
   * earns on the right. The jobs page still holds the fuller story (swaps,
   * owed stars), one tap away on the row above.
   */
  jobs?: { id: string; title: string; icon: HappyIconName; minutes: number; family: boolean; state: 'todo' | 'pending' | 'approved' }[]
  onTickJob?: (id: string) => void
  /**
   * Drawn as the lower half of the home's masthead (13 October 2026). Justin
   * chose "the five a day at the top": the greeting and the day are one card,
   * so the top edge goes and the masthead above carries it.
   */
  joined?: boolean
  /**
   * Ideas already waiting on the grown up. Justin, 14 September 2026, with
   * the ask row stuck at four of five: "one of child's tasks is add job but
   * not letting me and not clearing." The suggest page caps pending ideas at
   * five and the day at five, so a child whose grown up has not answered yet
   * could never tick the row and never finish the day. An idea already with
   * the grown up IS the ask done: the row ticks itself the way the jobs row
   * does, and says so.
   */
  asksPending?: number
  /** The jobs still to tick today, by name, so the jobs row says which. */
  jobsLeft?: string[]
  /** Stars still to earn from today's jobs. Printed on the jobs step, so the
   *  reward is on the thing to tap, the Duolingo "+25 XP" on the button
   *  (13 October 2026, the Mobbin review of the child home). */
  jobsStarsLeft?: number
  /** The screen listens so the Today tab can say what is left (14 September 2026). */
  onStateChange?: (s: { left: number; total: number; complete: boolean; opened: boolean }) => void
  /** This week's full days, Monday to Sunday, from the day's own row. Always drawn when given. */
  weekDone?: { letter: string; earned: boolean; isToday: boolean }[] | null
  /** The child's own Planet Friend, on every full day of the week row. */
  weekFriend?: { name: string; img: string } | null
  /** What the five are for: the next sticker on each objective (lib/kid/mission.ts). Drawn under the week. */
  mission?: MissionRow[] | null
  token: string
  childName?: string
  /** Whether every job due today is ticked, which is step one's own condition. */
  jobsAllDone: boolean
  /**
   * How today's jobs are going, so the row can say it.
   *
   * The row used to read "Tick off what your grown up sent" whether none were
   * done or five of six were, which is the least useful thing it could say to a
   * child standing in front of it. Justin: it "should give the jobs then need to
   * do by the time on app and when cleared it goes green". The going green part
   * already worked; saying where they are up to did not.
   */
  jobsProgress?: { done: number; total: number } | null
  /**
   * Jobs added since this child last opened their app. The arrival banner
   * lived on the separate Today list; now the jobs live behind this card's
   * jobs step, the step itself has to be the thing that says so on first
   * glance, or a parent's new job is invisible until the child happens to
   * open the page.
   */
  newQuestCount?: number
  /** Minutes of reading to ask for, from the child's age band. */
  readingMinutes?: number
  /**
   * The moving about jobs actually on the board today, and whether they are
   * ticked. Null when this child has none, which is the case that has to keep
   * the plain self tick: a step that cannot be completed must never be one of
   * the five, and pointing a child at a job that does not exist is exactly that.
   */
  moveJobs: { total: number; done: boolean } | null
  /** Jobs completes on this screen, so the parent scrolls the list into view. */
  onOpenJobs: () => void
  /** Fired once when the fifth step lands, for the celebration. */
  onDayComplete?: (streak: number, day: { steps: StepKey[]; done: StepKey[]; completedDays?: number; sticker?: boolean }) => void
  /**
   * A ready made day, for the ref fixtures only. When set, the card renders
   * it and never calls /api/kid/day, which no fixture can answer. Production
   * never passes this, so the real screen keeps the real fetch, and the
   * fixture renders the REAL component instead of a copy of its markup.
   */
  initialState?: DayState | null
  /**
   * The colour the child chose in Make it mine. Justin: "this should match app
   * colours chosen." The live step's edge, its shadow and the progress bar were
   * all fixed terracotta, so a child on Ocean still got a terracotta card.
   */
  theme?: KidTheme
}) {
  const t = theme ?? resolveTheme(null)
  const [state, setState] = useState<DayState | null>(initialState)
  useEffect(() => {
    if (!onStateChange) return
    const total = state?.steps.length ?? 0
    const left = state ? state.steps.filter(k => !state.done.includes(k)).length : 0
    onStateChange({ left, total, complete: !!state?.complete, opened: total > 0 })
  }, [state, onStateChange])
  const [busy, setBusy] = useState<StepKey | null>(null)
  // The step whose sheet is open. A self tick step opens this instead of
  // ticking, which is the whole of the "flashed off as soon as clicked" fix.
  const [sheet, setSheet] = useState<StepKey | null>(null)
  // A finished day folds to one proud line; this reopens it. Not remembered
  // across loads on purpose, the same rule the parent's path uses: the point
  // of folding is that the next visit leads with the day done, not the list.
  const [openAnyway, setOpenAnyway] = useState(false)

  const liveRef = useRef(true)
  useEffect(() => { liveRef.current = true; return () => { liveRef.current = false } }, [])
  const stateRef = useRef(state)
  useEffect(() => { stateRef.current = state }, [state])

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/kid/day?token=${encodeURIComponent(token)}`, { cache: 'no-store' })
      const d = r.ok ? await r.json() : null
      if (!liveRef.current || !d || !Array.isArray(d.steps)) return
      setState(d)
      // The day may have been finished somewhere else entirely.
      //
      // Three of the five are ticked by the routes that know the child did
      // the thing: passing a lesson, passing the quiz, sending a printable.
      // Any of those can be the fifth, and when it is, the child is on
      // another page and mark() never runs, so the celebration below never
      // fires. They would come back to a finished list and no moment at all,
      // which is the whole reward for the day quietly missing.
      //
      // Remembered per day in localStorage rather than in the database. It is
      // a moment on a screen, not a record: completed_at and the streak are
      // the record, and they are already right. Worst case on a cleared phone
      // is one replay of a good thing.
      if (d.complete && !celebratedToday(d.day)) {
        rememberCelebrated(d.day)
        onDayComplete?.(d.streak, { steps: d.steps, done: d.done ?? d.steps, sticker: !!d.sticker })
      }
    } catch { /* the card simply does not show, or keeps what it had */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // Fetched on mount, and again every time the child comes BACK to this
  // screen: from Safari after a print, from a lesson, from the app switcher.
  //
  // It used to fetch once and trust itself for the rest of the day. On the
  // installed app that is a long time: the print page opens in Safari, ticks
  // the printable in the database, and the child returns to an app that has
  // been sitting in the background with the old answer, A printable still
  // open, four of five for ever. Justin, 2 September 2026, from that print
  // page: "go back to the 5 a day marked as completed and onto next."
  // Coming back to the screen is now a reason to ask again. Cheap, fails soft
  // to what it had.
  useEffect(() => {
    if (initialState) return
    void load()
    const onVis = () => { if (document.visibilityState === 'visible') void load() }
    const onShow = () => { void load() }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pageshow', onShow)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pageshow', onShow)
    }
  }, [load, initialState])

  // A tick made elsewhere on THIS page arrives as an event, so the card moves
  // on the instant it lands, no round trip: the print buttons on the
  // printables tab and the assigned sheet both raise it (see
  // tickPrintableStep). The done row shrinks up, the next step lights, and
  // the star plays for a step that genuinely just landed.
  useEffect(() => {
    const onTick = (e: Event) => {
      const t = (e as CustomEvent<PrintableTick>).detail
      if (!t || !Array.isArray(t.done)) return
      const before = stateRef.current
      setState(s => (s ? { ...s, steps: t.steps.length > 0 ? t.steps : s.steps, done: t.done, complete: t.complete, streak: t.streak } : s))
      if (t.ticked) playKidSound('star')
      if (t.justCompleted) {
        rememberCelebrated(before?.day)
        onDayComplete?.(t.streak, { steps: t.steps.length > 0 ? t.steps : (before?.steps ?? []), done: t.done, sticker: !!(t as { sticker?: boolean }).sticker })
      }
    }
    window.addEventListener(KID_DAY_EVENT, onTick)
    return () => window.removeEventListener(KID_DAY_EVENT, onTick)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The three steps that tick themselves (jobs, ask, move) try ONCE per visit.
  // See autoTry below the move effect for why.
  const autoTried = useRef<Set<StepKey>>(new Set())
  const autoTry = (step: StepKey) => {
    if (autoTried.current.has(step)) return false
    autoTried.current.add(step)
    return true
  }

  // Jobs is the one step the child does not tick here: it is true when every job
  // due today is ticked, which the board already knows. Marked through on its
  // own so a child never has to claim something the app can see for itself.
  useEffect(() => {
    if (!state || !jobsAllDone) return
    if (!state.steps.includes('jobs') || state.done.includes('jobs')) return
    if (!autoTry('jobs')) return
    // On a day with nothing on the board the step marks itself the same way,
    // and the note says why, so the record never claims jobs were done.
    void mark('jobs', true, jobsProgress && jobsProgress.total === 0 ? 'No jobs today' : null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, jobsAllDone])

  // Ask for a job, when an idea is already with the grown up. See asksPending.
  useEffect(() => {
    if (!state || asksPending <= 0) return
    if (!state.steps.includes('ask') || state.done.includes('ask')) return
    if (!autoTry('ask')) return
    void mark('ask', true, 'Idea already with your grown up')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, asksPending])

  // Move about, when the board already carries a job that IS moving about.
  //
  // It marks itself off the real job rather than asking for a second tick, the
  // same way jobs does. A child who spent an hour outside and ticked the job
  // that paid them for it has plainly moved about, and asking them to confirm
  // it again in a different box is how a list teaches a child that some of its
  // rows are pretend.
  //
  // ONCE PER VISIT, for all three self ticking steps (12 November 2026, the
  // board's 390 and 1280 walkthrough). A failed save takes the optimistic tick
  // back, which changes state, which ran the effect again, which saved again: on /ref-kid-home with the API down
  // it posted to /api/kid/day over a thousand times a minute. On a child's
  // phone that is a flood every time the server has a bad moment. One try per
  // mount; the next visit tries again.
  useEffect(() => {
    if (!state || !moveJobs || !moveJobs.done) return
    if (!state.steps.includes('move') || state.done.includes('move')) return
    if (!autoTry('move')) return
    void mark('move', true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, moveJobs])

  async function mark(step: StepKey, silent = false, note: string | null = null) {
    if (busy) return
    setBusy(step)
    // Shown at once. A child who taps and sees nothing assumes it broke.
    setState(s => (s ? { ...s, done: Array.from(new Set([...s.done, step])) } : s))
    if (!silent) playKidSound('star')
    try {
      const res = await fetch('/api/kid/day', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, step, note }),
      })
      const d = await res.json().catch(() => null)
      if (!res.ok || !d?.ok) {
        // Take the optimistic tick back rather than leave a child believing a
        // step landed when it did not.
        setState(s => (s ? { ...s, done: s.done.filter(k => k !== step) } : s))
      } else {
        setState(s => (s ? { ...s, done: d.done, complete: d.complete, streak: d.streak, sticker: !!d.sticker } : s))
        if (d.justCompleted) {
          // Remembered here too, so coming back to the list does not replay a
          // takeover the child has just watched.
          rememberCelebrated(state?.day)
          onDayComplete?.(d.streak, { steps: state?.steps ?? [], done: d.done, sticker: !!d.sticker })
        }
      }
    } catch {
      setState(s => (s ? { ...s, done: s.done.filter(k => k !== step) } : s))
    }
    setBusy(null)
  }

  if (!state || state.steps.length === 0) return null

  const doneCount = state.done.length
  const total = state.steps.length
  // The live step's own number. A step can land out of order (the ask step
  // ticks itself while an idea waits on the grown up), so "done plus one"
  // could name step 4 while step 3 was the one lit up (13 October 2026).
  const liveNo = state.steps.findIndex(k => !state.done.includes(k)) + 1

  // The finished day is one line, not five crossed out rows. Justin, on
  // Teo's screen: "of 5 jobs done it should close up to 1 line as no need to
  // see done 5." Done work is worth a proud line and a way back in, not the
  // same room it took while it still needed doing. A tap reopens the list.
  if (state.complete && !openAnyway) {
    return (
      <>
      <button
        onClick={() => { playKidSound('tap'); setOpenAnyway(true) }}
        style={{
          display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
          background: '#fff', border: joined ? 'var(--edge)' : '1.5px solid rgba(26,26,46,0.08)', borderRadius: 'var(--radius-card)',
          padding: '14px 16px', marginBottom: '16px', boxShadow: joined ? 'var(--lift)' : '0 5px 0 rgba(26,26,46,0.08)',
          ...(joined ? JOIN_TOP : {}),
          cursor: 'pointer', textAlign: 'left', font: 'inherit', color: 'var(--ink)',
        }}
      >
        <DaySticker earned={!!state.sticker} size={34} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2 }}>
            Today is done!
          </span>
          {/* The count and the run on separate lines. On one line at 390px the
              run wrapped after "in a", leaving the word "row" alone under a
              gold sticker, which is the sort of thing a child reads as the app
              being broken. */}
          <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', marginTop: 2 }}>
            {doneCount} of {total}
          </span>
    
        </span>
        <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--ink-muted)' }}>
          Show ›
        </span>
      </button>
      {weekDone && (
        <div style={{ margin: '-6px 0 16px' }}>
          <WeekDone week={weekDone} friend={weekFriend} />
        </div>
      )}
      {mission && mission.length > 0 && (
        <div data-mission-site="done" style={{ margin: '-6px 0 16px' }}>
          <KidMission rows={mission} />
        </div>
      )}
      </>
    )
  }

  return (
    <div data-five-joined={joined || undefined} style={{
      background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
      padding: '16px 16px 12px', marginBottom: '16px', boxShadow: 'var(--lift)',
      ...(joined ? JOIN_TOP : {}),
    }}>
      {/* WRAPS RATHER THAN RUNS OFF THE EDGE.
          The ribbon will not shrink (its text is nowrap and it carries 22px of
          padding either side) and the counter and sticker are flexShrink 0, so
          at a larger text setting the three of them wanted more than the card
          has: measured 12px of sideways scroll on the whole page at 390 with
          the root font at 20px. Wrapping lets the count drop to its own line,
          which is the only part that can move. */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
        {/* The one ribbon heading on the screen (the Happy Newspaper pass):
            the five a day is the heading that matters, so it gets the banner. */}
        <Ribbon tone={state.complete ? 'green' : 'butter'}>
          {/* The real number, not the word "five".
              Justin, 15 September 2026, on Teo's home screen: the greeting said
              "3 of your five to go" and this ribbon said "Your five for today"
              while the counter beside it said "1 of 4". The counter was right:
              a Stage 1 child gets FOUR, because lib/kid/five-a-day drops
              homework and maths for four to seven year olds on purpose. The
              maths was never wrong, the word was, and it was typed in twice. */}
          {state.complete ? 'Today is done! 🎉' : `Your ${dayWord(total)} for today`}
        </Ribbon>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, marginLeft: 'auto' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)' }}>
            {doneCount} of {total}
          </span>
          <DaySticker earned={!!state.sticker} />
        </span>
      </div>

      {/* THE DAY AS NUMBERED STEPS, NOT A BAR (25 September 2026). Justin:
          "so they easily know what to do step by step ... so they know each
          job tick off." A thin bar says how far; a row of numbered circles
          says which one you are on and how many are left, and each one turns
          into a tick as it lands. Done is green with a tick, the live one is
          butter and raised, the rest wait quietly with their number. */}
      <ol aria-label={`Step ${liveNo > 0 ? liveNo : total} of ${total}`} style={{ listStyle: 'none', display: 'flex', alignItems: 'center', gap: 0, margin: '10px 0 14px', padding: 0 }}>
        {state.steps.map((k, i) => {
          const done = state.done.includes(k)
          const live = !done && k === state.steps.find(x => !state.done.includes(x))
          return (
            <li key={k} style={{ display: 'flex', alignItems: 'center', flex: i < total - 1 ? '1 1 0' : '0 0 auto' }}>
              <span aria-hidden style={{
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', lineHeight: 1,
                background: done ? 'var(--retro-green)' : live ? 'var(--terracotta)' : '#fff',
                color: done ? '#fff' : live ? 'var(--ink)' : 'var(--ink-muted)',
                border: done || live ? 'var(--edge)' : '2px dashed rgba(26,26,46,0.22)',
                boxShadow: live ? '0 3px 0 var(--ink)' : 'none',
                transform: live ? 'translateY(-2px)' : 'none',
                transition: 'background 0.2s ease',
              }}>
                {done ? '✓' : i + 1}
              </span>
              {i < total - 1 && (
                <span aria-hidden style={{ flex: 1, height: 3, margin: '0 4px', borderRadius: 2, background: done ? 'var(--retro-green)' : 'rgba(26,26,46,0.10)' }} />
              )}
            </li>
          )
        })}
      </ol>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {/* THE ONE LIVE STEP, NAMED SO A CHILD KNOWS IT IS THE WAY IN.
            The row was already a real button with an ink edge and a chevron.
            What it never had was a word saying "this is the thing", so a card
            headed "Your five for today, 1 of 5" showed a number and a bar and
            then left a child to work out for themselves that the bordered row
            was where the day happens. One eyebrow does that. */}
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
          letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)',
          margin: '0 2px 2px',
        }}>
          {/* Clamped: a finished day reopened with Show used to say "step 6
              of 5" (13 October 2026 walkthrough). */}
          {doneCount === 0 ? `Start here · step 1 of ${total}` : doneCount >= total ? `All ${total} done` : `Do this next · step ${liveNo} of ${total}`}
        </p>
        {/* The ONE live step. The next appears when this lands. */}
        {(() => {
          const key = state.steps.find(k => !state.done.includes(k))
          if (!key) return null
          const def = STEPS[key]
          const isDone = false
          const href = def.href ? def.href(token) : null
          // Jobs and the moving about jobs open the jobs page, so they count as
          // going somewhere even though they have no href of their own.
          const goesSomewhere = Boolean(href) || key === 'jobs' || (key === 'move' && Boolean(moveJobs))

          const inner = (
            <>
              <span style={{
                width: 48, height: 48, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'var(--text-lg)', lineHeight: 1,
                background: isDone ? 'var(--retro-green)' : CRAYON.paper,
                border: 'var(--edge)',
              }}>
                {isDone ? '✓' : STEP_ICON[key] ? <HappyIcon name={STEP_ICON[key]!} size={32} /> : def.emoji}
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{
                  display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: 'var(--text-md)', lineHeight: 1.25,
                  color: isDone ? 'var(--ink-muted)' : 'var(--ink)',
                  textDecoration: isDone ? 'line-through' : 'none',
                }}>
                  {/* Reading states its own number, which changes with the
                      child's age. Everything else says what it always says. */}
                  {key === 'reading' && readingMinutes
                    ? `${readingMinutes} minutes reading`
                    : def.label}
                </span>
                {!isDone && (
                  <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.35, marginTop: '1px' }}>
                    {key === 'jobs' && jobsProgress && jobsProgress.total === 0
                      // Seen only for the moment before the step marks itself
                      // done, but that moment must not say "tick off what your
                      // grown up sent" when nothing was sent.
                      ? 'Nothing on the board today'
                      : key === 'move' && moveJobs
                      ? `You have ${moveJobs.total === 1 ? 'a job' : `${moveJobs.total} jobs`} for this. Tap to see ${moveJobs.total === 1 ? 'it' : 'them'}`
                      : key === 'jobs' && newQuestCount > 0
                        // A fresh job beats the running count: the child has
                        // to hear something arrived on first glance.
                        ? `✨ ${newQuestCount === 1 ? 'A new job just arrived' : `${newQuestCount} new jobs just arrived`}! Tap to see`
                        : key === 'jobs' && jobsProgress && jobsProgress.total > 0
                          // Where they are up to, not a generic instruction. A
                          // child who has done four of six is told so, and the
                          // jobs still to do are NAMED (14 September 2026), so
                          // the five a day points at the board's own jobs.
                          ? (onTickJob && jobs.length > 0
                            ? `${jobsProgress.done} of ${jobsProgress.total} done. Tick them off below`
                            : `${jobsProgress.done} of ${jobsProgress.total} done. Still to do: ${jobsLeft.slice(0, 3).join(', ')}${jobsLeft.length > 3 ? ` and ${jobsLeft.length - 3} more` : ''}`)
                          : key === 'ask' && asksPending > 0
                            ? `Your idea is with your grown up. That counts`
                            : def.hint}
                  </span>
                )}
              </span>
              {/* Only on rows that really do go somewhere.
                  A self tick step wore this too, which is half of why Justin
                  tapped Something kind expecting a page and got a silent tick
                  instead. The chevron is a promise about what happens next, and
                  it was lying on seven of the twelve steps. */}
              {/* The reward on the button. Only the jobs step earns stars this
                  way, so only it wears the chip, and only while some are left. */}
              {!isDone && key === 'jobs' && jobsStarsLeft > 0 && (
                <span aria-label={`${jobsStarsLeft} stars to earn`} style={{
                  flexShrink: 0, alignSelf: 'center', whiteSpace: 'nowrap',
                  background: CRAYON.butter, border: 'var(--edge)', borderRadius: 999, padding: '3px 9px',
                  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', color: 'var(--ink)',
                }}>
                  +{jobsStarsLeft} ⭐
                </span>
              )}
              {!isDone && goesSomewhere && (
                <span style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink-muted)' }}>
                  ›
                </span>
              )}
            </>
          )

          // The live step wears the loud edge, because it is the one thing
          // the card is asking for right now.
          const rowStyle: React.CSSProperties = {
            display: 'flex', alignItems: 'center', gap: '11px', width: '100%',
            textAlign: 'left', cursor: 'pointer',
            background: '#fff',
            border: 'var(--edge)',
            borderRadius: 'var(--radius-btn)', padding: '12px 13px',
            boxShadow: 'var(--lift)',
            textDecoration: 'none',
          }

          // Jobs opens the jobs page, which is where the do these jobs list
          // and the pay back message live now the home screen no longer
          // repeats them under this card. Move goes the same way when the
          // board carries a job that IS moving about, so a child is pointed
          // at the real job rather than asked for a second tick of the same
          // hour outside. With no such job it falls through to the self tick.
          if (key === 'jobs' || (key === 'move' && moveJobs)) {
            return (
              <button key={key} onClick={() => { playKidSound('tap'); onOpenJobs() }} style={rowStyle}>
                {inner}
              </button>
            )
          }

          if (href) {
            return (
              <a key={key} href={href} onClick={() => playKidSound('tap')} style={rowStyle}>
                {inner}
              </a>
            )
          }

          // The offline ones are the child's own word for it. Deliberately not
          // sent to a grown up to verify: the point is encouraging time away
          // from the screen, and putting an approval gate on going outside
          // would make it another thing to be checked on.
          //
          // But the child's own word has to actually be ASKED FOR. This used to
          // run mark() straight from the tap, which ticked the step and folded
          // the row away on the same frame. Justin, 9 August: "something kind
          // just flashed off as soon as clicked." Now it opens the sheet, which
          // offers ideas and asks, and only the confirm in there marks anything.
          return (
            <button key={key} onClick={() => { playKidSound('tap'); setSheet(key) }} disabled={busy === key} style={rowStyle}>
              {inner}
            </button>
          )
        })()}

        {/* Today's jobs, one simple row each, ticked right here. Shown while
            the jobs step is still open, so the day's doing is on the day. */}
        {onTickJob && jobs.length > 0 && state.steps.includes('jobs') && !state.done.includes('jobs') && (
          <ul data-day-jobs style={{ listStyle: 'none', margin: '2px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {jobs.map(j => {
              const ticked = j.state !== 'todo'
              return (
                <li key={j.id}>
                  <button
                    onClick={() => onTickJob(j.id)}
                    disabled={j.state === 'approved'}
                    aria-pressed={ticked}
                    aria-label={`${j.title}, ${j.state === 'approved' ? 'done' : j.state === 'pending' ? 'waiting for a yes, tap to take back' : 'tap when done'}`}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10, width: '100%', minHeight: 52, textAlign: 'left',
                      cursor: j.state === 'approved' ? 'default' : 'pointer',
                      background: ticked ? 'var(--tint-sage)' : 'var(--white)', border: 'var(--edge)',
                      borderRadius: 'var(--radius-tile)', padding: '8px 11px',
                    }}
                  >
                    <span aria-hidden style={{
                      width: 30, height: 30, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      background: ticked ? 'var(--retro-green)' : 'var(--white)', border: 'var(--edge)',
                      fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', color: 'var(--white)', lineHeight: 1,
                    }}>
                      {ticked ? '✓' : ''}
                    </span>
                    <span aria-hidden style={{ flexShrink: 0, display: 'inline-flex' }}><HappyIcon name={j.icon} size={26} /></span>
                    <span style={{
                      flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.25,
                      color: j.state === 'approved' ? 'var(--ink-muted)' : 'var(--ink)',
                      textDecoration: j.state === 'approved' ? 'line-through' : 'none',
                    }}>
                      {j.title}
                    </span>
                    <span style={{
                      flexShrink: 0, whiteSpace: 'nowrap', background: j.state === 'todo' ? CRAYON.butter : 'var(--white)',
                      border: 'var(--edge)', borderRadius: 999, padding: '3px 9px',
                      fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', color: 'var(--ink)',
                    }}>
                      {j.state === 'approved' ? 'Done' : j.state === 'pending' ? 'Waiting' : j.family ? 'Family' : `+${j.minutes} min`}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        {/* The why for the live step, one line, in the child's Friend's voice
            colour. See STEP_CHEER. */}
        {(() => {
          const key = state.steps.find(k => !state.done.includes(k))
          const line = key ? STEP_CHEER[key] : null
          if (!line) return null
          return (
            <p data-step-cheer style={{
              display: 'flex', alignItems: 'flex-start', gap: 8, margin: '2px 0 0',
              background: 'var(--tint-sage)', borderRadius: 'var(--radius-tile)', padding: '9px 12px',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.4,
            }}>
              <span aria-hidden style={{ flexShrink: 0 }}>🌱</span>
              <span>{line}</span>
            </p>
          )
        })()}

        {/* What is still hidden, said out loud so the appearing trick is a
            promise rather than a mystery. */}
        {total - doneCount > 1 && (
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', fontWeight: 700,
            color: 'var(--ink-muted)', margin: '4px 2px 0', textAlign: 'center',
          }}>
            {total - doneCount - 1} more to come. The next appears when this one is done.
          </p>
        )}

        {/* THE CLIMB SO FAR, UNDER THE NEXT THING, NOT ABOVE IT.
            These used to come first, which pushed the one live step further
            down the card with every step a child finished: by the fourth the
            thing to do was four rows below the heading that named it. The
            next action now holds one place, directly under the bar, and the
            ticked ones gather beneath it. */}
        {doneCount > 0 && (
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
            letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)',
            margin: '10px 2px 0',
          }}>
            Done today
          </p>
        )}
        {state.steps.filter(key => state.done.includes(key)).map(key => {
          const def = STEPS[key]
          return (
            <div key={key} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '6px 10px', opacity: 0.68,
            }}>
              <span style={{
                width: 26, height: 26, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'var(--text-sm)', fontWeight: 900, lineHeight: 1, color: '#fff',
                background: 'var(--retro-green)', border: 'var(--edge)',
              }}>
                ✓
              </span>
              <span style={{
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                // "No jobs today" is a fact, not a chore the child crossed off,
                // so it does not wear the strikethrough the real ones earn.
                color: 'var(--ink-muted)',
                textDecoration: key === 'jobs' && jobsProgress?.total === 0 ? 'none' : 'line-through',
                lineHeight: 1.2,
              }}>
                {key === 'reading' && readingMinutes
                  ? `${readingMinutes} minutes reading`
                  : key === 'jobs' && jobsProgress?.total === 0
                    // Justin, from the child app: "there is no jobs so should
                    // know that." The row says so instead of pretending a job
                    // list was finished.
                    ? 'No jobs today, this one is free'
                    : def.label}
              </span>
            </div>
          )
        })}

      </div>

      {/* CONTEXT BELOW THE ACTION.
          Justin, 15 September 2026, from his phone: "not sure how to do the 5 a
          day, please make it super clear from Your five for today the click
          through flow." The heading said five for today and then a child met a
          week calendar and a three row mission panel before anything they could
          tap: roughly a screen and a half of reading before the first action.
          Both of these are worth keeping, they are why the day matters, but
          they answer "how is it going" and the child is asking "what do I do".
          So they moved under the steps. */}
      {weekDone && <div style={{ margin: '14px 0 0' }}><WeekDone week={weekDone} friend={weekFriend} /></div>}
      {mission && mission.length > 0 && <div data-mission-site="open" style={{ margin: '14px 0 0' }}><KidMission rows={mission} compact /></div>}

      {/* No "N days in a row" here any more: the flame bar above the card is
          the one streak on the screen (13 October 2026). */}
      {state.complete && state.streak === 0 && childName && (
        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '10px 2px 2px', textAlign: 'center' }}>
          Every single one, {childName}. Come back tomorrow to start a run.
        </p>
      )}

      {/* The sheet a self tick step opens. Confirming is the only thing that
          marks anything; Not yet closes and leaves the step where it was. */}
      {sheet && (
        <KidStepSheet
          step={sheet}
          childName={childName}
          readingMinutes={readingMinutes}
          theme={t}
          busy={busy === sheet}
          onClose={() => setSheet(null)}
          onConfirm={note => { const k = sheet; setSheet(null); void mark(k, true, note) }}
        />
      )}
    </div>
  )
}
