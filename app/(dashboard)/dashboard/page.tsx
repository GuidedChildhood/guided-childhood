import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { isFirstRun } from '@/lib/home/first-run'
import HomeShortcuts from '@/components/home/HomeShortcuts'
import { hasFullAccess, inTrial, TRIAL_DAYS, hasOpenAccess, hasPaidPlan } from '@/lib/access'
import { FoundingParentsLine } from '@/components/comeback/FoundingParents'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import HappyIcon from '@/components/kid/HappyIcon'
import { getStageFromAgeBand, ageBandInList, type AgeBand, type ChallengeId, STAGES } from '@/lib/content/stages'
import type { Moment } from '@/components/cards/MomentCard'
import MomentCard from '@/components/cards/MomentCard'
import PushPrompt from '@/components/push/PushPrompt'
import SmartAlerts from '@/components/alerts/SmartAlerts'
import SchoolWindowCard from '@/components/home/SchoolWindowCard'
import { getSchoolWindow } from '@/lib/home/school-window-data'
import DigiPrompts from '@/components/digi/DigiPrompts'
import DigiWordCard from '@/components/home/DigiWordCard'
import DigiQuestionCard from '@/components/home/DigiQuestionCard'
import DigiWondering from '@/components/digi/DigiWondering'
import DigiDeviceCheckin from '@/components/digi/DigiDeviceCheckin'
import SundayCheckIn from '@/components/digi/SundayCheckIn'
import RevealCard from '@/components/onboarding/RevealCard'
import { revealedKeys, eligibleReveals, daysSince } from '@/lib/onboarding/reveal'
import { unmetCoverage } from '@/lib/dashboard/coverage'
import DigiDiscoverNudge from '@/components/digi/DigiDiscoverNudge'
import { getSuggestions, type Suggestion } from '@/lib/alerts/suggestions'
import DigiStreakWidget from '@/components/digi/DigiStreakWidget'
import AddChildName from '@/components/dashboard/AddChildName'
import { type SchoolAction } from '@/components/school/SchoolActionsCard'
import SchoolPromoCard from '@/components/school/SchoolPromoCard'
import { schoolTopSlot, countWaitingToday } from '@/lib/home/school-spotlight'
import { pickNextUp, dayIndex as londonDayIndex } from '@/lib/home/next-up'
import { pickHomeSlot } from '@/lib/home/home-slot'
import PassportPeek from '@/components/home/PassportPeek'
import IssueOfTheWeek from '@/components/home/IssueOfTheWeek'
import { pickIssueOfWeek } from '@/lib/home/issue-of-week'
import { friendOfTheDay } from '@/lib/pathway/friend-of-the-day'
import { CHALLENGE_LABELS } from '@/lib/pathway/challenge-labels'
import { isHeldForHolidays } from '@/lib/school/child-items'
import { visibleSteps as visibleSetupSteps, aboutChildState } from '@/lib/setup/steps'
import { allBirthdaysIn } from '@/lib/setup/flags'
import { nextEventForChild, aroundWhen } from '@/lib/learning/calendar'
import { academicYearStart } from '@/lib/learning/term'
import { transitionFor, transitionAsk } from '@/lib/learning/transition'
import SchoolAheadCard from '@/components/home/SchoolAheadCard'
import ClassWeekCard from '@/components/home/ClassWeekCard'
import { classThisWeek } from '@/lib/school/class-week'
import TermPreviewCard from '@/components/home/TermPreviewCard'
import ChildAppGone from '@/components/home/ChildAppGone'
import { linkHealth, daysSinceSeen } from '@/lib/kid/link-health'
import { buildTermPreview } from '@/lib/learning/term-preview'
import { getFamilyRegion } from '@/lib/learning/region'
import QuietLine from '@/components/home/QuietLine'
import PhoneBridgeCard from '@/components/home/PhoneBridgeCard'
import { MAX_HANDOVER_ASKS } from '@/lib/handover'
import SocialMediaReadiness from '@/components/pathway/SocialMediaReadiness'
import SocialMediaHeadsUp from '@/components/pathway/SocialMediaHeadsUp'
import PhoneHeadsUp from '@/components/pathway/PhoneHeadsUp'
import SetupUnlockToast from '@/components/setup/SetupUnlockToast'
import MonthlyShopSheet from '@/components/shop/MonthlyShopSheet'
import DigiWelcomeSheet, { SETUP_SEEN_KEY } from '@/components/digi/DigiWelcomeSheet'
import TodayPathBig from '@/components/daily/TodayPathBig'
import ChildDayStrip from '@/components/daily/ChildDayStrip'
import StickerNewsCard from '@/components/home/StickerNewsCard'
import { readStickerNews } from '@/lib/stickers/latest'
import { readTodayState } from '@/lib/kid/today-state'
import CatchupCard from '@/components/daily/CatchupCard'
import { rollVisit, getCatchup } from '@/lib/pathway/catchup'
import DigiGreeting from '@/components/home/DigiGreeting'
import MissionWelcome from '@/components/home/MissionWelcome'
import CommunityBite from '@/components/community/CommunityBite'
import HomeRows from '@/components/home/HomeRows'
import TodayCard from '@/components/home/TodayCard'
import TrialCountdown from '@/components/home/TrialCountdown'
import HomeLive from '@/components/home/HomeLive'
import ParentScreenTimeButton from '@/components/home/ParentScreenTimeButton'
import HomeMain from '@/components/home/HomeMain'
import MomentsToday from '@/components/home/MomentsToday'
import { investedMinutes } from '@/lib/pathway/task-minutes'
import { getLiteracyStatuses } from '@/lib/pathway/literacy-status'
import DigiLessonNudge from '@/components/lessons/DigiLessonNudge'
import DigiFlashUp from '@/components/digi/DigiFlashUp'
import DigiPrintableNudge from '@/components/digi/DigiPrintableNudge'
import DigiScriptNudge from '@/components/digi/DigiScriptNudge'
import DigiAskLink from '@/components/digi/DigiAskLink'
import { printablesForStage } from '@/lib/printables/registry'
import { getParentLessons, getCompletionsForChild } from '@/lib/lessons/parent-lessons'
import { getDailyStreak } from '@/lib/pathway/streak'
import { computeJobsStreak, jobsTodayStatus, type StreakQuest, type StreakTick } from '@/lib/pathway/jobs-streak'
import { getTodayLoop } from '@/lib/pathway/daily-tasks'
import { loadChildLessonPath } from '@/lib/pathway/lesson-path-server'
import { lessonStageFor } from '@/lib/lessons/school-path'
import { passportLessons } from '@/lib/pathway/lesson-path'
import { getWeekBrief } from '@/lib/learning/this-week'
import type { StageId as PathwayStageId } from '@/lib/pathway/progress'
import { pickChild } from '@/lib/children/select'
import { readNudgeFacts } from '@/lib/home/nudge-facts'
import HabitNudge from '@/components/home/HabitNudge'
import FoldSection from '@/components/dashboard/FoldSection'
import { getFamilyHandover, offerableChildren, reofferChildren } from '@/lib/handover/settled'
import PhoneLaterCard from '@/components/home/PhoneLaterCard'
import { getWhatYouKeep, keepsLine } from '@/lib/paywall/what-you-keep'
import { getMovements } from '@/lib/working/movement'
import { firstDaysLine } from '@/lib/working/first-days'
import WatchBookingCard from '@/components/home/WatchBookingCard'
import { homeCardFor } from '@/lib/lessons/watch-bookings-server'
import { createAdminClient } from '@/lib/supabase/admin'

const WEEKLY_ACTIONS = [
  'Put the bedroom rule in place',
  'Ask one open question about their online week',
  'Do this week’s wellbeing check in',
]

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ child?: string }> }) {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  const { child: childParam } = await searchParams

  const today = new Date().toISOString().split('T')[0]

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  // ONE WAVE, NOT TEN. Everything here needs only the user id, and it used to
  // run as eight separate awaits down the length of this function: profile,
  // then thirteen reads, then birthdays, then the handover row, then the deal
  // age, then the last script, then the last check in. Each await is a full
  // round trip to the database before a single byte of HTML leaves the
  // server, which is the whole of "opening the app seems a little slow".
  // Same reads, same order of meaning, one round trip of latency.
  const [profileResult, childResult, dailySessionResult, todayMomentsResult, lastFeedbackResult, schoolActionsResult, schoolConnectionResult, agreementResult, liveConcernsResult, questsCountResult, pushSubResult, anySessionResult, anySchoolActionResult, kidLinksResult, birthdays, handoverResult, lastQuestResult, lastCompletionResult, lastCheckinResult, flashScriptRows, pendingQuestionResult] = await Promise.all([
    supabase.from('profiles').select('full_name, onboarding_complete, subscription_status, trial_ends_at, open_access_until, created_at, onboarding_answers, daily_minutes, first_checkin_at, plan_choice, home_screen_at, subscription_tier, setup_completed_at, only_one_child_at').eq('id', user.id).maybeSingle(),
    supabase.from('children').select('id, name, age_band, stage_id, streak_weeks, actions_this_week, is_primary, date_of_birth').eq('parent_id', user.id).order('is_primary', { ascending: false }),
    // moment_feedback rides along so the day timeline on Home knows what has
    // already been flagged today, from here or from the deck. One extra column
    // on a read that was already happening.
    // Every child's row for today, not maybeSingle. Since migration 210 there
    // is a row per child, and PostgREST treats more than one row as an error,
    // so this came back null and Home read every child's day as not started.
    supabase.from('daily_sessions').select('completed_at, moment_feedback, child_id').eq('user_id', user.id).eq('session_date', today),
    supabase.from('daily_moments').select('id, title, category, age_bands, icon, science_brief, digi_opener').eq('active', true).order('sort_order').limit(20),
    supabase.from('digi_feedback').select('feedback_date, question, parent_response, digi_insight').eq('user_id', user.id).not('parent_response', 'is', null).gte('feedback_date', sevenDaysAgo).order('feedback_date', { ascending: false }).limit(1).maybeSingle(),
    // cleared_on rides along for countWaitingToday: a weekly routine cleared
    // today is not waiting on anybody until it comes round again next week.
    supabase.from('school_actions').select('id, kind, title, detail, due_date, due_time, sent_to_child, recurs_weekday, auto_send_to_child, cleared_on').eq('user_id', user.id).eq('status', 'open').order('due_date', { ascending: true, nullsFirst: false }).limit(20),
    supabase.from('school_connections').select('id').eq('user_id', user.id).eq('active', true).maybeSingle(),
    supabase.from('family_agreements').select('id, signed_by_parent, signed_by_child').eq('user_id', user.id).limit(1).maybeSingle(),
    // The concern queue, for the daily lead. The pathway has carried the two
    // best blocks on it, Your focus and Work through what comes up, and the
    // pathway is the page a parent opens occasionally. Ordered the same way
    // the pathway orders its focus, most flagged first, so the two surfaces
    // can never name a different concern as the one being worked on.
    supabase.from('concerns').select('slug, label, status, times_flagged')
      .eq('user_id', user.id).in('status', ['open', 'improving'])
      .order('times_flagged', { ascending: false }).limit(20),
    supabase.from('family_quests').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('active', true),
    supabase.from('push_subscriptions').select('endpoint').eq('user_id', user.id).limit(1).maybeSingle(),
    // ── A SESSION ROW IS NOT A DAILY PRACTICE ────────────────────────────
    //
    // Justin, 13 August 2026: "keeps saying set up is done even though we only
    // clicked on it and did not change anything."
    //
    // This asked whether a daily_sessions ROW existed, and a row is created by
    // more than finishing the day. Moving the moment timeline onto Home this
    // afternoon made that visible: "Nothing to flag today" is an honest answer
    // and it posts, which wrote a row, which turned the first setup step, the
    // whole two minute daily habit, green for a parent who had done nothing.
    //
    // So it asks what it means. A practice counts when the deck was completed
    // or at least one card was worked through, which is the same test
    // getTodayLoop uses for its moment step, so Home and the road agree.
    supabase.from('daily_sessions')
      .select('id')
      .eq('user_id', user.id)
      .or('completed_at.not.is.null,cards_completed.gt.0')
      .limit(1)
      .maybeSingle(),
    // Any school action ever added, connected inbox or typed by hand, done
    // or dismissed or still open: either path is the setup step complete,
    // and once complete it should stay complete, not flip back off the
    // moment the open list empties out.
    supabase.from('school_actions').select('id').eq('user_id', user.id).limit(1).maybeSingle(),
    // Whether any child already has their own phone link (the kid companion
    // link). Keyed by user, matched to the primary child below. last_seen_at
    // rides along because a link that was made and never opened leaves the
    // family exactly where a link that was never made does.
    supabase.from('kid_links').select('child_id, last_seen_at').eq('user_id', user.id),
    // The problem this family is working on right now: the most recently
    // flagged live concern, for the focus bar above the path.
    // The birthday is a setup step now, not a welcome card and not a day three
    // reveal. The read fails soft to done before migration 083, so a deploy
    // without the column never shows a step nobody can finish.
    supabase.from('children').select('date_of_birth, name').eq('parent_id', user.id),
    // The handover columns, read on their own rather than folded into the
    // profile select, so on any deploy where migration 103 has not run the
    // missing columns cost nothing but this one null rather than taking the
    // whole profile read down with them.
    supabase.from('profiles').select('handover_choice, handover_asks').eq('id', user.id).maybeSingle(),
    // How long since anything in the family deal actually moved: the most
    // recent job added or changed, the part of the deal a family touches.
    supabase.from('family_quests').select('created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(1).maybeSingle(),
    // Last completed script, for the insight card and the coverage read.
    supabase.from('script_completions').select('script_sort_order, completed_at').eq('user_id', user.id).order('completed_at', { ascending: false }).limit(1).maybeSingle(),
    // Monthly wellbeing check in: when the last one happened, if ever.
    supabase.from('wellbeing_checkins').select('created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(1).maybeSingle(),
    // The flash up script rotation pool. Read for everyone and only USED once
    // moments are revealed (flashScripts below): thirty short rows in a round
    // that is already twenty wide cost nothing on the clock, and reading it
    // unconditionally is what lets the account's age come from the profile in
    // this same wave rather than from an auth round trip before it.
    supabase.from('scripts').select('title, situation, sort_order').order('sort_order', { ascending: true }).limit(30),
    // Today's reflective question, if DiGi asked one and it is unanswered.
    // Asked here once, never in the thread (13 September 2026).
    supabase.from('digi_feedback').select('question, child_id').eq('user_id', user.id).eq('feedback_date', today).is('parent_response', null).limit(1).maybeSingle(),
  ])

  const profile = profileResult.data

  // Stage the reveal by account age: a new parent meets a one loop Home, and the
  // rest opens up over the first fortnight. Established accounts reveal everything
  // (daysSince is large), so nothing regresses for existing families.
  //
  // From the profile rather than the auth user: the token check no longer calls
  // the auth server, so it carries no created_at. The two dates are the same
  // moment, written by the signup trigger (checked on the live table, 24
  // September 2026: 28 of 28 rows identical to the second). A missing profile
  // reads as a brand new account, the cautious side of the reveal.
  const accountAgeDays = daysSince(profile?.created_at ?? new Date().toISOString())
  const revealed = revealedKeys(accountAgeDays)
  const reveals = eligibleReveals(accountAgeDays)
  // Only send to onboarding when we POSITIVELY know it is not done. If the
  // profile read comes back empty (a transient session or read hiccup),
  // rendering the dashboard is safe (everything below is null tolerant) and,
  // crucially, never bounces to onboarding, which onboarding then bounces
  // back, the continuous flashing loop. One side must not fight the other.
  if (profile && profile.onboarding_complete === false) redirect('/onboarding')

  // Every child, primary first. The whole page runs on the selected child
  // (?child=<id>, defaulting to the primary), and the same list feeds the
  // switcher pills and DiGi's whole family greeting in the welcome sheet.
  const allKids = childResult.data ?? []
  const child = pickChild(allKids, childParam)

  // Every tile below carries the child the page is about, so a tap never
  // quietly lands on the primary child's version of the destination. The
  // Today path does the same inside getTodayLoop; these are the links that
  // sit around it.
  const qc = (href: string) =>
    child?.id && !href.includes('child=')
      ? `${href.includes('#') ? href.replace('#', `${href.includes('?') ? '&' : '?'}child=${child.id}#`) : `${href}${href.includes('?') ? '&' : '?'}child=${child.id}`}`
      : href

  const welcomeChildren = allKids
    .filter(k => k.name)
    .map(k => ({ name: k.name as string, ageBand: (k.age_band as string | null) ?? null }))

  // ── THE THIRD WAVE, WHICH USED TO BE THREE SEPARATE WAITS ──────────────────
  //
  // Justin: "going to home seems to not be that quick in general."
  //
  // Both of these need the child list wave one produces, so neither can join
  // it, and both were sitting on their own await: the page stopped, went to the
  // database, came back, stopped again. Worse, getFamilyRegion was called TWICE
  // on every single load, once here and once for the term preview two hundred
  // lines down, for a value that cannot change inside one render. That was a
  // whole round trip spent asking a question we had already had answered.
  //
  // One wave, one region, read once and passed to everything that wants it.
  // Both still fail soft: a nudge or a missing region must never be the reason
  // Home does not render.
  //
  // WAVE TWO waits for: wave one's child list, nothing else. Four reads that
  // used to trail behind it as their own awaits (the holiday flags, the child's
  // day, the family handover, the free time answers) need only user.id or the
  // selected child's id, so they ride here and cost no extra round trip.
  const [nudgeFacts, familyRegion, visit, schoolHolidayRes, childDay, familyHandover, stickerNews, timeRowsRes] = await Promise.all([
    readNudgeFacts(supabase, user.id, allKids.map(k => k.id as string),
      Object.fromEntries(allKids.map(k => [k.id as string, (k.age_band as string | null) ?? null]))),
    getFamilyRegion(supabase, user.id).catch(() => 'uk' as const),
    // The visit marks, rolled here rather than four hundred lines down, where
    // they were the last blocking await left on this page.
    //
    // It looks like it should be riskier than it is, because it WRITES: it
    // stamps home_last_at and moves home_catchup_from. But read rollVisit and
    // the dependency is only supabase and the user id. It deliberately does its
    // own profile read rather than taking those two columns from the page's
    // main select, because they arrive with migration 168 and naming a column
    // that does not exist fails the whole query it is part of. So it was never
    // waiting on anything computed between wave one and where it used to sit.
    //
    // Nothing else on this page reads or writes those two columns during a
    // render, so moving the stamp earlier changes no other reading. The only
    // thing that shifts is `now`, by milliseconds, against a threshold measured
    // in hours.
    //
    // It stays best effort inside itself: a home page that will not render
    // because a timestamp could not be saved is a far worse bug than a summary
    // that shows twice.
    rollVisit(supabase, user.id),
    // Which routines keep going in the school holidays, read guarded because
    // runs_in_holidays lands with migration 182, run by hand, and naming a
    // missing column fails the whole query it is part of. An error reads as
    // school time, which rests every routine through the holidays, the
    // truthful default for a school diary. It stays its own read rather than
    // joining wave one's school_actions select for exactly that reason: a
    // guarded column must never ride on the select the whole card depends on.
    (async () => {
      try {
        return await supabase
          .from('school_actions')
          .select('id, runs_in_holidays')
          .eq('user_id', user.id)
          .eq('status', 'open')
      } catch { return { data: null, error: true } /* pre 182 */ }
    })(),
    // What the child has left today, and their sticker count. One reading,
    // shared with the child's own app so the two can never print different
    // answers to the same question. See lib/kid/today-state, which fails soft
    // to an empty day inside itself.
    readTodayState(supabase, child?.id ?? null),
    // HAS THIS FAMILY ALREADY SAID NO TO A CHILD DEVICE? One read, three
    // surfaces silenced. Fails soft to null, which reads as "keep offering",
    // the old behaviour, because a Home page that stops rendering over a nudge
    // check is a far worse bug than a nudge.
    getFamilyHandover(supabase, user.id).catch(() => null),
    // What the child earned this week, for the news card. Fails soft inside.
    readStickerNews(supabase, child?.id ?? null),
    // The free time question, answered per child (6 September 2026). A
    // child_time_settings row exists once the parent has picked, and "none"
    // writes one too.
    supabase.from('child_time_settings').select('child_id').eq('user_id', user.id),
  ])

  // THIS CHILD'S DAY. A legacy row with no child counts for everybody, which is
  // what it meant before migration 210, so a family mid week keeps the day they
  // already finished.
  const daySession = ((dailySessionResult.data ?? []) as {
    completed_at: string | null; moment_feedback: string[] | null; child_id: string | null
  }[]).find(r => r.child_id === (child?.id ?? null) || r.child_id === null) ?? null
  const dailyDone = !!daySession?.completed_at
  const lastFeedback = lastFeedbackResult.data

  // What school is about to throw at this family, and the one moment that
  // matters more than any other. Both read from the birthday and the fixed
  // England calendar, so neither knows anything about how the child is doing
  // and neither can be read as a verdict. No birthday means both stay quiet.
  const dobRows = (birthdays.data ?? []) as { date_of_birth: string | null; name: string | null }[]
  const bridgeRow = dobRows.map(r => ({ r, state: transitionFor(r.date_of_birth) })).find(x => x.state)
  const phoneBridge = bridgeRow?.state
    ? {
        phase: bridgeRow.state.phase,
        headline: bridgeRow.state.headline,
        line: bridgeRow.state.line,
        ask: transitionAsk(bridgeRow.state),
        childName: bridgeRow.r.name,
      }
    : null

  // Only when the transition card is not already there. Both at once is two
  // school cards on one screen, and the phone conversation outranks the
  // calendar every time.
  const upcoming = phoneBridge ? null : dobRows.map(r => nextEventForChild(r.date_of_birth)).find(Boolean) ?? null
  // What the class is doing next term, three subjects and a line each: the
  // termPreview read sits in wave three below, because it needs the region
  // wave two produces and nothing between here and there reads it.

  const schoolAhead = upcoming
    ? {
        eventKey: upcoming.event.key,
        title: upcoming.event.title,
        what: upcoming.event.what,
        doThis: upcoming.event.doThis,
        when: aroundWhen(upcoming),
        ask: upcoming.event.ask,
        academicYear: academicYearStart(new Date()),
        thisWeek: upcoming.phase === 'this_week',
      }
    : null

  // Which routines keep going in the school holidays, from the guarded read in
  // wave two (see the note on it there). An error reads as school time.
  const schoolHolidayFlags = new Map<string, boolean>()
  if (!schoolHolidayRes.error) {
    for (const r of (schoolHolidayRes.data ?? []) as { id: string; runs_in_holidays?: boolean | null }[]) {
      schoolHolidayFlags.set(String(r.id), r.runs_in_holidays === true)
    }
  }
  const schoolActions: SchoolAction[] = (schoolActionsResult.data ?? []).map((a: SchoolAction) => ({
    ...a,
    runs_in_holidays: schoolHolidayFlags.get(String(a.id)) ?? false,
  }))
  // Which school calendar this family keeps, so the card's holiday hold
  // reads the right country's holidays. The import at the top arrived with the
  // term preview and this reuses it.
  //
  // It must stay a plain reuse. A second, dynamic import of the same name here
  // declared a block scoped const that shadowed the top level one across the
  // WHOLE function, which put the earlier call above into the temporal dead
  // zone: not a harmless shadow, a ReferenceError on the path every signed in
  // parent takes. Two separately green pull requests produced it, because git
  // had no textual conflict to report in either.
  // The second call to getFamilyRegion used to live here. It is gone: the
  // region is read once in the third wave above and used everywhere, which is
  // one fewer round trip on every load of this page. The warning above still
  // stands and is now easier to honour, because there is exactly one binding.

  // How many school reminders are ACTUALLY waiting today, as opposed to how
  // many rows are open. A weekly routine is one open row for ever, so counting
  // rows made "something is waiting" permanently true and pinned the card to
  // the top of Home every day; holiday held routines counted too, so all summer
  // it carried a red badge for items the card itself was greying out. Read once
  // here because two things need it: where the card sits, and the school entry
  // in the what next rotation. See lib/home/school-spotlight.
  const schoolWaitingToday = countWaitingToday(
    schoolActions,
    new Date(),
    a => isHeldForHolidays(a as Parameters<typeof isHeldForHolidays>[0], new Date(), familyRegion),
  )
  const hasSchoolConnection = !!schoolConnectionResult.data
  // The child phone link step only belongs once a child is old enough to
  // have a phone. We record around 9 as the point that starts, so any band
  // above Foundation (4 to 7) shows it. If the parent set an even younger
  // child, the step simply waits until they move up.
  const phoneAge = !!child?.age_band && child.age_band !== '4-7'
  const hasKidLink = (kidLinksResult.data ?? []).some(k => k.child_id === child?.id)

  // What the child has left today, and their sticker count, is childDay from
  // wave two. One reading, shared with the child's own app so the two can never
  // print different answers to the same question. See lib/kid/today-state.
  // The child app is only really set up once the child has actually opened it.
  // A parent can run the whole parent side for weeks without realising the
  // jobs, the earned device time and the printables all live on the child's
  // side, so until this is true Home says so plainly.
  const childAppLive = (kidLinksResult.data ?? [])
    .some(k => k.child_id === child?.id && !!k.last_seen_at)
  // AND WHETHER IT IS STILL THERE, which the boolean above cannot say.
  //
  // Justin, 11 August 2026: "I've lost the app on my child's phone, deleted,
  // and this may happen to users, so if we are able to see the app gone we can
  // flag a quick share this code to put it back."
  //
  // childAppLive is true once the child has EVER opened their app, and stays
  // true for ever. A family whose app was opened in March and deleted in April
  // looks identical here to one using it this morning. The timestamp has been
  // sitting in the same rows the whole time. See lib/kid/link-health.ts for why
  // the threshold is a slow one.
  const childLastSeen = (kidLinksResult.data ?? [])
    .filter(k => k.child_id === child?.id)
    .map(k => (k.last_seen_at as string | null) ?? null)
    .sort((a, b) => String(b ?? '').localeCompare(String(a ?? '')))[0] ?? null
  const childApp = linkHealth(childLastSeen)
  const childAppDays = daysSinceSeen(childLastSeen)
  // THE SETUP QUEST IS THREE, AND THESE ARE ITS FLAGS.
  //
  // Cut from seven on 14 August 2026, per plans/setup-quest-three-steps.md.
  // The four that went are still read on this page under their own names
  // (hasKidLink, hasSchoolConnection and the rest below), because Home has
  // always had its own uses for them. What they stopped being is setup.
  //
  // childLink counts the "no phone, keep it on the fridge" answer as done
  // rather than as a step to hide. See lib/setup/flags.ts.
  // The flags themselves are built below, once handoverSettled is known: the
  // share step now READS that answer as a completion, so it cannot be computed
  // before it.

  // HAS THIS FAMILY ALREADY SAID NO TO A CHILD DEVICE?
  //
  // One read, three surfaces silenced, and it has to happen up here because
  // the setup path below is computed before the handover overlay's own gates.
  // The read itself is familyHandover from wave two, null when it failed.
  // Fails soft to false, which is the old behaviour, because a Home page that
  // stops rendering over a nudge check is a far worse bug than a nudge.
  let familyHandoverSettled = false
  // The one child, if any, whose "no phone" answer is now six months old and
  // worth asking about once more. Never one who has since been linked.
  let phoneLater: { id: string; name: string } | null = null
  try {
    const family = familyHandover
    if (family) {
      const linked = new Set((kidLinksResult.data ?? []).map(k => k.child_id as string))
      familyHandoverSettled = family.children.length > 0 && offerableChildren(family, linked).length === 0
      const due = reofferChildren(family).filter(c => !linked.has(c.id))
      if (due.length > 0) phoneLater = { id: due[0].id, name: due[0].name as string }
    }
  } catch { /* keep offering, exactly as before */ }
  const handoverSettled = familyHandoverSettled
    || ((handoverResult.data as { handover_choice?: string | null } | null)?.handover_choice ?? null) === 'paper'

  // THE SETUP QUEST IS THREE, AND THESE ARE ITS FLAGS.
  //
  // Cut from seven on 14 August 2026, per plans/setup-quest-three-steps.md.
  // The four that went are still read on this page under their own names
  // (hasKidLink, hasSchoolConnection, pushSubResult and the rest), because Home
  // has always had its own uses for them. What they stopped being is setup.
  //
  // childLink counts "no phone, keep it on the fridge" as DONE rather than as a
  // step to hide, which is why this sits below the handover read rather than
  // above it. See lib/setup/flags.ts for the reasoning on each of the three.
  const timeRows = timeRowsRes.data
  const answeredTime = new Set(((timeRows ?? []) as { child_id: string }[]).map(r => r.child_id))
  // Tell us about your child (14 November 2026): the name and birth month a
  // one tap sign up may not have given. Same rule as lib/setup/flags.ts.
  const aboutState = aboutChildState(
    ((birthdays.data ?? []) as { date_of_birth: string | null; name: string | null }[]),
    (profile as { onboarding_answers?: unknown } | null)?.onboarding_answers,
  )
  const setupFlags = {
    aboutChild: !aboutState.show || aboutState.done,
    // Both signatures, not the row's existence. The row is a draft the builder
    // saves as it goes; only a signature makes it an agreement. See the note in
    // lib/setup/flags.ts, and the four unsigned rows on the live database that
    // were all showing a green tick.
    agreement: !!(agreementResult.data as { signed_by_parent?: boolean; signed_by_child?: boolean } | null)?.signed_by_parent
      && !!(agreementResult.data as { signed_by_child?: boolean } | null)?.signed_by_child,
    childLink: hasKidLink || handoverSettled,
    homeScreen: !!pushSubResult.data
      || !!(profile as { home_screen_at?: string | null } | null)?.home_screen_at,
    // More than one child, or the parent has said there is only the one.
    // See lib/setup/flags.ts, which is where this rule is explained.
    children: (childResult.data ?? []).length > 1
      || !!(profile as { only_one_child_at?: string | null } | null)?.only_one_child_at,
    // The free time question, answered per child (6 September 2026). A
    // child_time_settings row exists once the parent has picked, and "none"
    // writes one too. Same rule as lib/setup/flags.ts.
    coreTime: allKids.length > 0 && allKids.every(k => answeredTime.has(k.id as string)),
  }

  // DiGi brings a lesson to Home: one age relevant film the child has not
  // watched yet, offered with the same two choices as the hub (watch together
  // here, or send to their phone). This is the mobile answer to a nav that has
  // no room for a Lessons tab, so lessons are always one tap away. Only once
  // lessons have been revealed for this account.
  // The reads join the second wave below; the pick happens after it lands.
  const wantLessonNudge = revealed.has('lessons') && !!child?.id
  let lessonNudge: { code: string; title: string; catchphrase: string | null } | null = null
  const lessonChildName = child?.name && child.name !== 'Your child' ? child.name : 'your child'

  // The flash up rotation: DiGi brings ONE thing to Home now and then, a
  // printable one visit, a script another, a lesson, a moment. The cards
  // themselves are picked here so the choice is steady by the day, not random,
  // and the gate below decides whether today is even a show day.
  const childStageNum = child?.age_band ? getStageFromAgeBand(child.age_band as AgeBand).id : 2
  const dayIndex = Math.floor(Date.now() / 86_400_000)
  const stagePrintables = printablesForStage(childStageNum)
  const flashPrintable = stagePrintables.length ? stagePrintables[dayIndex % stagePrintables.length] : null
  let flashScript: { title: string; situation: string | null; sort_order: number } | null = null
  {
    // Only once moments are revealed, which is where the read used to be gated.
    const rows = (revealed.has('moments') ? flashScriptRows.data ?? [] : []) as { title: string; situation: string | null; sort_order: number }[]
    const r = rows.length ? rows[dayIndex % rows.length] : null
    if (r) flashScript = { title: r.title, situation: r.situation ?? null, sort_order: r.sort_order }
  }

  // One conductor, one ask at a time. SetupPath sequences the setup steps
  // in order, and the standalone prompts below only appear when it is their
  // turn, so a new parent never faces a wall of asks at once. When setup is
  // finished, the supplementary cards return to normal. visibleSetupSteps
  // drops the phone link step for children too young to have a phone, so it
  // never blocks completion for a Foundation age family.
  //
  // ── AND IT DROPS IT AGAIN WHEN THE FAMILY HAS SAID NO (14 August 2026) ────
  //
  // Justin: "if a parent selects that they want to co view and use printable
  // star charts instead of share device we don't want to keep telling them to
  // share or set up child device."
  //
  // handoverSettled reads the three flags that already recorded that answer,
  // and this ONE value silences three surfaces at once, because all three key
  // off the same childLink flag: the setup path and its next step bar, the
  // welcome overlay's phone link card, and the coverage card that DiGi flashes
  // up on Home. The last of those was the widest hole in the product: it had
  // no age gate at all, so a family with a co-viewing five year old could be
  // shown "Their own side of it" on their own front page.
  const setupSteps = visibleSetupSteps({ about: aboutState.show && !(profile as { setup_completed_at?: string | null } | null)?.setup_completed_at })

  // ── THE FIRST DAY (25 September 2026) ─────────────────────────────────────
  //
  // The family's first check in landed today, so the day's close is the
  // getting started version rather than "your ten minutes, done": Justin, "it
  // takes 2 seconds... we could say first time is getting to know what we do".
  // The four moves are the parts that make the rest work, each ticked from the
  // same reads the setup page uses. See components/daily/DayTickFlow.
  const ukDay = (d: Date) => d.toLocaleDateString('en-GB', { timeZone: 'Europe/London' })
  const firstCheckinAt = (profile?.first_checkin_at as string | null) ?? null
  const kidWord = child?.name && child.name !== 'Your child' ? child.name : 'your child'
  const firstDay = firstCheckinAt && ukDay(new Date(firstCheckinAt)) === ukDay(new Date())
    ? {
        moves: [
          { key: 'share', emoji: '📲', label: `Send ${kidWord} their app`, why: 'Show them the code and it opens on their phone. Tick a job together to test it.', href: qc('/dashboard/setup#share'), done: setupFlags.childLink },
          { key: 'quests', emoji: '⭐', label: 'Set their first jobs', why: 'Jobs done earn screen time, so the deal runs itself.', href: qc('/dashboard/quests'), done: (questsCountResult.count ?? 0) > 0 },
          { key: 'school', emoji: '🏫', label: 'Add school reminders', why: 'Forward the school emails or photo a letter, and we pull out the dates.', href: qc('/dashboard/school'), done: hasSchoolConnection },
          { key: 'home', emoji: '🔔', label: 'Home screen and reminders', why: 'One tap to open us, and a nudge at the times screens turn up.', href: qc('/dashboard/setup#home-screen'), done: setupFlags.homeScreen },
        ],
      }
    : null
  // ── SETUP IS AN ACCOUNT JOB, SO IT SITS ON ONE CHILD'S DAY, NOT ALL OF THEM
  //
  // Justin, 19 August 2026: "when I toggle Today for Olga she is saying she
  // needs to set up, then when I click it it says done ... there is no need to
  // have it on each Today for each child, just the first one."
  //
  // Every step in the quest is about the ACCOUNT: the home screen, reminders,
  // who is in the house, handing out the app. None of it is about Olga, so
  // drawing it on her day told a parent that a child who needed nothing needed
  // something, and tapping it proved the app wrong. That is worse than a
  // missing rung: it teaches a parent that the list is not to be trusted.
  //
  // It stays on the first child's day, where it is the same one rung it always
  // was for a one child family, and nothing changes for them at all.
  const isFirstChild = !child || child.id === (allKids[0]?.id ?? child.id)

  // ── A FINISHED SETUP STAYS FINISHED, AND HOME HAD NEVER HEARD ────────────
  //
  // Justin, 9 September 2026, with three screenshots: "keeps saying set up all
  // done then loops to one more thing then says done."
  //
  // Home said one more step, the Setup Quest said all done, and tapping between
  // them went round for ever. Two pages, two answers, because there are two
  // implementations: lib/setup/flags.ts getSetupState, which the quest page
  // uses, and the copy of the flags twenty lines above, which Home uses.
  //
  // getSetupState opens with `const current = stamped ? null : ...`, where
  // stamped is profiles.setup_completed_at. That stamp exists precisely so a
  // finished setup can never reopen, and the comment in that file spells out
  // the case: adding a child in November must not put a family who finished in
  // August back into setup over a QR code.
  //
  // Home never read the column. So the moment any flag went false again, for a
  // new child, a pruned push subscription, a read that failed, Home put a
  // stamped account back into setup while the quest page, reading the same
  // database, said there was nothing to do. That is the loop, and it is a loop
  // by construction rather than by bad luck.
  //
  // The duplicate flags above are left alone deliberately: they carry an
  // `agreement` key the shared type does not have, and three other surfaces on
  // this page read them. This is the one line that has to agree, so this is the
  // one line that is fixed. scripts/check-setup-agreement.mjs holds the two in
  // step from now on.
  const setupStamped = !!(profile as { setup_completed_at?: string | null } | null)?.setup_completed_at
  const currentSetupStep = isFirstChild && !setupStamped
    ? (setupSteps.find(s => !setupFlags[s.key])?.key ?? null)
    : null
  const setupComplete = currentSetupStep === null

  // ── WHAT DiGi DRIVES WHILE SETUP IS UNFINISHED ──────────────────────────
  //
  // Justin, 10 September 2026: DiGi should say "let's set up", drive the steps,
  // and hand over to the day routines once they are done. Everything needed was
  // already on this page: the steps, which are done, and which is current. It
  // simply was not handed to DiGi, so a new family met a warm greeting that
  // pointed at the daily loop while four unfinished steps sat elsewhere.
  const setupDoneCount = setupSteps.filter(s => setupFlags[s.key]).length
  const digiSetup = setupComplete
    ? null
    : (() => {
        const next = setupSteps.find(s => !setupFlags[s.key])
        return next ? { label: next.title, href: next.href, doneCount: setupDoneCount, total: setupSteps.length } : null
      })()

  // Is the child phone handover still an open question for this family? Four
  // gates, all of them server side. Old enough to have a phone at all, no link
  // made yet, they have not told us they do it on paper, and we have not
  // already asked more times than is fair. The overlay itself waits for the
  // second app open, which the client counts.
  const handoverRow = handoverResult.data
  const handoverAsks = Number((handoverRow as { handover_asks?: number } | null)?.handover_asks ?? 0)
  const handoverChoice = (handoverRow as { handover_choice?: string | null } | null)?.handover_choice ?? null
  const handoverChild = (phoneAge && child?.id && !hasKidLink && !handoverChoice && handoverAsks < MAX_HANDOVER_ASKS)
    ? { id: child.id, name: child.name ?? null }
    : null

  // Most applicable first: filter to the child's age, then lead with the
  // categories most likely happening at this hour (UK time), so the grid
  // greets the parent with their probable right now.
  const ukHour = Number(new Date().toLocaleString('en-GB', { timeZone: 'Europe/London', hour: 'numeric', hour12: false }))
  // The school day card, in the family's own window on school days, or null
  // for a quiet Home (lib/home/school-window-data). Read on its own, after
  // the child is known, and failing soft to nothing.
  const ukMinute = Number(new Date().toLocaleString('en-GB', { timeZone: 'Europe/London', minute: 'numeric' }))
  const schoolWindow = await getSchoolWindow(
    supabase, user.id,
    child?.id ? { id: child.id, name: child.name ?? null, age_band: child.age_band ?? null } : null,
    ukHour * 60 + ukMinute,
    new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }),
  )
  const slotOrder: string[] =
    ukHour < 12 ? ['Morning', 'Transitions', 'Digital', 'School', 'Food', 'Emotions', 'Evening']
    : ukHour < 15 ? ['School', 'Food', 'Digital', 'Transitions', 'Emotions', 'Morning', 'Evening']
    : ukHour < 18 ? ['Transitions', 'Digital', 'Food', 'School', 'Emotions', 'Evening', 'Morning']
    : ['Evening', 'Digital', 'Emotions', 'Food', 'Transitions', 'School', 'Morning']
  const slotRank = (m: Moment) => {
    const i = slotOrder.indexOf(m.category)
    return i === -1 ? slotOrder.length : i
  }
  const allMoments: Moment[] = todayMomentsResult.data ?? []
  const ageMoments = child?.age_band
    ? allMoments.filter(m => ageBandInList(child.age_band, m.age_bands))
    : allMoments
  const todayMoments = [...ageMoments].sort((a, b) => slotRank(a) - slotRank(b)).slice(0, 5)

  const stage = child?.age_band
    ? getStageFromAgeBand(child.age_band as AgeBand)
    : STAGES[0]

  const isPaid = hasFullAccess(profile, user.email)
  // The parent's first name, resolved from the best source we have: the
  // profile, then the auth metadata set at signup, then the email local part,
  // so a warm greeting almost never falls back to the bare "there".
  const rawName =
    profile?.full_name
    || (user.user_metadata?.full_name as string | undefined)
    || (user.user_metadata?.name as string | undefined)
    || (user.email ? user.email.split('@')[0].replace(/[._-]+/g, ' ') : '')
  const firstNameRaw = (rawName ?? '').trim().split(' ')[0]
  const firstName = firstNameRaw
    ? firstNameRaw.charAt(0).toUpperCase() + firstNameRaw.slice(1)
    : 'there'

  // How long since anything in the family deal actually moved, so the review
  // nudge only ever fires on a deal that has genuinely gone quiet. The most
  // recent job added or changed is the honest signal: it is the part of the
  // deal a family touches. Null means there is no deal yet to review.
  let dealDaysSinceChange: number | null = null
  {
    const lastQuest = lastQuestResult.data
    if (lastQuest?.created_at) {
      const days = Math.floor((Date.now() - new Date(lastQuest.created_at as string).getTime()) / 86400000)
      dealDaysSinceChange = Number.isFinite(days) ? days : null
    }
  }

  // Today's loop and the daily streak, both resolved server side.
  // stage.name lowercased matches the pathway stage slugs exactly
  // (foundation/builder/explorer/shaper/independent), same rule the
  // daily deck relies on.
  const stageSlug = stage.name.toLowerCase() as PathwayStageId
  const challenge = ((profile?.onboarding_answers as Record<string, string> | null)?.challenge ?? null) as ChallengeId | null
  // THE SECOND AND LAST WAVE. Everything that needed the child or the stage
  // from wave one: the loop, the streak, the strands, plus the reads that
  // used to trail behind as their own awaits (the lesson nudge pair, the
  // last script's insight, the jobs board). Two waves total, not ten.
  //
  // WAVE THREE waits for: the stage, isPaid and currentSetupStep (all computed
  // from waves one and two), the region and the visit marks from wave two. The
  // term preview, the catch up summary and the fix of the week used to sit
  // behind it as three more awaits; they need nothing this wave produces, so
  // they ride in it.
  const sinceJobs = new Date(Date.now() - 60 * 86400000).toISOString().slice(0, 10)
  const lastCompletion = lastCompletionResult.data
  const [streak, todayLoop, literacyStatuses, suggestions, watchTogetherTotal, watchTogetherDone, stageLessonPath, nudgeFilms, nudgeWatched, lastScriptResult, jqRes, jtRes, weekBrief, familyDevicesRes, deviceSetupRes, termPreview, catchup, issueOfWeekRead] = await Promise.all([
    getDailyStreak(supabase, user.id),
    // first_checkin_at rides in so the loop can put the BASELINE first for a
    // family who has never checked in, and so DiGi is introduced on day one.
    // Setup and quests are passed in the second call below, once the flags and
    // the board counts exist. See the argument in daily-tasks.
    // The last argument is the child this loop is about: whose passport the
    // rung reads, and since migration 210 whose daily_sessions row decides
    // whether today is done. It was a sections array for six days and nothing
    // ever passed it, so the rung never rendered and the rotation never reached
    // the passport. The loop fetches the rows itself now; this only says whose.
    getTodayLoop(supabase, user.id, stageSlug, challenge, isPaid, (profile?.first_checkin_at as string | null) ?? null, currentSetupStep, child ?? null),
    getLiteracyStatuses(supabase, user.id, stage.id, child?.id ?? null),
    child?.stage_id
      ? getSuggestions(supabase, user.id, { childName: child.name, childId: child.id, stageId: stageSlug, ukHour })
      : Promise.resolve([] as Suggestion[]),
    // Watch together lessons: the co view videos, for the progress count
    // on the lessons card below (completions are the primary child's).
    supabase.from('parent_lessons').select('id', { count: 'exact', head: true }).eq('active', true),
    child
      ? supabase.from('parent_lesson_completions').select('id', { count: 'exact', head: true }).eq('child_id', child.id)
      : Promise.resolve({ count: 0 }),
    // The selected child's lessons, from the one lesson count, so the Move
    // the passport on card says X of Y for THIS child and the same X of Y the
    // passport prints. Until 9 October 2026 Home kept a fourth count of its
    // own here, over the PARENT library, which the passport stopped counting
    // on 29 September; the card was asking for lessons the stamp ignores.
    // The child's lessons follow their school year (sync plan C), so the card
    // names the lessons their own list offers, which for a Year 8 child of 13
    // is KS3 at Explorer rather than KS4 at Shaper.
    loadChildLessonPath(supabase, { userId: user.id, childId: child?.id ?? null, stageId: child ? lessonStageFor(child as { date_of_birth?: string | null; age_band?: string | null }) : stageSlug, paid: isPaid }),
    wantLessonNudge ? getParentLessons(supabase) : Promise.resolve({ lessons: [] as Awaited<ReturnType<typeof getParentLessons>>['lessons'] }),
    wantLessonNudge && child?.id ? getCompletionsForChild(supabase, child.id) : Promise.resolve(new Set<string>()),
    lastCompletion
      ? supabase.from('scripts').select('title, why_it_works, sort_order, category').eq('sort_order', lastCompletion.script_sort_order).single()
      : Promise.resolve({ data: null }),
    child?.id
      ? supabase.from('family_quests').select('id, schedule, schedule_days, created_at').eq('user_id', user.id).or(`child_id.eq.${child.id},child_id.is.null`).eq('active', true)
      : Promise.resolve({ data: null }),
    child?.id
      ? supabase.from('quest_ticks').select('quest_id, tick_date, status').eq('user_id', user.id).eq('child_id', child.id).gte('tick_date', sinceJobs)
      : Promise.resolve({ data: null }),
    // This week at school, for the Today card row. Null without a birthday or
    // outside Years 1 to 6, the same honest gate every curriculum surface has.
    getWeekBrief(supabase, (child as { date_of_birth?: string | null } | null)?.date_of_birth ?? null),
    // The family's devices and how many have been walked through, for the three
    // device entries in the what next rotation. Inside this wave rather than
    // after it, so they cost no extra round trip: the whole point of the two
    // wave shape is that one more read here is free and one more await is not.
    supabase.from('family_devices').select('id').eq('user_id', user.id).is('retired_at', null),
    supabase.from('device_setup_progress').select('device_key, status').eq('user_id', user.id),
    // What the class is doing next term, three subjects and a line each.
    //
    // Silent outside a school holiday and the first week back, so this is null
    // for most of the year rather than a card that repeats itself daily. Reads
    // the SELECTED child rather than the primary, so a family with two gets the
    // preview for whoever they are looking at, like the rest of this screen.
    child
      ? buildTermPreview(
          supabase,
          { date_of_birth: (child as { date_of_birth?: string | null }).date_of_birth ?? null },
          new Date(),
          familyRegion,
        )
      : Promise.resolve(null),
    // The visit marks rolled up in wave two, so all that is left here is the
    // summary of the gap they describe, and only on the rare load where there
    // IS a gap. Both fail soft to no card: this sits on a page with plenty
    // else on it.
    visit
      ? getCatchup(supabase, user.id, child?.id ?? null, child?.name ?? null, visit.since)
      : Promise.resolve(null),
    // ── THE FIX OF THE WEEK (13 September 2026) ──────────────────────────
    //
    // The one device problem to solve next for this child's age, with the
    // script that solves it, from the bank of the top issues parents raise at
    // each age (lib/content/device-issues.ts). First not yet acted on, never
    // re offered once done. Two small reads; fails soft to no card.
    //
    // Read here for every child with an age band and gated on firstRun AFTER
    // the wave, because firstRun needs this wave's streak total. The only
    // cost is two throwaway reads on an account under a day old; the card
    // shows on exactly the same days it did.
    child?.age_band
      ? pickIssueOfWeek(supabase, user.id, child.id ?? null, child.age_band as AgeBand, isPaid).catch(() => null)
      : Promise.resolve(null),
  ])

  // The lesson nudge pick, from the wave's reads: one age relevant film the
  // child has not watched yet, closest at or below their stage, earliest
  // step first.
  if (wantLessonNudge && child) {
    const stageNum = child.age_band ? getStageFromAgeBand(child.age_band as AgeBand).id : 2
    const unseen = nudgeFilms.lessons.filter(f => !nudgeWatched.has(f.lesson_code))
    const pick = [...unseen]
      .filter(f => f.stage_id <= stageNum)
      .sort((a, b) => (b.stage_id - a.stage_id) || (a.journey_step - b.journey_step))[0]
      ?? unseen[0]
    if (pick) lessonNudge = { code: pick.lesson_code, title: pick.title, catchphrase: pick.catchphrase ?? null }
  }
  const watchTogether = {
    total: watchTogetherTotal.count ?? 0,
    done: Math.min(watchTogetherDone.count ?? 0, watchTogetherTotal.count ?? 0),
  }
  // The passport's own lessons pair (passportLessons), so this card and the
  // stamp it asks the parent to move can never quote different numbers.
  const stagePassportLessons = passportLessons(stageLessonPath.path)
  const stageLessons = stagePassportLessons.total > 0
    ? { total: stagePassportLessons.total, passed: stagePassportLessons.done }
    : null

  // Last completed script insight, from the second wave's read.
  const lastInsight: { title: string; why_it_works: string; sort_order: number; category: string | null } | null =
    lastScriptResult.data ?? null

  // Monthly wellbeing check in: due when it has never been done, or the last
  // one was more than 28 days ago. A gentle prompt, not a nag, and only once
  // the core setup is behind them so day one stays calm.
  const lastCheckin = lastCheckinResult.data
  // WHAT THIS FAMILY HAS NOT MET YET, for the discover slot in the flash up
  // rotation below.
  //
  // Justin: "all vital info on the parent home page, like the week round up,
  // gets in front of the user, and we rotate so everything we offer is at some
  // point front of mind."
  //
  // Built from signals already in hand rather than fresh queries. See
  // lib/dashboard/coverage.ts for why it offers only what has not been used,
  // and why it is seven cards and not eleven.
  const coverage = unmetCoverage({
    hasAgreement: setupFlags.agreement,
    // "Seen" here means "do not offer this", so a family who has settled on
    // paper counts as seen. This card was the widest hole of the fourteen: its
    // only condition was the absence of a kid_links row, with no age gate at
    // all, so DiGi could flash "Their own side of it" onto the Home page of a
    // family with a co-viewing five year old.
    hasKidLink: setupFlags.childLink,
    // Read straight from their own queries rather than through setupFlags,
    // which is three keys now. Jobs and reminders are still things this deck
    // needs to know about, they are simply no longer setup steps.
    hasJobs: (questsCountResult.count ?? 0) > 0,
    hasPush: !!pushSubResult.data,
    hasCheckin: !!lastCheckin,
    hasReadScript: !!lastCompletion,
    // Tried any lesson at all: a pass that moves this stage's stamp, or any
    // other lesson passed or finished, ever. The card says "Not tried yet",
    // and a family whose child has finished three missions has tried.
    hasDoneLesson: stagePassportLessons.done > 0 || stageLessonPath.path.anyLesson > 0,
  })

  // ── A MONTHLY CHECK IN THAT WAITS A MONTH (11 September 2026) ─────────────
  //
  // Justin: "some of them are not right for first ever log in, monthly catch
  // up."
  //
  // This read `!lastCheckin`, so a card headed MONTHLY CHECK IN asking "how
  // have you been this month? Not your child. You." appeared on an account
  // twenty minutes old, on every visit, until the parent answered it. There
  // was no month to ask about, and it sat between a brand new family and the
  // only thing they should be doing, which is their first walk down the path.
  //
  // The second clause was always right: 28 days since the last one. The first
  // now says the same thing about the first one ever, measured from the day
  // they joined. A monthly question earns its place by a month passing.
  const checkinDue = (!lastCheckin && accountAgeDays >= 28)
    || (!!lastCheckin && (Date.now() - new Date(lastCheckin.created_at).getTime()) > 28 * 24 * 60 * 60 * 1000)

  // ── THE FIRST DAY GETS THE FIRST DAY'S SCREEN ────────────────────────────
  //
  // Justin: "some of them are not right for first ever log in." Half the cards
  // on this page report on history, and a family who joined an hour ago has
  // none. See lib/home/first-run for what the three tests are and why.
  const firstRun = isFirstRun({
    daysShownUp: streak.total,
    hasCheckedIn: !!(profile?.first_checkin_at as string | null),
    accountAgeDays,
  })

  const showTrial = inTrial(profile)
  const trialEnded = !isPaid && Boolean(profile?.trial_ends_at) && !showTrial

  // THE ASK REPEATS ONCE THEY HAVE SEEN SOMETHING BACK (review board, 16
  // October 2026, paywall-ask-is-personal; THE-STORY section 9). After the
  // first check in or the first script, the trial card names what this family
  // has made and says it stays. Only on the no card path: a founder's card is
  // already on file, so there is nothing to ask. keepsLine is null until there
  // is something real to name, and the card is unchanged until then.
  const trialKeepsLine = (showTrial || trialEnded) && profile?.plan_choice !== 'founder'
    ? keepsLine(await getWhatYouKeep(supabase, user.id))
    : null
  // Day one against now, on both paths, so a parent whose card is about to be
  // charged sees their own before and after first (lib/working/first-days.ts).
  const trialFirstDays = showTrial || trialEnded
    ? firstDaysLine(await getMovements(supabase, user.id).catch(() => []))
    : null

  // The child's jobs, read across for DiGi's greeting: whether today's jobs are
  // done and the on time streak, so the parent line says if they are on track
  // and links to the screen and jobs balance. The same strict streak the
  // passport uses. Best effort, silent if the tables are not there yet.
  let jobsStatus: 'on_track' | 'pending' | 'none' | undefined
  let jobsStreakDays = 0
  if (child?.id) {
    const jq = (jqRes.data ?? []) as StreakQuest[]
    const jt = (jtRes.data ?? []) as StreakTick[]
    jobsStatus = jobsTodayStatus(jq, jt)
    jobsStreakDays = computeJobsStreak(jq, jt).streakDays
  }

  // Once today's habit is done, a returning parent should land on quests, an
  // overview of what is waiting from their child, not the finished path. This
  // reads the same "day done" the greeting and the path use, so the lead only
  // changes once the daily loop is genuinely complete.
  // The catch up summary itself is `catchup` from wave three.

  const dailySteps = todayLoop.filter(t => t.key !== 'done')
  const dayComplete = dailyDone
    // The one main tick (September 2026): the lead rung done makes the day,
    // the same reading TodayPathBig folds on, so the two never disagree.
    || dailySteps.some(t => (t.lead || t.key === 'checkin') && t.done)
    || investedMinutes(todayLoop) >= ((profile?.daily_minutes as number | null) ?? 10)
    || (dailySteps.length > 0 && dailySteps.every(t => t.done))
  const questsChildName = child?.name && child.name !== 'Your child' ? child.name : null

  // Finishing the daily habit is not the end of the day's work, it is the point
  // the parent is free to do the thing that actually moves the family along. So
  // rather than always pointing at the quests board, this picks the one real
  // next job and names it.
  //
  // The order is what would genuinely cost them most to miss: a child waiting
  // on an answer beats setting anything up, an empty jobs board beats the
  // passport (nothing else works without jobs), and once both are running the
  // passport is what is left. The child app handover is deliberately not in
  // here, because the Today card's child app row already owns that and saying
  // it twice on one screen is nagging.
  const noQuestsYet = (questsCountResult.count ?? 0) === 0
  const stageLessonsLeft = stageLessons ? stageLessons.total - stageLessons.passed : 0

  // The four strands, worked out once and read by both the after day check up
  // and whatever else wants them. The href comes from literacyStatuses, which
  // already decides where each strand is actually fixed: devices, quests or
  // lessons depending on what is wrong. It used to be dropped on the way to
  // the walk, which is the whole reason "fix this" did nothing. Only carried
  // while the strand is live, so a grey one never offers a tap.
  const literacyStrands = (['safe', 'balance', 'ai', 'social'] as const).map(k => {
    const live = stage.id >= (k === 'ai' || k === 'social' ? 3 : 1)
    return {
      key: k,
      name: k === 'safe' ? 'Safe online' : k === 'balance' ? 'Healthy balance' : k === 'ai' ? 'AI and chatbots' : 'Social media ready',
      tone: (live ? (literacyStatuses[k]?.tone ?? 'green') : 'grey') as 'green' | 'red' | 'grey',
      href: live ? literacyStatuses[k]?.href : undefined,
    }
  })

  // ── SAID ONCE, ON THE NICER CARD (12 August 2026) ──────────────────────────
  //
  // Justin, with a screenshot of DiGi saying "Teo has jobs to do today, see the
  // jobs" directly above a card saying "Teo's quests, jobs to check off": "we
  // should just keep the Teo's jobs as it looks nicer and it's doing the same as
  // the afternoon one, although make sure we don't break any logic behind it."
  //
  // Three of these four branches are about jobs, and whenever one of them is
  // showing, DiGi's greeting was saying the same thing one line higher with a
  // smaller tap target. `coversJobs` is how the greeting knows to stay quiet.
  //
  // It is a flag rather than a deletion because the fourth branch is the
  // passport, and on that day the greeting's jobs line is the only place a
  // parent hears "jobs on track, 3 days on the trot", which is worth saying and
  // is not said anywhere else on this screen.
  // ── AND IT ROTATES NOW (12 August 2026) ────────────────────────────────────
  //
  // Justin: "are we rotating what's next between review quests, guide watch
  // time, check watch balance, check school reminders, check device settings,
  // check all devices added and set up, add any new devices, lessons, passport?
  // We should rotate these."
  //
  // It was a four branch chain and the first match won for ever, so a family
  // with jobs running and lessons done read the same sentence every day for
  // weeks while five whole parts of the app went unmentioned. The nine, the
  // order, the two that jump the queue and why a day rather than a week are all
  // in lib/home/next-up.ts. Everything below is signals it already holds.
  const deviceSetup = (deviceSetupRes.data ?? []) as { device_key: string; status: string }[]
  // Most flagged first, which is the same order the pathway picks its focus in,
  // so Home and the pathway can never name a different concern as the one being
  // worked on.
  const liveConcerns = (liveConcernsResult.data ?? []) as { slug: string; label: string; status: string; times_flagged: number }[]
  // The fix of the week, read in wave three (see the note there) and held back
  // on a family's first day, exactly as before.
  const issueOfWeek = !firstRun ? issueOfWeekRead : null

  // THE ONE SLOT (lib/home/home-slot.ts, 12 November 2026). Eight cards used
  // to stack under the lead on a busy day; now they share one place. Each card
  // still renders where it always did, gated on being today's pick.
  // This week at school (migration 410): what the child's class was taught,
  // for families whose school is on the scheme. Null for everyone else.
  const classWeek = await classThisWeek(supabase, child as { date_of_birth?: string | null } | null)

  const homeSlot = pickHomeSlot({
    classWeek: Boolean(classWeek),
    digiQuestion: !firstRun && Boolean(pendingQuestionResult?.data?.question),
    catchup: !firstRun && Boolean(catchup),
    schoolWindow: Boolean(schoolWindow),
    phoneBridge: Boolean(phoneBridge),
    stickerNews: hasKidLink && (stickerNews?.recent?.length ?? 0) > 0,
    schoolAhead: Boolean(schoolAhead),
    termPreview: Boolean(termPreview),
    digiWord: !firstRun,
  }, londonDayIndex())

  // A Watch together time in the next hour, or yesterday's that slipped by
  // (migration 400). Answers null, and so draws nothing, until the migration
  // is applied.
  const watchBookingCard = await homeCardFor(createAdminClient(), user.id)

  const nextUp = pickNextUp({
    childName: questsChildName,
    stageName: stage.name,
    lessonsStageName: child ? (() => { const id = lessonStageFor(child as { date_of_birth?: string | null; age_band?: string | null }); return id.charAt(0).toUpperCase() + id.slice(1) })() : undefined,
    // For the setup guides rotation card: first phone ladder from Stage 2,
    // social settings from Stage 3, nothing before either.
    stageId: stage.id,
    // For the weekly tier's streak missions card. Already read above for
    // TodayPathBig, so this costs nothing.
    streakCount: streak.count,
    jobsStatus,
    noQuestsYet,
    lessonsLeft: stageLessonsLeft,
    lessonsPassed: stageLessons?.passed ?? 0,
    lessonsTotal: stageLessons?.total ?? 0,
    watchTogetherLeft: Math.max(0, watchTogether.total - watchTogether.done),
    balanceAmber: (literacyStatuses.balance?.tone ?? 'green') !== 'green',
    schoolWaiting: schoolWaitingToday,
    // Ever added a reminder or connected an inbox. The same "once set up, stays
    // set up" reading the setup path uses, so the entry does not vanish the
    // moment the open list empties.
    hasSchool: !!anySchoolActionResult.data || hasSchoolConnection,
    deviceCount: (familyDevicesRes.data ?? []).length,
    devicesSetUp: deviceSetup.filter(d => d.status === 'done').length,
    // Your focus and the concern queue, moved off the pathway on 13 August.
    // The label falls back to the challenge named at onboarding, exactly as
    // the pathway's own strip does, so a family who has not flagged anything
    // yet still sees what they came in for.
    focusLabel: liveConcerns[0]?.label ?? CHALLENGE_LABELS[challenge ?? ''] ?? null,
    focusImproving: liveConcerns[0]?.status === 'improving',
    concernsLive: liveConcerns.length,
    // The script the loop already chose for today, so the focus card and the
    // loop's own script step can never send a parent to two different places.
    scriptHref: todayLoop.find(t => t.key === 'script')?.href ?? '/dashboard/scripts',
    // The same stamp the loop reads for the baseline step. It gates the
    // passport nudge and the monthly shop, because both of those send a parent
    // to look at a passport, and before the first check in there is nothing in
    // it to look at.
    hasCheckedIn: !!(profile?.first_checkin_at as string | null),
  })

  // ── THE FRIEND, PICKED AGAINST THE LEAD ────────────────────────────────────
  //
  // The bonus and the daily lead must never offer the same thing on the same
  // day. The lead's key is a rotation id (quests, school, balance and so on)
  // and the services carry the same words, so the collision is checkable
  // rather than guessed at. See lib/pathway/friend-of-the-day.
  //
  // How old this family is, so the bonus never recommends a page that reports
  // on a past they do not have yet. Justin, 9 September 2026, with Orbit
  // holding "Their week" on a two day old account: "this week shouldn't be on
  // the first week as no relevant info."
  const bornAt = (profile as { created_at?: string | null } | null)?.created_at
  const familyDays = bornAt
    ? Math.floor((Date.now() - new Date(bornAt).getTime()) / 86400000)
    : undefined
  const friendToday = friendOfTheDay(new Date(), nextUp.key, familyDays)

  // The greeting only goes quiet about jobs when the card that says it instead
  // is ACTUALLY ON THE PAGE. That card is wrapped in {dayComplete && ...}, so
  // passing coversJobs on its own silenced the greeting for the whole of the
  // morning before the habit was done, on a screen where nothing else mentioned
  // jobs at all. Three of the four branches set coversJobs, so Home was simply
  // silent about jobs waiting, which is the opposite of what the change was for.
  const nextUpCoversJobs = dayComplete && nextUp.coversJobs

  // How many things the day checkup would have raised. The card it replaces
  // counted an amber strand or lessons still waiting; the line counts the same
  // things, so "worth a look" and the four strands on the pathway can never
  // disagree about how many there are.
  const checkupNeeds = literacyStrands.filter(s => s.tone !== 'green').length
    + (stageLessonsLeft > 0 ? 1 : 0)

  // ── THE SCHOOL CARD COMES TO THE TOP ONCE A WEEK ───────────────────────────
  //
  // Justin, 12 August 2026: "this is just the alert calendar for school tasks.
  // Make sure this is in rotation to top once a week."
  //
  // It lives near the bottom, folded, and on most days that is right: it says
  // nothing waiting and costs one line. But it holds kit days, payments and
  // deadlines, and those are not things to discover on the morning they fall
  // due. So one day a week it takes the top instead, and any day something is
  // actually waiting it takes the top regardless. See lib/home/school-spotlight.
  //
  // It MOVES rather than being drawn twice. Home already had one thing said in
  // two places today and he caught it within the hour.
  //
  // The count handed over is what is WAITING TODAY, not how many rows are open,
  // and the difference is a bug that shipped. A weekly routine is one open row
  // for ever, so "PE kit, every Tuesday" made the exception permanently true
  // and the card sat at the top every day of the week. Holiday held routines
  // counted too, so all summer the top of Home carried a red badge for items
  // the card itself was greying out as "on hold until school is back".
  // countWaitingToday is where the rule lives, with the reasoning. It is worked
  // out up with the other school reads rather than here, because the what next
  // rotation needs the same number and two places counting it separately is how
  // one screen ends up quoting two different figures for the same morning.
  // ── ONE LINE, AND IT OPENS THE CALENDAR ────────────────────────────────────
  //
  // Justin, 12 August 2026, with Home on his phone: "the From school should
  // just be a one line school calendar view that we designed. This looks too
  // big a box and we had a nice calendar view before for both child and parent.
  // Can we get that back? It should just be a see calendar which has school and
  // child alerts, a one line. It looked great, then you click it and you get the
  // calendar view." And: "we also asked for these sorts of things to be
  // collapsed behind one line, so keep the homepage an easy short scroll."
  //
  // He is right, and the box had grown without anybody deciding it should. On
  // Home it was a fold containing an Add button, a second fold for the week and
  // a third row for the full list: three controls and two counts, to say a thing
  // that on most days is "nothing today". The calendar itself, the part worth
  // looking at, was the one piece you could not see without two taps.
  //
  // So Home carries the ANSWER and the door, and /dashboard/school carries the
  // calendar. That is the whole of it. The line still moves to the top of the
  // page on its day or when something is due, because where it sits is what
  // makes it a habit, and it still reads the same schoolWaitingToday as the what
  // next rotation so the two can never disagree.
  // Has this account already said not now to the school offer? Migration 305,
  // read on its own and guarded, because migrations run by hand here and naming
  // a missing column fails the whole query it is part of. An error reads as not
  // dismissed, which is the safe direction: the card's own device level check
  // still stops it nagging anyone who has waved it away on this device.
  let schoolPromoDismissed = false
  try {
    const { data, error } = await supabase
      .from('profiles').select('school_promo_dismissed_at').eq('id', user.id).maybeSingle()
    if (!error && data?.school_promo_dismissed_at) schoolPromoDismissed = true
  } catch { /* pre 305: nobody has been able to say no across devices yet */ }

  // ── THE OFFER GETS THE SAME SLOT AS THE THING IT OFFERS ─────────────────
  //
  // Justin, 17 September 2026: the school card sits at the end of a long home
  // page scroll, so where do we make people aware of it. Answer: the slot that
  // already exists. A family who uses school gets the real block at the top on
  // its day; a family who does not gets the offer there, on the same day, so
  // they meet the feature in the exact place it lives once they turn it on.
  //
  // WHO gets the slot is one decision in one place, schoolTopSlot, rather than
  // two booleans this page has to combine. An earlier cut of this change had
  // two, and a test across the week caught them both returning true on the
  // spotlight day, which would have stacked the school line and the offer at
  // the top together.
  //
  // Eligibility is the same set of conditions the card has always had: past the
  // Setup Quest, no connection yet, and not already declined.
  const promoEligible = !firstRun && !hasSchoolConnection && setupComplete && !schoolPromoDismissed
  const topSlot = schoolTopSlot(schoolWaitingToday, promoEligible)
  const schoolOnTop = topSlot === 'block'
  const promoOnTop = topSlot === 'promo'
  const schoolBlock = (
    <div id="school-actions" style={{ scrollMarginTop: '64px' }}>
      <QuietLine
        eyebrow="Calendar"
        icon="📅"
        label={schoolWaitingToday === 0
          ? 'School and child alerts, nothing due today'
          : schoolWaitingToday === 1
          ? 'One thing due today at school'
          : `${schoolWaitingToday} things due today at school`}
        href={qc('/dashboard/school')}
      />
    </div>
  )

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '24px 20px' }}>
      {/* Its day at the top, or a school deadline actually waiting. */}
      {schoolOnTop && schoolBlock}

      {/* And for a family who has not got school going yet, the offer takes the
          same slot on the same day. Never both: promoTakesTheTop returns false
          the moment anything is actually waiting, so a real deadline always
          wins the top of Home over an advert for the feature that would have
          caught it. */}
      {promoOnTop && <SchoolPromoCard dismissed={schoolPromoDismissed} />}

      {/* ── THE CLOCK LEADS THE PAGE (19 August 2026) ─────────────────────────
          Justin: "make sure this countdown to the free 4 days is on the top of
          the home page when they log in."
          It rendered below the day path, so a parent had to scroll past their
          whole day to find out how much of the free run was left. The one
          number that decides whether they are choosing a door this week was
          furniture. During a trial it is the frame everything else sits
          inside, so it sits above everything except a school deadline that is
          genuinely due. The three registers, warm during, a real countdown in
          the last day, an honest close after, all live in TrialCountdown and
          are unchanged.
          For a paying member showTrial and trialEnded are both false and this
          renders nothing, so the page is exactly as it was for them. */}
      {/* On the founding parents test there is no countdown and no limit to
          explain, only the day it ends. */}
      {hasOpenAccess(profile) && !hasPaidPlan(profile) && <FoundingParentsLine until={profile!.open_access_until as string} />}
      {(showTrial || trialEnded) && !hasOpenAccess(profile) && (
        <TrialCountdown
          trialEndsAt={(profile?.trial_ends_at as string | null) ?? null}
          ended={trialEnded}
          trialDays={TRIAL_DAYS}
          planChoice={(profile?.plan_choice as string | null) ?? null}
          tier={(profile?.subscription_tier as string | null) ?? null}
          jobsTicked={(jtRes.data ?? []).filter(t => (t as { status?: string }).status === 'approved').length}
          streakCount={streak.count}
          keepsLine={trialKeepsLine}
          firstDaysLine={trialFirstDays}
        />
      )}

      {/* ── THE FIRST SCREEN ────────────────────────────────────────────────
          Two things, in this order, and then everything else.

          Justin: "when you open Duolingo first time it has pathway only on Home
          Screen scroll, this is neat."

          Step 2 put Today second and it was still not second. Seven things
          rendered above it: the round up card, DiGi's welcome, two trial
          banners, the mission welcome, the child app nudge and the deal review
          nudge. All of them conditional, so no parent met all seven, but any
          two of them together pushed the day below the fold on a phone. That is
          the whole complaint, and moving Today past ten components while
          leaving seven in front of it fixed about half of it.

          The rule now, and it is the only rule this screen has: WHOEVER IS
          WAITING, then THE DAY. Everything else is worth having and is not
          worth being met before those two, so it sits underneath in the order
          it always had. Nothing is deleted here. ─────────────────────────── */}
      {/* THE NOW SLOT: one fixed place for anything with a person on the
          other end of it, now speaking in the one voice phase 3 gave it: a
          single butter row, a pulse dot, a sentence naming who is waiting.
          Only ever one; approvals outrank the due check in. The quiet day
          stays a sentence, not a gap. */}
      <HomeLive
        childName={child?.name ?? null}
      />

      {/* Screen time, one tap from Home (7 December 2026). */}
      {child?.id && <ParentScreenTimeButton childId={child.id} />}

      {/* DiGi's word. The knock on the door while an insight is unread, right
          under whoever is waiting and above the road, because it is the one
          thing on Home that was written for this family this week. */}
      {homeSlot === 'digiWord' && <DigiWordCard />}
      {homeSlot === 'digiQuestion' && pendingQuestionResult?.data?.question && (
        <DigiQuestionCard
          question={pendingQuestionResult.data.question as string}
          childId={(pendingQuestionResult.data.child_id as string | null) ?? null}
          // So a question naming somebody we have never been introduced to can
          // offer to add them (lib/digi/new-name.ts).
          knownNames={allKids.map(k => k.name).filter((n): n is string => Boolean(n))}
        />
      )}

      {/* TODAY, THE SPINE OF THE SCREEN, second only to whoever is waiting.
          Justin, holding up Duolingo's home: "it has pathway only on Home
          Screen scroll, this is neat".
          This is that path and it has always been the right component. It was
          simply ELEVENTH on the page, under the community question, the quests
          lead and the day checkup, so the thing a parent opens the app to do
          was below the fold on a phone. Nothing about the card changed; only
          where it sits. Its own finished state already folds it to one line
          (see TodayPathBig), which is Justin's "after pathway is done for the
          day it should move away leaving all the next important tabs". */}
      {/* WHILE YOU WERE AWAY, above the day's tasks and only for someone who
          has been away. Justin: "how we keep them coming back to feel they are
          getting real use, feedback, enjoyment, seeing their child progress."
          The order is the argument: what your child DID, then what is waiting
          for you, then today's list. A parent who has not looked since Friday
          meets their child's week before they are handed another checklist.
          Nothing happened means no card, and a parent who is here every day
          never sees it, which is the point. It is news. */}
      {/* What the class had at school this week, and the question for tea. */}
      {homeSlot === 'classWeek' && classWeek && <ClassWeekCard week={classWeek} childName={(child?.name as string | null) ?? null} />}

      {homeSlot === 'catchup' && catchup && <CatchupCard catchup={catchup} childName={child?.name ?? null} />}

      {/* One quiet card, only when something is true, and only ever one.
          Justin: "little nudges ... but not intrusive or annoying." It sits
          below the news and above the day's list, which is where a thing worth
          knowing but not worth interrupting for belongs. See
          lib/home/habit-nudges.ts for why each rule earns its place. */}
      {!firstRun && nudgeFacts && <HabitNudge facts={nudgeFacts} />}

      {/* The Planet Friend beside the road, chosen against the daily lead so
          the road and the coin never offer the same thing on the same day. */}
      {/* ── THEIR DAY, ON THE PARENT'S HOME ────────────────────────────────
          Justin, 10 September 2026, with the daily sticker agreed: both Homes
          should show what is left today.

          Above the parent's own path rather than below it, because the question
          a parent arrives at six o'clock with is about their child and not about
          themselves, and because it is one line: putting it under four steps
          means it is read last or not at all. See ChildDayStrip for why it names
          what is left rather than only counting it. */}
      {/* Good news first: what they earned this week and why, with the
          passport doors on the first one (14 September 2026). */}
      {homeSlot === 'stickerNews' && <StickerNewsCard news={stickerNews} childName={child?.name ?? null} childId={child?.id ?? null} />}
      <ChildDayStrip state={childDay} childName={child?.name ?? null} onApp={hasKidLink} />

      {/* THE PROMISE, SAID ONCE INSIDE THE APP (Justin, 15 November 2026: "clear
          somewhere they just need to follow pathway and we drive it from
          there"). It was only on the marketing page. Shown on the family's
          first day only, right above the path it describes, then gone. */}
      {firstRun && (
        <p style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4, margin: '0 0 12px' }}>
          You just follow the path. Each day we bring the next step and the words for it.
        </p>
      )}
      <TodayPathBig tasks={todayLoop} dailyMinutes={(profile?.daily_minutes as number | null) ?? 10} childName={child?.name ?? undefined} streakCount={streak.count} streakAliveToday={streak.aliveToday} bonus={friendToday} childId={child?.id ?? null} firstDay={firstDay} />

      {/* The fix of the week: the success help, one device problem for this
          age with the exact words that solve it, under the road. */}
      {issueOfWeek && <IssueOfTheWeek pick={issueOfWeek} childName={child?.name ?? null} />}

      {/* ── ONE TAP, NOT ONE SCROLL (11 September 2026) ─────────────────────
          Justin: "cant be a long scroll... so not a massive long scroll but
          behind icons if needed." Four destinations a parent goes to on
          purpose, plus the door to the rest, directly under the day's path.
          Everything above this is the day; everything below it is optional. */}
      <HomeShortcuts childId={child?.id ?? null} />

      {/* ── THE DAY, WHERE THE SIX COINS USED TO BE ──────────────────────────
          Justin, 13 August 2026: "we can also now lose the planets underneath
          the pathway", and separately: "the timeline is orphaned."

          Both moves are the same move. The coins were six services on a
          rotation, and the Planet Friend beside the road is now six services
          on a rotation, so Home was running the same idea twice on one screen,
          which is one too many. The Friend won because it is a character with
          a reason to tap rather than a row of discs.

          What belongs in that space is the day itself. MomentTimeline was
          mounted only at the END of the daily deck, so a parent met it after
          finishing a page they open occasionally. It is the thing that CREATES
          concerns, and nothing else in the product does: no moment, no
          concern, no check in, no journey. Putting it on the page they open
          every morning is the difference between a family with a list and a
          family with an empty one.

          It is not the check in and must never read like one. This asks what
          happened; the check in asks how it is going. See MomentsToday. */}
      <MomentsToday savedToday={daySession?.moment_feedback ?? []} />

      {/* The child's app has gone off their phone, and until now nothing said
          so. High on Home rather than folded away down the page, because this
          is a family whose child side has stopped working, which is most of
          what they came for. One line even so: it opens on a tap. */}
      <ChildAppGone health={childApp} childName={child?.name ?? null} childId={child?.id ?? null} days={childAppDays} />

      {/* THE TODAY CARD, volume two: everything that used to be its own
          banner or nudge card on this screen is a tick and fold row in here
          instead. The round up, the unread ideas, the child app handover,
          the deal review and the stage device settings, one place to look,
          one motion to learn. Renders nothing on a clear day; the calm
          sentence belongs to the Now slot above. */}
      <TodayCard
        childApp={!childAppLive && handoverChoice !== 'paper' ? { childName: child?.name ?? null } : null}
        dealReview={dealDaysSinceChange !== null && dealDaysSinceChange >= 14 ? { daysSinceChange: dealDaysSinceChange } : null}
        deviceSetup={setupComplete ? { stageId: stage.id, stageName: stage.name } : null}
        weekBrief={weekBrief ? {
          childName: child?.name && child.name !== 'Your child' ? child.name : null,
          lead: weekBrief.lead,
          preview: weekBrief.preview,
        } : null}
      />
      {/* The pre welcome hold: parser blocking on purpose, mirroring the
          sheet's own gate for the first two visits. When DiGi is about to
          greet, a cream cover (globals.css) hides Home until the sheet is on
          screen, so the page never flashes under the greeting. The sheet
          removes the attribute the moment it shows; the timeout is the
          safety net. Settled families (count 2 plus) get no hold, because
          their greeting deliberately arrives minutes later. */}
      <script dangerouslySetInnerHTML={{ __html:
        `(function(){try{if(sessionStorage.getItem('gc_digi_welcome_session'))return;var t=new Date().toISOString().slice(0,10);` +
        // The same setup exception the sheet applies. Without it the sheet
        // arrives after a finished step with no cover and Home flashes
        // underneath it, which is the one thing the cover exists to stop.
        `var m=${JSON.stringify(digiSetup ? String(digiSetup.doneCount) : null)};var moved=m!==null&&localStorage.getItem(${JSON.stringify(SETUP_SEEN_KEY)})!==m;` +
        `if(!moved){if(localStorage.getItem('gc_digi_welcome_'+t))return;if(localStorage.getItem('gc_digi_prompt_'+t))return;if(Number(localStorage.getItem('gc_welcome_count')||'0')>=2)return;}` +
        `document.documentElement.setAttribute('data-gc-hold','parent');setTimeout(function(){document.documentElement.removeAttribute('data-gc-hold')},3000)}catch(e){}})();`,
      }} />
      {/* DiGi comes up first, once a day, greeting the family by name */}
      <DigiWelcomeSheet
        childrenInfo={welcomeChildren}
        newFamily={accountAgeDays <= 7}
        guide={{
          stageNum: stage.id,
          stageName: stage.name,
          childName: (child?.name && child.name !== 'Your child') ? child.name : 'your child',
          // DiGi's walk ends on today, one thing. While the child has never
          // opened their app, that IS the one thing: nothing else on the loop
          // pays off as much as the side of the product they cannot see yet.
          // Once they are in, it goes back to the normal daily loop.
          // Always the daily loop, never the handover. This used to jump to
          // Share the QR code whenever the child had not opened their app,
          // which is exactly the case where the Today card's child app row is
          // already on screen saying it, and where HomeRows was saying it a
          // third time. The handover stays out of the one next thing because
          // that row owns it; this is that rule actually applied.
          nextTask: (() => { const t = todayLoop.find(x => !x.done && x.key !== 'done'); return t ? { label: t.label, href: t.href } : null })(),
          // Setup first while there is any of it left, the day after that.
          setup: digiSetup,
          strands: literacyStrands,
        }}
      />
      {/* Welcome back, one beat, gone. Each open introduces a different thing
          the platform does, and what we do with what you tell it, so a parent
          meets the whole product across a fortnight of quick hellos instead of
          a tour nobody sits through. Anything not set up yet leads. */}
      <MissionWelcome
        firstName={firstName}
        flags={setupFlags}
        phoneAge={phoneAge}
        handoverSettled={handoverSettled}
        handoverChild={handoverChild}
      />

      {/* Year 6 into Year 7. The one card that earns a place near the top
          without being asked for: it happens once, and what a family decides in
          these few weeks sets the next five years. */}
      {homeSlot === 'phoneBridge' && phoneBridge && <PhoneBridgeCard bridge={phoneBridge} />}

      {/* THE ONE TIME WE COME BACK. Every other surface that asked a family to
          set up a child device now goes quiet the moment they say no. Silence
          on its own would be wrong, because the fact that changes the answer is
          one we cannot see: the child who had no phone at nine usually has one
          at eleven, and nothing would ever tell that parent this product can
          put their jobs on it. Six months after they said no, once, written as
          news rather than as a nudge, and "Still no phone" restarts the clock
          properly instead of hiding a card that comes straight back. */}
      {phoneLater && (
        <PhoneLaterCard childId={phoneLater.id} childName={phoneLater.name} />
      )}

      {/* Otherwise, whatever school has coming, four to six weeks out. Early
          enough to be a head start rather than a warning. */}
      {homeSlot === 'schoolAhead' && schoolAhead && <SchoolAheadCard ahead={schoolAhead} />}

      {/* What the class will be working on next term. Three subjects, one line
          each, and one thing to do about it. Only in a holiday and the first
          week back, because that is when the question is live. */}
      {homeSlot === 'termPreview' && termPreview && (
        <TermPreviewCard preview={termPreview} childName={(child?.name as string | null) ?? null} />
      )}

      {/* DiGi greets in one line: who, where on the road, and what today
          costs in minutes, with the streak flame alongside. The h1 header
          this replaces said the same things across three rows. */}
      {(() => {
        const dailyBudget = (profile?.daily_minutes as number | null) ?? 10
        const spent = investedMinutes(todayLoop)
        // ── DiGi SAYS DONE ONLY WHEN THE ROAD IS DONE (11 September 2026) ──
        //
        // This read `spent >= dailyBudget || stepsAllDone`, so a parent who
        // spent their ten minutes on one long rung was greeted with the day
        // finished while the road under the greeting still had rungs open.
        // Justin's rule settles it: one tick keeps the streak, the pathway
        // earns the celebration, and a greeting that says done is part of the
        // celebration. The minutes budget goes back to being the invitation
        // it was always meant to be.
        const stepsAllDone = todayLoop.filter(t => t.key !== 'done').every(t => t.done)
        return (
          <DigiGreeting
            firstName={firstName}
            childName={child?.name ?? undefined}
            stageName={stage.name}
            stageNum={stage.id}
            minutesLeft={Math.max(1, dailyBudget - spent)}
            dayDone={stepsAllDone}
            streakCount={streak.count}
            aliveToday={streak.aliveToday}
            jobsStatus={jobsStatus}
            jobsStreakDays={jobsStreakDays}
            balanceHref="/dashboard/quests"
            nextUpCoversJobs={nextUpCoversJobs}
          />
        )
      })()}

      {/* The passport, flipping in when a page wants a look: ready for its
          check, pages behind, a few left. One reason or nothing, decided on
          the server after Today has painted (lib/pathway/passport-attention).
          Not on a first run, when the book is a cover and five zeros. */}
      {!firstRun && <PassportPeek childId={child?.id ?? null} />}

      {/* The monthly community bite. Left as it is: Justin did not pick it off,
          and it is already silent once answered, so it costs nothing on the
          other twenty nine days of the month. */}
      {!firstRun && <CommunityBite />}

      {/* Before school and home from school, in this family's own window on
          school days (migration 362 times, lib/home/school-window). One move,
          the words, and the one tap log. Quiet the rest of the day. */}
      {homeSlot === 'schoolWindow' && schoolWindow && <SchoolWindowCard data={schoolWindow} />}

      {/* A booked Watch together time: in the next hour, or yesterday's to
          pick again. Shown whether or not the day's habit is done, because a
          reminder that waits for the habit is no reminder (migration 400). */}
      {watchBookingCard && <WatchBookingCard {...watchBookingCard} />}

      {/* Day done, so lead with quests. A returning parent whose daily habit is
          finished lands on an overview of what is waiting from their child,
          jobs to check and asks to answer, one tap into the Quests board. This
          sits above the finished path so the day's next real thing is first.
          Silent until the habit is done, so it never crowds the path. */}
      {dayComplete && (
        <Link href={nextUp.href} style={{ textDecoration: 'none', display: 'block', marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px', background: 'var(--terracotta-lt)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-card)', padding: '18px 20px' }}>
            <span style={{ flexShrink: 0, width: 52, height: 52, borderRadius: '15px', background: '#fff', border: 'var(--edge)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-2xl)' }}>{nextUp.icon}</span>
            {/* The words own the whole width, and Open sits under them. As a
                third column the fixed Open pill starved the title into one
                word a line at larger text sizes (Justin's screenshot,
                8 August). */}
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold-dark)', marginBottom: '4px' }}>{nextUp.eyebrow}</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', lineHeight: 1.15, letterSpacing: '-0.01em' }}>
                {nextUp.title}
              </span>
              <span style={{ display: 'block', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', marginTop: '3px', lineHeight: 1.4 }}>
                {nextUp.line}
              </span>
              <span style={{ display: 'inline-block', marginTop: '10px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', background: 'var(--terracotta)', borderRadius: 'var(--radius-tile)', padding: '9px 18px', boxShadow: '0 4px 0 var(--terracotta-dark)' }}>Open</span>
            </span>
          </div>
        </Link>
      )}

      {/* The wider check on the child, now ONE LINE. Justin: "they should be
          some link or one line to click for these when they pop up, but not
          taking up too much space."
          The card was never wrong, it was the wrong size for the moment it
          appears in: it lands the instant a parent finishes their day, which is
          the exact second they are least interested in a second screen of
          reading. The line still only appears when something is genuinely amber
          (see checkupNeeds below), so silence still honestly means checked and
          fine, and the full picture is one tap away on the pathway where the
          four strands already live in full, which is the passport's own
          The four things tab since 13 August. */}
      {dayComplete && checkupNeeds > 0 && (
        <QuietLine
          eyebrow="Worth a look"
          icon="🧭"
          label={checkupNeeds === 1
            ? 'One thing to check on for them'
            : `${checkupNeeds} things to check on for them`}
          href={qc('/dashboard/pathway#four-things')}
        />
      )}


      {/* Everything else folds to big friendly rows: quests with the live
          approve count, the road to 16 with the stamp position, and DiGi.
          Sundays add the round up row. The full quest board lives on the
          Quests page, the full road on the Pathway page, the strand ticks on
          the Progress page. */}
      {(() => {
        const dayName = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Europe/London' }).format(new Date())
        return (
          <HomeRows
            stageName={stage.name}
            stageNum={stage.id}
            criticalWindow={stage.isCritical}
          />
        )
      })()}

      {/* Stage the reveal: DiGi introduces one newly unlocked feature to a new
          parent, once. Silent for an established account. */}
      <RevealCard reveals={reveals} />

      {/* The Sunday round up keeps its spot: it carries the agreed plan through
          the week and is a weekly ritual, not a daily nag. */}
      {revealed.has('wellbeing') && <SundayCheckIn />}

      {/* One DiGi interrupt, and only now and then. The flash up gate shows a
          SINGLE card on the first visit of a day, at most twice a week, never
          two days running, rotating the theme: a lesson one time, a printable
          another, a script, a gentle moment, a device check in, and most days
          nothing at all. Each slot may still self hide (a device check in with
          no pattern to raise), which simply makes it a quiet day. This replaces
          the old stack of device check in, wondering and the standalone lesson
          nudge, so a parent never meets a wall of DiGi cards. */}
      <DigiFlashUp
        slots={[
          ...(lessonNudge ? [{ key: 'lesson', node: (
            <DigiLessonNudge childId={child?.id ?? null} childName={lessonChildName} code={lessonNudge.code} title={lessonNudge.title} catchphrase={lessonNudge.catchphrase} />
          ) }] : []),
          ...(revealed.has('lessons') && flashPrintable ? [{ key: 'printable', node: (
            <DigiPrintableNudge emoji={flashPrintable.emoji} title={flashPrintable.title} blurb={flashPrintable.blurb} />
          ) }] : []),
          ...(flashScript ? [{ key: 'script', node: (
            <DigiScriptNudge title={flashScript.title} situation={flashScript.situation} sortOrder={flashScript.sort_order} />
          ) }] : []),
          ...(revealed.has('wellbeing') ? [{ key: 'moment', node: <DigiWondering /> }] : []),
          ...(revealed.has('wellbeing') ? [{ key: 'device', node: <DigiDeviceCheckin /> }] : []),
          // The discover slot. Only present when there is genuinely something
          // this family has not met, so it takes a turn in the rotation while
          // that is true and disappears from it entirely once they have seen
          // everything. A family who has met the lot gets a quieter Home,
          // which is the right reward rather than a bug.
          ...(coverage.length > 0 ? [{ key: 'discover', node: <DigiDiscoverNudge card={coverage[0]} /> }] : []),
        ]}
      />

      {/* Setup lives on its own page now, out of the daily Home. While it is
          unfinished, Home carries one compact way in, naming the next step;
          when it is done, this disappears and Home stays clean. */}
      {/* setupComplete already carries the stamp, so this block cannot render
          for a finished account. The count inside it is only ever drawn while
          setup is genuinely unfinished. */}
      {!setupComplete && (() => {
        const doneCount = setupSteps.filter(s => setupFlags[s.key]).length
        const next = setupSteps.find(s => !setupFlags[s.key])
        return (
          <Link href={qc('/dashboard/setup')} style={{ textDecoration: 'none', display: 'block', marginBottom: '20px' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '14px',
              background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '15px 18px',
              boxShadow: 'var(--lift)',
            }}>
              <span style={{ flexShrink: 0, width: 46, height: 46, borderRadius: 'var(--radius-tile)', background: 'var(--terracotta-lt)', border: 'var(--edge)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><HappyIcon name="passport" size={32} /></span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2 }}>
                  Finish setting up
                </span>
                <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {doneCount} of {setupSteps.length} done{next ? ` · next: ${next.title.toLowerCase()}` : ''}
                </span>
                <span style={{ display: 'inline-block', marginTop: '8px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', background: 'var(--terracotta)', borderRadius: '11px', padding: '8px 15px', boxShadow: '0 3px 0 var(--terracotta-dark)' }}>
                  Continue
                </span>
              </span>
            </div>
          </Link>
        )
      })()}
      <SetupUnlockToast flags={setupFlags} />

      {/* The shop, once a month, and never before the first check in.
          Same gate as the shop card in the Today rotation and the passport
          nudge, for the same reason: a personalised booklet of a passport with
          nothing stamped in it is not a keepsake, it is a cover and five zeros,
          and offering to print one is the fastest way to teach a parent the
          passport is not worth opening. Everything else about when it shows is
          in the component, which owns the month stamp and the popup lock. */}
      {!!(profile?.first_checkin_at as string | null) && (
        <MonthlyShopSheet childName={child?.name ?? null} />
      )}

      {/* The child's name was skipped at setup: one gentle ask, one tap to make
          the whole app personal. Dismissable, never nags. */}
      {(!child?.name || child.name === 'Your child') && <AddChildName />}

      {/* The problem first: the concern this family keeps flagging, named, with
          its arc and the one tap path to the words that fix it tonight. The
          whole platform framed the way the parent experiences it: my problem,
          the clear route to the solution. Falls back to the challenge they
          told us at signup, and stays silent when there is nothing live. */}
      {/* Your focus moved to the pathway on 12 August 2026. Justin: "focus,
          words for tonight, can be their appearance on pathway, not here on
          home." Home is today; the pathway is the journey, and a strip naming
          the one thing a family is working on is a sentence about the journey.
          It lives in components/pathway/FocusStrip.tsx. */}

      {/* THE STAT ROW IS GONE. Justin picked it off Home on 12 August 2026.
          Streak, stars, today's quests: three numbers, and the streak is
          already on the Today card a few hundred pixels above, so the row
          mostly restated something a parent had just read. The stars and the
          quest count live on the Quests page, which is a permanent tab. */}

      {/* Push notification opt-in. Rendered whenever check ins are not yet on
          (so the enable button is always reachable, including when a parent
          taps the Turn on check ins step out of order), and kept once they are
          on so the granted state and Send a test stay available. The id is the
          anchor the setup step link scrolls to. Stays outside the fold below
          so that link never lands on a closed drawer. */}
      <div id="turn-on-check-ins" style={{ marginBottom: '20px', scrollMarginTop: '80px' }}>
        <PushPrompt userId={user.id} stage={`Stage ${stage.id}`} />
      </div>

      {/* The five places a parent actually goes, then one door to the rest.
          Home carried two grids of tiles under each other, sixteen and nine,
          plus a sticky strip of jump chips to navigate its own length. A screen
          that needs a table of contents is too long. Both grids are gone and
          every tile that was in them is on /dashboard/explore, grouped, with a
          way back. Today's path above this is untouched. */}
      <div id="dash-explore" style={{ paddingTop: '10px', scrollMarginTop: '64px' }}>
        <HomeMain />
      </div>

      {/* There were TWO eyebrows here, back to back, with nothing at all
          between them: "Your cards and prompts" labelled no content and was
          immediately followed by the one below. On a phone that reads as a
          heading whose section failed to load. One heading, for the section
          that actually exists.

          Below the daily flow, quieter: the streak card, DiGi's proactive
          prompts, the ranked alerts and the age gate. */}
      {/* Five components, one line until asked for.
          This block already carried its own eyebrow, already sat below the
          daily flow, and is already the quiet half of Home: the streak card,
          DiGi's prompts, the ranked alerts and the age gate. Five full width
          cards is most of a phone screen for the part of the page a parent
          reads last. Folded, it is one row that still says where the streak is,
          so nothing is lost but the height. */}
      <div id="dash-more" style={{ scrollMarginTop: '64px' }}>
        <FoldSection
          label="DiGi, your streak and alerts"
          value={streak.count > 0 ? `${streak.count} day streak` : undefined}
          count={suggestions.length}
        >
          <DigiStreakWidget count={streak.count} aliveToday={streak.aliveToday} firstName={firstName} total={streak.total} />
          {revealed.has('moments') && (
            <>
              <DigiPrompts />
              <SmartAlerts suggestions={suggestions} />
              {/* Looking ahead at Builder (Stage 2): DiGi rotates two calm pre
                  warnings so only one shows, and never every day, the phone
                  conversation and the secondary school social media move. From
                  Stage 3 the full readiness panel takes over. */}
              {stage.id === 2 && (
                new Date().getDate() % 2 === 0
                  ? <PhoneHeadsUp childName={child?.name} />
                  : <SocialMediaHeadsUp childName={child?.name} />
              )}
              <SocialMediaReadiness stageId={stage.id} childName={child?.name} />
            </>
          )}
        </FoldSection>
      </div>

      {/* DiGi check in — surfaces last reflective answer if the parent responded */}
      {!firstRun && lastFeedback && (
        <div style={{
          background: 'var(--stage-5)',
          border: 'var(--edge)',
          boxShadow: 'var(--lift)',
          borderRadius: 'var(--radius-btn)',
          padding: '20px 22px',
          marginBottom: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <div style={{
              width: 32, height: 32, borderRadius: '9px',
              background: 'var(--terracotta)', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 0 var(--terracotta-dark)',
            }}>
              <span style={{ fontSize: '.9rem', color: '#fff', lineHeight: 1 }}>◎</span>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta)' }}>DiGi</div>
              <div style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)' }}>Following up from {lastFeedback.feedback_date === today ? 'earlier today' : 'yesterday'}</div>
            </div>
          </div>

          {lastFeedback.digi_insight ? (
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.65, margin: 0 }}>
              {lastFeedback.digi_insight}
            </p>
          ) : (
            <>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', fontStyle: 'italic', marginBottom: '8px' }}>
                You answered: &ldquo;{lastFeedback.parent_response!.length > 120 ? lastFeedback.parent_response!.slice(0, 117) + '...' : lastFeedback.parent_response}&rdquo;
              </p>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.65, margin: 0 }}>
                {buildDigiFollowup(stage.id, child?.name ?? null)}
              </p>
            </>
          )}

          <Link href={qc('/dashboard/digi')} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--terracotta)', textDecoration: 'none', marginTop: '14px', display: 'inline-block' }}>
            Continue with DiGi →
          </Link>
        </div>
      )}

      {/* Its usual place, unless today is its day at the top. See
          schoolBlock above for the whole reasoning. */}
      {!schoolOnTop && schoolBlock}

      {/* School offer, in its usual place on every day that is not its day.
          It used to also appear while school was the CURRENT setup step. School
          stopped being a setup step on 14 August 2026 and became a rotation item
          under Today, so the condition that always did the real work is: do not
          put this in front of a family who are still setting up.
          It MOVES rather than being drawn twice, the same rule the school block
          itself keeps, because Home saying one thing in two places is a bug
          Justin has caught here before. */}
      {promoEligible && !promoOnTop && <SchoolPromoCard dismissed={schoolPromoDismissed} />}

      {/* Moment cards section */}
      {todayMoments.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <p className="eyebrow" style={{ margin: 0 }}>Moment cards</p>
            <Link
              href={qc('/dashboard/moments')}
              style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--terracotta)', textDecoration: 'none', fontWeight: 500 }}
            >
              Browse all →
            </Link>
          </div>
          {/* One row that scrolls sideways, not ten rows that scroll down.
              todayMoments takes up to twenty, and at a 170px minimum in a two
              column grid that is ten rows, roughly 1,800px, for a section a
              parent browses rather than acts on. The rail is the Apple TV and
              Prime Video pattern: a section costs one row of height however
              many things are in it, and Browse all is already there for anyone
              who wants the full set laid out.

              Still a grid, just flowing across instead of down, so every card
              inside keeps the sizing it already had. No scroll snapping: it
              needs scroll-snap-align on each child and those live inside
              MomentCard, so declaring only the container half would have been a
              line that looks like it does something and does not. */}
          <div style={{
            display: 'grid',
            gridAutoFlow: 'column',
            gridAutoColumns: 'minmax(150px, 170px)',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: 6,
            // The cards have their own rounded corners and shadows, so let them
            // reach the screen edge on a phone rather than stopping short of it,
            // which is what tells a thumb there is more to the right.
            marginInline: -4,
            paddingInline: 4,
          }}>
            {todayMoments.map(moment => (
              <MomentCard
                key={moment.id}
                moment={moment}
                childName={child?.name ?? undefined}
                ageBand={child?.age_band ?? undefined}
              />
            ))}
            {/* The grid always closes with quick help to every moment */}
            <Link href={qc('/dashboard/moments')} style={{ textDecoration: 'none' }}>
              <div style={{
                height: '100%', minHeight: '170px',
                background: 'var(--deep-teal)', borderRadius: 'var(--radius-card)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: '10px', padding: '18px 14px', textAlign: 'center',
              }}>
                <span style={{
                  width: 56, height: 56, borderRadius: 'var(--radius-btn)', background: 'rgba(255,255,255,0.14)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xl)',
                }}>✨</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: '#fff', lineHeight: 1.25 }}>
                  All moments
                </span>
                <span style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>
                  Quick help for any battle, any time of day
                </span>
              </div>
            </Link>
          </div>
        </div>
      )}

      {/* Last script insight */}
      {!firstRun && lastInsight && (
        <div style={{
          background: 'var(--stage-2)',
          border: 'var(--edge)',
          boxShadow: 'var(--lift)',
          borderRadius: 'var(--radius-btn)',
          padding: '22px',
          marginBottom: '20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta)' }}>
              Last script insight
            </div>
            <Link
              href={qc(`/dashboard/scripts/${lastInsight.sort_order}/deck`)}
              style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--terracotta)', textDecoration: 'none', letterSpacing: '0.06em' }}
            >
              Read again →
            </Link>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--ink)', marginBottom: '8px' }}>
            {lastInsight.title}
          </div>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0 }}>
            {lastInsight.why_it_works}
          </p>
        </div>
      )}

      {/* Everything below is the fuller home. It waits until setup is done,
          so a new parent gets a calm first screen, the conductor and today's
          practice, not a wall of explore me cards on day one. */}
      {setupComplete && (<>

      {/* Monthly wellbeing check in prompt: the mission made real, you in view
          not only your child. Shown when a check in is due. */}
      {checkinDue && (
        <Link href={qc('/dashboard/checkin')} style={{ textDecoration: 'none', display: 'block', marginBottom: '20px' }}>
          <div style={{
            background: 'var(--stage-4)', border: 'var(--edge)', boxShadow: 'var(--lift)',
            borderRadius: 'var(--radius-btn)', padding: '20px 22px',
            display: 'flex', alignItems: 'center', gap: '16px',
          }}>
            <span style={{
              width: 48, height: 48, borderRadius: 'var(--radius-tile)', background: '#fff', border: 'var(--edge)', boxSizing: 'border-box',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}><HappyIcon name="heart" size={34} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta)', marginBottom: '4px' }}>
                Monthly check in
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', marginBottom: '2px' }}>
                A minute for you, {firstName}
              </div>
              <div style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.45 }}>
                How have you been this month?
              </div>
            </div>
            <span style={{ fontSize: 'var(--text-lg)', color: 'var(--ink-light)', flexShrink: 0 }}>→</span>
          </div>
        </Link>
      )}

      {/* This week's actions */}
      <div style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
            This week's actions
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--terracotta)' }}>
            {child?.actions_this_week ?? 0} done from daily practice
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {WEEKLY_ACTIONS.map((action, i) => (
            <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--terracotta)',
                flexShrink: 0,
                marginTop: '7px',
              }} />
              <span style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5 }}>{action}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '16px', padding: '14px 16px', background: 'var(--stage-5)', border: 'var(--edge)', borderRadius: '10px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--terracotta)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
            DiGi tip
          </div>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
            {stage.id <= 2
              ? 'If the bedroom rule is not in place, this is the week.'
              : stage.id === 3
              ? 'The algorithm conversation opens more than any rule will close. Curiosity, not alarm.'
              : 'The weekly check in, same day same time, is your relationship maintenance. It does not have to be about screens.'}
          </p>
          <Link href={qc('/dashboard/digi')} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--terracotta)', textDecoration: 'none', marginTop: '8px', display: 'block' }}>
            Ask DiGi →
          </Link>
        </div>
      </div>

      </>)}

      {/* DiGi quick access */}
      <div style={{ background: 'var(--stage-5)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta)', marginBottom: '6px' }}>
              DiGi
            </div>
            <h3 style={{ fontSize: 'var(--text-lg)', color: 'var(--ink)', marginBottom: '0' }}>
              Ask me anything about your child&apos;s digital world
            </h3>
          </div>
          {!isPaid && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', whiteSpace: 'nowrap', marginLeft: '12px' }}>
              3 / day free
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
          {getStagePrompts(stage.id).map((prompt, i) => (
            <DigiAskLink
              key={i}
              prompt={prompt}
              child={child?.id}
              style={{
                display: 'block',
                padding: '10px 14px',
                background: 'var(--cream)',
                border: 'var(--edge)',
                borderRadius: '10px',
                fontSize: 'var(--text-base)',
                color: 'var(--ink-soft)',
                textDecoration: 'none',
                lineHeight: 1.4,
              }}
            >
              {prompt}
            </DigiAskLink>
          ))}
        </div>

        <Link href={qc('/dashboard/digi')} className="btn btn-gold" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          Open DiGi
        </Link>
      </div>

      {/* Upgrade nudge for free users */}
      {!isPaid && (
        <div data-pay style={{ border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '20px 22px', background: 'var(--stage-5)' }}>
          <p className="eyebrow" style={{ color: 'var(--terracotta)', marginBottom: '8px' }}>Founder rate, 50 places</p>
          <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: '8px' }}>Unlock everything for £7.99 / month</h3>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)', marginBottom: '16px' }}>
            All 5 stages, unlimited DiGi, over 300 scripts, the AI module, wellbeing tracker.
          </p>
          <Link href="/dashboard/upgrade" className="btn btn-gold" style={{ display: 'inline-flex' }}>
            Claim founder rate
          </Link>
        </div>
      )}

        </div>
  )
}

function buildDigiFollowup(stageId: number, childName: string | null): string {
  const name = (childName && childName !== 'Your child') ? childName : 'your child'
  const messages: Record<number, string> = {
    1: `${name.charAt(0).toUpperCase() + name.slice(1)} is not being difficult. Structure does the work that willpower cannot. One consistent boundary this week is worth more than five conversations.`,
    2: `At this stage the fix is almost always structural, not a new conversation. Think about the environment first: what needs to change before you say anything?`,
    3: `Track what you noticed for one more week. It will give you a clearer picture before you say anything to ${name}. Curiosity before action.`,
    4: `How you responded to what you noticed will shape whether ${name} comes to you with the next thing. Openness over interrogation.`,
    5: `What you noticed is worth holding lightly. One open question today is better than ten closed ones.`,
  }
  return messages[stageId] ?? messages[3]
}

function getStagePrompts(stageId: number): string[] {
  const prompts: Record<number, string[]> = {
    1: [
      'How do I manage screen time without constant battles?',
      'When should my child get their first device?',
      'How do I set up the bedroom rule?',
    ],
    2: [
      'How do I introduce the bedroom rule without a fight?',
      'My child wants to play games online, is that safe?',
      'What does a good screen time routine look like at this age?',
    ],
    3: [
      'Her mood drops after Instagram, what do I say tonight?',
      'My son wants TikTok, how do I handle this?',
      'How do I have the algorithm conversation?',
    ],
    4: [
      'He is secretive about his phone, how do I approach this?',
      'She found something upsetting online, what do I do?',
      'How do I keep the conversation open without being controlling?',
    ],
    5: [
      'How do I talk about deepfakes and AI content?',
      'She defines her worth by her follower count, how do I help?',
      'What does genuine digital independence look like at 16?',
    ],
  }
  return prompts[stageId] ?? prompts[3]
}
