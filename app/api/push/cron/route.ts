import { withHeartbeat } from '@/lib/ops/heartbeat'
import { londonNow } from '@/lib/time/london'
import { isSchoolDay } from '@/lib/quests/job-time'
import { NextRequest, NextResponse } from 'next/server'
import { sendPush } from '@/lib/push/send'
import { createAdminClient } from '@/lib/supabase/admin'
import { getDailyStreak } from '@/lib/pathway/streak'
import { londonToday, londonDayStart } from '@/lib/pathway/today'
import { owedFirstFive } from '@/lib/setup/first-five'
import { HOW_DID_IT_GO, dueNow, eveningLine, reminderTargetMinutes, ukMinutesOf, quietNightNumber, eveningHeldForQuiet, londonDateOf, EVENING_QUIET_NIGHTS, REMINDER_EARLIEST, REMINDER_LATEST, DUE_WINDOW } from '@/lib/push/evening'
import { familyTargets, windowPushFor, ukDayNumber, schoolDayNumber, bandGroup, DEFAULT_MORNING_TARGET, DEFAULT_HOME_TARGET, type SchoolWindow } from '@/lib/home/school-window'
import { DEFAULT_REGION, isRegion } from '@/lib/learning/region'
import type { Region } from '@/lib/learning/holidays'
import { claimedFlashpoints, pickHeadsUp, headsUpPush, type ClaimedConcern } from '@/lib/push/flashpoint-heads-up'
import { hasFullAccess, type AccessProfile } from '@/lib/access'

// Called by Vercel Cron every 30 minutes — see vercel.json. Vercel cron
// schedules are fixed UTC, but the promise shown in Settings is a UK
// WALL CLOCK time (before school, after school, the evening), and UK time is UTC+1 all
// summer. A fixed UTC schedule drifts an hour off its own promise for
// more than half the year. So instead of firing at a few exact UTC
// moments, this runs every half hour and only actually sends when the
// UK LOCAL clock, computed fresh each run, is within the window below
// of a family's target. No seasonal edits, ever: the correct
// side of the clock change is worked out live on every single run.

const WINDOW_MINUTES = 10

// ── THE TWO SCHOOL DAY WINDOWS, PER FAMILY (7 October 2026) ─────────────────
//
// Until today these were two broadcasts, "Morning check in" at 07:30 and
// "School is out" at 15:30, one message to every parent at the same minute
// whatever their day looked like. Justin asked for the morning before school
// and the return home to be researched so the product could pre empt them, and
// the briefing (briefings/2026-10-07-school-day-routines-v2.html) came back
// with three things that reshape the send:
//
// - The windows belong to the family's clock, not ours. A Reception child
//   starts at 8.50 and is home at 3.20; a Year 9 starts at 8.30 and is home
//   at 5 after rugby. Each child now carries school_start_minutes and
//   home_minutes (migration 363), and the family's morning target is 50
//   minutes before the earliest start, the afternoon 15 minutes after the
//   latest home time. Null keeps 07:30 and 15:30, so nobody's push moved
//   because of the deploy.
// - One window per family by default. Three texts a week beat five in the one
//   direct test, and five raised opt out by 58 percent. The slot picker
//   decides which window; new subscriptions default to after school (the
//   largest screen block of the day) and the evening.
// - The words lead with sleep and food, not the screen, and never name a
//   syndrome. lib/home/school-window.ts holds them so the push and the Home
//   card say the same thing.
//
// Gated on the family's own school calendar (profiles.school_region), so a
// Scottish family on holiday in early July is not told school is out. On a
// non school day the window is simply quiet: the afternoon stretch in the
// holidays is real, and the Home card still carries the moment deck for it.
//
// Reads are batched: one query per table for every subscribed parent, then a
// send for each family whose target is due on this half hour.

const WINDOW_SLOT: Record<SchoolWindow, 'morning' | 'afternoon'> = { morning: 'morning', home: 'afternoon' }

/**
 * Families whose app is shut: the free days are over and nothing is paid. A
 * daily alert to them opens the upgrade page, which is nagging (22 December
 * 2026). The occasional comeback alert still goes (app/api/push/reengage). A
 * family who came through a school may hold a school pass, so they are kept,
 * and a failed read closes nobody.
 */
function closedFamilies(rows: unknown[] | null): Set<string> {
  const out = new Set<string>()
  for (const r of (rows ?? []) as (AccessProfile & { id: string; email?: string | null; school_link?: string | null })[]) {
    if (!r.school_link && !hasFullAccess(r, r.email ?? null)) out.add(r.id)
  }
  return out
}

async function runWindowPass(nowMinutes: number) {
  // The earliest morning target is 06:30 (a 7:30 start less 50, rounded) and
  // the latest afternoon one 19:00; outside that there is nothing to do.
  if (nowMinutes < DEFAULT_MORNING_TARGET - 60 - DUE_WINDOW || nowMinutes > 19 * 60 + DUE_WINDOW) {
    return { skipped: true, reason: 'outside the school day windows' }
  }
  const admin = createAdminClient()
  const { data: subs } = await admin.from('push_subscriptions').select('user_id, slots').is('child_id', null)
    .or('slots.cs.{morning},slots.cs.{afternoon}')
  const slotsOf = new Map<string, Set<string>>()
  for (const r of subs ?? []) {
    const u = r.user_id as string
    if (!u) continue
    if (!slotsOf.has(u)) slotsOf.set(u, new Set())
    for (const sl of (r.slots as string[] | null) ?? []) slotsOf.get(u)!.add(sl)
  }
  const users = [...slotsOf.keys()]
  if (users.length === 0) return { sent: 0, due: 0 }

  // Children carry the times and the band; the profile carries the calendar.
  // The times read fails soft to the defaults until migration 363 has run.
  const [kidsRes, profilesRes] = await Promise.all([
    admin.from('children').select('id, parent_id, name, age_band, is_primary, school_start_minutes, home_minutes').in('parent_id', users).order('is_primary', { ascending: false })
      .then(r => r.error ? admin.from('children').select('id, parent_id, name, age_band, is_primary').in('parent_id', users).order('is_primary', { ascending: false }) : r),
    admin.from('profiles').select('id, email, school_region, subscription_status, trial_ends_at, created_at, school_link').in('id', users),
  ])
  const closed = closedFamilies(profilesRes.data)
  type Kid = { id: string; parent_id: string; name: string | null; age_band: string | null; is_primary: boolean | null; school_start_minutes?: number | null; home_minutes?: number | null }
  const kidsOf = new Map<string, Kid[]>()
  for (const k of (kidsRes.data ?? []) as Kid[]) {
    if (!kidsOf.has(k.parent_id)) kidsOf.set(k.parent_id, [])
    kidsOf.get(k.parent_id)!.push(k)
  }
  const regionOf = new Map<string, Region>()
  for (const p of profilesRes.data ?? []) regionOf.set(p.id as string, isRegion(p.school_region) ? p.school_region : DEFAULT_REGION)

  // What each family has and has not tried, so the line can rotate between
  // the move, DiGi, tonight and one untried service (lib/home/school-window,
  // Justin 3 November 2026). Three reads for every subscriber at once; a
  // failed read counts as used, so it never nags about something they have.
  //
  // And the rows each family has said are theirs (lib/push/flashpoint-heads-up,
  // Justin 9 November 2026): the open worries, read once for everyone. A
  // failed read means no heads up, and the usual line goes as before.
  const [digiRes, questsRes, scriptsRes, concernsRes] = await Promise.all([
    admin.from('digi_questions').select('user_id').in('user_id', users),
    admin.from('family_quests').select('user_id').in('user_id', users).eq('active', true),
    admin.from('script_completions').select('user_id').in('user_id', users),
    admin.from('concerns').select('user_id, child_id, slug, label').in('user_id', users).in('status', ['open', 'improving']),
  ])
  const concernsOf = new Map<string, ClaimedConcern[]>()
  for (const c of (concernsRes.error ? [] : concernsRes.data ?? []) as (ClaimedConcern & { user_id: string })[]) {
    if (!concernsOf.has(c.user_id)) concernsOf.set(c.user_id, [])
    concernsOf.get(c.user_id)!.push({ slug: c.slug, label: c.label, child_id: c.child_id })
  }
  const idsOf = (r: { data: { user_id: unknown }[] | null; error: unknown }) =>
    r.error ? null : new Set((r.data ?? []).map(x => x.user_id as string))
  const usedDigi = idsOf(digiRes), hasQuests = idsOf(questsRes), triedScript = idsOf(scriptsRes)
  const ukDay = ukDayNumber(new Date())
  const dayNumber = schoolDayNumber(ukDayNumber(new Date()))

  const now = new Date()
  let due = 0, sent = 0, failed = 0, quiet = 0
  for (const user of users) {
    if (closed.has(user)) continue
    const kids = kidsOf.get(user) ?? []
    const targets = familyTargets(kids)
    const slots = slotsOf.get(user)!
    const window: SchoolWindow | null =
      slots.has('morning') && dueNow(nowMinutes, targets.morning) ? 'morning'
      : slots.has('afternoon') && dueNow(nowMinutes, targets.home) ? 'home'
      : null
    if (!window) continue
    due++
    const schoolDay = isSchoolDay(now, regionOf.get(user) ?? DEFAULT_REGION)
    // A row this family has claimed, due in this window today, speaks instead
    // of the usual line. It is also the only thing that speaks on a non
    // school day, and only for a row that happens then.
    const heads = pickHeadsUp(window, ukDay, schoolDay, claimedFlashpoints(concernsOf.get(user) ?? []))
    if (heads) {
      const forKid = kids.find(k => k.id === heads.childId) ?? kids[0] ?? null
      const push = headsUpPush(heads.flashpoint, forKid?.name ?? null, forKid?.id ?? null)
      const r = await sendPush({ ...push, userId: user, slot: WINDOW_SLOT[window], nudge: true })
      sent += r.sent
      failed += r.failed
      continue
    }
    if (!schoolDay) { quiet++; continue }
    // The primary child names the push and sets the register; one push per
    // family, never one per child.
    const lead = kids[0] ?? null
    const line = windowPushFor(window, bandGroup(lead?.age_band), lead?.name ?? null, {
      dayNumber,
      usedDigi: usedDigi ? usedDigi.has(user) : true,
      hasQuests: hasQuests ? hasQuests.has(user) : true,
      triedScript: triedScript ? triedScript.has(user) : true,
    })
    const r = await sendPush({ title: line.title, body: line.body, url: line.url, userId: user, slot: WINDOW_SLOT[window], nudge: true })
    sent += r.sent
    failed += r.failed
  }
  return { due, quiet, sent, failed }
}

// The children's quest nudges stay on the fixed clock they have always had.
// They are a broadcast to every child device, so they cannot use a family's
// own times the way the parent pass above does, and 07:30 and 15:30 are right
// for almost everyone. Worth saying rather than leaving silent: the fix, if it
// ever matters, is per child sends keyed on the same two columns.
const KID_NUDGE_TIMES = [
  { hour: 7, minute: 30 },
  { hour: 15, minute: 30 },
]

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

// ── THE EVENING, PER PARENT ─────────────────────────────────────────────────
//
// Justin, 13 September 2026: a Duolingo grade habit. The 21:00 push was one
// message to everyone, and it never looked at the day. Now, on every half
// hourly run through the evening, each parent subscribed to the evening slot
// is reminded at THEIR target (chosen in Settings, learned from when they
// usually finish, or 21:00), and the words depend on whether today is done:
// a finished day gets the wind down it always got, an open day gets the one
// tap that keeps the streak going. Never a loss (lib/push/evening.ts).
//
// Reads are batched: one query per table for every evening subscriber, then
// one streak read for each parent who is due and not done, which on any
// given half hour is a handful.
//
// It goes quiet after seven unanswered nights (review board, 16 October 2026).
// For the handful who are due and not done tonight, one more read of the same
// four tables over the last week finds the latest day each showed up; past
// EVENING_QUIET_NIGHTS the push is held and the four day re engagement line
// (app/api/push/reengage) is all that reaches them. Only the handful are read,
// so the row limit cannot quietly drop someone's activity and silence them by
// mistake, and a failed read sends as before rather than going silent.
async function lastShownUpOn(admin: ReturnType<typeof createAdminClient>, ids: string[], today: string): Promise<Map<string, string[]> | null> {
  const since = addDays(today, -8)
  const [s, m, t, f] = await Promise.all([
    admin.from('daily_sessions').select('user_id, session_date').in('user_id', ids).gte('session_date', since).not('completed_at', 'is', null),
    admin.from('moment_completions').select('user_id, completed_on').in('user_id', ids).gte('completed_on', since),
    admin.from('quest_ticks').select('user_id, approved_at').in('user_id', ids).eq('status', 'approved').gte('approved_at', `${since}T00:00:00Z`),
    admin.from('digi_feedback').select('user_id, feedback_date').in('user_id', ids).gte('feedback_date', since).not('parent_response', 'is', null),
  ])
  if (s.error || m.error || t.error || f.error) return null
  const days = new Map<string, string[]>()
  const note = (u: unknown, d: string | null) => {
    if (typeof u !== 'string' || !d) return
    if (!days.has(u)) days.set(u, [])
    days.get(u)!.push(d)
  }
  for (const r of s.data ?? []) note(r.user_id, r.session_date as string | null)
  for (const r of m.data ?? []) note(r.user_id, r.completed_on as string | null)
  for (const r of t.data ?? []) note(r.user_id, londonDateOf(r.approved_at as string))
  for (const r of f.data ?? []) note(r.user_id, r.feedback_date as string | null)
  return days
}

async function runEveningPass(nowMinutes: number) {
  if (nowMinutes < REMINDER_EARLIEST - DUE_WINDOW || nowMinutes > REMINDER_LATEST + DUE_WINDOW) {
    return { skipped: true, reason: 'outside the evening' }
  }
  const admin = createAdminClient()
  const { data: subs } = await admin.from('push_subscriptions').select('user_id').is('child_id', null).contains('slots', ['evening'])
  const users = [...new Set((subs ?? []).map(r => r.user_id as string).filter(Boolean))]
  if (users.length === 0) return { sent: 0, due: 0 }

  const today = londonToday()
  const dayStart = londonDayStart()
  const fortnightAgo = addDays(today, -14)
  const [profilesRes, finishesRes, sessionsRes, momentsRes, ticksRes, feedbackRes, childrenRes] = await Promise.all([
    admin.from('profiles').select('id, email, reminder_minutes, created_at, subscription_status, trial_ends_at, school_link, onboarding_complete, first_checkin_at, plan_choice').in('id', users),
    admin.from('daily_sessions').select('user_id, completed_at').in('user_id', users).gte('session_date', fortnightAgo).not('completed_at', 'is', null),
    admin.from('daily_sessions').select('user_id').in('user_id', users).eq('session_date', today).not('completed_at', 'is', null),
    admin.from('moment_completions').select('user_id').in('user_id', users).eq('completed_on', today),
    admin.from('quest_ticks').select('user_id').in('user_id', users).eq('status', 'approved').gte('approved_at', dayStart),
    admin.from('digi_feedback').select('user_id').in('user_id', users).eq('feedback_date', today).not('parent_response', 'is', null),
    admin.from('children').select('parent_id, name, is_primary').in('parent_id', users).order('is_primary', { ascending: false }),
  ])
  const chosen = new Map<string, number | null>()
  const joinedOn = new Map<string, string>()
  for (const p of profilesRes.data ?? []) {
    chosen.set(p.id as string, (p.reminder_minutes as number | null) ?? null)
    if (p.created_at) joinedOn.set(p.id as string, String(p.created_at).slice(0, 10))
  }
  const firstAsk = new Set((profilesRes.data ?? []).filter(p => owedFirstFive(p)).map(p => p.id as string))
  const finishes = new Map<string, number[]>()
  for (const r of finishesRes.data ?? []) {
    const m = ukMinutesOf(r.completed_at as string)
    if (m === null) continue
    const u = r.user_id as string
    if (!finishes.has(u)) finishes.set(u, [])
    finishes.get(u)!.push(m)
  }
  // Done today by the same reading the streak uses (lib/pathway/streak.ts):
  // any meaningful showing up, never one particular screen.
  const done = new Set<string>()
  for (const rows of [sessionsRes.data, momentsRes.data, ticksRes.data, feedbackRes.data]) {
    for (const r of rows ?? []) if (r.user_id) done.add(r.user_id as string)
  }
  const childName = new Map<string, string>()
  for (const c of childrenRes.data ?? []) {
    const u = c.parent_id as string
    if (!childName.has(u) && c.name) childName.set(u, c.name as string)
  }

  // Who is due now, and of those who has not shown up today: only they can be
  // on a long quiet run, so only they are read for it.
  const closed = closedFamilies(profilesRes.data)
  const dueUsers = users.filter(u => !closed.has(u) && dueNow(nowMinutes, reminderTargetMinutes(chosen.get(u) ?? null, finishes.get(u) ?? [])))
  const dueOpen = dueUsers.filter(u => !done.has(u))
  const recent = dueOpen.length ? await lastShownUpOn(admin, dueOpen, today) : new Map<string, string[]>()

  let due = 0, sent = 0, failed = 0, open = 0, held = 0
  for (const user of dueUsers) {
    due++
    const isDone = done.has(user)
    if (!isDone) open++
    // Seven unanswered nights and the nightly push stops. A null read (a table
    // errored) holds nothing back: better one push too many than a silent bug.
    if (!isDone && recent && eveningHeldForQuiet(quietNightNumber(recent.get(user) ?? [], joinedOn.get(user), today))) {
      held++
      continue
    }
    // The streak read reuses the app's own function on the admin client: the
    // same supabase-js API, a different type name.
    const streakCount = isDone ? 0 : (await getDailyStreak(admin as unknown as Parameters<typeof getDailyStreak>[0], user)).count
    // A parent who has been given their first words is asked how they went
    // (22 December 2026): the promise made on /dashboard/evening, kept.
    const line = firstAsk.has(user) ? HOW_DID_IT_GO : eveningLine({ done: isDone, streakCount, childName: childName.get(user) ?? null })
    const r = await sendPush({ title: line.title, body: line.body, url: line.url, userId: user, slot: 'evening', nudge: true })
    sent += r.sent
    failed += r.failed
  }
  return { due, open, held, quietAfterNights: EVENING_QUIET_NIGHTS, sent, failed }
}

async function handler(req: NextRequest) {
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // This used to read the hour off an Invalid Date, so ukHour was NaN and
  // nowMinutes with it, which is why the reply carried "ukHour": null.
  //
  // Read the guard below carefully, because the failure is the opposite of the
  // obvious one. distanceMinutes was also NaN, and NaN > WINDOW_MINUTES is
  // false, so it never skipped. It fell through and sent on every single run:
  // a check in every thirty minutes, forty eight times a day, instead of three.
  // The live runs prove it, replying with a checkin name rather than the
  // skipped shape.
  //
  // Nobody was buried in notifications only because the send was 401ing on the
  // protected deployment host and every one of them was thrown away. Fixing
  // NEXT_PUBLIC_APP_URL without fixing this would have turned a silent failure
  // into forty eight pushes a day to every parent.
  const uk = londonNow()
  const ukHour = uk.hour
  const nowMinutes = ukHour * 60 + uk.minute

  // The evening pass runs on every half hour through the evening, and the
  // school day pass on every half hour through the day, whatever the children's
  // fixed clock below decides.
  const evening = await runEveningPass(nowMinutes)
  const windows = await runWindowPass(nowMinutes)

  const nearest = KID_NUDGE_TIMES.reduce((best, c) => {
    const dist = Math.abs(c.hour * 60 + c.minute - nowMinutes)
    const bestDist = Math.abs(best.hour * 60 + best.minute - nowMinutes)
    return dist < bestDist ? c : best
  })
  const distanceMinutes = Math.abs(nearest.hour * 60 + nearest.minute - nowMinutes)

  if (distanceMinutes > WINDOW_MINUTES) {
    return NextResponse.json({ skipped: true, reason: 'outside the kid nudge window', ukHour, nowMinutes, windows, evening })
  }

  // Kid quest reminders ride the morning and after school clock only, never
  // the evening: no buzzing children at bedtime.
  //
  // This is a BROADCAST, one message to every child at once, so it cannot use a
  // family's own school region the way the job reminders do. It assumes the
  // England and Wales calendar, which is right for almost everyone here and
  // will be a few days out for Scotland at the start and end of summer.
  //
  // Sent in process, so there is no host to get wrong. This used to post to
  // `${origin}/api/push/send`, and Vercel Cron invokes the function on the
  // deployment specific host, which sits behind Deployment Protection, so the
  // call answered 401 and not a single push went out while this route still
  // replied 200. Calling the function directly means there is nothing left to
  // point wrong.
  const schoolDay = isSchoolDay(new Date())
  const KID_NUDGES: Record<number, { title: string; body: string }> = {
    7: schoolDay
      ? { title: 'Your quests are ready ⭐', body: 'Tick them off today and stack your stars.' }
      : { title: 'Your quests are ready ⭐', body: 'No rush today. Tick them off whenever and stack your stars.' },
    15: schoolDay
      ? { title: 'After school quests ⭐', body: 'A few ticks now and the screen minutes are yours.' }
      : { title: 'Afternoon quests ⭐', body: 'A few ticks now and the screen minutes are yours.' },
  }
  const kidNudge = KID_NUDGES[nearest.hour]
  let kidResult = null
  if (kidNudge) {
    // sendPush never throws, so no try needed. A failure comes back in the
    // result and rides out in the reply, where the heartbeat can see it.
    kidResult = await sendPush({ title: kidNudge.title, body: kidNudge.body, url: '/', audience: 'kids' })
  }

  return NextResponse.json({ checkin: nearest.hour === 7 ? 'morning' : 'afternoon', ukHour, windows, kids: kidResult, evening })
}

export const GET = withHeartbeat('/api/push/cron', handler)
