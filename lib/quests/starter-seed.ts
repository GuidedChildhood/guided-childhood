import type { SupabaseClient } from '@supabase/supabase-js'
import { STARTER_JOBS } from '@/lib/quests/chart-extras'

// The jobs every child starts with, there before a parent has done anything.
//
// Justin, 1 December 2026: "they are defaults for all users so they have some
// there to start". Until now the starter set was a card on an empty chart with
// a button, which meant a new family opened Quests to nothing and the child's
// app opened to nothing. A blank chart is homework for the parent; a filled one
// is something to edit.
//
// WHEN. A child with no job of their own, ever. Removing a job only switches it
// off (DELETE on /api/quests), so "no row at all, active or not" is true exactly
// once per child: a parent who clears the list does not get it back.
//
// ONE THING IS DIFFERENT FROM THE BUTTON. Jobs added here never hold the screen
// timer, including the after school ones. A parent who taps "add these" has
// read the list; a parent who has not opened the page has agreed to nothing,
// and a timer that will not start because of a rule nobody set is the worst
// first day this could give a family. Before screens stays one switch on a row.

type Row = Record<string, unknown> & { id: string; child_id: string | null }

export async function seedStarterJobs(
  supabase: SupabaseClient,
  userId: string,
  childIds: string[],
  active: { child_id: string | null }[],
): Promise<Row[]> {
  const has = new Set(active.map(q => q.child_id).filter(Boolean) as string[])
  const empty = childIds.filter(id => !has.has(id))
  if (empty.length === 0) return []
  const added: Row[] = []
  for (const childId of empty) {
    const { count, error } = await supabase
      .from('family_quests').select('id', { count: 'exact', head: true })
      .eq('user_id', userId).eq('child_id', childId)
    // Unsure means leave it alone: a read that failed must never seed twice.
    if (error || count === null || count > 0) continue
    const rows = STARTER_JOBS.map((j, i) => ({
      user_id: userId, child_id: childId, title: j.title, emoji: j.emoji, stars: 1,
      schedule: j.schedule, schedule_days: j.schedule_days ?? null,
      band: j.band ?? null, blocks_screens: false, sort_order: i,
    }))
    const { error: insErr } = await supabase.from('family_quests').insert(rows)
    if (insErr) continue
    // Quests home asks this route from several cards at once, so two requests
    // can both find the child empty and both seed. Whoever lands, everyone
    // then keeps the oldest row of each title and removes the rest, which
    // comes out the same whichever request runs it.
    const { data: all } = await supabase
      .from('family_quests').select('*')
      .eq('user_id', userId).eq('child_id', childId)
      .order('created_at').order('id')
    const keep = new Map<string, Row>()
    const extra: string[] = []
    for (const r of (all ?? []) as (Row & { title: string })[]) {
      if (keep.has(r.title)) extra.push(r.id); else keep.set(r.title, r)
    }
    if (extra.length > 0) await supabase.from('family_quests').delete().in('id', extra)
    added.push(...keep.values())
  }
  return added
}
