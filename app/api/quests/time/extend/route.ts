import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getStarBanks } from '@/lib/quests/bank'
import { STAR_MINUTES } from '@/lib/quests/templates'
import { minutesToStars } from '@/lib/quests/device-time'
import { getTimeSettings } from '@/lib/quests/time-tiers'
import { pushToChild } from '@/lib/quests/kid-push'
import { recordDebt } from '@/lib/quests/debt'

// A grown up adds minutes to a timer that is already running (Justin,
// 5 December 2026: "ability to extend time goes into debt amount").
//
// The film has ten minutes left and the timer has two. Until now the only
// answers were to let it end and start another block, or to give the time
// away as a bonus that nobody would ever see the cost of. This adds the
// minutes to the SAME block, so both countdowns simply get longer, and it is
// paid for the honest way: stars first if the child has them, and whatever
// they cannot cover is owed and paid back by their next jobs
// (lib/quests/debt.ts, migration 429).
//
// Never a refusal for lack of stars. The parent is the override, as they are
// everywhere else in the timer; this only keeps the paper true.

export async function POST(req: NextRequest) {
  const { childId, minutes } = await req.json().catch(() => ({}))
  if (!childId || typeof childId !== 'string') return NextResponse.json({ error: 'bad request' }, { status: 400 })
  const add = Number(minutes)
  if (!Number.isInteger(add) || add < 1 || add > 120) return NextResponse.json({ error: 'bad minutes' }, { status: 400 })

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { data: child } = await supabase
    .from('children').select('id, name, age_band').eq('id', childId).eq('parent_id', user.id).maybeSingle()
  if (!child) return NextResponse.json({ error: 'unknown child' }, { status: 404 })
  const ageBand = (child as { age_band?: string | null }).age_band ?? null

  const { data: session } = await supabase
    .from('device_sessions').select('id, minutes, stars, spend_id, ends_at, device')
    .eq('child_id', childId).eq('user_id', user.id).eq('status', 'active')
    .order('started_at', { ascending: false }).limit(1).maybeSingle()
  // A block that finished more than a few minutes ago is over: start a new one.
  if (!session || new Date(session.ends_at as string).getTime() < Date.now() - 5 * 60000) {
    return NextResponse.json({ error: 'no timer running' }, { status: 404 })
  }

  let rate = STAR_MINUTES
  try {
    rate = (await getTimeSettings(supabase, user.id, [{ id: childId, age_band: ageBand }])).get(childId)?.starMinutes ?? STAR_MINUTES
  } catch { /* deployment default */ }
  if (add % rate !== 0) return NextResponse.json({ error: 'bad minutes' }, { status: 400 })

  // Stars first, whole stars only, then the rest is owed.
  let balance = 0
  try {
    const [bank] = await getStarBanks(supabase, user.id, [childId], { [childId]: ageBand })
    balance = bank?.balance ?? 0
  } catch { /* no bank read: the whole extension is owed, nothing is lost */ }
  const starMinutes = Math.min(add, Math.max(0, balance) * rate)
  const starCost = minutesToStars(starMinutes, rate)
  const debtMinutes = add - starMinutes

  // The star part joins the block's own spend, so an early stop refunds it by
  // the same arithmetic as the rest (time/stop). A block with no spend yet
  // (a gift, or one the daily baseline covered) gets one.
  let spendId = (session.spend_id as string | null) ?? null
  if (starCost > 0) {
    if (spendId) {
      const { data: spend } = await supabase.from('star_spends').select('stars, minutes').eq('id', spendId).maybeSingle()
      await supabase.from('star_spends')
        .update({ stars: (Number(spend?.stars) || 0) + starCost, minutes: (Number(spend?.minutes) || 0) + starMinutes })
        .eq('id', spendId)
    } else {
      const { data: spend, error } = await supabase.from('star_spends').insert({
        user_id: user.id, child_id: childId, stars: starCost, minutes: starMinutes, note: 'Device time: minutes added by grown up',
      }).select('id').single()
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })
      spendId = spend.id
    }
  }

  const endsAt = new Date(Math.max(new Date(session.ends_at as string).getTime(), Date.now()) + add * 60000).toISOString()
  const { error: upError } = await supabase.from('device_sessions').update({
    minutes: (Number(session.minutes) || 0) + add,
    stars: (Number(session.stars) || 0) + starCost,
    spend_id: spendId, ends_at: endsAt,
    // The grown up knowingly gave more, so it runs its length: the child's
    // screen never cuts a treat short at the day's guide.
    treat: true,
  }).eq('id', session.id)
  if (upError) return NextResponse.json({ error: upError.message }, { status: 500 })

  let starsOwed = 0
  if (debtMinutes > 0) {
    // Read and written apart, best effort, so a database still short of
    // migration 429 extends the timer and simply cannot trim the debt later.
    const { data: cur, error } = await supabase.from('device_sessions').select('debt_minutes').eq('id', session.id).maybeSingle()
    if (!error) {
      await supabase.from('device_sessions')
        .update({ debt_minutes: (Number((cur as { debt_minutes?: number } | null)?.debt_minutes) || 0) + debtMinutes })
        .eq('id', session.id)
    }
    // One debt a block: a second extension grows the first rather than
    // leaving the child a list of little debts to read.
    const { data: open, error: openError } = await supabase
      .from('gift_debts').select('id, minutes, stars_owed').eq('session_id', session.id).eq('settled', false).limit(1).maybeSingle()
    starsOwed = minutesToStars(debtMinutes, rate)
    if (!openError && open?.id) {
      await supabase.from('gift_debts').update({
        minutes: (Number(open.minutes) || 0) + debtMinutes, stars_owed: (Number(open.stars_owed) || 0) + starsOwed,
      }).eq('id', open.id)
    } else {
      await recordDebt(supabase, { userId: user.id, childId, minutes: debtMinutes, rate, note: 'Minutes added to a running timer', sessionId: session.id as string })
    }
  }

  try {
    await pushToChild(
      createAdminClient(), user.id, childId,
      `${add} more minutes ⏱️`,
      starsOwed > 0
        ? `${starCost > 0 ? `${starCost} star${starCost === 1 ? '' : 's'} used, and ` : ''}${starsOwed} star${starsOwed === 1 ? '' : 's'} to pay back. Your next jobs do that first.`
        : `${starCost} star${starCost === 1 ? '' : 's'} used from your bank.`,
    )
  } catch { /* the countdown on their screen moves on its next check either way */ }

  return NextResponse.json({ ok: true, endsAt, minutes: (Number(session.minutes) || 0) + add, starsUsed: starCost, starsOwed })
}
