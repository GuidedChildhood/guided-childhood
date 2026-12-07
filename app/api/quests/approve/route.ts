import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { readCallsGrownUp, senderWord } from '@/lib/kid/calls-grown-up'
import { pushToChild } from '@/lib/quests/kid-push'
import { syncJobsStep } from '@/lib/kid/jobs-step'
import { payOwedStars } from '@/lib/quests/debt'
import { getChildStarRate } from '@/lib/quests/time-tiers'
import { recordJobsStreak } from '@/lib/pathway/jobs-streak'
import { awardDayStarIfComplete, DAY_STAR_STARS } from '@/lib/quests/day-star'
import { starWeekStart } from '@/lib/quests/star-week'

// After a job is confirmed, see whether it just completed a five day run of
// every job done on time. If so, the milestone is recorded once, the parent
// bell rings, and the child hears the good news on their own phone. Best effort
// throughout: a streak never blocks or fails an approval.
type StreakClient = Parameters<typeof recordJobsStreak>[0]
async function celebrateStreakIfComplete(supabase: StreakClient, userId: string, childId: string | null) {
  if (!childId) return
  try {
    const { data: child } = await supabase
      .from('children').select('id, name, stage_id').eq('id', childId).maybeSingle()
    if (!child) return
    const done = await recordJobsStreak(supabase, userId, child)
    if (done) {
      await pushToChild(
        createAdminClient(), userId, childId,
        'Streak complete! 🌟',
        `You did every job on time for ${done.streakDays} days running. A gift is on its way. Superstar!`,
      )
    }
  } catch { /* the streak is a happy extra, never a reason an approval fails */ }
}

// The day's own star: everything due today, done. Paid once a day into the
// same ledger every other star lands in, and the child hears about it on their
// own phone. Best effort, like the streak beside it: a bonus never blocks or
// fails an approval.
async function payDayStarIfComplete(
  supabase: Parameters<typeof awardDayStarIfComplete>[0],
  userId: string,
  childId: string | null,
) {
  if (!childId) return
  // The five a day's jobs row, ticked here so both Homes agree the moment the
  // jobs are agreed, whichever door they came through (lib/kid/jobs-step.ts).
  await syncJobsStep(createAdminClient(), userId, childId)
  try {
    const paid = await awardDayStarIfComplete(supabase, userId, childId)
    if (!paid) return
    await pushToChild(
      createAdminClient(), userId, childId,
      'Every job done today ⭐',
      `That is the whole day cleared. ${DAY_STAR_STARS} bonus star for finishing it. See you tomorrow!`,
    )
  } catch { /* the star is written or it is not; the push is a happy extra */ }
}

// Parent approval: the one tap that lands the stars. Approve or reject a
// pending tick; parents can also tick on the child's behalf (the printed
// sheet flow) which lands directly approved. On approval the child's own
// device gets the news: the grown up said yes, and the stars have become
// real minutes of screen time to use.

// The child hears the yes on their own phone: the task is confirmed and
// the stars are now minutes to spend. Best effort, silent if their phone
// is not set up (the quest page shows the same on next open).
// Owed stars (lib/quests/debt.ts, migration 429): an approved job pays its
// own stars towards what the child owes for screen time nothing paid for,
// oldest debt first. A family job pays nothing, because it earns nothing.
type OwnerClient = Pick<import('@supabase/supabase-js').SupabaseClient, 'from'>
async function settleOldestGiftDebt(supabase: OwnerClient, userId: string, childId: string, stars = 1) {
  return payOwedStars(supabase, userId, childId, stars)
}

// Is this quest a family job (no stars, contribution is belonging)? Read
// apart and best effort, so a database still short of migration 223 simply
// has none and the confirm message keeps its stars.
async function isFamilyJobQuest(supabase: Awaited<ReturnType<typeof createClient>>, questId: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('family_quests').select('is_family_job').eq('id', questId).maybeSingle()
    return !error && Boolean((data as { is_family_job?: boolean } | null)?.is_family_job)
  } catch { return false }
}

async function tellChildConfirmed(userId: string, childId: string, title: string, stars: number, familyJob = false, owed: { paid: number; stillOwed: number } = { paid: 0, stillOwed: 0 }) {
  // Priced at THIS child's rate (migration 225), so the yes message promises
  // the minutes the timer will actually give.
  const minutes = stars * await getChildStarRate(createAdminClient(), userId, childId)
  // Named the way the child names them (migration 376): "Dad said yes!".
  const who = senderWord(await readCallsGrownUp(createAdminClient(), childId))
  await pushToChild(
    createAdminClient(), userId, childId,
    `${who} said yes! ✅`,
    // A family job's thank you is belonging, never payment: naming stars here
    // would price the exact thing the flag exists to keep unpriced.
    familyJob
      ? `"${title}" is confirmed. Thank you for doing your bit for the family. Nice one!`
      : owed.paid > 0
        // Said plainly, so the child sees the job counted even when its
        // stars went to screen time already had.
        ? `"${title}" is confirmed. ${owed.paid >= stars ? `Your ${stars === 1 ? 'star' : `${stars} stars`} paid back` : `${owed.paid} of your ${stars} stars paid back`} screen time you already had. ${owed.stillOwed > 0 ? `${owed.stillOwed} still to pay back, then your stars are yours again.` : 'All paid back now. Your next stars are yours to spend!'}`
        : `"${title}" is confirmed. You earned ${stars} star${stars === 1 ? '' : 's'}, that is ${minutes} minutes of device time to use. Nice one!`
  )
}

// The child hears a "not yet" as kindly as a yes: which job, and that another
// go is welcome. Written to kid_nudges (the same row the Remind button writes,
// see app/api/quests/nudge) so it is waiting on their screen next open even
// with no phone set up, then pushed best effort. An unread note for the same
// job is reworded rather than stacked. Never blocks or fails the decision.
async function tellChildNotYet(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  childId: string,
  questId: string,
) {
  try {
    const { data: quest } = await supabase
      .from('family_quests').select('title').eq('id', questId).eq('user_id', userId).maybeSingle()
    if (!quest?.title) return
    const message = `Not quite yet: ${quest.title}. Have another go and tick it again 🌱`
    try {
      const { data: existing, error: readErr } = await supabase
        .from('kid_nudges').select('id')
        .eq('child_id', childId).eq('quest_id', questId).eq('seen', false)
        .limit(1).maybeSingle()
      if (!readErr && existing?.id) {
        await supabase.from('kid_nudges').update({ message }).eq('id', existing.id)
      } else if (!readErr) {
        await supabase.from('kid_nudges').insert({ user_id: userId, child_id: childId, quest_id: questId, message })
      }
    } catch { /* the push below still carries it */ }
    await pushToChild(createAdminClient(), userId, childId, 'Have another go 🌱', message)
  } catch { /* best effort: the job already shows Have another go on their list */ }
}

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  // child_id says WHICH child the parent is ticking for. It matters only on a
  // shared job, where family_quests.child_id is null and the row alone cannot
  // say who did it. On a job already assigned to one child the quest wins and
  // this is ignored, so a stale param can never redirect somebody's stars.
  const body = await req.json().catch(() => ({}))
  const { tick_id, decision, quest_id, child_id } = body

  // Several days at once, from the photo of the fridge chart (the After school
  // list, 30 November 2026). The same parent tick as below, with a date, so a
  // box filled on Tuesday lands on Tuesday. Only this star week up to today:
  // a photo is of the chart on the fridge now, never a back door into last
  // month. One push per child for the whole confirm, because a chart of five
  // jobs over four days is twenty yeses and a phone buzzing twenty times
  // teaches a child to switch notifications off.
  if (Array.isArray(body.ticks)) {
    const result = await approveDatedTicks(supabase, user.id, body.ticks as unknown[], typeof child_id === 'string' ? child_id : null, body.source === 'app' ? 'app' : 'fridge')
    if ('error' in result) return NextResponse.json({ error: result.error }, { status: result.status })
    return NextResponse.json({ ok: true, approved: result.approved, minutes: result.minutes })
  }

  // Parent ticks directly from the dashboard (printed sheet flow)
  if (quest_id && !tick_id) {
    const today = new Date().toISOString().slice(0, 10)
    const { data: quest } = await supabase
      .from('family_quests').select('id, child_id, title, stars').eq('id', quest_id).eq('user_id', user.id).maybeSingle()
    if (!quest) return NextResponse.json({ error: 'unknown quest' }, { status: 404 })
    // If the child already ticked it today, approve THAT row so their pending
    // tick clears, instead of inserting a second one that leaves the first
    // sitting in the parent's notifications as still waiting. Only insert a
    // fresh approved tick when there was nothing pending to approve.
    // Whose tick this approval is about. The job's own child when it has one,
    // otherwise the child the parent is looking at. Null only when neither
    // says, which is the old single child behaviour.
    // Checked, not trusted. A child_id off the wire is only ever used when the
    // job itself does not name one, and only after confirming that child is on
    // this parent's account, so a stale or hand edited value cannot post work
    // against somebody who is not theirs.
    let namedChild: string | null = null
    if (!quest.child_id && typeof child_id === 'string' && child_id) {
      const { data: owned } = await supabase
        .from('children').select('id').eq('id', child_id).eq('parent_id', user.id).maybeSingle()
      namedChild = owned?.id ?? null
    }
    const targetChild: string | null = (quest.child_id as string | null) ?? namedChild

    // SCOPED TO ONE CHILD, and it was not before.
    //
    // This matched by quest and date alone, so on a shared job one tap approved
    // EVERY child's pending tick at once. Three children, one approval, and the
    // parent never saw the other two to judge them. Since migration 206 those
    // are separate rows, so the filter is both possible and necessary.
    const promote = supabase.from('quest_ticks')
      .update({ status: 'approved', approved_at: new Date().toISOString() })
      .eq('quest_id', quest.id).eq('tick_date', today).eq('user_id', user.id).neq('status', 'approved')
    const { data: promoted } = await (targetChild ? promote.eq('child_id', targetChild) : promote)
      .select('id')
    if (!promoted || promoted.length === 0) {
      const { error } = await supabase.from('quest_ticks').insert({
        quest_id: quest.id, user_id: user.id, child_id: targetChild,
        tick_date: today, status: 'approved', ticked_by: 'parent',
        approved_at: new Date().toISOString(),
      })
      if (error && !error.message.includes('duplicate')) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
    }
    if (targetChild) {
      const famJob = await isFamilyJobQuest(supabase, quest.id)
      const owed = await settleOldestGiftDebt(supabase, user.id, targetChild, famJob ? 0 : Number(quest.stars ?? 1))
      await tellChildConfirmed(user.id, targetChild, quest.title, quest.stars ?? 1, famJob, owed)
      await payDayStarIfComplete(supabase, user.id, targetChild)
      await celebrateStreakIfComplete(supabase, user.id, quest.child_id)
    }
    return NextResponse.json({ ok: true })
  }

  // Take back a star tapped by mistake on the chart (Justin, 30 November 2026:
  // one chart, done from the app or the fridge or both). A parent can tap any
  // box on the live chart, so a slip has to be undoable from the same box.
  // Only this star week, and only the parent: the child's own app still can
  // never undo an approved tick (app/api/quests/tick). It goes quietly, with
  // no note to the child, because it is a correction of a tap, not a "not
  // yet". The week's bank reads approved ticks, so the star simply leaves it.
  if (tick_id && decision === 'take_back') {
    // Removed, never 'rejected': a rejected tick tells the child "your grown up
    // said not quite yet" (KidTodayList) and sets off a reminder, for a
    // parent's slip of the thumb. If the delete is refused the old quiet
    // update still runs, so the star always leaves the bank.
    const mine = () => supabase.from('quest_ticks')
    let { data: undone, error: undoError } = await mine()
      .delete()
      .eq('id', tick_id).eq('user_id', user.id).eq('status', 'approved')
      .gte('tick_date', starWeekStart())
      .select('id')
    if (undoError || !undone?.length) {
      const again = await mine()
        .update({ status: 'rejected', approved_at: null })
        .eq('id', tick_id).eq('user_id', user.id).eq('status', 'approved')
        .gte('tick_date', starWeekStart())
        .select('id')
      undone = again.data; undoError = again.error
    }
    if (undoError) return NextResponse.json({ error: undoError.message }, { status: 500 })
    return NextResponse.json({ ok: true, undone: undone?.length ?? 0 })
  }

  if (!tick_id || !['approve', 'reject'].includes(decision)) {
    return NextResponse.json({ error: 'tick_id and decision required' }, { status: 400 })
  }

  const { data: changed, error } = await supabase
    .from('quest_ticks')
    .update({
      status: decision === 'approve' ? 'approved' : 'rejected',
      approved_at: decision === 'approve' ? new Date().toISOString() : null,
    })
    .eq('id', tick_id)
    .eq('user_id', user.id)
    .eq('status', 'pending')
    .select('quest_id, child_id')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // "Not done yet" reaches the child too.
  //
  // Audit, 13 October 2026: a yes pushed the child straight away, a not yet
  // sent them nothing, so their job simply went back to looking unticked with
  // no word about why. The child is told kindly, in the same two places the
  // Remind button uses: a note on their own screen that always lands, and a
  // best effort push. Only when this call really moved the tick, so a double
  // tap on Not yet never sends two notes.
  const rejected = decision === 'reject' ? changed?.[0] : undefined
  if (rejected?.child_id && rejected.quest_id) {
    await tellChildNotYet(supabase, user.id, rejected.child_id as string, rejected.quest_id as string)
  }

  // Tell the child their tick was confirmed, with the minutes it earned.
  if (decision === 'approve') {
    const { data: tick } = await supabase
      .from('quest_ticks').select('quest_id, child_id').eq('id', tick_id).eq('user_id', user.id).maybeSingle()
    if (tick?.child_id && tick.quest_id) {
      const { data: quest } = await supabase
        .from('family_quests').select('title, stars').eq('id', tick.quest_id).maybeSingle()
      const famJob = await isFamilyJobQuest(supabase, tick.quest_id as string)
      const owed = await settleOldestGiftDebt(supabase, user.id, tick.child_id, famJob ? 0 : Number(quest?.stars ?? 1))
      if (quest) await tellChildConfirmed(user.id, tick.child_id, quest.title, quest.stars ?? 1, famJob, owed)
    }
    if (tick?.child_id) await payDayStarIfComplete(supabase, user.id, tick.child_id)
    if (tick?.child_id) await celebrateStreakIfComplete(supabase, user.id, tick.child_id)
  }
  return NextResponse.json({ ok: true })
}

// ── Dated parent ticks, in one go ──────────────────────────────────────────
//
// Each tick goes the way a single parent tick goes: promote the child's own
// pending tick for that day if there is one, otherwise write an approved one.
// The unique key (quest_id, child_id, tick_date) makes a repeat a no op, so
// confirming the same photo twice never pays twice.
async function approveDatedTicks(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  raw: unknown[],
  namedChildRaw: string | null,
  // Where the ticks came from, for the child's message only: the fridge photo
  // ("put your chart in the app") or a tap on the chart in the parent's app.
  source: 'fridge' | 'app' = 'fridge',
): Promise<{ approved: number; minutes: number } | { error: string; status: number }> {
  // The same day key the child's tick and the screen gate use, so a box
  // confirmed for today is the tick the gate looks for.
  const today = new Date().toISOString().slice(0, 10)
  const monday = starWeekStart()
  const wanted = raw.slice(0, 60).flatMap(t => {
    const o = t as { quest_id?: unknown; tick_date?: unknown }
    const qid = typeof o.quest_id === 'string' ? o.quest_id : ''
    const date = typeof o.tick_date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.tick_date) ? o.tick_date : ''
    if (!qid || !date || date < monday || date > today) return []
    return [{ qid, date }]
  })
  if (wanted.length === 0) return { error: 'no ticks', status: 400 }

  const { data: quests } = await supabase
    .from('family_quests').select('id, child_id, title, stars')
    .eq('user_id', userId).in('id', [...new Set(wanted.map(w => w.qid))])
  const byId = new Map((quests ?? []).map(q => [q.id as string, q]))

  // A shared job names no child, so the parent's chosen child is used, and only
  // once it is confirmed to be theirs. The same rule as the single tick above.
  let namedChild: string | null = null
  if (namedChildRaw) {
    const { data: owned } = await supabase
      .from('children').select('id').eq('id', namedChildRaw).eq('parent_id', userId).maybeSingle()
    namedChild = owned?.id ?? null
  }

  const perChild = new Map<string, { count: number; stars: number; paidBack: number; stillOwed: number }>()
  let approved = 0
  for (const w of wanted) {
    const quest = byId.get(w.qid)
    if (!quest) continue
    const target = (quest.child_id as string | null) ?? namedChild
    if (!target) continue
    const now = new Date().toISOString()
    const { data: promoted } = await supabase.from('quest_ticks')
      .update({ status: 'approved', approved_at: now })
      .eq('quest_id', quest.id).eq('tick_date', w.date).eq('user_id', userId)
      .eq('child_id', target).neq('status', 'approved')
      .select('id')
    let landed = (promoted ?? []).length > 0
    if (!landed) {
      const { error } = await supabase.from('quest_ticks').insert({
        quest_id: quest.id, user_id: userId, child_id: target,
        tick_date: w.date, status: 'approved', ticked_by: 'parent', approved_at: now,
      })
      if (error && !/duplicate/i.test(error.message)) return { error: error.message, status: 500 }
      landed = !error
    }
    if (!landed) continue
    approved += 1
    const familyJob = await isFamilyJobQuest(supabase, quest.id as string)
    const owed = await settleOldestGiftDebt(supabase, userId, target, familyJob ? 0 : Number(quest.stars ?? 1))
    const tally = perChild.get(target) ?? { count: 0, stars: 0, paidBack: 0, stillOwed: 0 }
    tally.count += 1
    tally.stars += familyJob ? 0 : Number(quest.stars ?? 1)
    tally.paidBack += owed.paid
    tally.stillOwed = owed.stillOwed
    perChild.set(target, tally)
  }

  // The screen time these ticks earned, for the parent's own confirmation
  // ("Teo has earned 25 minutes"), counted even if the push below fails.
  let earned = 0
  for (const [childId, tally] of perChild) {
    try {
      const who = senderWord(await readCallsGrownUp(createAdminClient(), childId))
      const rate = await getChildStarRate(createAdminClient(), userId, childId)
      // What the child can spend from these jobs, after anything paid back.
      const keep = Math.max(0, tally.stars - tally.paidBack)
      const minutes = keep * rate
      earned += minutes
      await pushToChild(
        createAdminClient(), userId, childId,
        source === 'app' ? `${who} ticked your chart ✅` : `${who} put your chart in the app ✅`,
        tally.stars > 0
          ? `${tally.count} job${tally.count === 1 ? '' : 's'} ${source === 'app' ? 'on your chart' : 'from the fridge chart'} confirmed. ${tally.paidBack > 0
              ? `${tally.paidBack} star${tally.paidBack === 1 ? '' : 's'} paid back screen time you already had${keep > 0 ? `, and ${keep} to spend: ${minutes} minutes` : ''}. ${tally.stillOwed > 0 ? `${tally.stillOwed} still to pay back.` : 'All paid back now!'}`
              : `${tally.stars} star${tally.stars === 1 ? '' : 's'}, that is ${minutes} minutes of device time. Nice one!`}`
          : `${tally.count} job${tally.count === 1 ? '' : 's'} ${source === 'app' ? 'on your chart' : 'from the fridge chart'} confirmed. Thank you for doing your bit.`,
      )
    } catch { /* the ticks are saved; the push is the happy extra */ }
    await payDayStarIfComplete(supabase, userId, childId)
    await celebrateStreakIfComplete(supabase, userId, childId)
  }
  return { approved, minutes: earned }
}
