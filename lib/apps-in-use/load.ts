import type { SupabaseClient } from '@supabase/supabase-js'
import { asBand } from '@/lib/setup-with-me/walk'
import { appBySlug } from '@/lib/app-safety/apps'
import {
  APP_ALERT_SOURCE, appStatus, dueAlert, unanswered, walkKeyFor,
  type AppAlert, type AppStatus, type ChildAppRow, type ChildFacts, type CheckRow, type WalkRow,
} from './apps-in-use'

// Reads for the apps a child uses. Every read is guarded: before migration 443
// child_apps is not there, `ready` is false, and nothing is offered.

type Db = Pick<SupabaseClient, 'from'>

async function readRows(db: Db, userId: string, childId: string) {
  const mine = `child_id.eq.${childId},child_id.is.null`
  const [apps, walks, checks] = await Promise.all([
    db.from('child_apps').select('app_slug, answer, age_band, answered_at').eq('user_id', userId).eq('child_id', childId),
    db.from('device_setup_walks').select('platform_key, child_id, steps_done, steps_skipped, finished_at, updated_at')
      .eq('user_id', userId).is('family_device_id', null).or(mine),
    db.from('child_app_checks').select('app_slug, checked_at').eq('user_id', userId).or(mine).order('checked_at', { ascending: false }).limit(20),
  ])
  // The child's own walk before one done for the whole house.
  const walkRows = ((walks.data ?? []) as (WalkRow & { child_id: string | null })[])
    .sort((a, b) => Number(Boolean(b.child_id)) - Number(Boolean(a.child_id)))
  return {
    ready: !apps.error,
    rows: (apps.data ?? []) as ChildAppRow[],
    walks: walkRows as WalkRow[],
    checks: (checks.data ?? []) as CheckRow[],
  }
}

export interface AppsInUse {
  ready: boolean
  uses: AppStatus[]
  /** Asked about with DiGi, and not yet answered. */
  ask: { slug: string; name: string }[]
}

export async function loadAppsInUse(db: Db, userId: string, child: ChildFacts | null): Promise<AppsInUse> {
  if (!child) return { ready: false, uses: [], ask: [] }
  const { ready, rows, walks, checks } = await readRows(db, userId, child.id)
  const order = { new_age: 0, update: 1, half: 2, under_age: 3, todo: 4, agreed: 5, set: 6 }
  const uses = rows.filter(r => r.answer === 'uses')
    .map(r => appStatus(r, child, walks.find(w => w.platform_key === walkKeyFor(r.app_slug)) ?? null))
    .filter((s): s is AppStatus => s !== null)
    .sort((a, b) => order[a.state] - order[b.state] || a.name.localeCompare(b.name))
  const ask = ready
    ? unanswered(checks, rows, asBand(child.age_band)).slice(0, 2).map(c => ({ slug: c.app_slug, name: appBySlug(c.app_slug)!.name }))
    : []
  return { ready, uses, ask }
}

/** The alert due for this child, if any. Used by DiGi's morning look. */
export async function findAppAlert(db: Db, userId: string, child: ChildFacts, now: Date = new Date()): Promise<AppAlert | null> {
  const { ready, rows, walks, checks } = await readRows(db, userId, child.id)
  if (!ready || (rows.length === 0 && checks.length === 0)) return null
  const { data, error } = await db.from('digi_prompts').select('source')
    .eq('user_id', userId).like('source', `${APP_ALERT_SOURCE}${child.id}:%`).limit(500)
  // Not knowing what was said before means staying quiet, never saying it twice.
  if (error) return null
  const said = ((data ?? []) as { source: string }[]).map(r => r.source)
  return dueAlert({ child, rows, walks, checks, said, now })
}
