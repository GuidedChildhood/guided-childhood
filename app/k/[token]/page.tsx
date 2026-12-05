import { starsStillOwed, type DebtRow } from '@/lib/quests/debt'
import { notFound } from 'next/navigation'
import { ukToday } from '@/lib/kid/five-a-day'
import type { DrawnKey } from '@/components/printables/drawn'
import { createAdminClient } from '@/lib/supabase/admin'
import { liveBookingForChild } from '@/lib/lessons/watch-bookings-server'
import { readKidJobs } from '@/lib/kid/jobs-read'
import { kidNotes } from '@/lib/kid/note-text'
import { getStarBanks } from '@/lib/quests/bank'
import { starLessonTitles } from '@/lib/quests/star-lesson-catalogue'
import { getHolidayBanks, holidayBankLine } from '@/lib/quests/holiday-bank'
import { getFamilyRegion } from '@/lib/learning/region'
import { KID_LESSONS, kidLessonBaseTitle } from '@/lib/quests/kid-lessons'
import { getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { getParentLessons, getCompletionsForChild } from '@/lib/lessons/parent-lessons'
import { getActiveSession, isAskLive } from '@/lib/quests/device-time'
import { getMinutesUsedToday } from '@/lib/quests/usage'
import { getTimeSettings, getCoreUsedToday, checkProtectedWindow, PROTECTED_CHILD_LINE } from '@/lib/quests/time-tiers'
import { recommendedDailyMinutes } from '@/lib/quests/screen-balance'
import { dealLinesFrom } from '@/lib/content/agreement-clauses'
import { promisesFrom } from '@/lib/content/agreement-promises'
import { hasFullAccess } from '@/lib/access'
import { hasSchoolPass } from '@/lib/school-pass'
import { contractLevelFor } from '@/lib/content/kid-contract'
import { getPrintable } from '@/lib/printables/registry'
import { isChildVisible, isHeldForHolidays, type ChildVisibleAction } from '@/lib/school/child-items'
import { LEAD_KINDS, daysBetween, showFrom } from '@/lib/school/lead-up'
import { earnedFriends, streakCurrency } from '@/lib/pathway/streak-unlock'
import { buildPassportSections } from '@/lib/pathway/passport-sections'
import { getPassedStageQuizzes } from '@/lib/pathway/stage-quiz-status'
import { isStageStamped } from '@/lib/pathway/stamped'
import { stampedStages } from '@/lib/pathway/stamp-store'
import { loadRecordBook, kidStepsFrom, type KidSteps } from '@/lib/pathway/record-book-server'
import { passportStageFor } from '@/lib/lessons/school-path'

const BOOK_STAGE_NUM: Record<string, number> = { foundation: 1, builder: 2, explorer: 3, shaper: 4, independent: 5 }
import { getReadinessAreas } from '@/lib/pathway/readiness-areas'
import { getAllStagesProgress, type StageId } from '@/lib/pathway/progress'
import type { Stamp as PassportStamp } from '@/components/pathway/PassportStamps'

// The five stages, in order, so the child's read only book prints the same
// spine the parent's does. Named here rather than imported because the parent
// page builds them inline too and there is no shared list yet.
const STAGE_ORDER: StageId[] = ['foundation', 'builder', 'explorer', 'shaper', 'independent']
const STAGE_TITLES = ['Foundation', 'Builder', 'Explorer', 'Shaper', 'Independent']
const STAGE_AGES = ['4 to 7', '8 to 10', '11 to 13', '13 to 15', '16 plus']
import { starWeekStart } from '@/lib/quests/star-week'
import KidQuestScreen from './KidQuestScreen'
import { tierFor } from '@/lib/planet/logic'
import { PLANET_FRIENDS_LIVE } from '@/lib/planet/flag'
import { toFamilyDevice, type FamilyDevice, type FamilyDeviceRow } from '@/lib/devices/family'
import { getStickerBook } from '@/lib/stickers/book'
import { loadChildLessonPath } from '@/lib/pathway/lesson-path-server'
import { lessonStageFor } from '@/lib/lessons/school-path'
import { missionPaidAt } from '@/lib/quests/mission-paid'
import { stickerArt } from '@/lib/stickers/catalog'
import type { KidSticker } from '@/components/kid/KidStickers'
import { stillWaiting, opensOnDay } from '@/lib/lessons/heavy'
import { SINCE_WINDOW_MS, type SinceItem } from '@/lib/kid/grown-up-link'
import { readCallsGrownUp } from '@/lib/kid/calls-grown-up'

// The kid's own screen. Opened from the private link their parent sends,
// no account, no login, nothing to install. Today's quests, big ticks,
// their star count and what they are saving for. The token scopes
// everything; no parent data is reachable from here.

export const dynamic = 'force-dynamic'

// On a child's Home Screen this page is called My Quests, opens full
// screen like a real app (which is also what lets reminders work on
// iPhone), and wears the DiGi star icon from apple-icon.tsx.
export const metadata = {
  title: 'My Quests ⭐',
  appleWebApp: { capable: true, title: 'My Quests', statusBarStyle: 'black-translucent' as const },
}

export default async function KidPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  if (!/^[0-9a-f]{18}$/.test(token)) notFound()

  const supabase = createAdminClient()
  const { data: link } = await supabase
    .from('kid_links')
    .select('user_id, child_id, last_seen_at')
    .eq('token', token)
    .maybeSingle()
  if (!link) notFound()

  const today = new Date().toISOString().slice(0, 10)
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10)
  const weekAgoIso = new Date(Date.now() - 7 * 86400000).toISOString()
  // THE CHILD'S DAY IS THE LONDON DAY. The day store keys kid_days by
  // ukToday(), so every read of that table has to build its keys the same
  // way. A UTC key drifts one day late from 11pm in British Summer Time, and
  // a day finished then would draw as not done on the week row. Anchored at
  // noon UTC so a date shift never crosses midnight.
  const todayUk = ukToday()
  const dayStrUk = (o: number) => { const d = new Date(`${todayUk}T12:00:00Z`); d.setUTCDate(d.getUTCDate() - o); return d.toISOString().slice(0, 10) }

  // A read that may throw (a table or column that lands with a later migration,
  // a dropped connection) resolves to null instead, so it can sit inside a
  // Promise.all wave without one failure rejecting every other read in the
  // wave. Each caller below then falls back exactly as its old try/catch did.
  // Reads that were never guarded stay unguarded: a throw there took the page
  // down before and still does.
  const soft = <T,>(p: PromiseLike<T>): Promise<T | null> => Promise.resolve(p).catch(() => null)

  // ── WAVE ONE: everything that needs only the link ───────────────────────────
  //
  // Every read here depends on link.user_id, link.child_id, the token and the
  // clock, and nothing else, so they all go to the database at once and the
  // page waits once for the slowest instead of once per read. Before this most
  // of them sat on their own line, each blocking the next for a full round
  // trip. They keep their original order so the comment that explains each
  // read is still beside it. Anything that needs the child's age band, date of
  // birth or region waits for wave two below.
  const [
    childRes, jobs, weekTicksRes, goalRes, streakTicksRes,
    missionRowsRes,
    { lessons: adventureLessons }, adventureCompletions,
    requestsRes, pendingAsksRes, weekSpendsRes, parentProfileRes,
    region, activeSession, usedTodayMap, coreUsedRes,
    shareRowsRes, schoolRowsRes, runsInHolidaysRes,
    agreementRes, contractRes, giftRes,
    askRes, nudgeRes, remindersRes,
    printableRes, tutorRes,
    jobStreaksRes, passportReads, completedDaysRes, sheetsRes,
    streakWeekSeenRes, familyDevicesRes,
    sinceTicksRes, sinceIdeasRes, callsGrownUp,
  ] = await Promise.all([
    // device_trust rides along here rather than in a read of its own: it
    // landed with migration 058, long before any database still running this
    // code, and the deal page in this same segment already selects it beside
    // name unguarded. streak_week_seen does NOT ride along, see its own read.
    supabase.from('children').select('name, age_band, buddy, accent, daily_limit_minutes, date_of_birth, passport_code, device_trust').eq('id', link.child_id).maybeSingle(),
    // Which jobs are due and ticked, through the same read the jobs page
    // uses, so the two screens can never disagree about the day.
    readKidJobs(supabase, link.user_id, link.child_id),
    supabase.from('quest_ticks')
      .select('quest_id, status')
      .eq('child_id', link.child_id)
      .eq('status', 'approved')
      .gte('tick_date', weekAgo),
    supabase.from('star_goals')
      .select('*')
      .eq('child_id', link.child_id)
      .maybeSingle(),
    supabase.from('quest_ticks')
      .select('tick_date')
      .eq('child_id', link.child_id)
      .in('status', ['approved', 'pending'])
      .gte('tick_date', new Date(Date.now() - 60 * 86400000).toISOString().slice(0, 10))
      .limit(400),

    // Star lessons sent to this child: pending ones to play, and stars from
    // lessons completed this week join the star bank alongside quest stars.
    // Two queries rather than the old school_lessons(title) join: since the
    // FK dropped in migration 176 there is no relationship for PostgREST to
    // embed across, and the lessons live in the schools schema anyway. The
    // titles read is in wave two, because it needs these ids first.
    supabase
      .from('kid_lesson_missions')
      .select('id, lesson_id, stars, status, completed_at, paid_at, sent_at')
      .eq('child_id', link.child_id)
      .order('sent_at', { ascending: false }),

    // Watch together adventures: the co view lessons, age gated forward
    // only. A child sees everything from Stage 1 up to their own stage,
    // so a late joiner still gets the early habits, and the copy calls
    // them earlier adventures, never catching up.
    getParentLessons(supabase),
    getCompletionsForChild(supabase, link.child_id),

    // The child's own quest asks and this week's spends. Both tables land
    // with migration 047, so failures fall back to empty rather than
    // breaking the page. The star bank itself is in wave two: it takes the
    // age band so the weekly ceiling is this child's own guidance.
    supabase.from('quest_requests')
      .select('id, title, emoji, status, created_at')
      .eq('child_id', link.child_id)
      .gte('created_at', weekAgoIso)
      .order('created_at', { ascending: false })
      .limit(8),
    // EVERY pending ask, no window, as a head count. The cap in
    // app/api/quests/request counts every pending ask this child has, so the
    // five a day has to count them the same way. Justin, 14 September 2026:
    // the ask page said "Lots of ideas already waiting" while the five for
    // today sat at 4 of 5. His ideas were older than the week above, so the
    // list read empty here, the ask step never ticked itself, and the page
    // that could have taken a sixth refused it. The list stays for the rows
    // the screen draws; this number is what the step trusts.
    supabase.from('quest_requests')
      .select('id', { count: 'exact', head: true })
      .eq('child_id', link.child_id)
      .eq('status', 'pending'),
    supabase.from('star_spends')
      .select('minutes')
      .eq('child_id', link.child_id)
      .gte('created_at', weekAgoIso),
    // The parent's access decides whether the printables show on the child
    // link: a member family gets the paper adventures, a free family does
    // not, matching the paywall on the parent side.
    supabase.from('profiles').select('subscription_status, trial_ends_at, email').eq('id', link.user_id).maybeSingle(),

    // Which school calendar this family keeps, read once and used for both the
    // holiday bank and the daily guide below, so the two can never disagree
    // about whether it is the holidays.
    getFamilyRegion(supabase, link.user_id),
    // A live device time session, if one is running, so the countdown picks
    // up where it left off on a refresh.
    getActiveSession(supabase, link.child_id),
    // How much has already been logged today, so the child's timer can show
    // the balance and gently pause once they have had their healthy amount.
    getMinutesUsedToday(supabase, link.user_id, [link.child_id]),
    // Today's core minutes, for the three tiers below. This used to be read
    // only after the settings said the tier had a core, which put it a full
    // round trip behind them. It needs nothing but the link, so it comes
    // along here and is simply unused when the core is zero. Guarded, as it
    // was inside the tiers try.
    soft(getCoreUsedToday(supabase, link.user_id, [link.child_id])),

    // Notes and scripts a grown up shared to this child's own app, newest first.
    // These land here instead of a text message, and stay to be read again.
    supabase
      .from('child_shares')
      .select('id, kind, title, body, created_at, read_at')
      .eq('child_id', link.child_id)
      .order('created_at', { ascending: false })
      .limit(12),

    // From school, for the child themselves: the reminders their grown up sent
    // through (one offs due today) and any weekly routine set to reach them
    // automatically on its day. These show as a banner on the child's own
    // screen that goes red as a timed one nears, so the child sees it too, not
    // only the parent. Only ever the items meant for the child.
    supabase
      .from('school_actions')
      .select('id, title, kind, due_date, due_time, recurs_weekday, sent_to_child, auto_send_to_child, cleared_on, created_at')
      .eq('user_id', link.user_id)
      .eq('status', 'open'),
    // Which routines keep going in the school holidays. Read on its own and
    // guarded, not folded into the select above: runs_in_holidays lands with
    // migration 182, migrations run by hand, and naming a missing column fails
    // the whole query it is part of, which here would blank the child's school
    // banner. An error reads as "school time", the truthful default, which is
    // also what holds every routine in August before the column exists.
    soft(supabase
      .from('school_actions')
      .select('id, runs_in_holidays, remind_days')
      .eq('user_id', link.user_id)
      .eq('status', 'open')),

    // Our family deal: the agreement the parent and child built and signed
    // together. The child sees it in Our deal, so the contract they agreed is
    // always there to read, not only on the parent side.
    supabase
      .from('family_agreements')
      .select('agreement_type, clauses, family_values, bedroom_rule_time, bedroom_rule_location, social_media_terms, when_things_go_wrong, extra_agreements, signed_by_parent, signed_by_child, review_date')
      .eq('user_id', link.user_id)
      .maybeSingle(),

    // The age based timer contract and the gifted time still owed. Both land
    // with migration 080, so each read is its own best effort query that fails
    // soft on an older database: the contract gate simply waits until the
    // columns exist, and the owed row stays hidden until the table does. The
    // agreed_at read is not folded into the link read at the top for the same
    // reason: a missing column would fail the read that finds the child.
    supabase
      .from('kid_links').select('agreed_at').eq('token', token).maybeSingle(),
    supabase
      .from('gift_debts').select('*')
      .eq('child_id', link.child_id).eq('settled', false),

    // The latest screen time ask (last twelve hours, so a stale answer never
    // greets them) and any unread nudges. The nudges table lands with
    // migration 081, so that read fails soft to none.
    supabase
      .from('device_requests')
      .select('id, device, minutes, status, created_at')
      .eq('child_id', link.child_id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('kid_nudges')
      .select('id, message')
      .eq('child_id', link.child_id)
      .eq('seen', false)
      .order('created_at', { ascending: false })
      .limit(4),

    // Whether this child's reminders already work SOMEWHERE. The client cannot
    // know this on its own: on an iPhone the installed app and Safari share
    // nothing, so a child following their link from a text message was shown
    // "add me to your Home Screen, then turn reminders on" on a phone that
    // already buzzes. Justin, 12 August 2026: "still prompting on childs phone
    // to set up notification even though i have set that up." One head count,
    // failing soft to false, and the prompt only ever asks a family that truly
    // has nothing set up.
    supabase
      .from('push_subscriptions')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', link.user_id)
      .eq('child_id', link.child_id),

    // A printable a grown up sent straight to this child lands at the top of
    // their to do. The oldest open one leads. Fails soft to none before 089.
    supabase.from('printable_assignments')
      .select('printable_key')
      .eq('child_id', link.child_id).is('cleared_at', null)
      .order('created_at', { ascending: true }).limit(1).maybeSingle(),

    // A tutor lesson a grown up read and sent (migration 188). The oldest one
    // still open leads, the same rule as the printable above, so a parent sending
    // two does not bury the first. Fails soft to none before the migration runs:
    // the read errors, the card is absent, and nothing else on the page notices.
    supabase.from('tutor_lessons')
      .select('id, title, emoji, stars, subject')
      .eq('child_id', link.child_id)
      .not('sent_at', 'is', null).is('done_at', null).is('cleared_at', null)
      .order('sent_at', { ascending: true }).limit(1).maybeSingle(),

    // The Planet Friends this child has earned, so the app only ever offers those.
    //
    // The family's finished pathway stages used to count toward this, taken as a
    // max against the days. That read getAllStagesProgress by user_id, which is
    // the PARENT's lessons and scripts, so a grown up working through Foundation
    // handed the Friend to a child who had done nothing. Gone. Friends are
    // completed days now, the same 2, 10, 22, 38, 58 the sticker book prints on
    // every locked one.
    //
    // Two counters, combined with max in streakCurrency. The jobs run was the
    // only one being counted, which is why finishing all five of the five a day
    // bought a child precisely nothing. Both reads fail soft to zero: a Friend
    // count is a reward, and a query that cannot answer should hand back the
    // quiet number rather than take the child's whole page down.
    soft(supabase
      .from('job_streaks')
      .select('id', { count: 'exact', head: true })
      .eq('child_id', link.child_id)),

    // The child's read only copy of the passport, first half: the three reads
    // that need only the link. buildPassportSections needs the stage, so it is
    // in wave two. The three are one soft group because the old try wrapped
    // them together: any one failing meant no book, and it still does.
    //
    // 0 streak weeks: the streak feeds the parent's daily habit row, and the
    // child's book only draws the slots, so counting it would cost a query for
    // a number nothing here renders. childId scopes the lessons to THIS child
    // rather than the family, which is what a passport with their name on it
    // has to mean in a house with two children.
    // The four things, counted by the one rule, so the child's copy of the
    // book shows the same "3 of 7" the parent's does. Lesson counts only.
    // Their own check passes, so the child's copy stamps a page by the one
    // rule (lib/pathway/stamped.ts) and can print the three parts of a pass.
    soft(Promise.all([
      getAllStagesProgress(supabase, link.user_id, 0, link.child_id),
      getReadinessAreas(supabase, link.user_id, link.child_id),
      getPassedStageQuizzes(supabase, link.user_id, link.child_id),
    ])),

    // One completed day, one streak. Fails soft before migration 134.
    soft(supabase
      .from('kid_days')
      .select('id', { count: 'exact', head: true })
      .eq('child_id', link.child_id)
      .not('completed_at', 'is', null)),

    // Sheets finished away from a screen and confirmed by a grown up. The parent
    // stats already count these into the off screen total; this is so the child
    // sees their own real world tally too, in the place they do the work. Fails
    // soft before migration 087, where it simply reads zero.
    soft(supabase
      .from('printable_completions')
      .select('stars')
      .eq('child_id', link.child_id)
      .eq('status', 'confirmed')),

    // Has this child already seen the streak screen this star week?
    //
    // Justin, 8 August 2026: the streak should "come up once per week so reminds
    // them once per week what they have achieved, as we show streaks in other
    // places." It fired on every completed day, which for a child doing their
    // five a day is every day.
    //
    // Read on its own and guarded, not folded into the children select above,
    // because streak_week_seen arrives with migration 172, migrations here are
    // run by hand, and naming a column that does not exist yet fails the WHOLE
    // query it is part of. That query is the one that fetches the child's name
    // and age band, so folding it in would have taken the child's home screen
    // down between deploy and migration.
    soft(supabase
      .from('children').select('streak_week_seen').eq('id', link.child_id).maybeSingle()),

    // The screens this family owns, for the timer picker. Fails soft: before
    // migration 106 there is no table, and the picker falls back to the four
    // kinds exactly as it did before.
    soft(supabase
      .from('family_devices')
      .select('id, label, kind, guide_key, shared, retired_at')
      .eq('user_id', link.user_id)
      // THEIR devices plus the household's, never a sibling's. The token is
      // one child, so the picker they choose a timer from is their own list.
      .or(`child_id.eq.${link.child_id},child_id.is.null`)
      .is('retired_at', null)
      .order('created_at', { ascending: true })),

    // SINCE YOU LAST LOOKED (13 October 2026, lib/kid/grown-up-link.ts). The
    // yeses from the last two days: jobs approved and job ideas added. The
    // screen keeps only the ones newer than the child last looked. Soft, so a
    // failed read just means no card, never a broken home.
    soft(supabase
      .from('quest_ticks')
      .select('id, quest_id, approved_at')
      .eq('child_id', link.child_id)
      .eq('status', 'approved')
      .gte('approved_at', new Date(Date.now() - SINCE_WINDOW_MS).toISOString())
      .order('approved_at', { ascending: false })
      .limit(8)),
    soft(supabase
      .from('quest_requests')
      .select('id, title, emoji, decided_at')
      .eq('child_id', link.child_id)
      .eq('status', 'added')
      .gte('decided_at', new Date(Date.now() - SINCE_WINDOW_MS).toISOString())
      .order('decided_at', { ascending: false })
      .limit(5)),
    // What this child calls the grown up (migration 376), soft: null keeps
    // "Mum or Dad".
    readCallsGrownUp(supabase, link.child_id),
  ])

  const missionRows = missionRowsRes.data
  const dob = (childRes.data as { date_of_birth?: string | null } | null)?.date_of_birth

  // The child's stage decides which games and mini lessons are age
  // appropriate, so a four year old never meets an eleven year old's game.
  const ageBand = childRes.data?.age_band as AgeBand | undefined
  const stageId = ageBand ? getStageFromAgeBand(ageBand).id : 2
  // The passport page their class is on (one clock, decision 1, 17 October
  // 2026): the school year, the same clock as their lessons and the parent's
  // passport. Only the book reads it; games and mini lessons stay on the age.
  const bookStage = BOOK_STAGE_NUM[passportStageFor({ date_of_birth: dob ?? null, age_band: (ageBand as string | null) ?? null })] ?? stageId
  const stageSlug = ageBand ? getStageFromAgeBand(ageBand).name.toLowerCase() : 'builder'

  const monday = (() => {
    const d = new Date()
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
    d.setHours(0, 0, 0, 0)
    return d.toISOString()
  })()

  // ── WAVE TWO: everything that needs the child row, the region or wave one ──
  //
  // These each take something wave one fetched: the age band (star bank, time
  // tiers, stage lessons, sticker book, passport build), the date of birth
  // (this week's brief), the region (holiday bank) or the mission ids (lesson
  // titles). None of them depends on another read in this wave, so they run
  // as one wave, and the page has waited exactly twice after finding the link.
  const [
    missionTitles, banks, holidayBank, tierSettingsRes, stageLessonPath,
    brief, schoolQuestRes, passportBuilt, stickerRead, dailyWeekRes,
  ] = await Promise.all([
    starLessonTitles(supabase, (missionRows ?? []).map(m => m.lesson_id)),
    // The star bank (earned ever, spent as screen time, what is left). Age
    // band passed so the weekly ceiling is this child's own guidance.
    getStarBanks(supabase, link.user_id, [link.child_id], { [link.child_id]: (childRes.data?.age_band as string | null) ?? null }),
    // The holiday bank: screen time this child earned beyond what an ordinary
    // week had room for, saved for the school holidays.
    //
    // The child app has to be the place this is said. The Monday rollover pushes
    // a notification when it banks, but a push is a moment and this is a running
    // balance: a child who did extra jobs in June needs to be able to look, in
    // August, and see why there is more time now. Reads soft to zeros before
    // migration 127, and holidayBankLine returns null in term time with an empty
    // bank, so a child it has never happened to sees nothing at all.
    getHolidayBanks(supabase, link.user_id, [link.child_id], new Date(), region).then(b => b[0] ?? null),
    // The three tiers (migration 223), settings half. Fails soft to null,
    // which the block below reads as the old behaviour: zero core, no window.
    soft(getTimeSettings(supabase, link.user_id, [
      { id: link.child_id, age_band: (ageBand as string | null) ?? null },
    ])),
    // The child's own school modules for the stage and their passes, from
    // the one lesson count (lib/pathway/lesson-path.ts), so the road's "N
    // more lessons" and the child's lessons list are the same number. Until
    // 9 October 2026 this read the PARENT library, a list the passport
    // stopped counting on 29 September, so the road was promising the buddy
    // for lessons the child could not open in their own app. Fails soft to
    // null, which hides the road's lesson line rather than printing nought.
    // The road's lessons follow the school year (sync plan C), like the list.
    soft(loadChildLessonPath(supabase, { userId: link.user_id, childId: link.child_id, stageId: lessonStageFor({ date_of_birth: dob ?? null, age_band: (ageBand as string | null) ?? null }) })),
    // This week at school: the brief, from the date of birth. The module is
    // still loaded lazily, as before, just inside the wave.
    dob
      ? import('@/lib/learning/this-week').then(({ getWeekBrief }) => getWeekBrief(supabase, dob))
      : Promise.resolve(null),
    // The school quests raised this week for this child. It used to be read
    // AFTER the brief, filtered on the brief's exact title, which put it a
    // whole round trip behind. A family raises at most a handful of these a
    // week, so all of this week's are read here by their School: prefix and
    // the one with the brief's title is picked out below. Same row, one wave
    // earlier. Skipped entirely without a date of birth, as before.
    dob
      ? supabase
        .from('family_quests')
        .select('id, title, quest_ticks(status)')
        .eq('user_id', link.user_id)
        .eq('child_id', link.child_id)
        .like('title', 'School: %')
        .gte('created_at', monday)
      : Promise.resolve({ data: null }),
    // The passport build, second half of the child's book. Skipped when the
    // three reads above failed, soft to null if it fails itself.
    passportReads
      ? soft(buildPassportSections(
        supabase, link.user_id,
        { id: link.child_id, age_band: ageBand ?? null },
        passportReads[0], bookStage,
        { openMoments: 0, solvedMoments: 0, parentReport: null },
      ))
      : Promise.resolve(null),
    // The child's sticker book, and the earned but not yet celebrated set.
    //
    // This read used to live on /k/[token]/path. The road is gone from the child
    // app (Justin: "yes lets lose the pathway as advised for children only NOT
    // parents") and the book came home with it, into My wins. Losing the page
    // would otherwise have taken the only server side celebration in the whole
    // child app down with it: migration 109's `celebrated` flag, which is what
    // makes a new sticker pop exactly once per child rather than once per browser.
    //
    // Both reads fail soft, so a family on an older database simply sees no book.
    // They are one soft group because the old try wrapped them together: either
    // failing cleared all three lists, and it still does.
    // ── IN ORDER, NOT IN PARALLEL (14 September 2026) ──────────────────────
    //
    // These two used to run side by side, and the seen read usually finished
    // before the book had written the sticker it just derived, so the load a
    // sticker was earned on was the one load that could not celebrate it. It
    // showed up next time, on a day it meant less. The book writes first now,
    // and tells the parent (notify) on the child's own load only.
    soft(getStickerBook(supabase, link.user_id, { id: link.child_id, age_band: ageBand ?? null }, { notify: { childName: childRes.data?.name ?? null } })
      .then(async book => [
        book,
        // Both halves of the flag, because the child app needs each for a
        // different thing: what is still owed a celebration, and what has
        // already had one. Without the second, a Friend earned on the live path
        // could be celebrated again on another device, which is the thing
        // Justin actually saw. One read, two lists.
        await supabase
          .from('earned_stickers').select('sticker_key, celebrated')
          .eq('child_id', link.child_id),
      ] as const)),
    // This week's daily stickers, for the Every day page and the week row
    // under the five a day. Both read the one column migration 284 wrote.
    soft(supabase
      .from('kid_days').select('day, sticker_awarded_at, completed_at')
      .eq('child_id', link.child_id).gte('day', dayStrUk(6))),
  ])

  // ── EVERYTHING BELOW IS SHAPING, NO MORE WAITING ────────────────────────────

  const missions = (missionRows ?? []).map(m => ({
    id: m.id,
    title: missionTitles.get(m.lesson_id) ?? 'A lesson from DiGi',
    stars: m.stars,
    status: m.status,
    // A heavy lesson inside its heads up (lib/lessons/heavy) shows its day
    // rather than a play button the lesson page would bounce.
    opensOn: m.status === 'sent' && stillWaiting(m.sent_at) ? opensOnDay(m.sent_at as string) : null,
  }))
  const lessonWeekStars = (missionRows ?? [])
    .filter(m => { const paid = missionPaidAt(m); return !!paid && paid >= new Date(Date.now() - 7 * 86400000).toISOString() })
    .reduce((sum, m) => sum + m.stars, 0)

  // This week at school, phase 2 of the curriculum plan: the same weekly
  // objective the parent sees lands here as ONE calm card a week, never a
  // feed. The child taps that they practised it, the tap becomes a pending
  // quest tick, and the stars land when the parent approves. In the school
  // holidays there is no card at all.
  let weekMission: { line: string; second: string | null; state: 'open' | 'pending' | 'done'; yearGroup?: number; strand?: string; subject?: string } | null = null
  if (brief && !brief.preview) {
    const wanted = `School: ${brief.questTitle}`
    const schoolQuest = (schoolQuestRes.data ?? []).find(q => String(q.title) === wanted) ?? null
    const tickStatus = ((schoolQuest?.quest_ticks as { status: string }[] | null) ?? [])[0]?.status
    weekMission = {
      line: brief.lead,
      second: brief.second ? brief.second.lead : null,
      state: tickStatus === 'approved' ? 'done' : schoolQuest ? 'pending' : 'open',
      yearGroup: brief.yearGroup,
      strand: brief.strand,
      subject: brief.subjectLabel,
    }
  }

  // The child's own streak: consecutive days with at least one quest
  // ticked, ending today or yesterday. Pending counts, because the tick
  // is the child's act; approval is the parent's.
  const tickDays = new Set((streakTicksRes.data ?? []).map(t => String(t.tick_date)))
  const dayStr = dayStrUk
  let streakDays = 0
  if (tickDays.has(dayStr(0)) || tickDays.has(dayStr(1))) {
    let offset = tickDays.has(dayStr(0)) ? 0 : 1
    while (tickDays.has(dayStr(offset))) { streakDays++; offset++ }
  }

  // The child's week at a glance: Monday to Sunday, built from the same tick
  // history the streak uses.
  //
  // Justin: "the days should be m to s so Monday to Sunday."
  //
  // It used to be a rolling seven days ending today, which is why his screenshot
  // reads T W T F S S M with Monday on the right hand end. That is a correct
  // window and the wrong shape: a week has a start, every child knows where it
  // is, and a strip whose first column moves every day cannot be compared with
  // yesterday's or with a sibling's. It also disagreed with the star week, which
  // resets on Monday, so "this week" meant two different things on one screen.
  //
  // Days after today are shown empty rather than hidden, so the week keeps its
  // shape all week and a child can see what is still to come.
  const dowToday = new Date(`${dayStr(0)}T00:00:00Z`).getUTCDay()
  // Sunday is 0 in JS, and 6 in a week that starts on Monday.
  const sinceMonday = (dowToday + 6) % 7
  const weekChart = Array.from({ length: 7 }, (_, i) => {
    const off = sinceMonday - i
    const d = dayStr(off)
    const count = off < 0 ? 0 : (streakTicksRes.data ?? []).filter(t => String(t.tick_date) === d).length
    return { label: 'MTWTFSS'[i], count, today: off === 0 }
  })

  // The jobs read itself (due, later, ticks, once history) moved to
  // lib/kid/jobs-read, shared with the jobs page. What stays here is only
  // what this screen builds on top of it.
  const { dueQuests, laterQuests, todayTicks, tickedOnceEver, rawQuests } = jobs
  const starsByQuest = new Map(rawQuests.map(q => [q.id, q.stars]))

  // The yeses for Since you last looked, named from the jobs this page already
  // holds. A job since turned off has no title to show, so it is skipped.
  const questById = new Map(rawQuests.map(q => [q.id, q]))
  const sinceItems: SinceItem[] = [
    ...((sinceTicksRes?.data ?? []) as { id: string; quest_id: string; approved_at: string | null }[]).flatMap(t => {
      const q = questById.get(t.quest_id)
      if (!q || !t.approved_at) return []
      const family = Boolean((q as { is_family_job?: boolean }).is_family_job)
      return [{ key: `tick:${t.id}`, kind: 'job' as const, title: q.title, emoji: q.emoji ?? null, stars: family ? 0 : (q.stars ?? 0), familyJob: family, at: t.approved_at }]
    }),
    ...((sinceIdeasRes?.data ?? []) as { id: string; title: string; emoji: string | null; decided_at: string | null }[]).flatMap(r =>
      r.decided_at ? [{ key: `idea:${r.id}`, kind: 'idea' as const, title: r.title, emoji: r.emoji ?? null, stars: 0, familyJob: false, at: r.decided_at }] : []),
  ]
  const weekStars = (weekTicksRes.data ?? []).reduce((sum, t) => sum + (starsByQuest.get(t.quest_id) ?? 1), 0)
    + lessonWeekStars

  // Finished kid lessons are recognised by their quest title.
  const doneLessonKeys = KID_LESSONS
    .filter(l => {
      const base = kidLessonBaseTitle(l)
      return rawQuests.some(q => String(q.title).startsWith(base) && tickedOnceEver.has(q.id))
    })
    .map(l => l.key)

  const adventures = adventureLessons
    .filter(l => l.stage_id <= stageId)
    .map(l => {
      const completion = adventureCompletions.get(l.lesson_code)
      return {
        code: l.lesson_code,
        title: l.title,
        catchphrase: l.catchphrase,
        stageId: l.stage_id,
        posterUrl: l.poster_url ?? null,
        done: Boolean(completion),
        timesCompleted: completion?.times_completed ?? 0,
      }
    })

  // Film time (migration 400): a Watch together film a grown up booked, from
  // its time until the end of that day, while unwatched. Never before the
  // time, and never a film above this child's stage. Reads nothing (and so
  // changes nothing) until the migration is applied.
  const liveBooking = await liveBookingForChild(supabase, link.child_id)
  const bookedLesson = liveBooking ? adventureLessons.find(l => l.lesson_code === liveBooking.lesson_code && l.stage_id <= stageId) : undefined
  const watchTime = bookedLesson
    ? { code: bookedLesson.lesson_code, title: bookedLesson.title, posterUrl: bookedLesson.poster_url ?? null }
    : null

  // The star chart and the printables are in the school pass (27 November 2026).
  const printablesUnlocked = hasFullAccess(
    parentProfileRes.data as { subscription_status?: string | null; trial_ends_at?: string | null } | null,
    (parentProfileRes.data as { email?: string | null } | null)?.email,
  ) || await hasSchoolPass(supabase, link.user_id)
  const bank = banks[0] ?? { child_id: link.child_id, earned: 0, spent: 0, balance: 0, minutes: 0, weekEarned: 0, weekSpent: 0, weekBalance: 0, weekMinutes: 0, weekCap: 0, weekSurplus: 0 }
  const usedWeekMinutes = (weekSpendsRes.data ?? []).reduce((sum, s) => sum + (Number(s.minutes) || 0), 0)

  const holidayLine = holidayBank ? holidayBankLine(holidayBank) : null

  // The recommended daily viewing for this age, and how much has already been
  // logged today, so the child's timer can show the balance and gently pause
  // once they have had their healthy amount. A soft guide, never a hard block.
  const usedTodayMinutes = usedTodayMap.get(link.child_id) ?? 0

  // The three tiers (migration 223): how much of today's free baseline is
  // left, and whether this moment sits inside a protected window, so the card
  // can show the resting state instead of inviting a start that will only
  // become an ask. Fails soft to zero core and no window, the old behaviour.
  let coreMinutesLeft = 0
  let protectedLine: string | null = null
  try {
    const tierSettings = tierSettingsRes?.get(link.child_id)
    if (tierSettings) {
      if (tierSettings.coreMinutesDaily > 0) {
        // The core read used to sit inside this try, so a failure there
        // skipped the protected window too. Kept the same shape on purpose.
        if (!coreUsedRes) throw new Error('core minutes read failed')
        coreMinutesLeft = Math.max(0, tierSettings.coreMinutesDaily - (coreUsedRes.get(link.child_id) ?? 0))
      }
      const check = checkProtectedWindow(tierSettings, { region })
      if (check.protected) protectedLine = PROTECTED_CHILD_LINE[check.reason]
    }
  } catch { /* fail soft */ }
  // The daily limit the child's app shows and caps against: the parent's own
  // number if they set one, otherwise the healthy age recommendation.
  const parentLimit = (childRes.data as { daily_limit_minutes?: number | null } | null)?.daily_limit_minutes
  const recommendedMinutes = parentLimit != null && parentLimit > 0
    ? parentLimit
    : recommendedDailyMinutes(ageBand ?? null, { region })

  // The road's lesson pair: the school modules, never the passport's pair,
  // because the child cannot open an AI module and a road counting them
  // would promise the buddy for lessons that are not in this app. The old
  // focus lesson computed here fed a Learn tile nothing rendered, so it went
  // rather than be rewired (plan v10, item 1.3).
  const stageLessonsPassed: number | null = stageLessonPath ? stageLessonPath.path.school.done : null
  const stageLessonsTotal: number | null = stageLessonPath ? stageLessonPath.path.school.total : null

  const notes = (shareRowsRes.data ?? []).map(n => ({
    id: n.id as string,
    kind: n.kind as string,
    title: n.title as string,
    body: n.body as string,
    read: Boolean(n.read_at),
  }))

  const todayWeekday = new Date().getDay()
  const tomorrowDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  const tomorrowWeekday = (todayWeekday + 1) % 7
  const schoolRows = schoolRowsRes.data
  // The whole open list rather than only today and tomorrow, and it is one
  // fewer query than it looks: the week viewer needs to know whether there is
  // anything to look at before it offers a link, and a family's school list is
  // a handful of rows, so narrowing it in SQL and then asking again for a count
  // would cost more than reading it once.
  // Child appropriate kinds mirror to the child's own banner so they know
  // too: a PE kit or homework routine, never a parent only thing like a
  // payment. A weekly routine shows on its day by default (no need for the
  // grown up to tick anything), and steps back once cleared for the week.
  // Tomorrow's child items also show, in their own calm heads up, so the
  // child can get the kit ready the night before, the same nudge the parent
  // gets by push.
  // The rule lives in lib/school/child-items now, shared with the week viewer,
  // because two copies of "which reminders may a child see" is how a payment
  // reminder eventually turns up on a nine year old's phone.

  const runsInHolidays = new Map<string, boolean>()
  const remindDays = new Map<string, number[] | null>()
  if (runsInHolidaysRes && !runsInHolidaysRes.error) {
    for (const r of (runsInHolidaysRes.data ?? []) as { id: string; runs_in_holidays?: boolean | null; remind_days?: number[] | null }[]) {
      runsInHolidays.set(String(r.id), r.runs_in_holidays === true)
      // The parent's own early reminder choice (migration 401), so the child's
      // line starts the day the parent's phone hears of it, not before.
      remindDays.set(String(r.id), r.remind_days ?? null)
    }
  } /* else pre 182, every routine is school time */

  const tomorrowDay = new Date(Date.now() + 86400000)
  const schoolToday = (schoolRows ?? [])
    .map(a => {
      const cleared = String((a as { cleared_on?: string | null }).cleared_on ?? '')
      const isRoutine = a.recurs_weekday != null
      if (!isChildVisible(a as ChildVisibleAction)) return null
      const hold = { recurs_weekday: a.recurs_weekday as number | null, runs_in_holidays: runsInHolidays.get(a.id as string) ?? false }
      const dueToday = (isRoutine ? a.recurs_weekday === todayWeekday : a.due_date === today)
        && !isHeldForHolidays(hold, new Date(), region)
      const dueTomorrow = (isRoutine ? a.recurs_weekday === tomorrowWeekday : a.due_date === tomorrowDate)
        && !isHeldForHolidays(hold, tomorrowDay, region)
      // A routine cleared for today steps back from today, but still shows a
      // tomorrow heads up if it comes round again tomorrow.
      // COMING UP (19 November 2026). Homework due further off joins the line
      // from its first early reminder, the same day the grown up's phone hears
      // about it (lib/school/lead-up.ts), so a two week project is the child's
      // to start too, not only something the parent remembers for them.
      let daysLeft: number | undefined
      let soon = false
      if (!isRoutine && a.due_date && LEAD_KINDS.has(String(a.kind))) {
        const left = daysBetween(today, String(a.due_date))
        const from = showFrom({ kind: String(a.kind), due_date: String(a.due_date), created_at: (a as { created_at?: string | null }).created_at ?? null, remind_days: remindDays.get(String(a.id)) ?? null }, today)
        if (left >= 2 && from && today >= from) { soon = true; daysLeft = left }
      }
      const when: 'today' | 'tomorrow' | 'soon' | null =
        dueToday && cleared !== today ? 'today' : dueTomorrow ? 'tomorrow' : soon ? 'soon' : null
      if (!when) return null
      return {
        id: a.id as string,
        title: a.title as string,
        kind: a.kind as string,
        time: typeof a.due_time === 'string' ? (a.due_time as string).slice(0, 5) : null,
        when,
        ...(daysLeft != null ? { daysLeft } : {}),
      }
    })
    .filter((x): x is { id: string; title: string; kind: string; time: string | null; when: 'today' | 'tomorrow' | 'soon'; daysLeft?: number } => x !== null)

  // Is there a week worth opening? The link to it only appears when there is
  // something on it, because a door onto an empty room is worse than no door.
  const schoolWeekCount = (schoolRows ?? []).filter(a => isChildVisible(a as ChildVisibleAction)).length

  // Only the sections the family actually filled in show, in child friendly words.
  const agreementRow = agreementRes.data
  // ONE READER (14 September 2026): the same promises the fridge sheet and
  // the parent's copy print, each with its icon and its why, so the deal on
  // the phone is the deal on the wall.
  const agreementItems: { title: string; body: string; emoji?: string; why?: string | null }[] =
    promisesFrom(agreementRow as Parameters<typeof promisesFrom>[0]).map(p => ({ title: p.title, body: p.body, emoji: p.emoji, why: p.why }))
  const agreementSigned = Boolean(agreementRow?.signed_by_parent && agreementRow?.signed_by_child)
  // Each side on its own, so the child's Our deal can offer their own I agree
  // when it is their signature that is missing (14 September 2026).
  const agreementParentSigned = Boolean(agreementRow?.signed_by_parent)
  const agreementChildSigned = Boolean(agreementRow?.signed_by_child)
  // The two lines the device time card says back at the moment of asking.
  const dealLines = dealLinesFrom(agreementRow as Parameters<typeof dealLinesFrom>[0]).map(l => l.text)

  let contractAgreedAt: string | null = null
  let contractReady = false
  if (!contractRes.error) {
    contractReady = true
    contractAgreedAt = (contractRes.data?.agreed_at as string | null) ?? null
  }
  let giftStarsOwed = 0
  if (!giftRes.error) giftStarsOwed = starsStillOwed((giftRes.data ?? []) as DebtRow[])

  // Who starts the timer for this child, unset reading as ask. Read with the
  // child row in wave one, see the note there.
  let deviceTrust = 'ask'
  {
    const trust = (childRes.data as { device_trust?: string | null } | null)?.device_trust
    if (trust === 'watch' || trust === 'trusted') deviceTrust = trust
  }
  let initialAsk: { id: string; device: string; minutes: number; status: 'pending' | 'approved' | 'declined' } | null = null
  {
    const { data, error } = askRes
    // Same freshness rule as the live poll: pending or declined stales at twelve
    // hours, an approved yes stays startable for a full day.
    if (!error && data && ['pending', 'approved', 'declined'].includes(String(data.status))
        && isAskLive(String(data.status), String(data.created_at))) {
      initialAsk = {
        id: String(data.id), device: String(data.device),
        minutes: Number(data.minutes), status: data.status as 'pending' | 'approved' | 'declined',
      }
    }
  }
  let initialNudges: { id: string; message: string }[] = []
  // Cleaned and filtered by lib/kid/note-text: a parent only note never draws.
  if (!nudgeRes.error) initialNudges = kidNotes((nudgeRes.data ?? []).map(n => ({ id: String(n.id), message: String(n.message) })))

  let hasReminders = false
  if (!remindersRes.error) hasReminders = (remindersRes.count ?? 0) > 0

  // pdfColourIn travels separately rather than being folded into sheetUrl.
  // It used to overwrite it, so the screen could not tell a built pack from a
  // single image and handed a PDF to a print window that renders an <img>.
  let assignedPrintable: { key: string; title: string; emoji: string; stars: number; sheetUrl: string; pdfColourIn?: string; drawn?: DrawnKey; previewUrl: string; sheetHeading?: { name: string; kicker: string }; extraSheetUrls?: string[] } | null = null
  {
    const p = printableRes.data ? getPrintable(String(printableRes.data.printable_key)) : null
    // The finished products print their real colour in edition; the card shows
    // the real cover so the child sees exactly what a grown up sent.
    if (p) assignedPrintable = { key: p.key, title: p.title, emoji: p.emoji, stars: p.stars, sheetUrl: p.sheetUrl, pdfColourIn: p.pdfColourIn, previewUrl: p.previewUrl, sheetHeading: p.sheetHeading, extraSheetUrls: p.extraSheetUrls, drawn: p.drawn }
  }

  let tutorLesson: { id: string; title: string; emoji: string | null; stars: number; subject: string | null } | null = null
  {
    const { data } = tutorRes
    if (data) tutorLesson = {
      id: String(data.id), title: String(data.title),
      emoji: (data.emoji as string | null) ?? null,
      stars: Number(data.stars) || 3,
      subject: (data.subject as string | null) ?? null,
    }
  }

  const jobStreaks = jobStreaksRes?.count ?? 0

  // ── THE BOOK THE GROWN UPS KEEP, FOR THE CHILD TO LOOK AT ─────────────────
  //
  // Justin, 10 September 2026, choosing between now and later for the child's
  // read only view: "2 now".
  //
  // Until today the child had a sticker book and the parent had a passport, two
  // different objects with the same name on the cover. This is the real one,
  // read only, so a child can see what their family is actually working on.
  //
  // The slots draw a mark and one word each and never the detail, so the child
  // sees that the moments slot is not filled in and never what an adult wrote in
  // it. See the book prop on KidPassport for why that line is where it is.
  //
  // Fails soft to null throughout. This decorates a screen a child opens every
  // day, and a passport query that times out must never take that screen down.
  let kidBook: { stamps: PassportStamp[]; currentStage: number | null } | null = null
  try {
    if (passportReads && passportBuilt) {
      const [allProgress, areasRead, passed] = passportReads
      const built = passportBuilt
      // The stored stamps (migration 378), so a page earned once stays earned
      // on the child's copy too.
      const storedStamps = allProgress
        ? await stampedStages(supabase, { userId: link.user_id, childId: link.child_id, progress: allProgress, passed, currentStage: bookStage })
        : new Set<number>()
      const stamps: PassportStamp[] = STAGE_ORDER.map((slug, i) => {
        const id = i + 1
        const prog = allProgress?.[slug]
        const built1 = built[id]
        const pct = built1?.blended ?? 0
        return {
          id,
          name: STAGE_TITLES[i],
          ages: STAGE_AGES[i],
          pct,
          status: isStageStamped(prog, passed, id, storedStamps) ? 'earned' : id === bookStage ? 'current' : id < bookStage ? 'catchup' : 'upcoming',
          href: '#',
          lessonsDone: prog?.lessonsDone ?? 0,
          lessonsTotal: prog?.lessonsTotal ?? 0,
          scriptsDone: prog?.scriptsDone ?? 0,
          scriptsTotal: prog?.scriptsTotal ?? 0,
          checkPassed: passed.has(id),
          sections: built1?.sections,
          areas: areasRead.byStage[id],
        }
      })
      if (stamps.some(st => (st.sections?.length ?? 0) > 0)) kidBook = { stamps, currentStage: bookStage }
    }
  } catch { kidBook = null }

  // THE CHILD'S STEPS (17 November 2026, plans/2026-11-17-passport-stickers-plan.md
  // part 3): their own page, every step in kid words, ticked from the same rows
  // as the record book and the grown up's passport, plus earlier pages still
  // open. Fails soft: the passport just shows its count without them.
  let kidSteps: KidSteps | null = null
  try {
    const only = Array.from({ length: Math.max(1, Math.min(5, bookStage)) }, (_, i) => i + 1)
    const stages = await loadRecordBook(supabase, link.user_id as string, link.child_id as string, false, only)
    kidSteps = kidStepsFrom(stages, bookStage)
  } catch { kidSteps = null }

  const completedDays = completedDaysRes?.count ?? 0

  const completedStreaks = streakCurrency(jobStreaks, completedDays)
  const earnedStages = earnedFriends(completedStreaks)

  const sheets = sheetsRes?.data ?? []
  const sheetsDone = sheets.length
  const sheetStars = sheets.reduce((sum, r) => sum + (Number(r.stars) || 0), 0)

  let kidStickers: KidSticker[] = []
  let celebrateStickers: string[] = []
  let celebratedStickers: string[] = []
  if (stickerRead) {
    const [book, { data, error }] = stickerRead
    kidStickers = book.stickers.map(s => ({
      key: s.key, name: s.name, emoji: s.emoji, art: stickerArt(s),
      colour: s.colour, earned: s.earned, rule: s.rule,
      // What it costs and how close they are. Both already existed on the
      // book and neither was reaching the child, which is why a locked
      // sticker could only say "Locked" over a bare number.
      earn: s.earn, have: s.have, need: s.need,
    }))
    if (!error) {
      const rows = (data ?? []) as { sticker_key: string; celebrated?: boolean | null }[]
      celebrateStickers = rows.filter(r => !r.celebrated).map(r => String(r.sticker_key))
      celebratedStickers = rows.filter(r => r.celebrated).map(r => String(r.sticker_key))
    }
  }

  // ── THIS WEEK'S DAILY STICKERS, MONDAY TO SUNDAY ─────────────────────────
  //
  // The same seven the day done screen draws, but from the day's own row
  // (kid_days.sticker_awarded_at) rather than from job ticks, so a day where
  // the child ticked one job and stopped is not drawn as a full day. Days
  // ahead are drawn empty so the week keeps its shape.
  const dailyRows = ((dailyWeekRes as { data?: { day: string; sticker_awarded_at?: string | null; completed_at?: string | null }[] | null } | null)?.data ?? [])
  const stickerDays = new Set(dailyRows.filter(r => r.sticker_awarded_at || r.completed_at).map(r => String(r.day)))
  const dailyWeek = Array.from({ length: 7 }, (_, i) => {
    const off = sinceMonday - i
    return { letter: 'MTWTFSS'[i], earned: off >= 0 && stickerDays.has(dayStr(off)), isToday: off === 0 }
  })
  const dailyStickers = { total: completedDays, week: dailyWeek }

  let streakWeekSeen: string | null = null
  if (streakWeekSeenRes && !streakWeekSeenRes.error) {
    streakWeekSeen = (streakWeekSeenRes.data as { streak_week_seen?: string | null } | null)?.streak_week_seen ?? null
  }

  const familyDevices: FamilyDevice[] = ((familyDevicesRes?.data ?? []) as FamilyDeviceRow[]).map(toFamilyDevice)

  return (
    <>
      {/* The pre welcome hold: runs before first paint, parser blocking on
          purpose. If the one time welcome has not been seen, a same colour
          cover (globals.css) hides the quest screen until the welcome is on
          screen, so the app never flashes its home under the greeting. The
          timeout is the safety net against a stalled hydration. */}
      <script dangerouslySetInnerHTML={{ __html:
        `(function(){try{if(localStorage.getItem('gc_kid_welcome')!=='1'){document.documentElement.setAttribute('data-gc-hold','kid');setTimeout(function(){document.documentElement.removeAttribute('data-gc-hold')},3000)}}catch(e){}})();`,
      }} />
      <KidQuestScreen
      familyDevices={familyDevices}
      stickers={kidStickers}
      dailyStickers={dailyStickers}
      celebrateStickers={celebrateStickers}
      celebratedStickers={celebratedStickers}
      streakWeekSeen={streakWeekSeen}
      starWeek={starWeekStart()}
      sheetsDone={sheetsDone}
      sheetStars={sheetStars}
      earnedStages={earnedStages}
      completedStreaks={completedStreaks}
      jobStreaks={jobStreaks}
      completedDays={completedDays}
      assignedPrintable={assignedPrintable}
      tutorLesson={tutorLesson}
      token={token}
      agreementItems={agreementItems}
      agreementSigned={agreementSigned}
      agreementParentSigned={agreementParentSigned}
      agreementChildSigned={agreementChildSigned}
      dealLines={dealLines}
      childName={childRes.data?.name ?? 'Superstar'}
      passportCode={(childRes.data as { passport_code?: string | null } | null)?.passport_code ?? null}
      planetTier={PLANET_FRIENDS_LIVE ? tierFor(dob ?? null, ageBand ?? null) : null}
      buddy={(childRes.data?.buddy as string | null) ?? null}
      accent={(childRes.data?.accent as string | null) ?? null}
      stageId={stageId}
      kidBook={kidBook}
      kidSteps={kidSteps}
      quests={dueQuests}
      todayTicks={todayTicks}
      weekStars={weekStars}
      goal={goalRes.data ?? null}
      streakDays={streakDays}
      missions={missions}
      weekMission={weekMission}
      adventures={adventures}
      laterQuests={laterQuests}
      doneLessonKeys={doneLessonKeys}
      bank={bank}
      holidayLine={holidayLine}
      holidayMinutes={holidayBank?.remaining ?? 0}
      holidaySpendable={holidayBank?.spendableNow ?? false}
      coreMinutesLeft={coreMinutesLeft}
      protectedLine={protectedLine}
      usedWeekMinutes={usedWeekMinutes}
      usedTodayMinutes={usedTodayMinutes}
      recommendedMinutes={recommendedMinutes}
      stageLessonsPassed={stageLessonsPassed}
      stageLessonsTotal={stageLessonsTotal}
      printablesUnlocked={printablesUnlocked}
      activeSession={activeSession}
      weekChart={weekChart}
      requests={(requestsRes.data ?? []) as { id: string; title: string; emoji: string; status: string }[]}
      asksPendingTotal={pendingAsksRes.count ?? 0}
      schoolToday={schoolToday}
      schoolWeekCount={schoolWeekCount}
      notes={notes}
      contractLevel={contractLevelFor(ageBand ?? null)}
      contractAgreedAt={contractAgreedAt}
      contractReady={contractReady}
      giftStarsOwed={giftStarsOwed}
      deviceTrust={deviceTrust}
      initialAsk={initialAsk}
      initialNudges={initialNudges}
      hasReminders={hasReminders}
      sinceItems={sinceItems}
      grownUpLabel={callsGrownUp}
      watchTime={watchTime}
      lastSeenAt={(link as { last_seen_at?: string | null }).last_seen_at ?? null}
      />
    </>
  )
}
