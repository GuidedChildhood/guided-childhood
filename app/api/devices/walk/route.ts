import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  platformByKey, stepsFor, walkSummary, finishStatus, followupForWalk, asBand, asVariant,
} from '@/lib/setup-with-me/walk'

// SET IT UP WITH ME: one walk, one screen or account, one child (migration 418).
//
// POST { platform, device?, child?, variant?, step, action }
//   action done | skip | undo  answers one step, or takes the answer back
//   action recheck             opens a finished walk again after a big update
//
// The step must be one of this platform's verified steps for the child's band,
// so a request can never tick a setting the walk did not show.
//
// When the last step is answered, and only then, the ordinary row goes into
// device_setup_progress (done, or agreed when every step was "not for us yet"),
// so the passport and the devices page count it exactly as they always have,
// and DiGi books its check back for three weeks later.

const ACTIONS = new Set(['done', 'skip', 'undo', 'recheck'])
const MAX_PENDING_FOLLOWUPS = 3 // the same cap lib/digi/tools.ts holds for DiGi's own

type Row = { id: string; steps_done: string[]; steps_skipped: string[]; finished_at: string | null; variant: string | null }

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const p = req.nextUrl.searchParams
  const platform = platformByKey(p.get('platform'))
  if (!platform) return NextResponse.json({ error: 'unknown platform' }, { status: 404 })
  let q = supabase.from('device_setup_walks').select('id, steps_done, steps_skipped, finished_at, variant')
    .eq('user_id', user.id).eq('platform_key', platform.key)
  q = p.get('device') ? q.eq('family_device_id', p.get('device')!) : q.is('family_device_id', null)
  q = p.get('child') ? q.eq('child_id', p.get('child')!) : q.is('child_id', null)
  const { data, error } = await q.maybeSingle()
  if (error) return NextResponse.json({ walk: null, error: error.message })
  return NextResponse.json({ walk: data })
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const platform = platformByKey(body.platform)
  if (!platform) return NextResponse.json({ error: 'unknown platform' }, { status: 400 })
  const action = typeof body.action === 'string' && ACTIONS.has(body.action) ? body.action : null
  if (!action) return NextResponse.json({ error: 'unknown action' }, { status: 400 })

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  // Ownership checked rather than trusted, the same as /api/devices/complete.
  let child: { id: string; name: string | null; age_band: string | null } | null = null
  if (typeof body.child === 'string' && body.child) {
    const { data } = await supabase.from('children').select('id, name, age_band')
      .eq('id', body.child).eq('parent_id', user.id).maybeSingle()
    child = data
  }
  let device: { id: string; label: string } | null = null
  if (typeof body.device === 'string' && body.device) {
    const { data } = await supabase.from('family_devices').select('id, label')
      .eq('id', body.device).eq('user_id', user.id).maybeSingle()
    if (!data) return NextResponse.json({ error: 'unknown device' }, { status: 404 })
    device = data
  }

  const variant = asVariant(platform, body.variant)
  if (platform.variants && !variant) return NextResponse.json({ error: 'choose a provider' }, { status: 400 })
  const steps = stepsFor(platform, asBand(child?.age_band), variant)

  let q = supabase.from('device_setup_walks').select('id, steps_done, steps_skipped, finished_at, variant')
    .eq('user_id', user.id).eq('platform_key', platform.key)
  q = device ? q.eq('family_device_id', device.id) : q.is('family_device_id', null)
  q = child ? q.eq('child_id', child.id) : q.is('child_id', null)
  const { data: existing, error: readError } = await q.maybeSingle()
  if (readError) return NextResponse.json({ error: 'The walk could not be saved yet.' }, { status: 503 })
  const row = existing as Row | null

  let done = new Set(row?.steps_done ?? [])
  let skipped = new Set(row?.steps_skipped ?? [])
  // A new provider starts a fresh walk: BT's steps say nothing about Sky's.
  if (row && row.variant !== variant) { done = new Set(); skipped = new Set() }
  const wasFinished = Boolean(row?.finished_at)

  if (action === 'recheck') {
    done = new Set(); skipped = new Set()
  } else {
    const step = steps.find(s => s.id === body.step)
    if (!step) return NextResponse.json({ error: 'unknown step' }, { status: 400 })
    done.delete(step.id); skipped.delete(step.id)
    if (action === 'done') done.add(step.id)
    if (action === 'skip') skipped.add(step.id)
  }

  const state = { steps_done: [...done], steps_skipped: [...skipped], finished_at: null }
  const summary = walkSummary(steps, state)
  const finish = finishStatus(summary)
  const now = new Date().toISOString()
  const patch = {
    user_id: user.id,
    child_id: child?.id ?? null,
    family_device_id: device?.id ?? null,
    platform_key: platform.key,
    variant,
    steps_done: state.steps_done,
    steps_skipped: state.steps_skipped,
    updated_at: now,
    // Finished stays finished while every step is still answered. Undoing a
    // step reopens it; a recheck reopens it and dates the recheck.
    finished_at: finish ? (wasFinished && action !== 'recheck' ? row!.finished_at : now) : null,
    ...(action === 'recheck' ? { rechecked_at: now } : {}),
  }
  const write = row
    ? supabase.from('device_setup_walks').update(patch).eq('id', row.id)
    : supabase.from('device_setup_walks').insert(patch)
  const { error } = await write
  if (error) return NextResponse.json({ error: 'The walk could not be saved yet.' }, { status: 503 })

  const justFinished = Boolean(finish) && (!wasFinished || action === 'recheck')
  if (finish && !wasFinished) {
    await markProgress(supabase, user.id, child?.id ?? null, platform.key, device?.id ?? null, finish)
    await bookCheckBack(supabase, user.id, child, platform, device)
    // The offer that brought them here has been acted on.
    if (device) {
      await supabase.from('digi_prompts').update({ status: 'acted' })
        .eq('user_id', user.id).eq('source', `setup_walk:${device.id}`).eq('status', 'pending')
    }
  }

  return NextResponse.json({ ok: true, summary, finished: Boolean(finish), justFinished, status: finish })
}

// The passport's row, written the way /api/devices/complete writes it: the
// guide level row and, for a screen, the screen's own row. Never downgrades a
// done screen to agreed.
async function markProgress(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string, childId: string | null, key: string, deviceId: string | null, status: 'done' | 'agreed',
) {
  const note = status === 'agreed' ? 'We went through the settings together and chose to leave them for now.' : null
  const rows = deviceId ? [null, deviceId] : [null]
  for (const fid of rows) {
    const { data: current } = await (fid
      ? supabase.from('device_setup_progress').select('status').eq('user_id', userId).eq('device_key', key).eq('family_device_id', fid).maybeSingle()
      : supabase.from('device_setup_progress').select('status').eq('user_id', userId).eq('device_key', key).is('family_device_id', null).maybeSingle())
    if (current?.status === 'done') continue
    await supabase.from('device_setup_progress').upsert(
      { user_id: userId, child_id: childId, device_key: key, status, family_device_id: fid, agreed_note: note },
      { onConflict: 'user_id,child_id,device_key,family_device_id' },
    )
  }
}

async function bookCheckBack(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  child: { id: string; name: string | null } | null,
  platform: NonNullable<ReturnType<typeof platformByKey>>,
  device: { id: string; label: string } | null,
) {
  const { count } = await supabase.from('digi_followups').select('id', { count: 'exact', head: true })
    .eq('user_id', userId).eq('status', 'pending')
  if ((count ?? 0) >= MAX_PENDING_FOLLOWUPS) return
  const f = followupForWalk({ platform, deviceLabel: device?.label ?? null, childName: child?.name ?? null })
  const dueOn = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date(Date.now() + f.days * 86_400_000))
  await supabase.from('digi_followups').insert({
    user_id: userId, child_id: child?.id ?? null, due_on: dueOn,
    question: f.question, context: f.context, suggestion: f.suggestion,
    situation: { topic: f.topic, time_band: null, trigger: null },
  })
}
