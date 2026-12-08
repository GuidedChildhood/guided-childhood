'use client'

import { useCallback, useEffect, useRef, useState, useMemo } from 'react'
import KidDealChangeAsk from '@/components/kid/KidDealChangeAsk'
import type { DrawnKey } from '@/components/printables/drawn'
import DrawnCover from '@/components/printables/drawn/DrawnCover'
import KidPrivacyNote from '@/components/kid/KidPrivacyNote'
import { KID_HOME_SEEN_KEY } from '@/components/kid/KidBackLink'
import { useRouter } from 'next/navigation'

import { STAR_MINUTES } from '@/lib/quests/templates'
import { printablesForStage } from '@/lib/printables/registry'
import type { StarBank } from '@/lib/quests/bank'
import { lessonsForStage, type KidLesson } from '@/lib/quests/kid-lessons'
import { gamesForStage, type QuestGame } from '@/lib/quest-games/registry'
import QuestGamePlayer from '@/components/quest-games/QuestGamePlayer'
import DeviceTimeCard from '@/components/quests/DeviceTimeCard'
import type { FamilyDevice } from '@/lib/devices/family'
import { TIMER_RULE, readTrust, type ActiveSession } from '@/lib/quests/device-time'
import { contractRule, type ContractLevel } from '@/lib/content/kid-contract'
import KidAskBanner, { type KidAskState, type KidNudge } from '@/components/kid/KidAskBanner'
import { playKidSound, soundEnabled, setSoundEnabled } from '@/lib/sound/kidSounds'
import { getDeviceId } from '@/lib/push/device-id'
import HappyNews, { type HappyNewsItem, type CharacterKey } from '@/components/celebrate/HappyNews'
import HappyScene from '@/components/celebrate/HappyScene'
import { enablePush } from '@/lib/push/enable'
import KidIcon, { type KidIconName } from '@/components/kid/KidIcon'
import KidHomeTiles, { type HomeTile } from '@/components/kid/KidHomeTiles'
import KidTabBar from '@/components/kid/KidTabBar'
import HappyIcon from '@/components/kid/HappyIcon'
import { jobIconFor } from '@/lib/quests/job-icon'
import { CRAYON } from '@/components/printables/drawn/HappyPaper'
import { missionSheetFor } from '@/lib/printables/mission-sheets'
import KidRemindersPrompt, { remindersSnoozed } from '@/components/kid/KidRemindersPrompt'
import KidFiveADay from '@/components/kid/KidFiveADay'
import KidRewardCard from '@/components/kid/KidRewardCard'
import KidScreenTimeButton from '@/components/kid/KidScreenTimeButton'
import { KidWaitingLine, KidSinceLooked } from '@/components/kid/KidGrownUpLink'
import { grownUpWord, sinceYouLooked, laterOf, SINCE_SEEN_KEY, type SinceItem } from '@/lib/kid/grown-up-link'
import { scheduleLabel } from '@/lib/quests/due'
import { isMoveJob, readingMinutesFor, dayWord, stepsPerDay, type StageNum } from '@/lib/kid/five-a-day'
import KidDayDone, { type DayDoneInput } from '@/components/kid/KidDayDone'
import KidContract from '@/components/kid/KidContract'
import KidRoad from '@/components/kid/KidRoad'
import KidSplash from '@/components/kid/KidSplash'
import KidSquadIntro, { squadIntroSeen, squadIntroDue } from '@/components/kid/KidSquadIntro'
import StreakBar from '@/components/kid/StreakBar'
import KidWins, { type WinRecord } from '@/components/kid/KidWins'
import KidPassport from '@/components/kid/KidPassport'
import type { KidSteps } from '@/lib/pathway/record-book-server'
import KidFriendArrival from '@/components/kid/KidFriendArrival'
import KidFriendsParade from '@/components/kid/KidFriendsParade'
import { FRIEND_ARRIVAL_VIDEO } from '@/lib/content/celebration-media'
import KidWinPop, { type Win } from '@/components/kid/KidWinPop'
import KidStickerLand from '@/components/kid/KidStickerLand'
import KidWeekCalendar from '@/components/kid/KidWeekCalendar'
import KidWeekMasthead from '@/components/kid/KidWeekMasthead'
import { buildMission } from '@/lib/kid/mission'
import type { DailyStickers } from '@/components/kid/KidStickers'
import type { TodayTab } from '@/components/kid/KidTabBar'
import type { KidSticker } from '@/components/kid/KidStickers'
import { friendsFromStreaks, isFriendMoment, streakCurrency, streaksToUnlockFriend } from '@/lib/pathway/streak-unlock'
import { startErrorMessage, START_RETRY } from '@/lib/quests/start-errors'
import Image from 'next/image'
import { STAGE_CHARACTERS, characterForStage, type StageCharacter } from '@/lib/content/stage-characters'

// The kid facing quest screen: joyful, huge tap targets, instant ticks,
// stars that count up, and a goal bar. Pending ticks show as "waiting
// for the grown up", approved ones celebrate. No navigation anywhere
// else: this screen is the whole world of the link.

type Quest = { id: string; title: string; emoji: string; stars: number; schedule: string; schedule_days?: number[] | null; blocks_screens?: boolean; created_at?: string | null }
type Tick = { quest_id: string; status: string }
type Goal = { title: string; stars_needed: number; daily_stars: number | null; achieved_at: string | null } | null
export type KidMission = { id: string; title: string; stars: number; status: string; opensOn?: string | null }
export type KidAdventure = { code: string; title: string; catchphrase: string; stageId: number; posterUrl?: string | null; done: boolean; timesCompleted: number }
export type KidAsk = { id: string; title: string; emoji: string; status: string }
export type KidSchoolToday = { id: string; title: string; kind: string; time: string | null; when?: 'today' | 'tomorrow' | 'soon'; daysLeft?: number }

// The child's own choices: a squad buddy who greets them, and an accent colour.
// Small, known sets, so the app stays on brand whatever they pick.
// DiGi the guide, then the five Planet Friends, one per stage. A child only
// ever chooses from the Friends they have earned; DiGi is always theirs.
// The map itself lives in lib/kid/buddy now, shared with the jobs page.
import { BUDDY_MAP, DEFAULT_BUDDY } from '@/lib/kid/buddy'
// Make it mine recolours the whole screen, not just the ring, and now it
// recolours every OTHER screen the child can reach too. The map, the picker set
// and the resolver moved to lib/kid/theme on 9 August 2026 because they were
// private to this file, which is why Telling a grown up and Ask for a job stayed
// anthracite while the home screen went the colour the child picked. Same
// reasoning as lib/kid/buddy: one answer to what colour the child is.
import { resolveTheme, knownAccent, DEFAULT_ACCENT, PICKER_ACCENTS } from '@/lib/kid/theme'
// Print it now, without ever stranding the child. Two sessions fixed the
// same dead end on the same day from opposite ends, and both halves are
// kept: IMAGE sheets open as an overlay ON this page (KidSheetOverlay,
// nothing to popup block, nowhere to strand), and PDF packs go through
// printPack, the written window that carries its own way back.
import KidSheetOverlay, { type OverlaySheet } from '@/components/kid/KidSheetOverlay'
import KidPrintables from '@/components/kid/KidPrintables'
import { tickPrintableStep } from '@/lib/kid/print-anywhere'
import { printPack } from '@/lib/kid/print-sheet'
import type { Stamp as KidBookStamp } from '@/components/pathway/PassportStamps'
import WatchTimeCard, { type WatchTime } from '@/components/kid/WatchTimeCard'

export default function KidQuestScreen({
  token, childName, buddy = null, accent = null, stageId = 2, quests, todayTicks, weekStars, goal, streakDays = 0, laterQuests = [], doneLessonKeys = [], missions = [], weekMission = null,
  adventures = [], bank = null, holidayLine = null, holidayMinutes = 0, holidaySpendable = false, coreMinutesLeft = 0, protectedLine = null,
  usedWeekMinutes = 0, usedTodayMinutes = 0, recommendedMinutes = 0, requests = [], asksPendingTotal = 0, dealLines = [], printablesUnlocked = true, activeSession = null,
  weekChart = [], schoolToday = [], schoolWeekCount = 0, notes = [], agreementItems = [], agreementSigned = false,
  agreementParentSigned = false, agreementChildSigned = false,
  contractLevel = '11plus', contractAgreedAt = null, contractReady = false, giftStarsOwed = 0,
  deviceTrust = 'ask', initialAsk = null, initialNudges = [], hasReminders = false,
  stageLessonsPassed = null, stageLessonsTotal = null, assignedPrintable = null,
  tutorLesson = null,
  earnedStages = 0, completedStreaks = 0, jobStreaks = 0, completedDays = 0, sheetsDone = 0, sheetStars = 0, familyDevices = [],
  stickers = [], celebrateStickers = [], celebratedStickers = [], streakWeekSeen = null, starWeek = '',
  fiveADayInitial = null, passportCode = null, planetTier = null, kidBook = null, kidSteps = null,
  dailyStickers = null,
  sinceItems = [], lastSeenAt = null, grownUpLabel = null, watchTime = null,
}: {
  /** What this child calls the grown up, set in Settings (migration 376). */
  grownUpLabel?: string | null
  /** A booked Watch together film, sent only from its time until the day ends (migration 400). */
  watchTime?: WatchTime | null
  /** The yeses of the last two days, for Since you last looked (lib/kid/grown-up-link.ts). */
  sinceItems?: SinceItem[]
  /** The link's last activity: a yes before it was seen when it happened. */
  lastSeenAt?: string | null
  /** This week's daily stickers and the total, for the book's Every day page and the week row. */
  dailyStickers?: DailyStickers | null
  /** Planet Friends: the child's tier (1, 2 or 3) shows the My planet tile; null hides it. */
  planetTier?: 1 | 2 | 3 | null
  token: string
  childName: string
  // The public passport number on the child's own book (migration 227). Not
  // the kid link token, which stays secret and unrendered.
  passportCode?: string | null
  /** The real book, read only, for the passport takeover. Null when it could
   *  not be built, and the takeover is the sticker book alone. */
  kidBook?: { stamps: KidBookStamp[]; currentStage: number | null } | null
  /** The child's own page, step by step (lib/pathway/record-book-server.ts kidStepsFrom). */
  kidSteps?: KidSteps | null
  // How many Planet Friends this child has earned, the further of the passport
  // stages and the streak unlock, so the picker only offers earned Friends.
  earnedStages?: number
  // Completed jobs streaks so far, driving the streak bar and the next unlock.
  completedStreaks?: number
  // Sheets finished away from a screen and confirmed, and the stars they paid.
  // The same numbers the parent's off screen total is built from.
  sheetsDone?: number
  sheetStars?: number
  agreementItems?: { title: string; body: string; emoji?: string; why?: string | null }[]
  /** The two deal lines the device time card shows at ask time (lib/content/agreement-clauses.ts). */
  dealLines?: string[]
  agreementSigned?: boolean
  /** Each side on its own, so Our deal can offer the child their own I agree. */
  agreementParentSigned?: boolean
  agreementChildSigned?: boolean
  // The age based timer contract: which wording fits this child, whether the
  // database can hold the acceptance yet (migration 080), and when it was
  // agreed. Null agreed_at with a ready database means the first run gate
  // shows before the board.
  contractLevel?: ContractLevel
  contractAgreedAt?: string | null
  contractReady?: boolean
  // Stars still owed in jobs from gifted screen time, summed over the open
  // gift debts. Zero hides the owed row entirely.
  giftStarsOwed?: number
  // Who starts the timer for this child: ask (the default), watch or
  // trusted. Drives the card's wording, the ask flow and the contract rule.
  deviceTrust?: string
  // The latest ask and unread nudges, server rendered so the banner is right
  // on first paint; the poll keeps them live after that.
  initialAsk?: KidAskState | null
  initialNudges?: KidNudge[]
  // Whether this child's reminders already work somewhere, read from the
  // server. On an iPhone the installed app and Safari share nothing, so
  // without this the same phone that already buzzes was asked to set
  // reminders up every time the link was opened from a message.
  hasReminders?: boolean
  buddy?: string | null
  accent?: string | null
  stageId?: number
  quests: Quest[]
  todayTicks: Tick[]
  weekStars: number
  goal: Goal
  /** No longer drawn: the flame bar is the one streak (13 October 2026). */
  streakDays?: number
  laterQuests?: { title: string; emoji: string; schedule: string; schedule_days?: number[] | null }[]
  doneLessonKeys?: string[]
  missions?: KidMission[]
  /** This week's school objective as one calm card, null in the holidays. */
  weekMission?: { line: string; second: string | null; state: 'open' | 'pending' | 'done'; yearGroup?: number; strand?: string; subject?: string } | null
  adventures?: KidAdventure[]
  bank?: StarBank | null
  // The holiday bank, already put into words on the server so the copy has one
  // home. Null means there is nothing worth saying: no minutes saved and no
  // holiday running, which is most children most of the year.
  holidayLine?: { title: string; body: string } | null
  holidayMinutes?: number
  holidaySpendable?: boolean
  // Today's unconditional free minutes still unspent (migration 223), and the
  // resting line when this moment is inside a protected window. Zero and null
  // read exactly as the app did before the tiers existed.
  coreMinutesLeft?: number
  protectedLine?: string | null
  usedWeekMinutes?: number
  usedTodayMinutes?: number
  recommendedMinutes?: number
  requests?: KidAsk[]
  /** Every pending ask, however old: the number the cap counts. See the page. */
  asksPendingTotal?: number
  printablesUnlocked?: boolean
  activeSession?: ActiveSession | null
  // The screens this family owns, so the timer picker names one instead of
  // offering four categories. Read on the server, since the child app is token
  // authed and cannot ask for them itself.
  familyDevices?: FamilyDevice[]
  weekChart?: { label: string; count: number; today: boolean }[]
  schoolToday?: KidSchoolToday[]
  /** How many school reminders this child has at all, so the week link only
   *  appears when there is a week to look at. */
  schoolWeekCount?: number
  notes?: { id: string; kind: string; title: string; body: string; read: boolean }[]
  // The stage's school modules and this child's passes, from the one lesson
  // count (lib/pathway/lesson-path.ts), for the road's proof chip. Null hides
  // the chip rather than printing nought.
  stageLessonsPassed?: number | null
  stageLessonsTotal?: number | null
  // A printable a grown up sent to this child, shown at the top of the to do:
  // print it, do it, then send it to be confirmed like any printable.
  assignedPrintable?: { key: string; title: string; emoji: string; stars: number; sheetUrl: string; pdfColourIn?: string; drawn?: DrawnKey; previewUrl: string; sheetHeading?: { name: string; kicker: string }; extraSheetUrls?: string[] } | null
  // A tutor lesson a grown up read and sent, written from this child's own
  // homework. It sits at the top of the to do rather than joining the five a
  // day rotation, for the same reason the printable above does: a grown up
  // chose this deliberately, and it should not depend on a dice roll.
  tutorLesson?: { id: string; title: string; emoji: string | null; stars: number; subject: string | null } | null
  // The sticker book, which used to live at the foot of the road. It moved here
  // with the road itself, because migration 109's once only pop is the only
  // server side celebration the child app has ever had and it must not go down
  // with the page it happened to be rendered on.
  stickers?: KidSticker[]
  /** Earned but not yet seen, so the book can pop the new ones exactly once. */
  celebrateStickers?: string[]
  /** The two raw counters behind completedStreaks, needed to move it honestly. */
  jobStreaks?: number
  completedDays?: number
  /** Sticker keys this child has ALREADY been shown. Never shown again. */
  celebratedStickers?: string[]
  /** The star week this child last saw the streak screen in, or null. */
  streakWeekSeen?: string | null
  /** The star week we are in now, stamped on the server. */
  starWeek?: string
  /** Fixture only: a ready made five a day, so ref-kid-home can render this
   *  whole screen without the API. Production never passes it. */
  fiveADayInitial?: import('@/components/kid/KidFiveADay').DayState | null
}) {
  // Only the games, mini lessons and printables that suit this child's
  // stage, so a young child never meets an older child's content.
  const stageLessons = lessonsForStage(stageId)
  const stageGames = gamesForStage(stageId)
  const stagePrintables = printablesForStage(stageId)
  const [ticks, setTicks] = useState<Record<string, string>>(
    Object.fromEntries(todayTicks.map(t => [t.quest_id, t.status]))
  )
  const [remindState, setRemindState] = useState<'hidden' | 'offer' | 'on' | 'ios'>('hidden')
  // What went wrong turning them on, in words, so a failure is never silence.
  const [remindError, setRemindError] = useState<string | null>(null)
  const [showWelcome, setShowWelcome] = useState(false)
  // The welcome greets by the child's clock. Null until mounted so the server
  // render and the first client render agree, then the real hour arrives.
  const [greetHour, setGreetHour] = useState<number | null>(null)
  useEffect(() => { setGreetHour(new Date().getHours()) }, [])
  const [toast, setToast] = useState<string | null>(null)
  const [askedMore, setAskedMore] = useState(false)
  // Opens on quests, unless a link said otherwise.
  //
  // The five a day's printable step used to link to `/k/{token}`, which is the
  // page the child is already on, so tapping it navigated to itself and nothing
  // happened. Justin: "it's not clicking anywhere". Printables live in a tab on
  // this same page, so the link needs to say WHICH tab rather than which page.
  //
  // Read from the URL rather than held in the parent, because the step is a
  // plain link in a list of five and turning that one row into a callback would
  // mean threading state through the whole day screen for a single tap.
  const [tab, setTab] = useState<'quests' | 'lessons' | 'print'>(() => {
    if (typeof window === 'undefined') return 'quests'
    const t = new URLSearchParams(window.location.search).get('tab')
    return t === 'print' || t === 'lessons' ? t : 'quests'
  })
  const [doneLessons, setDoneLessons] = useState<Set<string>>(new Set(doneLessonKeys))
  // How a done lesson went, remembered on this device so a less than perfect
  // one can invite a retry for 100% and a perfect one can stop asking. Keys
  // not in here are historical passes we simply leave be, never nagging.
  const [lessonScore, setLessonScore] = useState<Record<string, 'perfect' | 'tryagain'>>({})
  useEffect(() => {
    try {
      const raw = localStorage.getItem('gc_kid_lesson_score')
      if (raw) setLessonScore(JSON.parse(raw))
    } catch { /* fresh device */ }
  }, [])
  // Coming back in starts at the top. Justin: "when go back in it should
  // start at top." Two ways back exist: a fresh navigation (this mount) and
  // the PWA resuming from the background, which does not remount, so the
  // visibility change covers it. The five minute floor is what stops a child
  // mid scroll being yanked to the top just for switching apps for a moment:
  // only a real absence resets the screen to its start.
  useEffect(() => {
    window.scrollTo(0, 0)
    let hiddenAt: number | null = null
    const onVis = () => {
      if (document.hidden) { hiddenAt = Date.now(); return }
      if (hiddenAt !== null && Date.now() - hiddenAt > 5 * 60_000) window.scrollTo(0, 0)
      hiddenAt = null
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])
  // The printable a grown up sent, shown at the top of the to do until the
  // child sends it to be confirmed (which also clears the assignment).
  const [assignedSent, setAssignedSent] = useState(false)
  async function sendAssignedPrintable() {
    if (!assignedPrintable || assignedSent) return
    setAssignedSent(true)
    try {
      await fetch('/api/kid/printable-done', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, printable_key: assignedPrintable.key }),
      })
      setToast('Sent to your grown up to check ⭐')
      setTimeout(() => setToast(null), 3500)
    } catch { setAssignedSent(false) }
  }
  const [activeLesson, setActiveLesson] = useState<KidLesson | null>(null)
  const [activeGame, setActiveGame] = useState<QuestGame | null>(null)
  const [doneGames, setDoneGames] = useState<Set<string>>(new Set())
  // The school week card's claim state, optimistic on tap.
  const [lessonCard, setLessonCard] = useState(0)
  const [qIndex, setQIndex] = useState(0)
  const [qAnswers, setQAnswers] = useState<number[]>([])
  const [qPicked, setQPicked] = useState<number | null>(null)
  const [asks, setAsks] = useState<KidAsk[]>(requests)
  // Shown on the Ask for a job tile, so a child can see an idea is still with a
  // grown up without opening the page to find out.
  const pendingAsks = asks.filter(a => a.status === 'pending').length
  const [askBusy, setAskBusy] = useState(false)
  // The screen time ask and the grown up's nudges, live on the poll. A
  // declined ask the child has tapped away stays away (their own device
  // remembers which one), and a started ask hands over to the countdown.
  const trust = readTrust(deviceTrust)
  const [screenAsk, setScreenAsk] = useState<KidAskState | null>(initialAsk)
  const [kidNudges, setKidNudges] = useState<KidNudge[]>(initialNudges)
  const [askStartBusy, setAskStartBusy] = useState(false)
  const [liveSession, setLiveSession] = useState<ActiveSession | null>(activeSession)
  // A running timer always surfaces: on load with a live session, and the
  // moment a new one appears (including one the grown up started from their
  // side), the device section opens and the app carries the child straight to
  // the countdown, so a live timer is never buried down the page.
  const surfacedSessionRef = useRef<string | null>(null)
  useEffect(() => {
    if (!liveSession) { surfacedSessionRef.current = null; return }
    if (surfacedSessionRef.current === liveSession.id) return
    surfacedSessionRef.current = liveSession.id
    setDeviceOpen(true)
    setTimeout(() => {
      try { document.getElementById('my-timer')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) } catch { /* no target yet */ }
    }, 300)
  }, [liveSession])
  const dismissedAskRef = useRef<string | null>(null)
  useEffect(() => {
    try { dismissedAskRef.current = localStorage.getItem('gc_kid_ask_dismissed') } catch { /* fine */ }
    // Re-check the initial ask against the remembered dismissal.
    setScreenAsk(a => (a && a.status === 'declined' && a.id && a.id === dismissedAskRef.current) ? null : a)
  }, [])
  // Gentle presence nudge. The app itself is always free, it never uses
  // minutes, but parked in here for twenty minutes straight with no timer
  // running earns a warm nudge toward a job or the timer, and at thirty a
  // single quiet line reaches the grown up, at most once a day. Never a
  // charge, never a lock. Leaving for five minutes resets the count, and a
  // running timer means fun screens are already metered, so no counting.
  const [presenceNudge, setPresenceNudge] = useState(false)
  const presenceMinsRef = useRef(0)
  const presenceHiddenAtRef = useRef<number | null>(null)
  const liveSessionRef = useRef<ActiveSession | null>(activeSession)
  useEffect(() => { liveSessionRef.current = liveSession }, [liveSession])
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'hidden') presenceHiddenAtRef.current = Date.now()
      else if (presenceHiddenAtRef.current && Date.now() - presenceHiddenAtRef.current > 5 * 60000) presenceMinsRef.current = 0
    }
    document.addEventListener('visibilitychange', onVis)
    const id = setInterval(() => {
      if (document.visibilityState !== 'visible') return
      if (liveSessionRef.current) { presenceMinsRef.current = 0; return }
      presenceMinsRef.current += 1
      if (presenceMinsRef.current === 20) setPresenceNudge(true)
      if (presenceMinsRef.current === 30) {
        try {
          const key = `gc_presence_alert_${new Date().toISOString().slice(0, 10)}`
          if (!localStorage.getItem(key)) {
            localStorage.setItem(key, '1')
            fetch('/api/kid/presence-alert', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token }),
            }).catch(() => { /* best effort */ })
          }
        } catch { /* best effort */ }
      }
    }, 60000)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVis) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  // My lessons is split into sub-tabs (Watch, Learn, Games, Print) with a red
  // dot when a grown up has pinged something new. "New" means an item this
  // child has not opened yet, tracked in localStorage on their own device.
  const [lessonTab, setLessonTab] = useState<'watch' | 'learn' | 'games'>('watch')
  // Deep link from the path page: a game stone lands straight on the Games
  // sub tab rather than leaving the child to hunt for it.
  useEffect(() => {
    try {
      const deep = new URLSearchParams(window.location.search).get('tab')
      if (deep === 'games') {
        setTab('lessons'); setLessonTab('games')
        setTimeout(() => document.getElementById('kid-tab-content')?.scrollIntoView({ behavior: 'smooth' }), 300)
      } else if (deep === 'print') {
        setTab('print')
        setTimeout(() => document.getElementById('kid-tab-content')?.scrollIntoView({ behavior: 'smooth' }), 300)
      } else if (deep === 'five') {
        // Back from a builder whose print just landed one of today's five:
        // the day itself, with the next step lit (see fiveADayHref).
        setTab('quests')
        setTimeout(() => document.getElementById('kid-five')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
      }
    } catch { /* fine */ }
  }, [])
  const [seenLessons, setSeenLessons] = useState<Set<string>>(new Set())
  const [seenHydrated, setSeenHydrated] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [happyNews, setHappyNews] = useState<HappyNewsItem | null>(null)
  const router = useRouter()
  const [goalRedeemed, setGoalRedeemed] = useState(Boolean(goal?.achieved_at))
  const [goalConfirm, setGoalConfirm] = useState(false)
  const [goalBusy, setGoalBusy] = useState(false)
  // Once a reward is redeemed the child can tick it off and it drops away, so
  // the list never keeps an old, finished goal sitting there. Remembered on
  // their own device so it stays gone.
  const [goalDone, setGoalDone] = useState(false)
  // No id on the goal, so key the dismissal by its title and size, stable enough
  // to remember this exact reward as ticked off across reloads.
  const goalKey = goal ? `gc_goal_done_${goal.title}_${goal.stars_needed}` : ''
  useEffect(() => {
    if (goalKey && typeof window !== 'undefined' && localStorage.getItem(goalKey) === '1') setGoalDone(true)
  }, [goalKey])
  // The family deal popup: the child can pop it up any time to keep an eye on
  // how the deal works and what they are saving for.
  const [dealOpen, setDealOpen] = useState(false)
  // My road, the child's own view of the road to 16, now opened from its own
  // tile in the grid below the Today list.
  const [roadOpen, setRoadOpen] = useState(false)
  // The age based contract gate. Locked in on the server when the database
  // has migration 080; this device also remembers the agree in localStorage
  // so the child is never asked twice while the columns are still landing.
  // null until mounted, so the board never flashes before the gate decides.
  const [contractDone, setContractDone] = useState<boolean | null>(
    contractAgreedAt || !contractReady ? true : null
  )
  useEffect(() => {
    if (contractAgreedAt || !contractReady) return
    try { setContractDone(localStorage.getItem('gc_kid_contract') === '1') }
    catch { setContractDone(false) }
  }, [contractAgreedAt, contractReady])
  function agreeContract() {
    try { localStorage.setItem('gc_kid_contract', '1') } catch { /* the server keeps it */ }
    setContractDone(true)
    fetch('/api/kid/agree', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, level: contractLevel }),
    }).catch(() => { /* this device remembers until the server can */ })
  }
  // The screen time section stays folded away so the home is calm, and opens on
  // a tap. It starts open only when a timer is already running, so a live
  // countdown is never hidden.
  const [deviceOpen, setDeviceOpen] = useState(Boolean(activeSession))
  // The sheet being printed in place, or null. See KidSheetOverlay.
  const [printOverlay, setPrintOverlay] = useState<OverlaySheet | null>(null)
  // When the child taps the big Use my time button we want the timer open on the
  // set and start screen straight away, not the calm balance view. This flag
  // lands them right there; browsing the balance card leaves it false.
  const [pickNow, setPickNow] = useState(false)
  // The child's own buddy and accent. Starts from what the grown up account has
  // saved, changes instantly when they pick, and saves back to their record.
  const [chosenBuddy, setChosenBuddy] = useState(buddy && BUDDY_MAP[buddy] ? buddy : DEFAULT_BUDDY)
  const [chosenAccent, setChosenAccent] = useState(knownAccent(accent) ? accent : DEFAULT_ACCENT)
  const [makeMineOpen, setMakeMineOpen] = useState(false)
  const [winsOpen, setWinsOpen] = useState(false)
  // The sticker book, opened on purpose from its own tile rather than found
  // by scrolling past the wins panel.
  const [passportOpen, setPassportOpen] = useState(false)
  // The child's own page, in the child's words (passport journey plan, PR 3):
  // the friend's page and its lessons, never the parent's half or a percent.
  const bookNow = kidBook?.stamps.find(st => st.id === kidBook.currentStage) ?? null
  const BOOK_FRIEND = ['Pebble', 'Bloop', 'Orbit', 'Nova', 'Cosmo']
  const bookLine = bookNow
    ? bookNow.status === 'earned'
      ? `The ${BOOK_FRIEND[bookNow.id - 1]} stamp is yours`
      : (bookNow.lessonsTotal ?? 0) > 0 ? `${BOOK_FRIEND[bookNow.id - 1]}'s page: ${bookNow.lessonsDone ?? 0} of ${bookNow.lessonsTotal} lessons` : null
    : null

  // A PLANET FRIEND CAME HOME.
  //
  // Justin, 6 August 2026: "Can we make even one is earn[ed] there is a big
  // animated celebration."
  //
  // Earning one used to be a sentence inside the streak takeover, and then the
  // child had to go and find it. This is the moment itself, and it is the only
  // thing on the screen while it plays.
  //
  // Two ways in, because a Friend can be earned in front of the child or while
  // they were away:
  //
  //   LIVE    they finish their fifth job and that day is the day. The streak
  //           takeover runs first, then this, because the streak is the thing
  //           they just did and the Friend is what it bought.
  //   WAITING it happened on a device they have since closed, so the sticker is
  //           sitting in earned_stickers unseen and the arrival plays on open.
  //
  // The highest Friend wins if two are waiting: a child who has been away long
  // enough to earn two should be shown the bigger one.
  const [arrival, setArrival] = useState<StageCharacter | null>(() => {
    const keys = new Set(celebrateStickers)
    return STAGE_CHARACTERS
      .filter(c => keys.has(`friend-${c.key}`))
      .sort((a, b) => b.stageId - a.stageId)[0] ?? null
  })

  // ── EVERY OTHER STICKER LANDS TOO (14 September 2026) ────────────────────
  //
  // The Friends had the rocket; First Lesson, First Sheet, the timer, the
  // jobs and the outside days had a pop that only fired inside the passport.
  // Anything owed a celebration that is not a Friend lands here, on open, one
  // at a time. KidStickerLand marks them seen on show, so the book's own pop
  // gets the rest of the list and never repeats these.
  const [landing, setLanding] = useState(() =>
    stickers.filter(s => celebrateStickers.includes(s.key) && s.earned && s.rule.kind !== 'friend'))
  const landedKeys = useRef(new Set(landing.map(s => s.key)))
  const bookCelebrate = celebrateStickers.filter(k => !landedKeys.current.has(k))

  // What is left today, from the five a day, for the Today entry on the bar.
  const [todayTab, setTodayTab] = useState<TodayTab>(() => ({
    left: fiveADayInitial ? fiveADayInitial.steps.filter(k => !fiveADayInitial.done.includes(k)).length : 0,
    total: fiveADayInitial?.steps.length ?? 0,
    complete: !!fiveADayInitial?.complete,
    opened: (fiveADayInitial?.steps.length ?? 0) > 0,
  }))
  const onTodayState = useCallback((t: TodayTab) => setTodayTab(t), [])

  // ── THE DAY FIRST, EVERYTHING ELSE AFTER (25 September 2026) ─────────────
  //
  // Justin, from Teo's home screen: make the child's app "super easy from the
  // home screen, that runs with the five a day, as a bit cluttered, so they
  // easily know what to do step by step."
  //
  // The page ran to about three and a half phone screens: thirteen blocks, the
  // five a day fifth of them, then a tile grid, a balance card, goal bars and
  // the quests tab's own scene below. Everything on it is worth having, and
  // most of it answers "what else is there" while a child mid day is asking
  // "what do I do now". So while the day is running, the home keeps what walks
  // them through it (the diary, the greeting, their ask, the five a day, what
  // a grown up sent, Use my time and Telling a grown up) and the rest waits
  // behind one More things to do. The day done, it all comes back. A running
  // timer always shows its card, because a live countdown is never clutter.
  const [homeAll, setHomeAll] = useState(false)
  const focusDay = !homeAll && todayTab.total > 0 && !todayTab.complete
  // The home blocks belong to Today. Lessons and Printables draw only their
  // own content (13 October 2026, see the note above the first visit card).
  const onToday = tab === 'quests'

  // THE LIVE COUNT.
  //
  // completedStreaks is read on the server when the page loads, and a child who
  // finishes their day has just made it one higher. The streak takeover was
  // being handed the stale number, so on the exact day a Friend was earned it
  // computed isFriendMoment against the day before and told the child "one more
  // day and you get a new friend", seconds after they had got one. The one
  // screen where being a day behind lands hardest.
  //
  // A completed day is one more row in kid_days, so the live count is simply one
  // more. The server read still wins on the next load.
  const [liveStreaks, setLiveStreaks] = useState(completedStreaks)
  const [liveDays, setLiveDays] = useState(completedDays)
  // THE WEEK ROW MOVES THE MOMENT THE DAY LANDS. Justin, 14 September 2026,
  // with Today is done above a week row still saying finish today: the row
  // was the server's read from before the last tick. Today is marked done
  // here on the transition; the server read still wins on the next load.
  const [week, setWeek] = useState(dailyStickers?.week ?? null)
  useEffect(() => { setWeek(dailyStickers?.week ?? null) }, [dailyStickers])
  const markTodayDone = useCallback(() => {
    setWeek(w => (w ? w.map(d => (d.isToday ? { ...d, earned: true } : d)) : w))
  }, [])

  // FINISHING A DAY DOES NOT ALWAYS ADD ONE.
  //
  // Justin, 8 August 2026, looking at Ada: "why only one more streak to get
  // character, I'm not sure she has actually done enough ... please check
  // wiring is all correct." He was right, and this was the fault.
  //
  // completedStreaks is a MAX of two counters, not a total: rows in job_streaks
  // and completed days in kid_days, combined that way on purpose so overlapping
  // work is not counted twice. Completing a day raises only the second one. So
  // when job_streaks is the counter currently winning the max, a finished day
  // moves the real number by NOTHING, and the old optimistic `+1` invented a
  // streak that did not exist.
  //
  // Ada is the exact case: 1 job streak, 0 completed days, so 1. She finished
  // her first day, the client made it 2, and 2 is the rung that brings Pebble
  // home. The server still said 1 the whole time.
  //
  // It recomputes through the same function the server uses instead, so the two
  // cannot disagree by construction.
  const bumpDay = useCallback(() => {
    const days = liveDays + 1
    setLiveDays(days)
    const next = streakCurrency(jobStreaks, days)
    setLiveStreaks(next)
    return next
  }, [liveDays, jobStreaks])

  // THE MISSION: the next sticker on each objective, read off the book the
  // screen already holds. The friend row takes the live full days so it moves
  // with the day. See lib/kid/mission.ts.
  // The token goes in so each row knows where the work is actually done, and
  // so a row with nowhere to send them stays a plain row (lib/kid/mission.ts).
  // What this child has asked for and not heard back on: their job ideas, and
  // a live screen time ask. Counted the way the cap counts them (a head count
  // from the server, never just the window this page happened to load), so a
  // child with five old ideas sees five.
  const waitingOnGrownUp = Math.max(asks.filter(a => a.status === 'pending').length, asksPendingTotal)
    + (screenAsk?.status === 'pending' ? 1 : 0)

  const mission = useMemo(() => buildMission(stickers, { fullDays: liveStreaks, token }), [stickers, liveStreaks, token])

  // THE STREAK SCREEN IS A WEEKLY REMINDER, NOT A DAILY ONE.
  //
  // Justin, 8 August 2026: "only ever once for both, as would be annoying if
  // every time they go in ... then the streaks achieved come up once per week so
  // reminds them once per week what they have achieved, as we show streaks in
  // other places."
  //
  // It fired on every completed day, which for a child doing their five a day
  // is every single day: the same flame, the same week dots and the same
  // sentence, over a number already on their home screen. That is how a
  // celebration becomes a dialog you learn to dismiss without reading.
  //
  // The star week is the unit rather than a rolling seven days, because it is
  // the Monday to Monday London week their earned minutes already reset on. And
  // it is remembered on the child, not in localStorage, which is what it used
  // before and which meant once per DEVICE, twice for a child with a tablet and
  // a phone, and never again once an in app browser cleared its storage.
  const [weekSeen, setWeekSeen] = useState<string | null>(streakWeekSeen)
  const streakDueThisWeek = starWeek !== '' && weekSeen !== starWeek

  const markStreakWeekSeen = useCallback(() => {
    if (starWeek === '') return
    setWeekSeen(starWeek)
    try {
      fetch('/api/kid/streak-week', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      }).catch(() => {})
    } catch { /* best effort, the local note holds for this visit */ }
  }, [starWeek, token])

  // The Friend arrival does NOT ride on the streak screen closing any more.
  //
  // It used to, and once the streak screen started skipping most days that
  // would have taken the rarest moment in the whole app down with it: a child
  // earns a Planet Friend about five times in a childhood, and it cannot depend
  // on a weekly reminder happening to be due the same day.
  const openArrivalIfEarned = useCallback((streaks: number) => {
    if (!isFriendMoment(streaks)) return
    const f = characterForStage(friendsFromStreaks(streaks))
    // Once ever, and the server is what says so. A Friend already celebrated on
    // a tablet must not arrive again on a phone, and the localStorage note
    // below cannot know about the tablet.
    if (f && !celebratedStickers.includes(`friend-${f.key}`)) setArrival(f)
  }, [celebratedStickers])

  // Mark the Friend seen as soon as the takeover opens, not when it is
  // dismissed. A child who closes the tab mid flight has still had the moment,
  // and sitting through the same rocket twice for a Friend they already have is
  // worse than missing the end of it once.
  //
  // Two records, because neither is enough alone. The server call is the real
  // one and it is what the book reads, but on the LIVE path the earned_stickers
  // row does not exist yet: it is written by the reconcile on the next read, so
  // there is nothing to mark and the arrival would replay tomorrow. The local
  // note covers that gap on this device. Both are best effort and idempotent.
  const markArrivalSeen = useCallback((friend: StageCharacter) => {
    try { localStorage.setItem(`gc_friend_home_${friend.key}`, '1') } catch { /* private mode */ }
    try {
      fetch('/api/kid/stickers/seen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, keys: [`friend-${friend.key}`] }),
      }).catch(() => {})
    } catch { /* best effort */ }
  }, [token])

  const arrivalSeen = useRef<string | null>(null)
  useEffect(() => {
    if (!arrival || arrivalSeen.current === arrival.key) return
    // Already had this one on this device, so do not make them watch it again.
    let had = false
    try { had = localStorage.getItem(`gc_friend_home_${arrival.key}`) === '1' } catch { had = false }
    if (had) { setArrival(null); return }
    arrivalSeen.current = arrival.key
    markArrivalSeen(arrival)
  }, [arrival, markArrivalSeen])
  // The child's own record and anything earned while they were away. Both come
  // from /api/kid/celebrations, which is also what writes the milestone rows.
  const [winRecord, setWinRecord] = useState<WinRecord | null>(null)
  const [pendingWins, setPendingWins] = useState<Win[]>([])
  // The squad welcome: DiGi and the Planet Friends introduced one at a time.
  // Once a week, not every open. Six cards is nearly half a minute of splash
  // standing between a child and their jobs, and however lovely it is, the
  // third time in a day it is just in the way. The first meeting is a gentle
  // tap through; the weekly replay auto plays like a short splash, and
  // squadIntroSeen still marks the first open so the component knows which.
  // Jobs added since this child last opened their app.
  //
  // Worked out ONCE on mount and held in state, then the clock is stamped
  // immediately. That order matters: stamping first would clear the answer
  // before it was rendered, and holding without stamping would show the same
  // "new" badge for ever. Same latch as the setup bar, and the same lesson as
  // the squad intro that looped, which is that a stored decision needs a writer
  // for both answers.
  //
  // localStorage rather than the database on purpose: "new since YOU last
  // looked" is a fact about this device, and it is the child's own phone.
  // First ever open records the clock and shows nothing, because everything is
  // new on day one and a banner saying seven new jobs is just the list again.
  const [newQuestCount, setNewQuestCount] = useState(0)
  useEffect(() => {
    const KEY = 'gc_kid_jobs_seen_at'
    try {
      const seen = localStorage.getItem(KEY)
      const newest = quests.reduce((max, q) => {
        const t = q.created_at ? Date.parse(q.created_at) : 0
        return Number.isFinite(t) && t > max ? t : max
      }, 0)
      if (seen !== null) {
        const since = Number(seen) || 0
        setNewQuestCount(quests.filter(q => {
          const t = q.created_at ? Date.parse(q.created_at) : 0
          return Number.isFinite(t) && t > since
        }).length)
      }
      if (newest > 0) localStorage.setItem(KEY, String(newest))
      else if (seen === null) localStorage.setItem(KEY, String(Date.now()))
    } catch { /* private mode, no badge rather than a wrong one */ }
  }, [])

  const [showIntro, setShowIntro] = useState(false)
  useEffect(() => { if (squadIntroDue()) setShowIntro(true) }, [])

  // What grew while they were away, and their own record.
  //
  // Justin: "when streaks are achieved... are real celebrations and can pop up
  // then on next login so you can see the family growing."
  //
  // This replaces three localStorage keys (gc_kid_friends_earned,
  // gc_kid_bank_mile, gc_kid_streak_seen). Every one of them celebrated a win
  // once per BROWSER: twice for a child with a tablet and a phone, never again
  // on a cleared one, and never at all on a new phone. The server now holds it
  // (migration 155), which is the same thing migration 109 already does for
  // stickers, so the moment is once per CHILD and the record survives it.
  //
  // Fails soft in every direction: an error, an empty queue or a missing table
  // simply means no pop, exactly as if nothing had been earned.
  useEffect(() => {
    let live = true
    fetch(`/api/kid/celebrations?token=${encodeURIComponent(token)}`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (!live || !d) return
        if (d.record) setWinRecord(d.record as WinRecord)
        if (Array.isArray(d.pending) && d.pending.length > 0) setPendingWins(d.pending as Win[])
      })
      .catch(() => { /* no pop, no record card. Nothing else changes. */ })
    return () => { live = false }
  }, [token])
  const theme = resolveTheme(chosenAccent)
  function saveMine(next: { buddy?: string; accent?: string }) {
    if (next.buddy) setChosenBuddy(next.buddy)
    if (next.accent) setChosenAccent(next.accent)
    playKidSound('tap')
    fetch('/api/kid/buddy', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, ...next }),
    }).catch(() => { /* best effort, their choice still shows */ })
  }

  // Cash in the saved-for reward once the bank truly holds enough. Two taps so
  // it is never accidental: the first arms it, the second spends the stars.
  async function redeemGoal() {
    if (!goal || goalBusy || goalRedeemed) return
    setGoalBusy(true)
    try {
      const res = await fetch('/api/quests/goal/redeem', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setGoalRedeemed(true)
        setGoalConfirm(false)
        playKidSound('done')
        setHappyNews({ character: 'orbit', headline: 'You earned it! 🎉', sub: `Your grown up knows. Time to enjoy ${goal.title}!` })
        router.refresh()
      } else {
        setToast(data.error === 'not enough stars' ? 'Not quite enough stars yet.' : 'Could not redeem, try again.')
        setTimeout(() => setToast(null), 3000)
      }
    } catch { setToast('Could not redeem, try again.'); setTimeout(() => setToast(null), 3000) }
    setGoalBusy(false)
  }

  useEffect(() => {
    // Show the welcome once, ever. We mark it seen the moment it shows, not only
    // when they tap the button, so it never greets them again on a later login
    // even if they just scrolled past it the first time.
    if (localStorage.getItem('gc_kid_welcome') !== '1') {
      setShowWelcome(true)
      localStorage.setItem('gc_kid_welcome', '1')
    }
    // Drop the pre welcome hold (set by the inline script on the page) in
    // the same breath the welcome decision is made, so the cover never
    // outlives the greeting it exists to protect.
    document.documentElement.removeAttribute('data-gc-hold')
    setSoundOn(soundEnabled())
  }, [])

  function dismissWelcome() {
    localStorage.setItem('gc_kid_welcome', '1')
    setShowWelcome(false)
  }

  useEffect(() => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      // Reminders already work somewhere for this child, the server said so.
      // Justin, 12 August 2026: "still prompting on childs phone to set up
      // notification even though i have set that up." That was this exact
      // path: a link opened from a text lands in plain Safari, which shares
      // nothing with the installed app that already buzzes, so it asked
      // again. The quiet confirmation is truthful either way.
      if (hasReminders) { setRemindState('on'); return }
      // iPhone in plain Safari: Apple only allows reminders once the page
      // lives on the Home Screen, so show the how to instead of nothing.
      const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent)
      const standalone = window.matchMedia('(display-mode: standalone)').matches
        || (navigator as unknown as { standalone?: boolean }).standalone === true
      if (isIos && !standalone && !remindersSnoozed()) setRemindState('ios')
      return
    }
    if (localStorage.getItem('gc_kid_reminders') === '1' || Notification.permission === 'granted') {
      // Turned on here once but the permission is gone: only re offer when no
      // other device is covering the child, the same rule as below.
      setRemindState(Notification.permission === 'granted' || hasReminders ? 'on' : 'offer')
      return
    }
    // A browser that could subscribe but has not: if this child's reminders
    // already run on another device or install, say so instead of asking again.
    if (hasReminders) { setRemindState('on'); return }
    // A recent Not now keeps us quiet for three days. Checked here rather than
    // inside the prompt so the offer never flashes up and vanish on load.
    if (Notification.permission !== 'denied' && !remindersSnoozed()) setRemindState('offer')
  }, [])

  // The child pitches their own quest: clean my room, wash the car. It
  // lands with the grown up as an ask, one tap turns it into the real
  // thing with stars attached.
  async function submitAsk(title: string, emoji: string) {
    const clean = title.replace(/\s+/g, ' ').trim().slice(0, 60)
    if (clean.length < 3 || askBusy) return
    if (asks.filter(a => a.status === 'pending').length >= 5) {
      setToast('Lots of ideas already waiting! Ask again once your grown up answers.')
      setTimeout(() => setToast(null), 3500)
      return
    }
    setAskBusy(true)
    const localId = `local-${Date.now()}`
    setAsks(prev => [{ id: localId, title: clean, emoji, status: 'pending' }, ...prev])
    setToast('Job idea sent to your grown up! ⭐')
    setTimeout(() => setToast(null), 3500)
    try {
      const res = await fetch('/api/quests/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, title: clean, emoji }),
      })
      // The optimistic row is a promise to the child that it landed, so a
      // refusal has to take it back. Without this the daily cap would be the
      // worst kind of bug: the child is told it was sent, sees it in the list,
      // and it is simply not there tomorrow.
      if (!res.ok) {
        setAsks(prev => prev.filter(a => a.id !== localId))
        const d = await res.json().catch(() => null)
        setToast(d?.reason === 'daily_limit'
          ? 'That is plenty of ideas for today. Have another think tomorrow!'
          : 'That one did not send. Try again in a minute.')
        setTimeout(() => setToast(null), 3500)
      }
    } catch {
      // Offline or a dropped connection. Same rule: do not leave a row the
      // child believes in when nothing was saved.
      setAsks(prev => prev.filter(a => a.id !== localId))
      setToast('That one did not send. Try again in a minute.')
      setTimeout(() => setToast(null), 3500)
    }
    setAskBusy(false)
  }

  async function askForMore() {
    setAskedMore(true)
    setToast('Asked! Your grown up just got a ping ⭐')
    setTimeout(() => setToast(null), 3500)
    try {
      await fetch('/api/quests/more', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
    } catch { /* best effort */ }
  }

  function openLesson(lesson: KidLesson) {
    setActiveLesson(lesson)
    setLessonCard(0)
    setQIndex(0)
    setQAnswers([])
    setQPicked(null)
  }

  async function finishLesson(lesson: KidLesson, answers: number[]) {
    const correct = lesson.questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0)
    const perfect = correct === lesson.questions.length
    const stars = lesson.stars + (perfect ? lesson.bonusStars : 0)
    const wasReplay = doneLessons.has(lesson.key)
    const wasPerfect = lessonScore[lesson.key] === 'perfect'
    setDoneLessons(prev => new Set(prev).add(lesson.key))
    // Remember how it went so the tab can invite a retry, or stop once aced.
    setLessonScore(prev => {
      const next = { ...prev, [lesson.key]: (perfect ? 'perfect' : 'tryagain') as 'perfect' | 'tryagain' }
      try { localStorage.setItem('gc_kid_lesson_score', JSON.stringify(next)) } catch { /* still holds this session */ }
      return next
    })
    setActiveLesson(null)
    const improved = perfect && wasReplay && !wasPerfect
    setToast(improved
      ? `💯 You did it! 100% this time. The bonus star is on its way ⭐`
      : perfect
      ? `💯 Perfect! ${stars} stars sent, bonus TV time included ⭐`
      : wasReplay
      ? `Good try! ${correct} of ${lesson.questions.length}. I reckon you can get them all, have another go any time ⭐`
      : `Lesson done! ⭐ ${stars} stars sent to your grown up.`)
    setTimeout(() => setToast(null), 3500)
    // A first pass always sends. A replay only needs the server when it newly
    // reaches 100% (to claim the one time bonus); a non improving replay is
    // just practice and sends nothing, so nothing can be farmed.
    if (!wasReplay || (perfect && !wasPerfect)) {
      try {
        await fetch('/api/quests/lesson-complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, lesson_key: lesson.key, answers }),
        })
      } catch { /* best effort, the next load reconciles */ }
    }
  }

  // A quest game finished. Record the stars server side (fixed, from the
  // registry, never trusted here) while the celebration stays on screen.
  async function recordGame(game: QuestGame) {
    if (doneGames.has(game.key)) return
    setDoneGames(prev => new Set(prev).add(game.key))
    setToast(`${game.stars} stars sent to your grown up! ⭐`)
    setTimeout(() => setToast(null), 3500)
    try {
      await fetch('/api/quests/lesson-complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, game_key: game.key }),
      })
    } catch { /* best effort, the next load reconciles */ }
  }

  // TURNING REMINDERS ON, THE WAY THE PARENT APP ALREADY DID IT.
  //
  // Justin, 15 September 2026: "it says when instructions to add to home
  // screen to then click quest and it will ask for notifications but it is
  // not working."
  //
  // It was not. This function used to await the service worker registration
  // and then serviceWorker.ready BEFORE calling Notification.requestPermission,
  // and those two awaits spend the tap: iOS only opens the permission sheet
  // while the page still holds the user activation from the press. So the
  // sheet never appeared. Then the bare `catch { setRemindState('hidden') }`
  // around it took the card off the screen, so the child tapped Yes please,
  // saw nothing happen, and lost the button as well.
  //
  // lib/push/enable.ts now owns the order, shared with the parent's card, and
  // a failure comes back as a sentence the child can read instead of silence.
  // ── ALERTS THAT SAY ON BUT ARE NOT (Justin, 6 December 2026) ─────────────
  // "Ok to Olga's jobs did not alert on her android phone." No child in the
  // family had a phone the server could buzz. Two holes:
  //
  //   A phone that said yes once keeps its permission, but its row can go
  //   (the push service retires an address, a clean up removes it). The home
  //   then read the permission, called it on, and never signed up again. So:
  //   permission granted and the server knows no phone for this child means
  //   sign up again now, quietly. No tap is needed once permission is held.
  //
  //   A child who has never said yes was only offered alerts after a finished
  //   day, with a three day snooze. So there is also one quiet row at the foot
  //   of the home that is always there until alerts are on.
  const [alertsOff, setAlertsOff] = useState(false)
  useEffect(() => {
    if (hasReminders) return
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return
    if (Notification.permission === 'granted') { void enableReminders(); return }
    setAlertsOff(true)
    // enableReminders is recreated every render; this runs once on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasReminders])

  async function enableReminders() {
    setRemindError(null)
    const result = await enablePush(
      sub => fetch('/api/quests/push-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // deviceId so this phone keeps ONE row instead of gaining another every
        // time the push service rotates its endpoint. Teo had five, and four of
        // them still delivered, which is why every reminder arrived four times.
        // See migration 166.
        body: JSON.stringify({ token, subscription: sub, deviceId: getDeviceId() }),
      }),
      endpoint => fetch('/api/quests/push-subscribe', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, endpoint }),
      }),
    )
    if (result.ok) {
      localStorage.setItem('gc_kid_reminders', '1')
      setRemindState('on')
      setAlertsOff(false)
      return
    }
    // An iPhone that has not been installed yet is not a failure, it is the
    // step before. Send them to the how to rather than to an apology.
    if (result.reason === 'ios-needs-install') { setRemindState('ios'); return }
    setRemindError(result.message)
  }

  // Ticking a job moved to the jobs page (KidJobsScreen) with the list
  // itself. This screen keeps only the read side of ticks: the five a day's
  // jobs step and the ask banner still need to know what is done.

  // Watch for the grown up's yes landing while the child has the page open, so
  // a Waiting quest flips to Done live and a squad friend springs up to say so,
  // no refresh needed. Polls gently, and the moment the tab comes back.
  // ── SINCE YOU LAST LOOKED (13 October 2026) ─────────────────────────────
  // The yeses that landed while the child was away, worked out once on
  // arrival against the later of the link's last activity and this device's
  // own mark. Once, not on every refresh: a yes celebrated live below marks
  // the device seen, and must not come back as a card a second later.
  // See lib/kid/grown-up-link.ts.
  const grownUp = grownUpWord(grownUpLabel)
  const [sinceShown, setSinceShown] = useState<SinceItem[]>([])
  useEffect(() => {
    let local: string | null = null
    try { local = localStorage.getItem(SINCE_SEEN_KEY) } catch { /* private window: the server mark alone */ }
    setSinceShown(sinceYouLooked(sinceItems, laterOf(lastSeenAt, local), Date.now()))
    // Once on arrival, by design (above).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const markSinceSeen = useCallback(() => {
    try { localStorage.setItem(SINCE_SEEN_KEY, new Date().toISOString()) } catch { /* fine, the card is local news */ }
  }, [])
  const dismissSince = useCallback(() => {
    markSinceSeen()
    setSinceShown([])
    playKidSound('star')
  }, [markSinceSeen])

  const seenApprovedRef = useRef<Set<string>>(new Set(todayTicks.filter(t => t.status === 'approved').map(t => t.quest_id)))
  useEffect(() => {
    let live = true
    const poll = async () => {
      try {
        const res = await fetch(`/api/quests/tick?token=${token}`)
        if (!res.ok || !live) return
        const d = await res.json()
        const fresh = d.ticks as Record<string, string> | undefined
        if (!fresh) return
        // A pending quest that has just turned approved: celebrate it once.
        const justApproved = Object.keys(fresh).find(qid => fresh[qid] === 'approved' && !seenApprovedRef.current.has(qid))
        if (justApproved) {
          Object.keys(fresh).forEach(qid => { if (fresh[qid] === 'approved') seenApprovedRef.current.add(qid) })
          const q = quests.find(x => x.id === justApproved) as (Quest & { is_family_job?: boolean }) | undefined
          // Priced at THIS child's rate, the same one the push and the timer
          // use, and a family job is thanked, never priced (approve/route.ts
          // keeps the same rule). The flat STAR_MINUTES here promised minutes
          // the timer would not give a child on a different rate.
          if (q) setHappyNews({
            character: 'digi',
            headline: `${grownUp} said yes! ⭐`,
            sub: q.is_family_job
              ? `${q.title} is done. Thank you for doing your bit for the family!`
              : `${q.title} is done. That is ${q.stars * (bank?.starMinutes ?? STAR_MINUTES)} minutes of screen time earned. Superstar!`,
          })
          playKidSound('star')
          // Seen live, so it is not news on the next open.
          markSinceSeen()
          // The stars just landed in the bank, and the bank on this screen is
          // a server prop, so fetch it again the way the ask's yes does.
          router.refresh()
        }
        setTicks(fresh)
      } catch { /* offline, the next poll tries again */ }
      // The ask's fate and the grown up's nudges ride the same poll, so the
      // yes lands live without a refresh and no second timer is invented.
      try {
        const res = await fetch(`/api/quests/time/status?token=${token}`)
        if (!res.ok || !live) return
        const d = await res.json() as {
          ask?: { id: string; device: string; minutes: number; status: string } | null
          session?: ActiveSession | null
          nudges?: KidNudge[]
        }
        setLiveSession(d.session ?? null)
        setKidNudges(d.nudges ?? [])
        const a = d.ask
        if (!a || a.status === 'started' || (a.status === 'declined' && a.id === dismissedAskRef.current)) {
          setScreenAsk(null)
        } else {
          setScreenAsk(prev => {
            if (a.status === 'approved' && prev?.status === 'pending') {
              playKidSound('star')
              // The yes took the stars (since 2 September 2026), and the bank
              // number on this screen is a server prop, so fetch it again: the
              // stars the child sees should be the stars they have.
              router.refresh()
            }
            return { id: a.id, device: a.device, minutes: a.minutes, status: a.status as KidAskState['status'] }
          })
        }
      } catch { /* offline, the next poll tries again */ }
    }
    const id = setInterval(() => { if (!document.hidden) poll() }, 12000)
    const onVis = () => { if (!document.hidden) poll() }
    document.addEventListener('visibilitychange', onVis)
    return () => { live = false; clearInterval(id); document.removeEventListener('visibilitychange', onVis) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // Tells every subpage's My quests link that home is genuinely behind it in
  // this tab, so the link can go back through history (instant, from the
  // router cache) instead of rebuilding this whole screen. See KidBackLink.
  useEffect(() => {
    try { sessionStorage.setItem(KID_HOME_SEEN_KEY, '1') } catch { /* private mode, the link falls back to a normal navigation */ }
  }, [])

  // A job counts as ticked when it is waiting or approved, never when a grown
  // up said "not done yet". The old truthy check counted a rejected tick as
  // done, so the home could call the day's jobs finished while one was
  // waiting for another go (audit, 13 October 2026; the list's own fix is
  // in KidTodayList).
  const isTicked = (id: string) => ticks[id] === 'pending' || ticks[id] === 'approved'
  // Ticking a job from the day itself (Justin, 6 December 2026). The same
  // call the jobs page makes: a tick waits for the grown up's yes, a waiting
  // tick can be taken back, a yes is final.
  async function tickJobHere(id: string) {
    const current = ticks[id]
    if (current === 'approved') return
    const untick = current === 'pending'
    setTicks(prev => {
      const next = { ...prev }
      if (untick) delete next[id]
      else next[id] = 'pending'
      return next
    })
    if (!untick) {
      playKidSound('star')
      setToast(`Sent to ${grownUp}! Your minutes land when they say yes.`)
      setTimeout(() => setToast(null), 3000)
    }
    try {
      await fetch('/api/quests/tick', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, quest_id: id, untick }),
      })
    } catch { /* the optimistic state stands, the next poll reconciles */ }
  }
  const doneCount = quests.filter(q => isTicked(q.id)).length
  // An empty board counts as done. This demanded at least one quest, so a day
  // with no jobs could never finish: the jobs step in the five a day waits on
  // this flag, and it held the whole day hostage (no fifth tick, no streak,
  // no celebration) on exactly the days a child had done nothing wrong. The
  // board's own empty state still says the board is empty; this flag is about
  // whether anything is left to DO, and on a no jobs day nothing is.
  const allDone = doneCount === quests.length

  // WHERE A TAB TAKES YOU.
  //
  // Justin: "when you click quests from this button it does not take you to
  // quests."
  //
  // He is right, and the reason is a layout decision nobody had followed
  // through. The tab row is sticky and setting the tab only swapped what is
  // BELOW it, so a child tapping Quests halfway down the page stayed halfway
  // down the page. Two of the three tabs were already scrolled into view when
  // something else selected them, from the five a day row and the shortcut
  // tiles, so the buttons themselves were the only way in that did nothing.
  //
  // And Quests does not go to the tab row anyway. The jobs live in the ONE
  // Today list ABOVE the tabs, and the Quests tab holds what sits around them,
  // so scrolling to the tab row would land a child on the balance gauge with
  // their jobs off the top of the screen. Which is exactly what the screenshot
  // shows. Quests goes to the jobs; the other two go to the tabs.
  const goToTab = useCallback((key: 'quests' | 'lessons' | 'print') => {
    // Quests goes to the five a day, which is the day itself now the separate
    // Today list has folded into the jobs page.
    const id = key === 'quests' ? 'kid-five' : 'kid-tab-content'
    // Next frame, so the tab's content has rendered and the anchor is where it
    // will actually be rather than where it was a moment ago.
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  // A print just landed one of today's five.
  //
  // Justin, 2 September 2026, from the star chart's print page: "it should
  // update the 1 of 5 jobs on child app and go back to the 5 a day marked as
  // completed and onto next." So: whatever sheet was open closes, the day
  // comes back on screen, and the card (already ticked by the event the tick
  // raised) leads with the next step. Only on a tick that landed: a second
  // print on a day already ticked, or a day with no printable in it, leaves
  // the child where they were.
  const afterPrintableTicked = useCallback(() => {
    setPrintOverlay(null)
    setActiveLesson(null)
    setTab('quests')
    goToTab('quests')
  }, [goToTab])

  // The child's band, from their stage. Derived once because two places want it
  // now: the quiz below, and the reading row, which states its own number of
  // minutes and gets that number from the band.
  const ageBand = (['4-7', '8-10', '11-13', '13-15', '16+'] as const)[Math.min(4, Math.max(0, stageId - 1))]

  // The jobs on today's board that ARE moving about, so the five a day's Move
  // row can point at them instead of asking for a second tick of the same hour
  // outside. Null when there are none, which keeps Move a plain self tick for a
  // child whose board has nothing physical on it today.
  const moveQuests = quests.filter(q => isMoveJob(q.title))
  const moveJobs = moveQuests.length > 0
    ? { total: moveQuests.length, done: moveQuests.every(q => isTicked(q.id)) }
    : null
  // The five a day streak takeover, shown once when the fifth step lands.
  // The finished day, held for the Day done screen. Every completed day gets
  // it (Justin, 2 September 2026: "when 5 in a row done it does a
  // celebration"); the Monday to Sunday strip inside it is the weekly extra.
  const [dayDone, setDayDone] = useState<DayDoneInput | null>(null)
  // The Planet Friends' moonwalk, after the day screen, every time the five
  // land (Justin, 13 October 2026). On a day a Friend is earned the parade IS
  // the journey, so the Friend's arrival that follows skips the rocket flight.
  const [paradeOpen, setParadeOpen] = useState(false)
  const [arrivalSkipFlight, setArrivalSkipFlight] = useState(false)
  const pendingStars = quests.filter(q => ticks[q.id] === 'pending').reduce((s, q) => s + q.stars, 0)
  // The bank is what is really there to spend: earned ever, minus the
  // screen time already used. Falls back to the week count until the
  // family has run migration 047.
  // bank.balance is the SPENDABLE weekly figure now (lib/quests/bank.ts), so this
  // line is correct without change. Worth knowing it was the load bearing one:
  // while balance meant lifetime, this screen promised Yusuf "1,710 minutes ready
  // to use" while the server refused every spend against the week, which is worse
  // than the old number because the child is told they have it and then blocked.
  const bankBalance = bank ? bank.balance : weekStars

  // Nothing else pops on open. The daily hello and the wisdom pop used to spring
  // a character up every single login, which read as flicker and clutter. What
  // to do is already right there on the screen, so the home stays calm and only
  // a real, rare win ever stops it, which is now KidWinPop's job above.
  //
  // The bank milestone and the day run that used to live here have not gone
  // away: they are two of the three ladders in lib/kid/milestones, written down
  // as rows instead of browser keys, so the same wins now also reach the record
  // card and the grown up.

  // ── My lessons sub-tabs and the "something new" dots ──
  // Only grown up sent content counts as new (adventures, star lessons, and
  // unlocked printables); the games and mini lesson libraries are always
  // there, so they never flag as new.
  //
  // 13 October 2026: the red badges said 9+ on Teo's phone every day. "New"
  // meant "never opened on this device", so the whole watch together library
  // and every printable for his stage counted, a fresh phone showed 9+ again,
  // and a child who finished their day was moved off the home onto a tab that
  // had nothing new in it. A red number now means one thing: something your
  // grown up SENT you that you have not done yet. A star lesson still waiting,
  // or the printable they picked for you. The library is always there and
  // never shouts.
  const watchIds = adventures.map(a => `adv:${a.code}`)
  const learnIds = missions.filter(m => m.status === 'sent').map(m => `mis:${m.id}`)
  // Printables have their own top level tab, so their new count feeds that
  // tab's badge. Only the sheet a grown up assigned counts.
  const printIds = assignedPrintable && !assignedSent ? [`prn:${assignedPrintable.key}`] : []
  const newWatch = 0
  const newLearn = learnIds.filter(id => !seenLessons.has(id)).length
  const newPrint = printIds.filter(id => !seenLessons.has(id)).length
  const totalNewLessons = newWatch + newLearn

  // WHERE THE APP PUTS A CHILD WHO COMES BACK LATER THE SAME DAY.
  //
  // Justin: "I've gone back into the child's app after 5 jobs are done and it
  // arrives mid screen. Can this go to the next relevant section if they go in
  // another time the same day?"
  //
  // Mid screen was the browser being helpful: it restores the scroll position
  // from last time, which is right for an article and wrong for a board whose
  // whole job is to say what to do next. A child reopening after tea got put
  // back exactly where they left off in the morning, staring at the middle of a
  // card about something they have already done.
  //
  // So the landing is chosen rather than remembered:
  //
  //   jobs still to do          the Today list, because that IS the next thing
  //   all done, new lessons     the Lessons tab, opened
  //   all done, new printables  the Printables tab, opened
  //   nothing outstanding       the top, which is the celebration and the
  //                             balance, and is the honest answer to a child
  //                             who has finished: there is nothing you must do
  //
  // Once per mount only, and a deep link always wins, because a child who
  // followed a link to the games was told where they were going.
  const landedRef = useRef(false)
  useEffect(() => {
    if (landedRef.current) return
    // Waits on seenHydrated, not on the quests, which are a server prop and so
    // are correct on the very first paint. What is NOT correct on first paint
    // is what this child has already seen, which lives in localStorage.
    if (!seenHydrated) return
    landedRef.current = true

    // A deep link named the destination; that effect already handled it.
    try {
      const deep = new URLSearchParams(window.location.search).get('tab')
      if (deep === 'games' || deep === 'print' || deep === 'five') return
    } catch { /* fine */ }

    // Stop the browser putting them back where they were, which would otherwise
    // land after this and undo it.
    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual' } catch { /* fine */ }

    const settle = () => {
      // The day, not the jobs. allDone is the jobs flag, and a child with four
      // of five left was being dropped onto Lessons on open (14 September 2026).
      if (!allDone || !todayTab.complete) { document.getElementById('kid-five')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return }
      if (totalNewLessons > 0) { setTab('lessons'); goToTab('lessons'); return }
      if (newPrint > 0) { setTab('print'); goToTab('print'); return }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    // Two frames, so the restored scroll has already happened and the list has
    // laid out. Racing it means landing on an anchor that then moves.
    requestAnimationFrame(() => requestAnimationFrame(settle))
    // todayTab.complete is read once on settle and deliberately not a
    // dependency: the effect is the open of the page, not every tick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seenHydrated, allDone, totalNewLessons, newPrint, goToTab])

  const hasWatch = adventures.length > 0
  const hasLearn = missions.length > 0 || stageLessons.length > 0
  const hasGames = stageGames.length > 0
  const LESSON_TABS = [
    { key: 'watch' as const, label: 'Watch', icon: '📺', has: hasWatch, dot: newWatch },
    { key: 'learn' as const, label: 'Learn', icon: '🧠', has: hasLearn, dot: newLearn },
    { key: 'games' as const, label: 'Games', icon: '🎮', has: hasGames, dot: 0 },
  ]
  const availableLessonTabs = LESSON_TABS.filter(t => t.has)
  // Keep the sub-tab valid; if the current one has no content, fall to the
  // first that does (preferring one with something new to see).
  const activeLessonTab = availableLessonTabs.some(t => t.key === lessonTab)
    ? lessonTab
    : (availableLessonTabs.find(t => t.dot > 0)?.key ?? availableLessonTabs[0]?.key ?? 'watch')

  // Load what this child has already seen, once.
  //
  // seenHydrated exists because until this has run, seenLessons is empty and
  // EVERYTHING counts as new. The landing effect reads those counts to decide
  // where to put a child, so acting a frame early would send every one of them
  // to Lessons whether or not there was anything there.
  useEffect(() => {
    try {
      const raw = localStorage.getItem('gc_kid_seen_lessons')
      if (raw) setSeenLessons(new Set(JSON.parse(raw) as string[]))
    } catch { /* first visit, nothing seen */ }
    setSeenHydrated(true)
  }, [])

  function markLessonsSeen(ids: string[]) {
    if (ids.length === 0) return
    setSeenLessons(prev => {
      if (ids.every(i => prev.has(i))) return prev
      const next = new Set(prev)
      ids.forEach(i => next.add(i))
      try { localStorage.setItem('gc_kid_seen_lessons', JSON.stringify([...next])) } catch { /* private mode */ }
      return next
    })
  }

  // When the child looks at a tab, its items are seen, so the dot clears.
  useEffect(() => {
    if (tab === 'print') { markLessonsSeen(printIds); return }
    if (tab !== 'lessons') return
    if (activeLessonTab === 'watch') markLessonsSeen(watchIds)
    else if (activeLessonTab === 'learn') markLessonsSeen(learnIds)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, activeLessonTab])

  // First run: the age based contract comes before the board ever shows.
  // While the gate decides (one mount tick) the background holds the screen
  // so nothing flashes underneath.
  if (contractDone === null) {
    return <div style={{ minHeight: '100dvh', background: theme.bg }} />
  }
  if (!contractDone) {
    return <KidContract childName={childName} level={contractLevel} trust={trust} onAgree={agreeContract} />
  }

  return (
    <div className="gc-kid-page" style={{
      minHeight: '100dvh', background: theme.bg,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      // The bottom pad clears the fixed tab bar, which is portalled to body and
      // so takes no space in the flow. 77px is the bar at its real height plus
      // the home indicator inset; without this the last card on the longest
      // screen in the product sits underneath it and cannot be reached.
      padding: '22px 16px calc(96px + env(safe-area-inset-bottom, 0px))',
      fontFamily: 'var(--font-body)',
    }}>
      {/* THE ZOOM COMES OFF BODY WHILE THIS SCREEN IS MOUNTED.
          shared/tokens.css zooms body by 1.07. A FIXED element under a zoomed
          ancestor drifts up an iPhone as you scroll, which is what happened to
          the parent's bar twice in one morning (.bottom-tab-bar, globals.css).
          The child's bar is portalled to body, so unzooming body is enough to
          leave it with no zoomed ancestor at all; this page zooms itself
          instead, so everything here looks exactly as it did. */}
      <style>{`
        body { zoom: 1; }
        .gc-kid-page { zoom: 1.07; }
        [data-kid-tabs-fixed] .kid-tab-label { font-size: 0.78rem; }
      `}</style>
      {/* First open ever: meet the Planet Friend for this child's stage, then
          the whole family they can earn. Overlays the app until they tap through. */}
      {showIntro && <KidSquadIntro childName={childName} earnedFriends={earnedStages} completedStreaks={completedStreaks} onDone={() => {
        setShowIntro(false)
        // Justin, 9 August 2026: "it then takes you to halfway down scrolled
        // page, it should be the top." The intro is a fixed overlay, so the
        // page underneath keeps whatever scroll position it had, and on a
        // reopen that is wherever the child left off. Closing the intro is the
        // start of a visit, so it starts at the top. Instant, not smooth,
        // because html has scroll-behavior smooth and a child should not watch
        // the page fly upward after tapping Skip.
        try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }) }
        catch { window.scrollTo(0, 0) }
      }} />}

      {/* Their own buddy says hello when the app opens, the Duolingo front
          door, once per session on their own colour. */}
      <KidSplash
        buddyImg={BUDDY_MAP[chosenBuddy].img}
        buddyName={BUDDY_MAP[chosenBuddy].name}
        childName={childName}
        buddyIsStar={chosenBuddy === 'digi'}
        bg={theme.bg}
        ink={theme.ink}
      />
      {/* Quest game overlay: the child plays, the stars record on finish
          through the same approve loop, the celebration stays until Done. */}
      {activeGame && (
        <QuestGamePlayer
          game={activeGame}
          theme={theme}
          onComplete={() => recordGame(activeGame)}
          onClose={() => setActiveGame(null)}
        />
      )}
      <style>{`
        @keyframes kid-done-leave {
          0% { opacity: 1; transform: scale(1); }
          12% { transform: scale(1.03); }
          75% { opacity: 1; transform: scale(1) translateY(0); }
          100% { opacity: 0; transform: translateY(-10px) scale(0.96); }
        }
        @keyframes kid-pop {
          0% { transform: scale(1); }
          40% { transform: scale(1.25) rotate(-4deg); }
          100% { transform: scale(1); }
        }
        @keyframes kid-star-rise {
          0% { transform: translateY(0) scale(0.6); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateY(-46px) scale(1.25); opacity: 0; }
        }
      `}</style>

      {/* Happy news: a squad friend springs up with the good news */}
      <HappyNews item={happyNews} onClose={() => setHappyNews(null)} />

      {/* A sheet being printed, in place. Nothing to block, nowhere to strand.
          Keyed by the sheet, so one failed load never haunts the next open. */}
      <KidSheetOverlay key={printOverlay?.url ?? 'none'} sheet={printOverlay} onClose={() => setPrintOverlay(null)} onPrinted={() => { void tickPrintableStep(token).then(t => { if (t?.ticked) afterPrintableTicked() }) }} />

      {/* The sent it toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 'max(16px, env(safe-area-inset-top))', left: '16px', right: '16px', zIndex: 50,
          display: 'flex', justifyContent: 'center', pointerEvents: 'none',
        }}>
          <div style={{
            background: 'var(--terracotta)', color: 'var(--ink)',
            borderRadius: 'var(--radius-tile)', padding: '12px 18px', maxWidth: '420px',
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', textAlign: 'center',
            boxShadow: '0 6px 24px rgba(0,0,0,0.35)',
          }}>
            {toast}
          </div>
        </div>
      )}

      <div style={{ width: 'min(100%, 460px)' }}>
        {/* EACH TAB IS ITS OWN PAGE (13 October 2026). Justin, with Teo's
            phone: "can we simplify the app home page". Everything from here
            to the fold used to draw above EVERY tab, so a child who tapped
            Lessons or Printables met the whole home again before the thing
            they asked for. The home blocks now draw on Today only. The ask
            banner stays on every tab (a yes for screen time must never be
            hidden) and so does a running timer. */}
        {/* THE ONE BUTTON (7 December 2026): screen time is the first thing on
            Today, wired to the same bank, ask page and timer as the My time
            card below. See KidScreenTimeButton. */}
        {(onToday || !!liveSession) && (() => {
          const rate = bank?.starMinutes ?? STAR_MINUTES
          const next = quests.find(q => !ticks[q.id] && (q.stars || 0) > 0 && !(q as Quest & { is_family_job?: boolean }).is_family_job)
          return (
            <KidScreenTimeButton
              minutesReady={bankBalance * rate}
              live={!!liveSession}
              owedStars={giftStarsOwed}
              earnJob={next ? { title: next.title, minutes: (next.stars || 0) * rate } : null}
              grownUp={grownUp}
              jobsHref={`/k/${token}/jobs`}
              onUse={() => { playKidSound('tap'); if (liveSession) { setDeviceOpen(true); setTimeout(() => document.getElementById('my-timer')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 160) } else { window.location.assign(`/k/${token}/ask`) } }}
            />
          )
        })()}

        {onToday && (<>
        {/* First visit: how this works, in kid language */}
        {showWelcome && (
          <div style={{
            background: '#fff', borderRadius: 'var(--radius-card)', padding: '18px 20px', marginBottom: '16px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
          }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 10px' }}>
              Hi {childName}! This page is yours. 👋
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '14px' }}>
              {[
                'Do a job in real life, then tap it here. Your grown up gets told straight away.',
                'When they tap approve, your stars land and count toward your prize.',
                'Make it one tap from your Home Screen: in Safari tap Share (the square with the arrow), then Add to Home Screen.',
                'Tap the 🔔 button below so I can remind you about your jobs.',
              ].map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                    background: 'var(--terracotta)', color: 'var(--ink)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                  }}>{i + 1}</span>
                  <span style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.55 }}>{step}</span>
                </div>
              ))}
            </div>
            <button
              onClick={dismissWelcome}
              style={{
                width: '100%', padding: '12px', background: 'var(--terracotta)', color: 'var(--ink)',
                border: 'none', borderRadius: 'var(--radius-tile)', cursor: 'pointer',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
                boxShadow: '0 4px 0 var(--terracotta-dark)',
              }}
            >
              Got it, let me at my quests
            </button>
          </div>
        )}

        {/* THE DAY FIRST (13 October 2026). Justin chose "the five a day at
            the top": the greeting and the five are one card, the masthead the
            top half and the day the bottom, so a child opens the app and the
            thing to do is the first thing they see. The masthead's line under
            the name went: it repeated the count the day card shows. The school
            diary is one slim line further down (his 9 August order had it
            first; he moved it). */}
        {/* THE MASTHEAD. Justin, 14 September 2026, with Jonny's week page
            open: "the front page has the similar design as the calendar
            page, as looks great." So the greeting is the same masthead the
            week page opens with: the painted rainbow, the white sheet with
            the name over a sun disc, the child's own Friend on a plate, and
            the little sound switch in the corner. The line under the name is
            the day in one breath. Make it mine lives as its own tile below. */}
        {/* Every "go to the day" lands here, on the greeting, since the two are
            one card: landing on the five would cut the card in half. */}
        <div id="kid-five" style={{ scrollMarginTop: 96 }} />
        <div data-home-masthead style={{ width: '100%', maxWidth: 560 }}>
          <KidWeekMasthead
            joined
            kicker={greetHour === null ? 'Hello' : greetHour < 12 ? 'Good morning' : greetHour < 18 ? 'Good afternoon' : 'Good evening'}
            title={`Go ${childName}!`}
            friend={{ name: BUDDY_MAP[chosenBuddy].name, img: BUDDY_MAP[chosenBuddy].img }}
            corner={
              <button className="tap-target"
                onClick={() => { const next = !soundOn; setSoundOn(next); setSoundEnabled(next); if (next) playKidSound('tap') }}
                aria-label={soundOn ? 'Turn sounds off' : 'Turn sounds on'}
                style={{
                  width: 38, height: 38, borderRadius: '50%', background: '#fff', border: '2px solid var(--ink)',
                  boxShadow: '0 2px 0 var(--ink)', cursor: 'pointer', fontSize: 'var(--text-base)', lineHeight: 1, color: 'var(--ink)',
                }}
              >
                {soundOn ? '🔊' : '🔇'}
              </button>
            }
          />
        </div>

        <KidFiveADay
          token={token}
          childName={childName}
          theme={theme}
          jobsAllDone={allDone}
          jobsProgress={{ done: doneCount, total: quests.length }}
          jobsLeft={quests.filter(q => !isTicked(q.id)).map(q => q.title)}
          jobsStarsLeft={quests.filter(q => !isTicked(q.id) && !(q as Quest & { is_family_job?: boolean }).is_family_job).reduce((n, q) => n + (q.stars || 0), 0)}
          asksPending={Math.max(asks.filter(a => a.status === 'pending').length, asksPendingTotal)}
          newQuestCount={newQuestCount}
          readingMinutes={readingMinutesFor(ageBand)}
          moveJobs={moveJobs}
          initialState={fiveADayInitial}
          onOpenJobs={() => { window.location.assign(`/k/${token}/jobs`) }}
          jobs={quests.map(q => ({
            id: q.id, title: q.title, icon: jobIconFor(q.emoji, q.title),
            minutes: (q.stars || 0) * (bank?.starMinutes ?? STAR_MINUTES),
            family: !!(q as Quest & { is_family_job?: boolean }).is_family_job,
            state: ticks[q.id] === 'approved' ? 'approved' as const : ticks[q.id] === 'pending' ? 'pending' as const : 'todo' as const,
          }))}
          onTickJob={tickJobHere}
          onDayComplete={(n, day) => {
            playKidSound('done')
            const next = bumpDay()
            // The day's own screen, every day. The week strip rides on it
            // once a star week, and the Friend arrival follows it on the
            // days a Friend is earned (see the close handler below).
            if (streakDueThisWeek) markStreakWeekSeen()
            markTodayDone()
            setDayDone({ streak: n, completedDays: next, steps: day?.steps ?? [], sticker: !!day?.sticker })
          }}
          onStateChange={onTodayState}
          joined
          weekDone={week}
          weekFriend={{ name: BUDDY_MAP[chosenBuddy].name, img: BUDDY_MAP[chosenBuddy].img }}
          mission={mission}
        />

        </>)}

        {/* The fate of their screen time ask, right under the day (the
            greeting and the five are one card above) so it is never hunted for: asked, the yes with one big Start, a warm
            not right now, or the chores that come first. Nudges land here. */}
        <KidAskBanner
          ask={screenAsk}
          blockingJobs={[...new Set(quests.filter(q => q.blocks_screens && !isTicked(q.id)).map(q => q.title))]}
          outstandingJobs={[...new Set(quests.filter(q => !isTicked(q.id)).map(q => q.title))]}
          nudges={kidNudges}
          hasSession={Boolean(liveSession)}
          startBusy={askStartBusy}
          onStart={async () => {
            if (askStartBusy || !screenAsk?.id) return
            setAskStartBusy(true)
            try {
              const res = await fetch('/api/quests/time/start', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, requestId: screenAsk.id }),
              })
              const d = await res.json().catch(() => ({}))
              if (res.ok && d.session) {
                playKidSound('done')
                setScreenAsk(null)
                setLiveSession({
                  id: d.session.id, device: d.session.device, minutes: d.session.minutes,
                  stars: d.session.stars, endsAt: d.session.ends_at, startedAt: d.session.started_at,
                  treat: Boolean(d.session.treat),
                })
                setDeviceOpen(true)
                router.refresh()
                setTimeout(() => document.getElementById('my-timer')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250)
              } else {
                // Every refusal says which one it was. This used to name
                // "chores first" and shrug at the other eight, so a child whose
                // yes had already been spent was told to try again in a moment,
                // for ever. See lib/quests/start-errors.
                setToast(startErrorMessage(d.error, d.blocking))
                // A real reason is worth reading twice. The generic shrug got
                // three seconds because there was nothing in it.
                setTimeout(() => setToast(null), 5000)
                // The ask is gone or spent, so take the card down with it rather
                // than leaving a Start that will refuse again.
                if (d.error === 'ask not approved') { setScreenAsk(null); router.refresh() }
              }
            } catch {
              setToast(START_RETRY)
              setTimeout(() => setToast(null), 3000)
            }
            setAskStartBusy(false)
          }}
          onDismissDeclined={() => {
            if (screenAsk?.id) {
              dismissedAskRef.current = screenAsk.id
              try { localStorage.setItem('gc_kid_ask_dismissed', screenAsk.id) } catch { /* fine */ }
            }
            setScreenAsk(null)
            playKidSound('tap')
          }}
          onDismissNudge={id => {
            setKidNudges(ns => ns.filter(n => n.id !== id))
            playKidSound('tap')
            fetch('/api/kid/nudges', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token, ids: [id] }),
            }).catch(() => { /* it is gone locally either way */ })
          }}
        />


        {/* One clear balance card. The thing we celebrate is the healthy balance
            of jobs done against screen used, and the streak of jobs, not the
            screen time itself. Stars and minutes are here, but the hero line is
            the balance: a warm well done when it is healthy, a gentle Duolingo
            style nudge to do a job when screen has run ahead. Tap to open and
            actually use the time. */}
        {(onToday || !!liveSession) && (() => {
          // Healthy means "you still have time you earned", not "this week's
          // watching is under this week's earning".
          //
          // The old rule compared usedWeekMinutes against weekStars, and it
          // contradicted the number printed directly above it. Justin's screen
          // showed "16 stars, 80 minutes ready to use" and, one line below,
          // "Screen has run a little ahead, do a job to bring your balance
          // back". Both came from the same card.
          //
          // Two reasons it was wrong. The obvious one: a child spends from a
          // BANK, so earning on Monday and spending on Wednesday is using what
          // they earned, not running ahead. The comparison only makes sense if
          // earning and spending have to balance inside one window, which is
          // not what a bank is.
          //
          // The quieter one: the two sides were not even the same week.
          // weekStars is a rolling last seven days, computed on the page, while
          // bank.balance is the star week, Monday to Monday in London. So the
          // ratio could tip purely because the two windows disagreed.
          //
          // balance already has spending taken off it, so it answers the
          // question on its own: minutes left means fine, none left and screen
          // used means do a job. One number, no contradiction possible.
          const healthy = bankBalance > 0 || usedWeekMinutes === 0
          // ONE STREAK ON THE SCREEN (Justin, 13 October 2026, "one streak,
          // not four"). The flame bar at the top, counting full days to the
          // next Friend, is the streak. This card used to carry a second one
          // (a jobs streak from another prop) as a chip and in its message,
          // so a child saw 0 in one place and 3 in another. It talks balance.
          const balanceMsg = healthy
              ? 'Lovely balance. You have earned more than you have watched.'
              : 'Screen has run a little ahead. Do a job or make something to bring your balance back.'
          return (
          <KidRewardCard
            minutesReady={bankBalance * (bank?.starMinutes ?? STAR_MINUTES)}
            stars={bankBalance}
            pendingMinutes={pendingStars * (bank?.starMinutes ?? STAR_MINUTES)}
            earnedTodayMinutes={quests.filter(q => ticks[q.id] === 'approved' && !(q as Quest & { is_family_job?: boolean }).is_family_job).reduce((n, q) => n + (q.stars || 0), 0) * (bank?.starMinutes ?? STAR_MINUTES)}
            grownUp={grownUp}
            healthy={healthy}
            balanceMsg={balanceMsg}
            rule={TIMER_RULE}
            // What finishing the five adds, said as a reason, never a gate.
            dayLine={todayTab.total > 0 && !todayTab.complete ? `Finish your ${dayWord(todayTab.total)} and today counts as a full day ⭐` : null}
            unlocked={allDone && quests.length > 0 && bankBalance > 0}
            live={!!liveSession}
            open={deviceOpen}
            // The ask has its own page (14 September 2026). A live timer opens
            // in place instead, as Use my time always did.
            onUse={() => { playKidSound('tap'); if (liveSession) { setDeviceOpen(true); setTimeout(() => document.getElementById('my-timer')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 160) } else { window.location.assign(`/k/${token}/ask`) } }}
            onToggle={() => { setDeviceOpen(o => !o); setPickNow(false); playKidSound('tap') }}
          >
          {deviceOpen && (
            <div id="my-timer" style={{ padding: '0 18px 18px', scrollMarginTop: '72px' }}>
              {/* Driven by the live session, not the one the page happened to
                  load with. Keyed and seeded on a snapshot from page load, this
                  card could not see a block that started or ended anywhere
                  else: a grown up starting time from their side left it sitting
                  idle, and the rest of the screen went on believing a stopped
                  clock was still running. onSessionChange closes the other half
                  of that, telling the screen the instant a block starts or
                  stops rather than leaving it to the next poll. */}
              <DeviceTimeCard
                key={`${liveSession?.id ?? 'idle'}-${pickNow ? 'pick' : 'view'}`}
                startPicking={pickNow}
                askHref={`/k/${token}/ask`}
                token={token} balanceStars={bankBalance} initialSession={liveSession}
                holidayMinutes={holidayMinutes} holidaySpendable={holidaySpendable}
                coreMinutesLeft={coreMinutesLeft} protectedLine={protectedLine}
                starMinutes={bank?.starMinutes ?? STAR_MINUTES}
                usedWeekMinutes={usedWeekMinutes}
                onSessionChange={setLiveSession} liveSession={liveSession}
                familyDevices={familyDevices}
                outstandingJobs={[...new Set(quests.filter(q => !isTicked(q.id)).map(q => q.title))]}
                outstandingMinutes={quests.filter(q => !isTicked(q.id)).reduce((n, q) => n + q.stars * STAR_MINUTES, 0)}
                usedTodayMinutes={usedTodayMinutes} recommendedMinutes={recommendedMinutes}
                ageBand={ageBand}
                dealLines={dealLines}
                deviceTrust={trust}
                onAsked={a => {
                  setScreenAsk({ id: a.id, device: a.device, minutes: a.minutes, status: 'pending' })
                  playKidSound('tap')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                // The offline ideas row's doorways: printables live on their own
                // tab and the learning games on the lessons Games sub tab, so a
                // tap switches there and scrolls the tabs into view. Games only
                // when this stage actually has some.
                onPrintables={() => {
                  setTab('print'); setActiveLesson(null); playKidSound('tap')
                  setTimeout(() => document.getElementById('kid-tab-content')?.scrollIntoView({ behavior: 'smooth' }), 120)
                }}
                onGames={hasGames ? () => {
                  setTab('lessons'); setLessonTab('games'); setActiveLesson(null); playKidSound('tap')
                  setTimeout(() => document.getElementById('kid-tab-content')?.scrollIntoView({ behavior: 'smooth' }), 120)
                } : undefined}
              />
              {weekChart.some(d => d.count > 0) && (
                <div style={{ marginTop: '12px' }}>
                  <KidWeekChart data={weekChart} weekStars={weekStars} friend={{ name: BUDDY_MAP[chosenBuddy].name, img: BUDDY_MAP[chosenBuddy].img }} />
                </div>
              )}
            </div>
          )}
          </KidRewardCard>
          )
        })()}

        {onToday && (<>
        {/* THE PARENT LINK (13 October 2026, lib/kid/grown-up-link.ts): what
            is waiting on a yes, and the yeses that landed while they were
            away. */}
        <KidWaitingLine
          titles={[
            ...quests.filter(q => ticks[q.id] === 'pending').map(q => q.title),
            ...asks.filter(a => a.status === 'pending').map(a => a.title),
          ]}
          grownUp={grownUp}
          href={`/k/${token}/jobs`}
        />
        {sinceShown.length > 0 && (
          <KidSinceLooked items={sinceShown} grownUp={grownUp} onDone={dismissSince} />
        )}

        </>)}

        {/* The one streak: full days to the next Friend. Under the time card
            since 6 December 2026, so the minutes a child earned and the way
            to ask for a screen sit straight under the day's jobs. */}
        {onToday && <StreakBar completedStreaks={completedStreaks} />}

        {onToday && (<>
        {/* The school diary, one slim line: what school needs today and
            tomorrow, and the door to the week. */}
        <KidSchoolBanner items={schoolToday} token={token} weekCount={schoolWeekCount} slim />

        {/* What a grown up sent, straight after the five a day. These two
            cards used to land above everything, poster on top of the day
            itself. Justin, 12 August 2026: "put your 5 a day above any
            printable here." The day comes first; what was sent is the next
            thing the child sees. The lesson stays above the printable because
            it is the newer thing and it expires in a child's head faster:
            homework is tonight. The framing on the lesson card is the whole
            feature in two lines. A child who reads "your grown up thought
            this would help" is being given something; a child who reads "you
            found this hard" is being told something. It is the same lesson
            either way. */}
        {tutorLesson && (
          <a
            href={`/k/${token}/tutor/${tutorLesson.id}`}
            onClick={() => playKidSound('tap')}
            style={{
              display: 'block', textDecoration: 'none', background: '#fff',
              border: '2px solid var(--retro-green)', borderRadius: 'var(--radius-card)',
              padding: '14px 16px', marginBottom: 16, boxShadow: '0 5px 0 var(--retro-green-dark, #2E7D5B)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 'var(--text-2xl)', lineHeight: 1 }}>{tutorLesson.emoji ?? '📘'}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--retro-green-dark, #2E7D5B)' }}>
                  A lesson just for you
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2 }}>
                  {tutorLesson.title}
                </div>
              </div>
            </div>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>
              Your grown up read this one first and thought it would help. It takes a few minutes.
            </p>
            <div style={{
              textAlign: 'center', background: 'var(--retro-green)', color: '#fff', borderRadius: 'var(--radius-tile)',
              padding: '12px', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)',
              boxShadow: '0 4px 0 var(--retro-green-dark, #2E7D5B)',
            }}>
              Start it ⭐{tutorLesson.stars}
            </div>
          </a>
        )}

        {/* The sent printable: print it, do it, then send it to be
            confirmed like any printable. */}
        {assignedPrintable && !assignedSent && (
          <div style={{ background: '#fff', border: '2px solid var(--terracotta)', borderRadius: 'var(--radius-card)', padding: '14px 16px', marginBottom: 16, boxShadow: '0 5px 0 var(--terracotta-dark)' }}>
            {/* The real product cover, so the child sees exactly what is coming.
                A SHEET OF PAPER, not a letterbox. Justin, 11 August 2026, on
                this exact card: "again this thumbnail does not look good."
                It was 132px of full width with object-fit cover, so an A4 page
                was cropped down to its top inch: the title, the top of the
                picture, and nothing that told a child what they were about to
                print. Now the whole page is shown at the shape of the paper,
                standing on the card like the printable it is. */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <div style={{
                position: 'relative', width: 152, height: 215, borderRadius: 8,
                overflow: 'hidden', background: '#fff',
                border: '1.5px solid var(--border)', boxShadow: '0 4px 0 rgba(26,26,46,0.10)',
              }}>
                {assignedPrintable.drawn ? (
                  <DrawnCover spec={{ key: assignedPrintable.drawn, childName, stars: assignedPrintable.stars }} />
                ) : (
                  <Image src={assignedPrintable.previewUrl} alt="" fill sizes="152px" style={{ objectFit: 'contain' }} />
                )}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 'var(--text-2xl)', lineHeight: 1 }}>{assignedPrintable.emoji}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--terracotta-dark)' }}>Your grown up sent you this</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2 }}>{assignedPrintable.title}</div>
              </div>
            </div>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>
              Print it and do it away from the screen. Then show your grown up for {assignedPrintable.stars} stars.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {/* Through the same door as every other printable. This was a
                  bare link to the CDN, so the one printable a grown up had gone
                  out of their way to send was the one with no way back from it. */}
              <button
                onClick={() => {
                  playKidSound('tap')
                  if (assignedPrintable.pdfColourIn) printPack(assignedPrintable.pdfColourIn, assignedPrintable.title)
                  else setPrintOverlay({ url: assignedPrintable.sheetUrl, title: assignedPrintable.title, extraUrls: assignedPrintable.extraSheetUrls, heading: assignedPrintable.sheetHeading, stars: assignedPrintable.stars, drawn: assignedPrintable.drawn ? { key: assignedPrintable.drawn, childName, stars: assignedPrintable.stars, facts: { starMinutes: bank?.starMinutes ?? STAR_MINUTES }, mission: missionSheetFor(assignedPrintable.key) } : undefined, printHref: `/k/${token}/print?sheet=${encodeURIComponent(assignedPrintable.key)}` })
                }}
                style={{ flex: 1, textAlign: 'center', background: '#fff', color: 'var(--ink)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', padding: '12px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', boxSizing: 'border-box' }}>
                🖨️ Print it
              </button>
              <button onClick={sendAssignedPrintable}
                style={{ flex: 1, background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: 'var(--radius-tile)', padding: '12px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: '0 4px 0 var(--terracotta-dark)' }}>
                I did it ⭐{assignedPrintable.stars}
              </button>
            </div>
          </div>
        )}

        {/* Reminders, asked once a day has been finished (13 October 2026).
            They sat above the jobs from 12 August, so the offer would not hide
            at the bottom where nobody scrolls. That fixed being missed and
            made a different mistake: a child was asked before they had done
            anything, and a nudge about jobs means little to someone who has
            not felt a finished day yet. Justin chose "asked after the first
            day": now it lands when the day is done and the child is proud,
            which is the moment a yes is likeliest, still on the home and
            still above the tiles. Not now keeps its three day snooze.
            The job nudges push to the child's device and nowhere else, so an
            unanswered offer is still the difference between the feature
            working and not existing. */}
        {(remindState === 'offer' || remindState === 'ios') && (liveDays >= 1 || todayTab.complete) && (
          <KidRemindersPrompt
            error={remindError}
            state={remindState}
            onEnable={() => { playKidSound('tap'); enableReminders() }}
            childName={childName}
          />
        )}

        {/* The ONE Today list is gone from this screen. It repeated the five
            a day's jobs, lesson and move as a second section directly under
            it, which is Justin's row 5: "delete as a separate section, it
            duplicates the five a day". The jobs themselves live on the jobs
            page now (/k/[token]/jobs, the real KidTodayList in its jobs only
            shape), which the five a day's jobs step opens. */}

        {/* The tile grid keeps only what is NOT a to do. Use my time leads,
            full width, carrying the device rule so a child reads it right
            where they would reach for a screen. Then the tiles. The grid's
            look lives in KidHomeTiles (the happy news finish); what each tap
            does is decided here and handed in, unchanged. */}
        {(() => {
          // front: drawn on the home page (KidHomeTiles shows three). Lessons,
          // games and the passport are the three a child comes back for; the
          // rest wait behind More, every tap unchanged.
          const tiles: HomeTile[] = [
            // My wins, where My path used to be. Justin: "yes lets lose the
            // pathway as advised for children only NOT parents." The slot
            // shows a child how far they have come.
            { icon: 'wins', label: 'My wins', sub: 'Streaks and best runs', tint: CRAYON.sky, onClick: () => { playKidSound('tap'); setWinsOpen(true) } },
            // The sticker book, on its own: an object a child opens. The sub
            // line counts anything earned and not yet seen.
            // The page the child is on, in their words, every day (passport
            // journey plan, PR 3): "Orbit's page: 5 of 9 lessons", or the
            // stamp once it is theirs. New stickers still come first.
            { front: true, icon: 'passport', label: 'My passport', sub: celebrateStickers.length > 0 ? `${celebrateStickers.length} new sticker${celebrateStickers.length > 1 ? 's' : ''}` : bookLine ?? (stickers.length === 0 ? 'Your first sticker is coming' : `${stickers.filter(s => s.earned).length} of ${stickers.length} collected`), tint: CRAYON.butter, onClick: () => { playKidSound('tap'); setPassportOpen(true) } },
            // The stage lessons, taken by the child themselves.
            { front: true, icon: 'lessons', label: 'My lessons', sub: 'Learn it, pass it', tint: CRAYON.paper, onClick: () => { playKidSound('tap'); window.location.href = `/k/${token}/lessons` } },
            // Games, on the front. Justin, 2 September 2026: "where do games
            // appear?" They lived only as a sub tab of Lessons, so a child
            // had to know to look there. Only when the stage has any.
            ...(hasGames ? [{ front: true, icon: 'games' as const, label: 'Games', sub: 'Play and learn', tint: CRAYON.sky, onClick: () => { setTab('lessons'); setLessonTab('games'); setActiveLesson(null); playKidSound('tap'); setTimeout(() => document.getElementById('kid-tab-content')?.scrollIntoView({ behavior: 'smooth' }), 120) } }] : []),
            // Planet Friends, the digital toy, on the front. Justin, 2 September
            // 2026: "can't see the new game?" It sat at the bottom of the Games
            // sub tab, under every game, and was hidden at 10 plus. Every age
            // has a planet now; Tier 3's own schedule comes in slice 4.
            ...(planetTier ? [{ icon: 'friends' as const, label: 'My planet', sub: 'Your Planet Friends', tint: CRAYON.green, onClick: () => { playKidSound('tap'); window.location.href = `/k/${token}/planet` } }] : []),
            { icon: 'deal', label: 'Our deal', sub: 'How it works', tint: CRAYON.paper, onClick: () => { setDealOpen(true); playKidSound('tap') } },
            { icon: 'make', label: 'Make it mine', sub: 'Buddy, colour, new Friends', tint: CRAYON.green, onClick: () => { setMakeMineOpen(true); playKidSound('tap') } },
            // Opens the ask page, always, in both states.
            {
              icon: 'ask',
              label: 'Ask for a job',
              sub: pendingAsks > 0 ? `${pendingAsks} waiting on a yes` : 'Pitch your own idea',
              tint: CRAYON.butter,
              onClick: () => { playKidSound('tap'); window.location.assign(`/k/${token}/suggest`) },
            },
            // Printables: a tap opens the printables tab.
            { icon: 'print', label: 'Printables', sub: 'Colour and do', tint: CRAYON.coral, onClick: () => { setTab('print'); setActiveLesson(null); playKidSound('tap'); setTimeout(() => document.getElementById('kid-tab-content')?.scrollIntoView({ behavior: 'smooth' }), 120) } },
          ]
          return (
            <KidHomeTiles
              // Use my time is the reward card above now (13 October 2026).
              tiles={focusDay ? [] : tiles}
              onFriends={() => { setShowIntro(true); playKidSound('tap') }}
              tellHref={token ? `/k/${token}/tell` : null}
              checkHref={token ? `/k/${token}/check` : null}
              checkFriend={(() => { const f = characterForStage(stageId); return f ? { name: f.name, img: f.cutout } : null })()}
            />
          )
        })()}

        {/* The fold. See focusDay. */}
        {focusDay && (
          <button
            data-home-more
            onClick={() => { playKidSound('tap'); setHomeAll(true) }}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
              background: '#fff', border: '2px dashed rgba(26,26,46,0.28)', borderRadius: 'var(--radius-card)',
              padding: '13px 16px', marginBottom: 18, cursor: 'pointer', color: 'var(--ink)',
            }}
          >
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', lineHeight: 1.2 }}>
                More things to do
              </span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 3, lineHeight: 1.35 }}>
                Your passport, games and more. They all open up when your {dayWord(todayTab.total)} are done, or peek now.
              </span>
            </span>
            <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink-muted)' }}>›</span>
          </button>
        )}

        </>)}


        {/* Holiday minutes. Sits under the balance rather than inside it, on
            purpose: the balance card is this week's money, and this is savings.
            Putting the two numbers in one card would invite a child to add them
            up and try to spend the lot on a Tuesday in November.

            The server sends null whenever there is nothing to say, so a child
            with an empty bank in term time never meets a card explaining a
            thing that has not happened to them. A holiday running is enough on
            its own, empty bank or not, because that is the moment the whole
            idea is easiest to understand. */}
        {onToday && !focusDay && holidayLine && (
          <div style={{ marginBottom: '16px', background: '#fff', borderRadius: 'var(--radius-card)', border: '1.5px solid rgba(26,26,46,0.08)', boxShadow: '0 4px 0 rgba(26,26,46,0.08)', padding: '15px 17px', display: 'flex', alignItems: 'flex-start', gap: 13 }}>
            <span aria-hidden style={{ flexShrink: 0, width: 46, height: 46, borderRadius: 'var(--radius-tile)', background: 'var(--tint-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xl)' }}>🌞</span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                {holidaySpendable ? 'Holiday time' : 'Saving up'}
              </span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2, marginTop: '2px' }}>{holidayLine.title}</span>
              <span style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', lineHeight: 1.45, marginTop: '5px' }}>{holidayLine.body}</span>
              {/* Only while it can actually be spent. In term time the number is
                  the point and the maths is noise; in a holiday it is the
                  opposite, because minutes are what the timer takes. */}
              {holidaySpendable && holidayMinutes > 0 && (
                <span style={{ display: 'inline-block', marginTop: '9px', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--gold-dark)', background: 'var(--tint-amber)', borderRadius: '9px', padding: '5px 9px' }}>
                  {holidayMinutes} min on top of your stars
                </span>
              )}
            </span>
          </div>
        )}

        {dealOpen && (
          <FamilyDeal
            onClose={() => setDealOpen(false)}
            recommendedMinutes={recommendedMinutes}
            goal={goal}
            bankBalance={bankBalance}
            goalRedeemed={goalRedeemed}
            agreementItems={agreementItems}
            agreementSigned={agreementSigned}
            agreementParentSigned={agreementParentSigned}
            agreementChildSigned={agreementChildSigned}
            contractRule={contractRule(contractLevel, trust)}
            contractAgreedAt={contractAgreedAt}
            token={token}
          />
        )}

        {roadOpen && (
          <KidRoad
            stageId={stageId}
            childName={childName}
            buddyName={BUDDY_MAP[chosenBuddy].name}
            buddyImg={BUDDY_MAP[chosenBuddy].img}
            buddyIsStar={chosenBuddy === 'digi'}
            lessonsDoneCount={doneLessons.size}
            starsBanked={bankBalance}
            dailyGuideMinutes={recommendedMinutes}
            usedTodayMinutes={usedTodayMinutes}
            stageLessonsPassed={stageLessonsPassed}
            stageLessonsTotal={stageLessonsTotal}
            lessonsHref={`/k/${token}/lessons`}
            starMinutes={bank?.starMinutes ?? STAR_MINUTES}
            onClose={() => setRoadOpen(false)}
          />
        )}

        {makeMineOpen && (
          <MakeItMine
            onClose={() => setMakeMineOpen(false)}
            chosenBuddy={chosenBuddy}
            chosenAccent={chosenAccent}
            earnedStages={earnedStages}
            completedStreaks={completedStreaks}
            onPick={saveMine}
          />
        )}

        {winsOpen && (
          <KidWins
            onClose={() => setWinsOpen(false)}
            childName={childName}
            record={winRecord}
          />
        )}

        {passportOpen && (
          <KidPassport
            onClose={() => setPassportOpen(false)}
            token={token}
            childName={childName}
            stickers={stickers}
            celebrateStickers={bookCelebrate}
            daily={dailyStickers ? { ...dailyStickers, total: liveDays, week: week ?? dailyStickers.week, friend: { name: BUDDY_MAP[chosenBuddy].name, img: BUDDY_MAP[chosenBuddy].img } } : null}
            passportCode={passportCode}
            stageId={stageId}
            book={kidBook}
            steps={kidSteps}
            jobs={bank ? { week: bank.weekEarned ?? 0, ever: bank.earned ?? 0 } : null}
          />
        )}

        {/* A sticker lands: the child's Friend, the sticker big, why it came,
            and the flight into the passport. Under the Friend arrival, which
            is rarer and wins if both are due on the same open. */}
        {landing.length > 0 && !arrival && (
          <KidStickerLand
            token={token}
            stickers={landing}
            buddy={chosenBuddy}
            onClose={() => setLanding([])}
            onOpenBook={() => { setLanding([]); setPassportOpen(true) }}
          />
        )}

        {/* The rocket, the planet, and the Friend filling the screen. Above the
            passport and above the streak takeover, because if a child finishes
            their fifth day and that day is the day Bloop arrives, the arrival is
            the bigger of the two and should be the last thing standing. */}
        {arrival && (
          <KidFriendArrival
            friend={arrival}
            completedStreaks={liveStreaks}
            childName={childName}
            rocketVideo={FRIEND_ARRIVAL_VIDEO}
            skipFlight={arrivalSkipFlight}
            onClose={() => { setArrival(null); setArrivalSkipFlight(false) }}
            onOpenBook={() => { setArrival(null); setArrivalSkipFlight(false); setPassportOpen(true) }}
          />
        )}

        {/* Anything earned while they were away, one at a time, oldest first.
            Above everything else on the screen because that is the point of it:
            a Planet Friend joining the family happens about five times in a
            childhood and is allowed to stop the page. */}
        {pendingWins.length > 0 && (
          <KidWinPop
            token={token}
            wins={pendingWins}
            onDone={() => { setPendingWins([]); setWinsOpen(true) }}
            onOpenBook={() => { setPendingWins([]); setWinsOpen(false); setPassportOpen(true) }}
          />
        )}

        {/* The presence nudge: been in here a while with no timer running, so
            a warm toast points at a job or the timer. Free to wave away. */}
        {presenceNudge && (
          <div style={{ position: 'fixed', left: '50%', bottom: 'calc(18px + env(safe-area-inset-bottom))', transform: 'translateX(-50%)', zIndex: 125, width: 'min(94vw, 420px)' }}>
            <div style={{ background: 'var(--cream)', borderRadius: 'var(--radius-card)', padding: '16px 18px', boxShadow: '0 12px 40px -8px rgba(0,0,0,0.55)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', margin: '0 0 4px' }}>
                Been in here a while 👀
              </p>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>
                This app is always free, it never uses your minutes. If it is screen time you are after, start the timer. Or grab a quick job and earn while you are here.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => {
                    setPresenceNudge(false); presenceMinsRef.current = 0; playKidSound('tap')
                    // The jobs live on their own page now. This used to scroll
                    // to #my-todo, a list that left the home in September, so
                    // the button did nothing (13 October 2026 review).
                    if (token) window.location.assign(`/k/${token}/jobs`)
                  }}
                  style={{ flex: 1, background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: 'var(--radius-tile)', padding: '12px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: '0 4px 0 var(--terracotta-dark)' }}
                >
                  Do a job ⭐
                </button>
                <button
                  onClick={() => { setPresenceNudge(false); presenceMinsRef.current = 0; playKidSound('tap') }}
                  style={{ background: '#fff', color: 'var(--ink-soft)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', padding: '12px 18px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}

        {/* A note from a grown up: shared straight to this app, kept to read
            again, never a text message. */}
        {onToday && <NotesFromGrownUp token={token} notes={notes} />}

        {/* Today's goal: enough stars in one day completes the day */}
        {onToday && !focusDay && goal?.daily_stars ? (() => {
          const todayStars = quests.reduce((sum, q) => {
            const st = ticks[q.id]
            return st && st !== 'rejected' ? sum + q.stars : sum
          }, 0)
          const target = goal.daily_stars as number
          const dayComplete = todayStars >= target
          return (
            <div style={{
              background: dayComplete ? 'var(--terracotta)' : 'var(--cream)',
              borderRadius: 'var(--radius-btn)', padding: '14px 18px', marginBottom: '12px',
              boxShadow: dayComplete ? '0 5px 0 var(--terracotta-dark)' : 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: dayComplete ? 'var(--ink)' : 'var(--ink-soft)' }}>
                  {dayComplete ? `Day complete! You hit today's goal 🎉` : `Today's goal`}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: dayComplete ? 'var(--ink)' : 'var(--ink-soft)' }}>
                  ⭐ {Math.min(todayStars, target)}/{target}
                </span>
              </div>
              <div style={{ height: '10px', borderRadius: '10px', background: dayComplete ? 'rgba(0,0,0,0.15)' : 'rgba(26,26,46,0.1)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: '10px', background: dayComplete ? '#fff' : 'var(--terracotta)',
                  width: `${Math.min(100, (todayStars / Math.max(1, target)) * 100)}%`,
                  transition: 'width 0.6s ease',
                }} />
              </div>
            </div>
          )
        })() : null}

        {/* Goal bar: saving for a reward, and once the bank holds enough it
            becomes a big tappable Redeem, two taps so it is never by accident. */}
        {onToday && !focusDay && goal && (() => {
          const ready = bankBalance >= goal.stars_needed && !goalRedeemed
          if (goalRedeemed) {
            // Finished and ticked off: it drops away so the list stays fresh.
            if (goalDone) return null
            return (
              <div style={{ background: 'var(--tint-sage)', borderRadius: 'var(--radius-btn)', padding: '14px 18px', marginBottom: '20px', textAlign: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>🎉 Redeemed: {goal.title}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '2px 0 10px' }}>Your grown up knows. Ask them to set a new goal!</span>
                <button
                  onClick={() => {
                    if (goalKey) localStorage.setItem(goalKey, '1')
                    setGoalDone(true)
                    playKidSound('tap')
                    // Clear it on the server too, so a redeemed reward never
                    // comes back on the next open or on another device.
                    fetch('/api/quests/goal/clear', {
                      method: 'POST', headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ token }),
                    }).catch(() => { /* localStorage still hides it here */ })
                  }}
                  style={{ background: 'var(--retro-green)', color: '#fff', border: 'none', borderRadius: 'var(--radius-tile)', padding: '10px 20px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', boxShadow: '0 4px 0 rgba(0,0,0,0.2)' }}
                >
                  Got it, tick it off ✓
                </button>
              </div>
            )
          }
          return (
            <div style={{ background: ready ? 'var(--terracotta)' : 'var(--cream)', borderRadius: 'var(--radius-btn)', padding: '14px 18px', marginBottom: '20px', boxShadow: ready ? '0 5px 0 var(--terracotta-dark)' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: ready ? 'var(--ink)' : 'var(--ink-soft)' }}>Saving for: {goal.title}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: ready ? 'var(--ink)' : 'var(--ink-soft)' }}>
                  {Math.min(bankBalance, goal.stars_needed)}/{goal.stars_needed}
                </span>
              </div>
              <div style={{ height: '10px', borderRadius: '10px', background: ready ? 'rgba(26,26,46,0.15)' : 'rgba(26,26,46,0.1)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: '10px', background: ready ? 'var(--deep-teal)' : 'var(--terracotta)',
                  width: `${Math.min(100, (bankBalance / Math.max(1, goal.stars_needed)) * 100)}%`,
                  transition: 'width 0.6s ease',
                }} />
              </div>
              {ready && (
                goalConfirm ? (
                  <div style={{ marginTop: '12px' }}>
                    <p style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', margin: '0 0 8px', textAlign: 'center' }}>
                      Cash in {goal.stars_needed} stars for {goal.title}?
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={redeemGoal} disabled={goalBusy} style={{ flex: 1, padding: '11px', borderRadius: 'var(--radius-tile)', border: 'none', cursor: goalBusy ? 'default' : 'pointer', background: 'var(--deep-teal)', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', boxShadow: '0 4px 0 rgba(0,0,0,0.22)' }}>{goalBusy ? 'Redeeming…' : 'Yes, redeem it!'}</button>
                      <button onClick={() => setGoalConfirm(false)} disabled={goalBusy} style={{ flexShrink: 0, padding: '11px 16px', borderRadius: 'var(--radius-tile)', border: 'none', cursor: 'pointer', background: '#fff', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)' }}>Not yet</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setGoalConfirm(true)} style={{ width: '100%', marginTop: '12px', padding: '12px', borderRadius: 'var(--radius-tile)', border: 'none', cursor: 'pointer', background: '#fff', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', boxShadow: '0 4px 0 rgba(0,0,0,0.18)' }}>
                    🎉 You saved enough! Redeem it
                  </button>
                )
              )}
            </div>
          )
        })()}

        {/* Tabs: quests, lessons and printables, all earn stars. Lessons and
            printables wear a red badge the moment a grown up pings something
            new, or a fresh printable is waiting to ask for. */}
        {/* A clean segmented control, Greenlight style: one soft pill holding
            three segments, the chosen one filled butter with the chunky shadow,
            each with its own drawn icon so a young child reads it at a glance.
            The id lets the wisdom pop's See a fun sheet action scroll here. */}
        {/* Pinned to the top of the viewport, not sat in the scroll.
            Justin: "if we have these tabs here at top we don't need them
            scrolled down."
            The tabs already existed. They were 1,570 lines into the page, which
            is why SIX different places called scrollIntoView on this element to
            drag a child back up to them. Six workarounds for one placement
            problem, and each one moved the page under a child's thumb to reach a
            control that should never have been out of reach. Sticky removes the
            cause rather than adding a seventh.
            Opaque background, because a translucent strip over moving content is
            unreadable, and a shadow so it reads as floating above the list. */}
        {/* MORE VISIBLE, per the reorder brief: "Make the tabs more
            visible." A solid white bar with a real border and a deeper
            shadow instead of a cream strip that melted into the page, the
            labels a size up in full ink, the icons bigger, the tap targets
            taller. Same three tabs, same sticky behaviour. */}
        <KidTabBar
          // TODAY IS THE DAY. QUESTS IS THE JOBS.
          //
          // Justin, 15 September 2026, from this screen: "on the bottom tabs
          // home does not go to home and light up, and Quests should go to the
          // jobs quest place."
          //
          // Both complaints were one fault. The five a day lives in the tab
          // called 'quests', so standing on the day lit QUESTS, and Today, the
          // thing the child was actually looking at, could never light at all.
          // Two names for one screen, and the wrong one winning.
          //
          // The internal tab state is untouched: 'quests' is still the key for
          // the day's own content. Only what the bar SAYS about it changes, so
          // nothing about how this screen renders is rewired.
          current={tab === 'quests' ? 'today' : tab}
          // The same count the ask row uses, so the bar and the row cannot
          // disagree about how many of this child's asks a grown up still has.
          badges={{ lessons: totalNewLessons, print: newPrint, waiting: waitingOnGrownUp }}
          onSelect={key => {
            playKidSound('tap')
            // Quests is a PLACE now, not a tab on this screen: the jobs a
            // grown up has sent, which is what a child means by their quests.
            if (key === 'quests') { window.location.assign(`/k/${token}/jobs`); return }
            setTab(key); setActiveLesson(null); goToTab(key)
          }}
          today={todayTab}
          onToday={() => { setTab('quests'); setActiveLesson(null); playKidSound('tap'); goToTab('quests') }}
        />

        {/* WHERE A TAB'S CONTENT STARTS, which is what the six callers below
            actually mean when they say "go to the tabs".
            Justin, 15 September 2026: "new tabs at bottom not linking to right
            pages." They stopped the moment the bar became fixed. Every one of
            those callers scrolled to #kid-tabs, the BAR, which worked only
            because the bar used to sit in the flow directly above the content.
            A fixed element is always in view, so scrollIntoView on it does
            nothing at all: the tab changed underneath and the child stayed
            looking at the top of the home screen.
            The bar is a control now, not a position. This is the position. */}
        <div id="kid-tab-content" aria-hidden style={{ width: '100%', scrollMarginTop: 12 }} />

        {/* Film time: a Watch together film a grown up booked for now. On
            every tab, like a running timer, because it is the thing to do
            right now. The server sends it only from the booked time. */}
        {watchTime && <WatchTimeCard token={token} watch={watchTime} grownUp={grownUp} />}

        {tab === 'quests' && !focusDay && (<>
        {/* THE BALANCE DIAL IS NOT HERE ANY MORE (14 September 2026).
            Justin, from his phone: "can make balance hidden behind tab as a bit
            messy." It led this tab: a child opened Quests to do their jobs and
            met a gauge, a headline, a green chip and a DiGi paragraph before a
            single job. It is a good card in the wrong place, because it is a
            reflection on the day and this tab is the doing of it.

            It lives on the balance screen now, which is where the rest of
            balance already is (the minutes, the timer, the week) and which the
            five a day's own Check my balance row opens. Nothing is lost and
            nothing is hidden: it is one tap from the row that was always the
            way in. */}

        {/* The jobs themselves live in the ONE Today list above, ticked in one
            flow with Learn and Move, so nothing about today repeats down here.
            This tab keeps what is around the jobs: the balance insight, asking
            for a fresh quest when everything is done, pitching an idea, and
            what is coming on later days. */}
        {quests.length === 0 && (
          <HappyScene
            headline="All calm for now"
            sub="No jobs today yet. Ask your grown up to send some and start earning stars!"
          />
        )}

        {allDone && (
          <div style={{ textAlign: 'center', marginTop: '8px' }}>
            <button
              onClick={askForMore}
              disabled={askedMore}
              style={{
                padding: '12px 22px', borderRadius: 'var(--radius-tile)', cursor: askedMore ? 'default' : 'pointer',
                background: askedMore ? 'var(--cream)' : 'var(--terracotta)',
                color: askedMore ? 'var(--ink-soft)' : 'var(--ink)',
                border: askedMore ? '1.5px solid rgba(26,26,46,0.1)' : 'none',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
                boxShadow: askedMore ? 'none' : '0 4px 0 var(--terracotta-dark)',
              }}
            >
              {askedMore ? 'Asked ✓ watch this space' : 'Ask for more jobs ⭐'}
            </button>
          </div>
        )}

        {/* Leads to the ask page rather than holding the whole flow here. The
            ideas grid, the free text box and the list of what happened next all
            used to live inline at this point, two thirds of the way down the
            longest screen in the product, which is a fine place for a child who
            has already scrolled and no place at all for one looking for it. One
            implementation, on its own page, reached from here and from the tile. */}
        <button
          onClick={() => { playKidSound('tap'); window.location.assign(`/k/${token}/suggest`) }}
          style={{
            display: 'flex', alignItems: 'center', gap: '13px', width: '100%', textAlign: 'left', cursor: 'pointer',
            marginTop: '18px', background: '#fff', border: 'var(--edge)',
            borderRadius: 'var(--radius-card)', padding: '16px 18px', boxShadow: 'var(--lift)',
          }}
        >
          <span style={{ fontSize: 'var(--text-2xl)', flexShrink: 0 }}>💡</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.2 }}>
              Got a quest idea?
            </span>
            <span style={{ display: 'block', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.45, marginTop: '2px' }}>
              {pendingAsks > 0
                ? `${pendingAsks === 1 ? 'One idea is' : `${pendingAsks} ideas are`} waiting on your grown up. Tap to see.`
                : 'Pitch your own and earn stars for it.'}
            </span>
          </span>
          <span style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink-muted)' }}>›</span>
        </button>

        {/* Quests waiting on other days, so done today never reads as done forever */}
        {laterQuests.length > 0 && (
          <div style={{ marginTop: '22px', background: 'var(--cream)', borderRadius: 'var(--radius-btn)', padding: '14px 18px' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 8px' }}>
              Coming up, not today
            </p>
            {laterQuests.map((q, i) => (
              <p key={i} style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', margin: '0 0 4px', lineHeight: 1.5 }}>
                <HappyIcon name={jobIconFor(q.emoji, q.title)} size={18} /> {q.title}
                <span style={{ color: 'var(--ink-light)' }}>
                  {/* The words the parent chose, not a guess from the
                      schedule column. Written out longhand this had no case
                      for chosen days at all, so a job set to Tuesday and
                      Thursday told the child it happened every day, which is
                      the app breaking an agreement on the child's behalf. */}
                  {' '}· {q.schedule === 'once' ? 'one time' : (scheduleLabel(q.schedule, q.schedule_days) || 'every day')}
                </span>
              </p>
            ))}
          </div>
        )}
        </>)}

        {/* Lessons: two minutes, real skills, stars through the same approve loop */}
        {tab === 'lessons' && (
          activeLesson ? (
            <div style={{ background: '#fff', borderRadius: 'var(--radius-card)', padding: '20px', boxShadow: '0 6px 0 rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)' }}>
                  {activeLesson.emoji} {activeLesson.title}
                </span>
                <button className="tap-target"
                  onClick={() => setActiveLesson(null)}
                  aria-label="Close lesson"
                  style={{ background: 'var(--cream)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', fontSize: 'var(--text-md)', cursor: 'pointer', color: 'var(--ink-soft)' }}
                >
                  ✕
                </button>
              </div>

              {/* Progress dots: cards then quiz questions */}
              <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
                {[...activeLesson.cards, ...activeLesson.questions].map((_, i) => {
                  const progress = lessonCard < activeLesson.cards.length
                    ? lessonCard
                    : activeLesson.cards.length + Math.min(qIndex, activeLesson.questions.length - 1)
                  return (
                    <span key={i} style={{
                      flex: 1, height: '6px', borderRadius: '6px',
                      background: i <= progress ? 'var(--terracotta)' : 'var(--border)',
                    }} />
                  )
                })}
              </div>

              {lessonCard < activeLesson.cards.length ? (
                <>
                  <p style={{ fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.6, minHeight: '110px', margin: '0 0 18px', fontWeight: 500 }}>
                    {activeLesson.cards[lessonCard]}
                  </p>
                  <button
                    onClick={() => setLessonCard(c => c + 1)}
                    style={{
                      width: '100%', padding: '15px', background: 'var(--terracotta)', color: 'var(--ink)',
                      border: 'none', borderRadius: 'var(--radius-tile)', cursor: 'pointer',
                      fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)',
                      boxShadow: '0 4px 0 var(--terracotta-dark)',
                    }}
                  >
                    {lessonCard === activeLesson.cards.length - 1 ? 'Ready for the quiz' : 'Next'}
                  </button>
                </>
              ) : qIndex < activeLesson.questions.length ? (() => {
                const question = activeLesson.questions[qIndex]
                const answered = qPicked !== null
                return (
                  <>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', margin: '0 0 8px' }}>
                      Question {qIndex + 1} of {activeLesson.questions.length} · 100% earns the bonus ⭐
                    </p>
                    <p style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.55, margin: '0 0 14px' }}>
                      {question.q}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '14px' }}>
                      {question.options.map((opt, i) => {
                        const isRight = i === question.answer
                        const showState = answered && (i === qPicked || isRight)
                        return (
                          <button
                            key={i}
                            onClick={() => !answered && setQPicked(i)}
                            disabled={answered}
                            style={{
                              padding: '14px 16px', borderRadius: 'var(--radius-tile)', textAlign: 'left',
                              cursor: answered ? 'default' : 'pointer',
                              fontSize: 'var(--text-lg)', fontWeight: 600, lineHeight: 1.45,
                              background: showState ? (isRight ? 'var(--tint-sage)' : '#F6DBD3') : 'var(--cream)',
                              border: showState ? '2px solid ' + (isRight ? 'var(--terracotta)' : 'var(--danger, #C0533E)') : '2px solid var(--border)',
                              color: 'var(--ink)', opacity: answered && !showState ? 0.55 : 1,
                            }}
                          >
                            {opt}{answered && isRight ? ' ✓' : ''}
                          </button>
                        )
                      })}
                    </div>
                    {answered && (
                      <>
                        <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.5, margin: '0 0 14px', fontWeight: 700, color: 'var(--ink)' }}>
                          {qPicked === question.answer ? 'Right! ⭐' : 'Not that one, the green answer is the keeper.'}
                        </p>
                        <button
                          onClick={() => {
                            setQAnswers(prev => [...prev, qPicked as number])
                            setQPicked(null)
                            setQIndex(i => i + 1)
                          }}
                          style={{
                            width: '100%', padding: '15px', background: 'var(--terracotta)', color: 'var(--ink)',
                            border: 'none', borderRadius: 'var(--radius-tile)', cursor: 'pointer',
                            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)',
                            boxShadow: '0 4px 0 var(--terracotta-dark)',
                          }}
                        >
                          {qIndex === activeLesson.questions.length - 1 ? 'See my score' : 'Next question'}
                        </button>
                      </>
                    )}
                  </>
                )
              })() : (() => {
                const correct = activeLesson.questions.reduce((sum, q, i) => sum + (qAnswers[i] === q.answer ? 1 : 0), 0)
                const perfect = correct === activeLesson.questions.length
                const stars = activeLesson.stars + (perfect ? activeLesson.bonusStars : 0)
                return (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', lineHeight: 1, marginBottom: '8px' }}>{perfect ? '💯' : '⭐'}</div>
                    <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', margin: '0 0 6px' }}>
                      {correct} out of {activeLesson.questions.length}!
                    </p>
                    <p style={{ fontSize: 'var(--text-lg)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 16px' }}>
                      {perfect
                        ? `Perfect score! That earns the bonus star: ${stars} stars = ${stars * STAR_MINUTES} minutes of TV time once your grown up approves.`
                        : `You earned ${stars} stars = ${stars * STAR_MINUTES} minutes of screen time. A perfect score on the next lesson earns the bonus star!`}
                    </p>
                    <button
                      onClick={() => finishLesson(activeLesson, qAnswers)}
                      style={{
                        width: '100%', padding: '15px', background: 'var(--terracotta)', color: 'var(--ink)',
                        border: 'none', borderRadius: 'var(--radius-tile)', cursor: 'pointer',
                        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)',
                        boxShadow: '0 4px 0 var(--terracotta-dark)',
                      }}
                    >
                      Send my {stars} stars to my grown up ⭐
                    </button>
                  </div>
                )
              })()}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
              {/* The next Friend rides along here too, so the one they are
                  working toward keeps showing up across the app rather than
                  living on a single tab. Hidden while a lesson is open, so it
                  never competes with the thing they are actually doing. */}
              {/* Sub-tabs so the long list stops being a jumble: Watch, Learn,
                  Games, Print. Each wears a red dot the moment a grown up pings
                  something new into it. */}
              {availableLessonTabs.length > 1 && (
                <div style={{ display: 'flex', gap: '4px', background: 'var(--cream)', border: '1.5px solid rgba(26,26,46,0.1)', borderRadius: 'var(--radius-btn)', padding: '4px', marginBottom: '2px' }}>
                  {availableLessonTabs.map(t => {
                    const on = t.key === activeLessonTab
                    const subIcon: KidIconName = t.key === 'watch' ? 'watch' : t.key === 'games' ? 'games' : 'lessons'
                    return (
                      <button key={t.key} onClick={() => setLessonTab(t.key)} style={{
                        position: 'relative', flex: 1, padding: '9px 4px', borderRadius: 'var(--radius-tile)', cursor: 'pointer', border: 'none',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px',
                        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                        background: on ? 'var(--terracotta)' : 'transparent',
                        color: on ? 'var(--ink)' : 'var(--ink-soft)',
                        boxShadow: on ? '0 3px 0 var(--terracotta-dark)' : 'none',
                        transition: 'background 0.15s',
                      }}>
                        <KidIcon name={subIcon} size={19} color={on ? 'var(--ink)' : 'var(--ink-soft)'} />
                        {t.label}
                        {t.dot > 0 && (
                          <span style={{ position: 'absolute', top: '-5px', right: '-2px', minWidth: 18, height: 18, padding: '0 4px', borderRadius: 'var(--radius-pill)', background: '#E5484D', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, lineHeight: '18px', textAlign: 'center', boxShadow: '0 0 0 2px var(--cream)' }}>{t.dot}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}

              {/* Watch together adventures: current stage first, earlier
                  stages below (catch up without ever calling it that). The
                  drawn film frame is the thumbnail. Redo earns 2 more. */}
              {activeLessonTab === 'watch' && adventures.length > 0 && (
                <>
                  <SectionHead kidIcon="watch">Watch with your grown up</SectionHead>
                  {adventures.filter(a => a.stageId === stageId).map(a => (
                    <AdventureCard key={a.code} adventure={a} token={token} />
                  ))}
                  {adventures.some(a => a.stageId < stageId) && (
                    <>
                      <SectionHead icon="🍿">Earlier adventures</SectionHead>
                      {adventures.filter(a => a.stageId < stageId).map(a => (
                        <AdventureCard key={a.code} adventure={a} token={token} />
                      ))}
                    </>
                  )}
                </>
              )}

              {/* This week at school: ONE LINE, no stars (25 September 2026).
                  Justin: "a note that comes up in the child app as a job...
                  seems a bit unhelpful and messy. For my children I would just
                  like a weekly note of what they might be studying, one line,
                  with a click here for homework help." So it is no longer a
                  job to tick: it names the week's topic and opens homework
                  help. It still moves on each Monday by itself
                  (lib/learning/this-week), and is absent in the holidays. */}
              {activeLessonTab === 'learn' && weekMission && (
                <>
                  <SectionHead kidIcon="star">This week at school</SectionHead>
                  <a
                    href={`/k/${token}/homework`}
                    data-school-week-line
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none',
                      background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
                      padding: '14px 16px', marginBottom: 14, boxShadow: '0 4px 0 var(--ink)',
                    }}
                  >
                    <span aria-hidden style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>📘</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.3 }}>
                        {weekMission.yearGroup && weekMission.strand
                          ? `Year ${weekMission.yearGroup} ${(weekMission.subject ?? 'maths').toLowerCase()}: ${weekMission.strand.toLowerCase()}`
                          : weekMission.line}
                      </span>
                      <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: 3 }}>
                        Stuck on homework? Tap for help ›
                      </span>
                    </span>
                  </a>
                </>
              )}

              {activeLessonTab === 'learn' && missions.length > 0 && (
                <>
                  <SectionHead kidIcon="star">Star lessons from your grown up</SectionHead>
                  {missions.map(m => {
                    const done = m.status === 'done'
                    // One of the heavy lessons, waiting a day or two for the
                    // grown up to read about it first (lib/lessons/heavy).
                    const opensOn = !done ? m.opensOn ?? null : null
                    const face = (
                      <CardFace
                        seed={m.id} done={done}
                        emoji={done ? '🏆' : '🎬'}
                        title={m.title}
                        subtitle={done ? 'Done! Stars landed ⭐ Play again any time'
                          : opensOn ? `Opens on ${opensOn}. Your grown up is reading about it first.`
                          : `The big one, with DiGi · worth ${m.stars} star${m.stars === 1 ? '' : 's'}`}
                        pill={`⭐ ${m.stars}`}
                        actionIcon={opensOn ? '⏳' : '▶'}
                      />
                    )
                    return opensOn
                      ? <div key={m.id} data-mission-waiting style={bigCardShell(false)}>{face}</div>
                      : <a key={m.id} href={`/k/${token}/lesson/${m.id}`} style={bigCardShell(done)}>{face}</a>
                  })}
                </>
              )}

              {activeLessonTab === 'learn' && stageLessons.length > 0 && <SectionHead kidIcon="lessons">Lessons for me</SectionHead>}
              {activeLessonTab === 'learn' && stageLessons.map(lesson => {
                const done = doneLessons.has(lesson.key)
                // A done lesson that was not aced invites a retry for 100%, so
                // it stays tappable and wears an encouraging line instead of a
                // flat "done". A perfect one, or a historical pass we have no
                // record of, simply reads as done.
                const tryAgain = done && lessonScore[lesson.key] === 'tryagain'
                const aced = done && lessonScore[lesson.key] === 'perfect'
                return (
                  <button key={lesson.key} onClick={() => (!done || tryAgain) && openLesson(lesson)} disabled={done && !tryAgain} style={bigCardShell(done && !tryAgain)}>
                    <CardFace
                      seed={lesson.key} done={done && !tryAgain}
                      emoji={lesson.emoji}
                      title={lesson.title}
                      subtitle={tryAgain
                        ? 'You did well! I reckon you can get 100%. Tap to try again 💯'
                        : aced
                        ? 'Nailed it! 100% ⭐'
                        : done
                        ? 'Done! Stars with your grown up ⭐'
                        : `Worth ${lesson.stars} stars, +${lesson.bonusStars} bonus at 100% · 2 minutes`}
                      pill={tryAgain ? 'Try for 💯' : `⭐ ${lesson.stars}`}
                      actionIcon={tryAgain ? '↻' : '▶'}
                    />
                  </button>
                )
              })}

              {activeLessonTab === 'games' && stageGames.length > 0 && <SectionHead kidIcon="games">Games to play</SectionHead>}
              {activeLessonTab === 'games' && stageGames.map(game => {
                const done = doneGames.has(game.key)
                return (
                  <button key={game.key} onClick={() => !done && setActiveGame(game)} disabled={done} style={bigCardShell(done)}>
                    <CardFace
                      seed={game.key} done={done}
                      emoji={game.emoji}
                      image={game.thumb}
                      isNew={Boolean(game.isNew) && !done}
                      title={game.title}
                      subtitle={done ? 'Done! Stars with your grown up ⭐' : `A game, worth ${game.stars} stars`}
                      pill={`⭐ ${game.stars}`}
                      actionIcon="🎮"
                    />
                  </button>
                )
              })}

              {/* Me v my grown up (22 November 2026): a two player game on one
                  device, the questions from the child's own lessons, every one
                  ending on a talking point. Nothing saved, no stars. */}
              {activeLessonTab === 'games' && (
                <a href={`/k/${token}/versus`} onClick={() => playKidSound('tap')} style={bigCardShell(false)}>
                  <CardFace
                    seed="me-v-my-grown-up" done={false}
                    emoji="🤝" isNew
                    title="Me v my grown up"
                    subtitle="Race your grown up to the right answer, then talk about it."
                    pill="2 players"
                    actionIcon="🤝"
                  />
                </a>
              )}

              {/* Planet Friends, the digital toy: the child's own Planet Friends
                  on a home planet that grows while the child is away. After the
                  games, so the games stay first. Tier 1 and 2 only in slice 1
                  (see plans/planet-friends-architecture.md). */}
              {activeLessonTab === 'games' && planetTier !== null && (
                <>
                  <SectionHead icon="🪐">My planet</SectionHead>
                  <a href={`/k/${token}/planet`} onClick={() => playKidSound('tap')} style={bigCardShell(false)}>
                    <CardFace
                      seed="planet-friends" done={false}
                      emoji="🪐" isNew
                      title="Planet Friends"
                      subtitle="Your Planet Friends, growing up with you. Sprinkle, tickle, tuck in."
                      pill="Toy"
                      actionIcon="🪐"
                    />
                  </a>
                </>
              )}

              {/* Printable adventures: the child browses their stage's sheets
                  and the ask rides the same pitch flow as quest ideas. The
                  real preview is the big thumbnail; the grown up prints it,
                  the finished page pays the stars. */}
              <p style={{ textAlign: 'center', color: 'var(--ink-muted)', fontSize: 'var(--text-base)', lineHeight: 1.5, margin: '6px 0 0' }}>
                More lessons land here soon. Finished them all? Ask for more quests on the other tab!
              </p>
            </div>
          )
        )}

        {/* Printables: their own tab so the child always finds them and can ask
            a grown up. When unlocked they can print and finish for stars; when
            not, the ask still goes through so the grown up can sort it. */}
        {tab === 'print' && (
          // The happy news edition, its own component. See KidPrintables for
          // the grid, the sheet screen, the print that works inside the
          // installed app and the five a day tick.
          <KidPrintables
            token={token}
            childName={childName}
            printables={stagePrintables}
            asks={asks}
            submitAsk={submitAsk}
            printablesUnlocked={printablesUnlocked}
            sheetsDone={sheetsDone}
            sheetStars={sheetStars}
            onHappyNews={setHappyNews}
            tallyColor={theme.inkSoft}
            onStepTicked={afterPrintableTicked}
            dealFacts={{ starMinutes: bank?.starMinutes ?? STAR_MINUTES }}
          />
        )}

        {/* The offer and the iOS how to both moved to the top of the screen, in
            KidRemindersPrompt. Only the quiet confirmation stays down here,
            because it is reassurance rather than something to act on. */}
        {remindState === 'on' && (
          <p style={{ textAlign: 'center', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', marginTop: '18px' }}>
            🔔 Reminders on. Morning and after school nudges, never at bedtime.
          </p>
        )}

        {onToday && alertsOff && (
          <div data-alerts-row style={{ marginTop: 18, background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '14px 16px' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', margin: '0 0 10px', lineHeight: 1.3 }}>
              Want a buzz when {grownUp} says yes to your jobs?
            </p>
            <button
              onClick={() => { playKidSound('tap'); enableReminders() }}
              style={{
                width: '100%', minHeight: 48, padding: '12px', cursor: 'pointer',
                background: 'var(--butter)', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 16,
                boxShadow: '0 5px 0 var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
              }}
            >
              Turn on alerts
            </button>
            {remindError && (
              <p role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink)', margin: '10px 0 0', lineHeight: 1.4 }}>{remindError}</p>
            )}
          </div>
        )}

        <button
          onClick={() => { setShowWelcome(true); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          style={{
            display: 'block', margin: '24px auto 0', background: 'none', border: 'none',
            cursor: 'pointer', fontSize: 'var(--text-md)', fontWeight: 600,
            color: 'var(--ink-muted)', textDecoration: 'underline', fontFamily: 'var(--font-body)',
          }}
        >
          How does this page work?
        </button>

        {/* Always here, never dismissed. The welcome shows once and is gone for
            good, so it cannot be the only place a child is told what their
            grown up can see. */}
        <KidPrivacyNote />

        <p style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', letterSpacing: '0.08em', color: 'var(--ink-light)', marginTop: '14px' }}>
          GUIDED CHILDHOOD QUESTS
        </p>
      </div>

      {/* All five done. Fires once on the transition, never on a refresh of an
          already finished day, because the API only reports justCompleted when
          completed_at was previously null. */}
      {dayDone && (
        <KidDayDone
          day={dayDone}
          childName={childName}
          buddy={chosenBuddy}
          weekStrip={streakDueThisWeek || weekSeen === starWeek}
          onClose={() => {
            setDayDone(null)
            // Then the whole family moonwalks on with a tip each.
            setParadeOpen(true)
          }}
        />
      )}

      {/* The Planet Friends' moonwalk. If today was the day a Friend is
          earned, that Friend's arrival follows, without the rocket: the day is
          what they did, the parade is the family, the arrival is what it
          bought, and the last is the rarest of the three. */}
      {paradeOpen && (
        <KidFriendsParade
          childName={childName}
          onClose={() => {
            setParadeOpen(false)
            setArrivalSkipFlight(true)
            openArrivalIfEarned(liveStreaks)
          }}
        />
      )}
    </div>
  )
}

// A watch together adventure card: the big thumbnail film look, the drawn
// frame as its picture, snuggle up framing, and complete ones stay open
// because the redo IS the feature (2 more stars every rewatch).
function AdventureCard({ adventure, token }: { adventure: KidAdventure; token: string }) {
  const done = adventure.done
  return (
    <a href={`/k/${token}/adventures/${adventure.code}`} style={bigCardShell(done)}>
      <CardFace
        seed={adventure.code} done={done}
        image={adventure.posterUrl ?? undefined}
        emoji={done ? '🏆' : '🍿'}
        title={adventure.title}
        subtitle={done
          ? `Done${adventure.timesCompleted > 1 ? ` ×${adventure.timesCompleted}` : ''}! Watch again for 2 more stars ⭐`
          : 'Snuggle up with your grown up · worth 10 stars'}
        pill="⭐ 10"
        actionIcon={done ? '↻' : '▶'}
      />
    </a>
  )
}

// ── Big thumbnail cards ── the tidy, joyful look Justin asked for: one
// cheerful picture banner per card, then a bold title, a plain line and a
// round tap mark. A drawn image fills the banner when there is one, else a
// bright gradient carries a big emoji. Newsletter warm, kid huge.
const CARD_GRADIENTS = [
  'linear-gradient(140deg,#FFD86B,#FF9E7A)',
  'linear-gradient(140deg,#8FD3FF,#7EA6FF)',
  'linear-gradient(140deg,#FFB0C8,#FF8FA8)',
  'linear-gradient(140deg,#9EE6C4,#54C79A)',
  'linear-gradient(140deg,#C7B2FF,#9B8CFF)',
  'linear-gradient(140deg,#FFC97A,#FF9F5A)',
]
// A stable pick from a string, so a card keeps its colour across renders
// (no Math.random, which would reshuffle every paint).
function gradientFor(seed: string): string {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  return CARD_GRADIENTS[h % CARD_GRADIENTS.length]
}

// My week: seven little bars, one per day, taller the more the child did,
// with today ringed in gold, and the plain line that turns the week's stars
// into minutes. Deliberately simple: a child reads their own effort at a
// glance and sees exactly what it is worth.
const SCHOOL_KIND_EMOJI: Record<string, string> = {
  kit: '🎒', payment: '💷', homework: '📖', event: '📅', deadline: '⏰', notice: '📌',
}

// The child's own school reminder banner. Calm and gold most of the day, and
// as a timed one nears (in the last hour, or once it is passed) it turns red
// and gives a soft pulse, so a dentist at nine reaches the child too. It
// re-checks the clock every half minute so the red arrives on its own.

// Our family deal: a simple, warm popup that lays out the deal the child lives
// by, in their own words. How it works, the exchange rate, a good amount of
// screen a day, and what they are saving for right now. No dashes, no rules
// shouted, just the deal they can keep an eye on any time.
export function FamilyDeal({ onClose, recommendedMinutes, goal, bankBalance, goalRedeemed, agreementItems = [], agreementSigned = false, agreementParentSigned = false, agreementChildSigned = false, contractRule, contractAgreedAt = null, token }: {
  onClose: () => void
  recommendedMinutes: number
  goal: { title?: string; stars_needed?: number; achieved_at?: string | null } | null
  bankBalance: number
  goalRedeemed: boolean
  agreementItems?: { title: string; body: string; emoji?: string; why?: string | null }[]
  agreementSigned?: boolean
  /** The parent's signature on its own, so the child's agree can say whether the deal is now agreed by both. */
  agreementParentSigned?: boolean
  /** The child's own signature. When false and the promises are there, the child gets I agree. */
  agreementChildSigned?: boolean
  // The timer rule this child agreed on their first run, read only here once
  // it is locked in. The child never edits it from their side.
  contractRule?: string
  contractAgreedAt?: string | null
  // The child's own link, so the fridge print is one tap from here.
  token?: string
}) {
  // Which agreed promise is open to read. One at a time keeps the deal tidy.
  const [openPromise, setOpenPromise] = useState<number | null>(null)
  // ── THE CHILD'S OWN I AGREE (14 September 2026) ─────────────────────────
  //
  // Justin: "we need to agree ... appears on child phone". The promises were
  // on the phone; the child's signature was a box the parent ticked for them
  // in the builder. Their tap, on their screen, posts to the token scoped
  // deal-agree route and the line under turns green the same instant. Held
  // locally too, so a slow save never shows the button twice.
  const [childAgreed, setChildAgreed] = useState(agreementChildSigned || agreementSigned)
  const [agreeing, setAgreeing] = useState(false)
  const [agreeFailed, setAgreeFailed] = useState(false)
  const bothAgreed = agreementSigned || (childAgreed && agreementParentSigned)
  const agree = async () => {
    if (agreeing || !token) return
    setAgreeing(true)
    setAgreeFailed(false)
    try {
      const res = await fetch('/api/kid/deal-agree', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data?.ok) throw new Error('agree failed')
      setChildAgreed(true)
    } catch {
      setAgreeFailed(true)
    } finally {
      setAgreeing(false)
    }
  }
  const rows: { icon: KidIconName; iconColor: string; tint: string; title: string; body: string }[] = [
    { icon: 'jobs', iconColor: 'var(--terracotta-dark)', tint: 'var(--terracotta-lt)', title: 'You do jobs', body: 'Real world jobs your grown up sets, like tidying up or reading.' },
    { icon: 'star', iconColor: 'var(--terracotta-dark)', tint: 'var(--terracotta-lt)', title: 'Jobs earn stars', body: `Every job gives you stars. One star is worth ${STAR_MINUTES} minutes of screen time.` },
    { icon: 'time', iconColor: '#2F8F6B', tint: 'var(--tint-sage)', title: 'Stars buy screen time', body: `You choose when to use them. A good amount of screen a day is about ${recommendedMinutes} minutes.` },
  ]
  if (goal?.title && !goalRedeemed) {
    rows.push({ icon: 'deal', iconColor: '#3D739A', tint: 'var(--tint-blue, #E4ECF7)', title: `Saving for ${goal.title}`, body: `You have ${bankBalance} of ${goal.stars_needed} stars so far. Keep going!` })
  }
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 130, background: 'rgba(26,26,46,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 420, maxHeight: '86vh', overflowY: 'auto', background: 'var(--cream)', borderRadius: 'var(--radius-card)', padding: '22px 20px', boxShadow: '0 20px 50px -16px rgba(26,26,46,0.4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', letterSpacing: '-0.01em' }}>
            <KidIcon name="deal" size={24} color="var(--terracotta-dark)" /> Our family deal
          </span>
          <button className="tap-target" onClick={onClose} aria-label="Close" style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', background: '#fff', cursor: 'pointer', fontSize: 'var(--text-lg)', color: 'var(--ink-muted)', flexShrink: 0 }}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'flex', gap: '13px', alignItems: 'center', background: '#fff', borderRadius: 'var(--radius-btn)', padding: '13px 15px' }}>
              <span style={{ width: 42, height: 42, borderRadius: 'var(--radius-tile)', background: r.tint, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><KidIcon name={r.icon} size={23} color={r.iconColor} /></span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{r.title}</div>
                <div style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, marginTop: '2px' }}>{r.body}</div>
              </div>
            </div>
          ))}
        </div>
        {/* The timer rule the child agreed on their first run: locked in, read
            only, with the date it was agreed together. Both sides see the
            same rule, and the child never edits it from here. */}
        {contractRule && (
          <div style={{ marginTop: '18px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
              My timer rule
            </div>
            <div style={{ background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)', borderRadius: 'var(--radius-tile)', padding: '13px 15px' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.45, margin: 0 }}>
                {contractRule}
              </p>
              {contractAgreedAt && (
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--terracotta-dark)', margin: '8px 0 0' }}>
                  ✓ Agreed together on {new Date(contractAgreedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              )}
            </div>
          </div>
        )}

        {/* The real contract: what this family actually agreed and signed
            together. Each promise is a tappable card the child can open to
            read, so the deal they made is always here in their own app. */}
        {agreementItems.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '10px' }}>
              What we agreed together
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {agreementItems.map((it, i) => {
                const open = openPromise === i
                return (
                  <div key={i} style={{ background: '#fff', borderRadius: 'var(--radius-tile)', overflow: 'hidden' }}>
                    <button
                      onClick={() => setOpenPromise(open ? null : i)}
                      aria-expanded={open}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', cursor: 'pointer', padding: '13px 15px', textAlign: 'left' }}
                    >
                      <span style={{ width: 34, height: 34, borderRadius: '10px', background: 'var(--terracotta-lt)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-md)', lineHeight: 1 }}>{it.emoji ? <span aria-hidden>{it.emoji}</span> : <KidIcon name="deal" size={18} color="var(--terracotta-dark)" />}</span>
                      <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{it.title}</span>
                      <span aria-hidden style={{ flexShrink: 0, fontSize: 'var(--text-md)', color: 'var(--ink-muted)', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}>›</span>
                    </button>
                    {open && (
                      <div style={{ padding: '0 15px 14px 59px', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
                        {it.body}
                        {it.why && (
                          <span data-why style={{ display: 'block', marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)' }}>
                            Why: {it.why}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            {bothAgreed ? (
              <p data-deal-agreed style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--retro-green-dark, var(--deep-teal))', margin: '10px 2px 0', textAlign: 'center' }}>
                ✓ You and your grown up agreed this together
              </p>
            ) : childAgreed ? (
              <p data-deal-agreed style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--retro-green-dark, var(--deep-teal))', margin: '10px 2px 0', textAlign: 'center' }}>
                ✓ You agreed. Your grown up signs on their side.
              </p>
            ) : token ? (
              <div data-deal-agree style={{ marginTop: '12px', background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)', borderRadius: 'var(--radius-tile)', padding: '13px 15px' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.45, margin: 0 }}>
                  Your turn. Read the promises, then say if you agree.
                </p>
                <button
                  type="button"
                  onClick={agree}
                  disabled={agreeing}
                  style={{ width: '100%', marginTop: '10px', background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: '15px', padding: '13px', cursor: agreeing ? 'default' : 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', boxShadow: '0 5px 0 var(--terracotta-dark)' }}
                >
                  {agreeing ? 'Saving' : 'I agree ✓'}
                </button>
                {agreeFailed && (
                  <p style={{ fontSize: 'var(--text-sm)', color: '#B93B3F', margin: '8px 0 0', lineHeight: 1.45 }}>
                    That did not save. Have another go in a moment.
                  </p>
                )}
              </div>
            ) : null}
            {/* The child can ask to change a promise, with a reason, and their
                grown up decides (16 October 2026, migration 381). Agreeing is
                not the end of their say. */}
            {token && <KidDealChangeAsk token={token} promises={agreementItems.map(it => ({ title: it.title, emoji: it.emoji }))} />}
          </div>
        )}

        {/* The deal on the fridge, printed from the child's own side. They
            should not have to ask a grown up to log in to get it on the wall. */}
        {token && (
          <a
            href={`/k/${token}/deal`}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', marginTop: '14px', background: '#fff', color: 'var(--ink)', border: '1.5px solid var(--border)', borderRadius: '15px', padding: '13px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)' }}
          >
            🖨️ Print it for the fridge
          </a>
        )}

        <button onClick={onClose} style={{ width: '100%', marginTop: '10px', background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: '15px', padding: '14px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', boxShadow: '0 5px 0 var(--terracotta-dark)' }}>
          Got it!
        </button>
      </div>
    </div>
  )
}

// Make it mine: the child picks their buddy and their colour. Their choice, not
// an assumption about them. Saves instantly and the whole app takes the accent.
function MakeItMine({ onClose, chosenBuddy, chosenAccent, earnedStages = 0, completedStreaks = 0, onPick }: {
  onClose: () => void
  chosenBuddy: string
  chosenAccent: string
  earnedStages?: number
  completedStreaks?: number
  onPick: (next: { buddy?: string; accent?: string }) => void
}) {
  const preview = resolveTheme(chosenAccent)
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 130, background: 'rgba(26,26,46,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 420, maxHeight: '86vh', overflowY: 'auto', background: 'var(--cream)', borderRadius: 'var(--radius-card)', padding: '22px 20px', boxShadow: '0 20px 50px -16px rgba(26,26,46,0.4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', letterSpacing: '-0.01em' }}>
            <KidIcon name="star" size={22} color="var(--terracotta-dark)" /> Make it mine
          </span>
          <button className="tap-target" onClick={onClose} aria-label="Close" style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', background: '#fff', cursor: 'pointer', fontSize: 'var(--text-lg)', color: 'var(--ink-muted)', flexShrink: 0 }}>✕</button>
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>Pick your buddy</div>
        {/* How a child gets a new Friend, said plainly right where they ask it.
            A padlock on its own only raises the question, so the answer sits
            above the row and the streak bar underneath shows exactly how close
            the next Friend is. */}
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', lineHeight: 1.45, margin: '0 0 10px' }}>
          DiGi is always yours. You earn a new Planet Friend every time you keep your jobs going, so the locked ones join you as you go.
        </p>
        <div style={{ display: 'flex', gap: '9px', marginBottom: '12px', flexWrap: 'wrap' }}>
          {Object.entries(BUDDY_MAP).map(([id, b]) => {
            const locked = typeof b.stageId === 'number' && b.stageId > earnedStages
            const on = chosenBuddy === id
            return (
              <button
                key={id}
                onClick={() => { if (!locked) onPick({ buddy: id }) }}
                aria-pressed={on}
                aria-disabled={locked}
                aria-label={locked ? `${b.name}, not earned yet` : b.name}
                style={{ flex: '1 0 26%', minWidth: 72, cursor: locked ? 'not-allowed' : 'pointer', background: '#fff', border: on ? '3px solid var(--ink)' : '2px solid transparent', borderRadius: 'var(--radius-btn)', padding: '8px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: locked ? 0.7 : 1, position: 'relative' }}
              >
                <span style={{ width: 56, height: 56, borderRadius: '50%', overflow: 'hidden', background: '#FFF7E8', display: 'flex', alignItems: 'center', justifyContent: 'center', filter: locked ? 'grayscale(1)' : 'none' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {id === 'digi'
                    ? <img src={b.img} alt="" style={{ width: 40, height: 40 }} />
                    : <img src={b.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)' }}>
                  {locked ? `🔒 ${b.name}` : b.name}
                </span>
                {/* The visible unlock line: a tooltip never shows on a phone, so
                    the one who needs it most could not read it. Each locked
                    Friend says exactly what IT costs, not a vague keep going, so
                    a child can see that Pebble is close and Cosmo is a way off. */}
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: locked ? 'var(--terracotta-dark)' : '#2F8F6B', textAlign: 'center', lineHeight: 1.2 }}>
                  {locked
                    ? (() => {
                        const away = streaksToUnlockFriend(b.stageId ?? 0, completedStreaks)
                        return away === 1 ? '1 streak away' : `${away} streaks away`
                      })()
                    : id === 'digi' ? 'Always yours' : 'Yours ✓'}
                </span>
              </button>
            )
          })}
        </div>

        {/* Exactly how close the next Friend is, in the child's own numbers.
            This copy stays. The three inside the tabs went to a single bar above
            them, which covers every tab by sitting over all of them, but this is
            a modal drawn on top of the screen and nothing behind it shows
            through. It is also the one place the bar is most earned: a child
            reading what each locked Friend costs is exactly who wants to know
            how close the next one is. */}
        <div style={{ marginBottom: '18px' }}>
          <StreakBar completedStreaks={completedStreaks} />
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '10px' }}>Pick your background</div>
        {/* The colour bar: each swatch is the real background it sets, so the
            child picks the whole screen, not a ring. A live preview strip sits
            above it so the change is obvious before they even close. */}
        <div style={{ height: 54, borderRadius: 'var(--radius-tile)', background: preview.bg, marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid rgba(26,26,46,0.12)' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: preview.ink }}>My app</span>
        </div>
        <div style={{ display: 'flex', gap: '9px', marginBottom: '16px', overflowX: 'auto', paddingBottom: '4px' }}>
          {PICKER_ACCENTS.map(id => {
            const a = resolveTheme(id)
            const on = chosenAccent === id
            return (
              <button key={id} onClick={() => onPick({ accent: id })} aria-label={a.name} aria-pressed={on} style={{ flexShrink: 0, cursor: 'pointer', background: 'none', border: 'none', padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: 50, height: 50, borderRadius: 'var(--radius-tile)', background: a.bg, boxShadow: on ? '0 0 0 3px #fff, 0 0 0 6px var(--ink)' : 'inset 0 0 0 1.5px rgba(26,26,46,0.12)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: on ? 'var(--ink)' : 'var(--ink-soft)' }}>{a.name}</span>
              </button>
            )
          })}
        </div>

        {/* The mix your own hue slider lived here until 10 August 2026.
            Justin, from the sheet on Teo's phone: "Don't need slider here."
            Six named pastels are the choice; a child who mixed a colour before
            it went keeps it, because resolveTheme still reads the stored
            h<hue> value and the preview strip shows it. */}
        <button onClick={onClose} style={{ width: '100%', background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: '15px', padding: '14px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', boxShadow: '0 5px 0 var(--terracotta-dark)' }}>
          That&apos;s mine!
        </button>
      </div>
    </div>
  )
}

function NotesFromGrownUp({ token, notes }: {
  token: string
  notes: { id: string; kind: string; title: string; body: string; read: boolean }[]
}) {
  // Already read notes fold away, so the card only ever shows what is new to
  // read. Tapping Got it marks it read on the server and tucks it away, but it
  // still lives in their app history for the grown up.
  const [dismissed, setDismissed] = useState<Set<string>>(() => new Set(notes.filter(n => n.read).map(n => n.id)))
  const visible = notes.filter(n => !dismissed.has(n.id))
  if (visible.length === 0) return null

  const gotIt = (id: string) => {
    setDismissed(prev => { const next = new Set(prev); next.add(id); return next })
    fetch('/api/child-share', {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, id }),
    }).catch(() => { /* it still shows read on next open */ })
  }

  return (
    <div style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {visible.map(n => (
        <div key={n.id} style={{ background: '#fff', borderRadius: 'var(--radius-card)', padding: '16px 18px', boxShadow: '0 5px 0 rgba(0,0,0,0.14)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 9 }}>
            <span style={{ fontSize: 'var(--text-xl)', lineHeight: 1 }}>💛</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--terracotta-dark)' }}>
              A note for you
            </span>
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.6, fontStyle: 'italic', margin: '0 0 14px' }}>
            {n.body}
          </p>
          <button
            onClick={() => gotIt(n.id)}
            style={{
              width: '100%', padding: '12px', borderRadius: 'var(--radius-tile)', border: 'none', cursor: 'pointer',
              background: 'var(--terracotta)', color: 'var(--ink)',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
              boxShadow: '0 4px 0 var(--terracotta-dark)',
            }}
          >
            Got it, thank you 💛
          </button>
        </div>
      ))}
    </div>
  )
}

// The star chart's front door on the printables tab. Exported so the ref
// fixture can render the real card logged out, the KidSchoolBanner precedent.
export function KidStarChartHero({ token }: { token: string }) {
  return (
    <a
      href={`/k/${token}/star-chart`}
      onClick={() => playKidSound('tap')}
      style={{
        display: 'flex', alignItems: 'center', gap: 13, textDecoration: 'none',
        background: '#fff', border: '2px solid var(--terracotta)', borderRadius: 'var(--radius-card)',
        boxShadow: '0 5px 0 var(--terracotta-dark)', padding: '14px 16px', marginBottom: 12,
      }}
    >
      <span aria-hidden style={{
        width: 48, height: 48, borderRadius: 'var(--radius-tile)', background: 'var(--terracotta-lt)', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-2xl)',
      }}>
        ⭐
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.15 }}>
          My star chart
        </span>
        <span style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', lineHeight: 1.4, marginTop: 2 }}>
          Print it for the fridge with your own jobs on it. Do the week on paper and your grown up puts the stars in your bank.
        </span>
      </span>
      <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--terracotta-dark)' }}>
        →
      </span>
    </a>
  )
}

// The bucket list builder's front door, right under the star chart's.
// Justin, 12 August 2026: "but should be on child app also." Same builder
// as the parent dashboard, reached the child's way.
export function KidBucketHero({ token }: { token: string }) {
  return (
    <a
      href={`/k/${token}/bucket`}
      onClick={() => playKidSound('tap')}
      style={{
        display: 'flex', alignItems: 'center', gap: 13, textDecoration: 'none',
        background: '#fff', border: '2px solid var(--border)', borderRadius: 'var(--radius-card)',
        boxShadow: '0 4px 0 var(--border)', padding: '14px 16px', marginBottom: 12,
      }}
    >
      <span aria-hidden style={{
        width: 48, height: 48, borderRadius: 'var(--radius-tile)', background: 'var(--tint-sage, #EAF3EE)', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-2xl)',
      }}>
        🪣
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.15 }}>
          Build your bucket list
        </span>
        <span style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', lineHeight: 1.4, marginTop: 2 }}>
          Pick what you want to do, write your own, print it for the fridge. Finish the page for 5 stars.
        </span>
      </span>
      <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--terracotta-dark)' }}>
        →
      </span>
    </a>
  )
}

// Exported so ref-kid-week can render it. Neither of its two shapes is
// reachable by clicking: one needs a school reminder due today on a real kid
// link, the other needs a week with something on it and nothing today.
export function KidSchoolBanner({ items, token, weekCount, slim = false }: {
  items: KidSchoolToday[]; token: string; weekCount: number
  /** One line on the home (13 October 2026): the day leads, the diary is a door. */
  slim?: boolean
}) {
  // null until mounted, so the first client render matches the server and the
  // red only arrives once the clock is ticking on the child's own device.
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    if (!items.some(i => i.time)) return
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [items])

  // Nothing today or tomorrow. Still a door, never null: since the reorder
  // made the diary the first thing on the page and the child can add their
  // own entries, an absent block would hide the way in on exactly the quiet
  // day a child has something to put on it. A slim door rather than a card
  // announcing an absence, and when the whole diary is empty the door says
  // what adding is for.
  //
  // Justin, 8 August 2026: "we could build same viewer on child's phone so
  // they can see their week." The week is the answer to "is Cubs Thursday or
  // Friday", which is asked on a day when nothing is due, so the way in
  // cannot depend on something being due.
  if (!items.length) {
    return (
      <a
        href={`/k/${token}/week`}
        style={{
          display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none',
          background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
          boxShadow: 'var(--lift)', padding: '10px 14px 10px 10px', marginBottom: 16,
        }}
      >
        {/* The drawn calendar in a crayon well (the Happy Newspaper pass). */}
        <span aria-hidden style={{ width: 48, height: 48, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box', background: CRAYON.paper, border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <HappyIcon name="calendar" size={32} />
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
            My calendar
          </span>
          <span style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--ink-muted)', marginTop: 1 }}>
            {weekCount === 0 ? 'Nothing on it yet. Add PE kit, clubs and homework' : 'Nothing due today. See the week, add your own'}
          </span>
        </span>
        <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink-muted)' }}>›</span>
      </a>
    )
  }

  const today = new Date(now ?? Date.now()).toISOString().slice(0, 10)
  const urgentOf = (time: string | null): boolean => {
    if (!time || now == null) return false
    const at = new Date(`${today}T${time.length === 5 ? `${time}:00` : time}`).getTime()
    if (Number.isNaN(at)) return false
    const mins = (at - now) / 60000
    return mins <= 60 // in the last hour, or already passed
  }
  // Tomorrow's items sit in their own calm heads up so the child can get
  // ready the night before, the same nudge their grown up gets. Today's
  // items lead and can go red as a timed one nears.
  const todayItems = items.filter(i => (i.when ?? 'today') === 'today')
  const tomorrowItems = items.filter(i => i.when === 'tomorrow')
  // Homework further off, from its first early reminder (lib/school/lead-up.ts).
  const soonItems = items.filter(i => i.when === 'soon').sort((a, b) => (a.daysLeft ?? 99) - (b.daysLeft ?? 99))
  const soonLine = (i: KidSchoolToday) => `Due in ${i.daysLeft} days, a little bit at a time ⭐`
  const anyUrgent = todayItems.some(i => urgentOf(i.time))

  // THE SLIM LINE (13 October 2026). Justin moved the five a day to the top,
  // so the diary is one line under the reward card: what is due today by name,
  // tomorrow as a count, the time chip going red as a timed one nears, and the
  // whole line the door to the week, where the full list and adding live.
  if (slim) {
    const lead = todayItems.length > 0 ? todayItems : tomorrowItems.length > 0 ? tomorrowItems : soonItems.slice(0, 1)
    const hotTime = todayItems.find(i => urgentOf(i.time))?.time ?? null
    const names = lead.slice(0, 2).map(i => i.title).join(', ') + (lead.length > 2 ? ` and ${lead.length - 2} more` : '')
    const sub = todayItems.length > 0
      ? (tomorrowItems.length > 0 ? `Today. Tomorrow: ${tomorrowItems.length} more` : 'Today')
      : tomorrowItems.length > 0 ? 'Tomorrow, get it ready tonight'
      : `Due in ${soonItems[0].daysLeft} days, a little bit at a time`
    return (
      <a
        data-school-slim
        href={`/k/${token}/week`}
        style={{
          display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none',
          background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
          boxShadow: 'var(--lift)', padding: '10px 14px 10px 10px', marginBottom: 16,
        }}
      >
        <span aria-hidden style={{ width: 44, height: 44, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box', background: anyUrgent ? '#FDECEC' : CRAYON.paper, border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <HappyIcon name="bag" size={30} />
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {names}
          </span>
          <span style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--ink-muted)', marginTop: 1 }}>
            {sub}
          </span>
        </span>
        {hotTime && (
          <span style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, padding: '3px 9px', borderRadius: 'var(--radius-pill)', background: '#FDECEC', color: '#B93B3F' }}>
            {hotTime}
          </span>
        )}
        <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink-muted)' }}>›</span>
      </a>
    )
  }

  const row = (i: KidSchoolToday, hot: boolean) => (
    <div key={i.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <span style={{ fontSize: 'var(--text-lg)', flexShrink: 0 }}>{SCHOOL_KIND_EMOJI[i.kind] ?? '📌'}</span>
      <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
        {i.title}
      </span>
      {i.time && (
        <span style={{
          flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
          padding: '3px 9px', borderRadius: 'var(--radius-pill)',
          background: hot ? '#FDECEC' : 'var(--tint-sage)',
          color: hot ? '#B93B3F' : 'var(--ink-soft)',
        }}>
          {i.time}
        </span>
      )}
    </div>
  )

  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-card)', padding: '14px 16px', marginBottom: '16px',
      border: anyUrgent ? '2.5px solid #E5484D' : 'var(--edge)',
      boxShadow: anyUrgent ? '0 4px 0 #B93B3F' : 'var(--lift)',
      animation: anyUrgent ? 'gcKidSchoolPulse 1.3s ease-in-out infinite' : undefined,
    }}>
      <style>{`@keyframes gcKidSchoolPulse { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-2px) } }`}</style>

      {todayItems.length > 0 && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 900, color: anyUrgent ? '#B93B3F' : 'var(--ink)', marginBottom: '9px' }}>
            <HappyIcon name="calendar" size={26} />
            {anyUrgent ? 'Don’t forget, it is nearly time' : 'To remember today'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {todayItems.map(i => row(i, urgentOf(i.time)))}
          </div>
        </>
      )}

      {tomorrowItems.length > 0 && (
        <div style={{ marginTop: todayItems.length > 0 ? '12px' : 0, paddingTop: todayItems.length > 0 ? '12px' : 0, borderTop: todayItems.length > 0 ? '1px solid var(--border)' : 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 900, color: 'var(--ink)', marginBottom: '9px' }}>
            <HappyIcon name="bag" size={26} />
            Tomorrow, get it ready tonight
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {tomorrowItems.map(i => row(i, false))}
          </div>
        </div>
      )}

      {soonItems.length > 0 && (
        <div style={{ marginTop: todayItems.length + tomorrowItems.length > 0 ? '12px' : 0, paddingTop: todayItems.length + tomorrowItems.length > 0 ? '12px' : 0, borderTop: todayItems.length + tomorrowItems.length > 0 ? '1px solid var(--border)' : 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 900, color: 'var(--ink)', marginBottom: '9px' }}>
            <HappyIcon name="calendar" size={26} />
            Coming up
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {soonItems.map(i => (
              <div key={i.id}>
                {row(i, false)}
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--ink-muted)', marginLeft: 34 }}>{soonLine(i)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* And the rest of the week, one tap away. Under the two days that
          actually matter, never above them: today is the thing a child needs
          and the week is the thing they occasionally want. */}
      <a
        href={`/k/${token}/week`}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: '12px',
          textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'var(--text-base)', color: 'var(--terracotta-dark)',
        }}
      >
        See my calendar →
      </a>
    </div>
  )
}

function KidWeekChart({ data, weekStars, friend }: { data: { label: string; count: number; today: boolean }[]; weekStars: number; friend: { name: string; img: string } | null }) {
  // A child reads a week best as a simple row of days they showed up on, the
  // Duolingo and Finch way: a day with a quest is a day their Friend sits on,
  // a quiet day is quiet, today wears the coral edge. No bar heights to
  // decode, no floating numbers. The framing is days shown up, never a day
  // missed, so it celebrates the habit and never nags. It was a butter circle
  // with a butter star until the Kenji note (14 September 2026); the row is
  // KidWeekCalendar now, the same one under the five a day and in the book.
  const activeDays = data.filter(d => d.count > 0).length
  const headline =
    activeDays === 0 ? 'A fresh week, let us go!'
    : activeDays >= 6 ? `Amazing, ${activeDays} days this week!`
    : activeDays >= 3 ? `Great going, ${activeDays} days this week`
    : `${activeDays} day${activeDays === 1 ? '' : 's'} this week, keep it up`
  const today = data.findIndex(d => d.today)
  return (
    <div style={{ marginBottom: '14px' }}>
      <KidWeekCalendar
        days={data.map((d, i) => ({ letter: d.label, done: d.count > 0, isToday: d.today, ahead: today >= 0 && i > today }))}
        friend={friend}
        title="Quest days"
        count={{ n: activeDays, of: 7, word: 'days' }}
        line={headline}
        tone="green"
      />
      <div style={{ marginTop: '10px', textAlign: 'center', background: 'var(--tint-sage)', borderRadius: '11px', padding: '10px' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
          ⭐ {weekStars} stars earned = {weekStars * STAR_MINUTES} minutes of screen time
        </span>
      </div>
    </div>
  )
}

function bigCardShell(done: boolean): React.CSSProperties {
  return {
    display: 'block', width: '100%', textAlign: 'left', padding: 0,
    background: '#fff', border: 'none', borderRadius: 'var(--radius-card)', overflow: 'hidden',
    textDecoration: 'none', cursor: done ? 'default' : 'pointer',
    boxShadow: done ? '0 2px 0 rgba(0,0,0,0.10)' : '0 5px 0 rgba(0,0,0,0.16)',
    transform: done ? 'translateY(3px)' : 'none',
  }
}

function SectionHead({ icon, kidIcon, children }: { icon?: string; kidIcon?: KidIconName; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '16px 0 3px' }}>
      {kidIcon
        ? <span style={{ display: 'flex', lineHeight: 1 }}><KidIcon name={kidIcon} size={20} color="var(--ink)" /></span>
        : <span style={{ fontSize: 'var(--text-lg)', lineHeight: 1 }}>{icon}</span>}
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', letterSpacing: '-0.01em' }}>
        {children}
      </span>
    </div>
  )
}

// A compact thumbnail row: the artwork small on the left, the words and the
// action on the right, so a whole tab of lessons scans like the quests list
// instead of a long stack of tall banners. Crisper, shorter, same pictures.
function CardFace({
  emoji, title, subtitle, seed, done, image, pill, actionIcon, isNew,
}: {
  emoji: string; title: string; subtitle: string; seed: string; done: boolean
  image?: string; pill?: string; actionIcon: string; isNew?: boolean
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '11px 13px' }}>
      <div style={{ position: 'relative', width: 76, height: 76, borderRadius: '15px', flexShrink: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: image ? '#EFE9DD' : gradientFor(seed) }}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={{ fontSize: 'var(--text-3xl)', lineHeight: 1, filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.18))' }}>{emoji}</span>
        )}
        {pill && (
          <span style={{ position: 'absolute', bottom: '5px', left: '5px', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink)', background: 'rgba(255,255,255,0.9)', borderRadius: 'var(--radius-pill)', padding: '2px 7px' }}>
            {pill}
          </span>
        )}
        {isNew && (
          <span style={{ position: 'absolute', top: '4px', right: '4px', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: '#fff', background: 'var(--coral, #D4600A)', borderRadius: 'var(--radius-pill)', padding: '2px 6px', letterSpacing: '0.05em', textTransform: 'uppercase', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
            New
          </span>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        {done && (
          <span style={{ display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: '#1F7A54', letterSpacing: '0.06em', textTransform: 'uppercase', background: '#D4EDDF', borderRadius: 'var(--radius-pill)', padding: '2px 8px', marginBottom: '4px' }}>
            ✓ Done
          </span>
        )}
        <span style={{
          display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.22,
        }}>
          {title}
        </span>
        <span style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-muted)', marginTop: '2px', lineHeight: 1.35 }}>
          {subtitle}
        </span>
      </div>
      <span style={{
        width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: done ? 'var(--terracotta)' : 'var(--cream)',
        border: done ? 'none' : '2.5px dashed var(--ink-light)',
        fontSize: 'var(--text-lg)',
      }}>
        {done ? '✓' : actionIcon}
      </span>
    </div>
  )
}
