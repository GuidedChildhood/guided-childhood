import type { SupabaseClient } from '@supabase/supabase-js'
import { parentFirstName } from '@/lib/email/parent-name'
import { isPromiseKind, SHOW_KEY, type PromiseKind } from '@/lib/kid/show-grown-up'

// The reads behind "I need to show you something", in one place so the child's
// page, the status route and the parent's page cannot disagree. Every one fails
// soft, and before migration 442 the tile and the promise are not offered.

type Db = Pick<SupabaseClient, 'from'>
export type StandingPromise = { kind: PromiseKind; madeAt: string }

/** Is migration 442 in this database? Until it is, the alert cannot be saved,
 *  so nothing is offered: a child must never find a button that cannot send. */
export async function showReady(db: Db): Promise<boolean> {
  const { error } = await db.from('show_promises').select('id').limit(1)
  return !error
}

export async function standingPromise(db: Db, childId: string): Promise<StandingPromise | null> {
  const { data, error } = await db.from('show_promises').select('kind, made_at')
    .eq('child_id', childId).is('taken_back_at', null).maybeSingle()
  if (error || !data || !isPromiseKind(data.kind)) return null
  return { kind: data.kind, madeAt: String(data.made_at) }
}

export async function latestShow(db: Db, childId: string): Promise<{ created_at: string; seen_at: string | null } | null> {
  const { data, error } = await db.from('ask_before_tap_alerts').select('created_at, seen_at')
    .eq('child_id', childId).eq('situation_key', SHOW_KEY)
    .order('created_at', { ascending: false }).limit(1).maybeSingle()
  return error || !data ? null : { created_at: String(data.created_at), seen_at: data.seen_at ? String(data.seen_at) : null }
}

/** The parent's first name, or null when all we hold is a guess from an email. */
export async function parentNameOf(db: Db, userId: string): Promise<string | null> {
  const { data } = await db.from('profiles').select('full_name, email').eq('id', userId).maybeSingle()
  return parentFirstName(data?.full_name as string | null | undefined, data?.email as string | null | undefined)
}
