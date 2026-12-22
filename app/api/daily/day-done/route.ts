import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { londonToday } from '@/lib/pathway/today'
import { dayFocusFor, focusLine, type DayFocus } from '@/lib/pathway/day-focus'
import { recommendedDailyMinutes, bandLabelFor } from '@/lib/quests/screen-balance'
import { recordSurfaceEvents } from '@/lib/events/record'

// The day's ONE tick landed, however it landed.
//
// The moments deck already records its own finish through /api/daily/complete,
// but since the rotation (September 2026) a day can complete on a lesson, a
// DiGi question or a passport look, none of which pass through the deck. This
// route records that: the lead rung went green, the day is done, and the
// rotation may advance tomorrow. It never claims cards were completed, because
// none were; the deck's own route keeps that meaning to itself.
//
// Idempotent on purpose: the path posts it from the client when it sees the
// lead rung done, and two devices or two renders posting the same day must
// land as one fact. An existing completed_at is left alone so the first
// completion's timestamp is the one that stands.
export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  const body = await req.json().catch(() => ({} as { child_id?: string; focus?: string; all_done?: boolean }))

  // ── THE ONE TICK AND THE WHOLE ROAD ARE TWO DIFFERENT FACTS ───────────────
  //
  // Justin, 11 September 2026: "one tick keeps the streak, the pathway earns
  // the celebration."
  //
  // completed_at has meant "the lead rung landed" since the rotation and a
  // dozen readers depend on that, so it keeps its meaning exactly. all_done
  // is the stricter second fact: every rung on today's road went green. The
  // path posts it separately when that happens, and only the celebration and
  // the tick by the child's name read it.
  const allDone = body.all_done === true

  // The child off the wire, validated as this parent's, null meaning the
  // household, exactly as every other daily write does it. The age band rides
  // along for the reply: the close screen's balance card quotes the healthy
  // guide for THIS child's age, and reading it here beats a second request.
  let childId: string | null = null
  let ageBand: string | null = null
  let childName: string | null = null
  if (typeof body.child_id === 'string' && body.child_id) {
    const { data: owned } = await supabase
      .from('children').select('id, age_band, name').eq('id', body.child_id).eq('parent_id', user.id).maybeSingle()
    childId = owned?.id ?? null
    ageBand = (owned?.age_band as string | null) ?? null
    childName = (owned?.name as string | null) ?? null
  } else {
    const { data: primary } = await supabase
      .from('children').select('age_band, name').eq('parent_id', user.id).eq('is_primary', true).maybeSingle()
    ageBand = (primary?.age_band as string | null) ?? null
    childName = (primary?.name as string | null) ?? null
  }

  const focus = typeof body.focus === 'string' && ['connect', 'lesson', 'digi', 'passport'].includes(body.focus)
    ? body.focus
    : null

  const today = londonToday()

  // Today's rows, matched in code: this child's own row first, then the pre
  // migration 210 household row, which the readers already treat as counting
  // for everybody. Filling that one in rather than adding a sibling row keeps
  // one day one fact.
  //
  // all_done_at is read optionally: a database that has not run migration 287
  // yet rejects the whole select for one unknown column, and losing the day
  // over a column only the celebration reads would be the worse trade. So it
  // is asked for, and dropped if the answer is no.
  type Row = { id: string; completed_at: string | null; focus: string | null; child_id: string | null; all_done_at?: string | null }
  let sessionsMissingAllDone = false
  let rows: Row[] | null = (await supabase
    .from('daily_sessions')
    .select('id, completed_at, focus, child_id, all_done_at')
    .eq('user_id', user.id)
    .eq('session_date', today)
    .limit(10)).data as Row[] | null
  if (!rows) {
    const legacy = await supabase
      .from('daily_sessions')
      .select('id, completed_at, focus, child_id')
      .eq('user_id', user.id)
      .eq('session_date', today)
      .limit(10)
    if (legacy.data) { rows = legacy.data as Row[]; sessionsMissingAllDone = true }
  }
  const held = (rows ?? []) as Row[]
  const row = held.find(r => r.child_id === childId) ?? held.find(r => r.child_id === null)

  if (row) {
    const patch: Record<string, string> = {}
    if (!row.completed_at) patch.completed_at = new Date().toISOString()
    // A passport look still counts after a check in has finished the day: the
    // check in writes 'connect' first (lib/daily/record-day.ts), and the
    // passport rung ticks from this word alone.
    if (focus && (!row.focus || (focus === 'passport' && row.focus === 'connect'))) patch.focus = focus
    // Stamped once. The first finish is the one that stands, same rule as
    // completed_at, so a second render or a second device changes nothing.
    if (allDone && !sessionsMissingAllDone && !row.all_done_at) patch.all_done_at = new Date().toISOString()
    if (Object.keys(patch).length > 0) {
      const { error: updateError } = await supabase.from('daily_sessions').update(patch).eq('id', row.id)
      if (updateError) return dayNotSaved(user.id, childId, [updateError])
    }
    await recordSurfaceEvents(supabase, user.id, [{ surface: 'path', item: focus ?? 'connect', event: 'completed', childId }])
    return NextResponse.json(await closeFacts(supabase, user.id, childId, ageBand, childName, today))
  }

  const insert: Record<string, unknown> = {
    user_id: user.id,
    session_date: today,
    completed_at: new Date().toISOString(),
    child_id: childId,
  }
  if (focus) insert.focus = focus
  if (allDone && !sessionsMissingAllDone) insert.all_done_at = new Date().toISOString()
  const { error } = await supabase
    .from('daily_sessions')
    .upsert(insert, { onConflict: 'user_id,child_id,session_date' })
  // A database without migration 210's per child key falls back to the old
  // family wide shape rather than losing the day, same as the deck's route.
  //
  // Review board, 11 December 2026: the live database holds no unique index on
  // (user_id, session_date) any more, only daily_sessions_user_child_date_unique,
  // so this fallback can only fail there. Until now both errors were thrown
  // away and the route answered ok, which is how no day row of any kind was
  // written after 28 September without anything saying so. Both errors are now
  // logged and the route says the day was not saved.
  if (error) {
    const { error: fallbackError } = await supabase.from('daily_sessions').upsert(
      { user_id: user.id, session_date: today, completed_at: new Date().toISOString() },
      { onConflict: 'user_id,session_date' },
    )
    if (fallbackError) return dayNotSaved(user.id, childId, [error, fallbackError])
  }
  await recordSurfaceEvents(supabase, user.id, [{ surface: 'path', item: focus ?? 'connect', event: 'completed', childId }])
  return NextResponse.json(await closeFacts(supabase, user.id, childId, ageBand, childName, today))
}

// A failed day write is said out loud: logged with who and which child, so the
// server logs show the real cause, and answered with a 500 so the client and
// any monitoring can see it. Never a silent ok.
function dayNotSaved(
  userId: string,
  childId: string | null,
  errors: { code?: string; message?: string }[],
) {
  console.error('[day-done] the day was not saved', {
    userId,
    childId,
    errors: errors.map(e => ({ code: e.code ?? null, message: e.message ?? String(e) })),
  })
  return NextResponse.json({ ok: false, error: 'The day was not saved' }, { status: 500 })
}

// What the close screen says: tomorrow's focus (the hook is knowing what
// comes next) and the healthy screen guide for this child's age. Counted
// AFTER the write, so today's completion is in the number and tomorrow's
// focus is exactly what the road will show in the morning.
async function closeFacts(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  childId: string | null,
  ageBand: string | null,
  childName: string | null,
  today: string,
) {
  const { data: done } = await supabase
    .from('daily_sessions')
    .select('session_date, child_id')
    .eq('user_id', userId)
    .not('completed_at', 'is', null)
    .lte('session_date', today)
    .limit(500)
  const completedThroughToday = new Set(
    ((done ?? []) as { session_date: string; child_id: string | null }[])
      .filter(r => r.child_id === childId || r.child_id === null)
      .map(r => r.session_date),
  ).size
  const nextFocus: DayFocus = dayFocusFor(completedThroughToday)
  return {
    ok: true,
    next_focus: nextFocus,
    next_line: focusLine(nextFocus, childName ?? undefined),
    guide_mins: recommendedDailyMinutes(ageBand),
    band_label: bandLabelFor(ageBand),
  }
}
