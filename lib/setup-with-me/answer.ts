import type { createClient } from '@/lib/supabase/server'
import {
  platformByKey, stepsFor, walkSummary, finishStatus, followupForWalk, asBand, asVariant,
} from '@/lib/setup-with-me/walk'

// Answering one step of a setup walk, in one place.
//
// This was the body of POST /api/devices/walk. It moved here on 7 December
// 2026 so the photo check (/api/devices/walk/photo) ticks a step through the
// very same code a tap does: the same ownership checks, the same rule that a
// step must be one of the platform's verified steps for the child's band, the
// same finish, passport row and check back. One way to tick a step, so a
// photo can never tick something a tap could not.

const ACTIONS = new Set(['done', 'skip', 'undo', 'recheck'])
const MAX_PENDING_FOLLOWUPS = 3 // the same cap lib/digi/tools.ts holds for DiGi's own
const WALK_COLUMNS = 'id, steps_done, steps_skipped, finished_at, variant'

type Supabase = Awaited<ReturnType<typeof createClient>>
type Row = { id: string; steps_done: string[]; steps_skipped: string[]; steps_checked?: string[]; finished_at: string | null; variant: string | null }

export type WalkAnswer = { status: number; json: Record<string, unknown> }

export async function answerWalk(
  supabase: Supabase,
  userId: string,
  body: Record<string, unknown>,
  opts: { checkedByPhoto?: boolean } = {},
): Promise<WalkAnswer> {
  const platform = platformByKey(typeof body.platform === 'string' ? body.platform : null)
  if (!platform) return { status: 400, json: { error: 'unknown platform' } }
  const action = typeof body.action === 'string' && ACTIONS.has(body.action) ? body.action : null
  if (!action) return { status: 400, json: { error: 'unknown action' } }

  // Ownership checked rather than trusted, the same as /api/devices/complete.
  let child: { id: string; name: string | null; age_band: string | null } | null = null
  if (typeof body.child === 'string' && body.child) {
    const { data } = await supabase.from('children').select('id, name, age_band')
      .eq('id', body.child).eq('parent_id', userId).maybeSingle()
    child = data
  }
  let device: { id: string; label: string } | null = null
  if (typeof body.device === 'string' && body.device) {
    const { data } = await supabase.from('family_devices').select('id, label')
      .eq('id', body.device).eq('user_id', userId).maybeSingle()
    if (!data) return { status: 404, json: { error: 'unknown device' } }
    device = data
  }

  const variant = asVariant(platform, typeof body.variant === 'string' ? body.variant : null)
  if (platform.variants && !variant) return { status: 400, json: { error: 'choose a provider' } }
  const steps = stepsFor(platform, asBand(child?.age_band), variant)

  // Twice, because steps_checked arrives with migration 430 and migrations
  // here are run by hand: deployed code has to survive the window where the
  // table is one migration behind it. Without the column a walk saves exactly
  // as it always did, and nothing is marked checked.
  const read = (columns: string) => {
    let q = supabase.from('device_setup_walks').select(columns)
      .eq('user_id', userId).eq('platform_key', platform.key)
    q = device ? q.eq('family_device_id', device.id) : q.is('family_device_id', null)
    q = child ? q.eq('child_id', child.id) : q.is('child_id', null)
    return q.maybeSingle()
  }
  let hasChecked = true
  let { data: existing, error: readError } = await read(`${WALK_COLUMNS}, steps_checked`)
  if (readError && /steps_checked/.test(readError.message ?? '')) {
    hasChecked = false;
    ({ data: existing, error: readError } = await read(WALK_COLUMNS))
  }
  if (readError) return { status: 503, json: { error: 'The walk could not be saved yet.' } }
  const row = existing as unknown as Row | null

  let done = new Set(row?.steps_done ?? [])
  let skipped = new Set(row?.steps_skipped ?? [])
  // The steps a photo backed. Any fresh answer to a step takes its mark off;
  // only a photo that read as right puts one on.
  let checked = new Set(row?.steps_checked ?? [])
  // A new provider starts a fresh walk: BT's steps say nothing about Sky's.
  if (row && row.variant !== variant) { done = new Set(); skipped = new Set(); checked = new Set() }
  const wasFinished = Boolean(row?.finished_at)

  if (action === 'recheck') {
    done = new Set(); skipped = new Set(); checked = new Set()
  } else {
    const step = steps.find(s => s.id === body.step)
    if (!step) return { status: 400, json: { error: 'unknown step' } }
    done.delete(step.id); skipped.delete(step.id); checked.delete(step.id)
    if (action === 'done') done.add(step.id)
    if (action === 'done' && opts.checkedByPhoto) checked.add(step.id)
    if (action === 'skip') skipped.add(step.id)
  }

  const state = { steps_done: [...done], steps_skipped: [...skipped], finished_at: null }
  const summary = walkSummary(steps, state)
  const finish = finishStatus(summary)
  const now = new Date().toISOString()
  const patch = {
    user_id: userId,
    child_id: child?.id ?? null,
    family_device_id: device?.id ?? null,
    platform_key: platform.key,
    variant,
    steps_done: state.steps_done,
    steps_skipped: state.steps_skipped,
    ...(hasChecked ? { steps_checked: [...checked].filter(id => done.has(id)) } : {}),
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
  if (error) return { status: 503, json: { error: 'The walk could not be saved yet.' } }

  const justFinished = Boolean(finish) && (!wasFinished || action === 'recheck')
  if (finish && !wasFinished) {
    await markProgress(supabase, userId, child?.id ?? null, platform.key, device?.id ?? null, finish)
    await bookCheckBack(supabase, userId, child, platform, device)
    // The offer that brought them here has been acted on.
    if (device) {
      await supabase.from('digi_prompts').update({ status: 'acted' })
        .eq('user_id', userId).eq('source', `setup_walk:${device.id}`).eq('status', 'pending')
    }
  }

  // Finishing an app's walk is the parent telling us the child uses it, and
  // the age it was set up for, so a move up an age is noticed later. Best
  // effort: before migration 443 the write fails and the walk is saved anyway.
  if (finish && action !== 'undo' && child && !device && platform.fromGuide) {
    const { data: known } = await supabase.from('child_apps').select('app_slug')
      .eq('user_id', userId).eq('child_id', child.id).eq('answer', 'uses')
    const slugs = platform.key === 'youtube' && (known ?? []).some(k => k.app_slug === 'youtube-kids')
      ? ['youtube-kids', ...(known!.some(k => k.app_slug === 'youtube') ? ['youtube'] : [])]
      : [platform.fromGuide]
    await supabase.from('child_apps').upsert(
      slugs.map(app_slug => ({ user_id: userId, child_id: child.id, app_slug, answer: 'uses', age_band: asBand(child.age_band), answered_at: now })),
      { onConflict: 'user_id,child_id,app_slug' },
    )
    for (const slug of slugs) {
      await supabase.from('digi_prompts').update({ status: 'acted' })
        .eq('user_id', userId).eq('status', 'pending').like('source', `app_settings:${child.id}:${slug}:%`)
    }
  }

  return { status: 200, json: { ok: true, summary, finished: Boolean(finish), justFinished, status: finish, checked: [...checked].filter(id => done.has(id)) } }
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
