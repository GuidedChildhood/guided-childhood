import { modelRefusal, withHeartbeat } from '@/lib/ops/heartbeat'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { readMoment } from '@/lib/digi/moment'

// DiGi's morning look, for families where something changed yesterday.
//
// The dashboard visit already asks the moment reader (app/api/digi/prompts).
// This is for the parent who did not open the app: if their check in moved a
// worry, their child passed a lesson or finished a day, a device arrived, or a
// birthday is inside a month, DiGi reads the moment at 07:20 UK and, when it
// has something worth saying, the push says so. Families with no change are
// not looked at: the reader is judgement, not a calendar, and this cron only
// picks who is worth the judgement today.
//
// Families where nothing changed but who told us about an app (child_apps, or an
// app they asked DiGi about) get a second, cheaper look: only whether an app's
// settings are due, with no model call (22 December 2026).
//
// The cap and the never two days running rule are inside the reader, so this
// cannot interrupt anybody more often than DIGI_STEP_IN_PER_WEEK allows.

export const dynamic = 'force-dynamic'
export const maxDuration = 300

async function handler(req: NextRequest) {
  if (req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const admin = createAdminClient()
  const only = req.nextUrl.searchParams.get('user')
  const force = req.nextUrl.searchParams.get('force') === '1'

  let userIds: string[] = []
  let appUserIds: string[] = []
  if (only) {
    userIds = [only]
  } else {
    const since = new Date(Date.now() - 26 * 3_600_000).toISOString()
    const [events, passes, days, devices, sessions] = await Promise.all([
      admin.from('concern_events').select('user_id').gte('created_at', since).not('score', 'is', null).limit(5000),
      admin.from('lesson_completions').select('user_id').gte('completed_at', since).limit(5000),
      admin.from('kid_days').select('child_id').not('completed_at', 'is', null).gte('completed_at', since).limit(5000),
      admin.from('family_devices').select('user_id').gte('created_at', since).limit(2000),
      admin.from('device_sessions').select('user_id').gte('started_at', since).limit(5000),
    ])
    // kid_days carries the child, not the parent: resolve through children.
    const childIds = [...new Set(((days.data ?? []) as { child_id: string }[]).map(r => r.child_id).filter(Boolean))]
    const parents = childIds.length > 0
      ? ((await admin.from('children').select('parent_id').in('id', childIds)).data ?? []) as { parent_id: string }[]
      : []
    userIds = [...new Set([
      ...(events.data ?? []), ...(passes.data ?? []), ...(devices.data ?? []), ...(sessions.data ?? []),
    ].map(r => (r as { user_id: string }).user_id).concat(parents.map(p => p.parent_id)).filter(Boolean))].slice(0, 300)

    // Before migration 443 the first read errors and is simply empty.
    const twoMonths = new Date(Date.now() - 60 * 86_400_000).toISOString()
    const [told, asked] = await Promise.all([
      admin.from('child_apps').select('user_id').eq('answer', 'uses').limit(5000),
      admin.from('child_app_checks').select('user_id').gte('checked_at', twoMonths).limit(5000),
    ])
    const looked = new Set(userIds)
    appUserIds = [...new Set([...(told.data ?? []), ...(asked.data ?? [])].map(r => (r as { user_id: string }).user_id))]
      .filter(id => !looked.has(id)).slice(0, 500)
  }

  let spoke = 0
  let quiet = 0
  const reasons: Record<string, number> = {}
  // The tally keeps only the word before the colon, so the full reasons are
  // held here for the one question that needs them: was the model refused.
  const full: string[] = []
  // Counted apart from the app alerts, which need no model: one of those going
  // out says nothing about whether the model answered.
  let modelSpoke = 0
  const looks = [...userIds.map(id => ({ id, appsOnly: false })), ...appUserIds.map(id => ({ id, appsOnly: true }))]
  for (const { id: userId, appsOnly } of looks) {
    try {
      const result = await readMoment(admin, userId, { force, appsOnly })
      if (result.ok) {
        spoke++
        if (!result.app) modelSpoke++
      } else {
        quiet++
        if (!appsOnly) full.push(result.reason)
        const key = result.reason.split(':')[0]
        reasons[key] = (reasons[key] ?? 0) + 1
      }
    } catch (err) {
      quiet++
      const why = (err instanceof Error ? err.message : String(err)).slice(0, 80)
      reasons[why] = (reasons[why] ?? 0) + 1
    }
  }
  const error = modelRefusal(full, modelSpoke)
  return NextResponse.json({ ok: !error, families: userIds.length, appFamilies: appUserIds.length, spoke, quiet, reasons, ...(error ? { error } : {}) })
}

export const GET = withHeartbeat('/api/cron/digi-step-in', handler)
