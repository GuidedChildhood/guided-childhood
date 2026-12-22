import type { SupabaseClient } from '@supabase/supabase-js'
import { worryScriptTitles } from '@/lib/pathway/tonight'
import { categoryForConcern } from '@/lib/content/signal-map'

// THE WORDS A FAMILY IS USING STAY WITH THE WORRY UNTIL IT IS SOLVED.
//
// Justin, 22 December 2026: "with scripts, let's say we use one, do we track
// that until you mark as solved in check ins". We did not. A script was asked
// about once, in the day and a half after it was opened, and then dropped, so
// the check in went back to a bare worry with no memory of what was being tried.
//
// Which script belongs to which worry is a judgement already made elsewhere:
// the titles named for that worry first (worryScriptTitles), then a script
// from the same shelf. The newest one opened wins, one per worry. It stops
// when the worry does, because a sorted worry is never asked about.

export type ScriptInPlay = { sortOrder: number; title: string; worked: 'yes' | 'somewhat' | 'no' | null }

type Opened = { script_sort_order: number; worked: string | null; status: string | null }
type Script = { sort_order: number; title: string; category: string | null }

/** Newest first in, one script per worry out. Pure, so a test can run it. */
export function matchScripts(
  concerns: { id: string; slug: string; label: string }[],
  opened: Opened[],
  scripts: Script[],
): Map<string, ScriptInPlay> {
  const bySort = new Map(scripts.map(s => [s.sort_order, s]))
  const live = opened
    .filter(o => o.status !== 'not_needed')
    .map(o => ({ o, s: bySort.get(o.script_sort_order) }))
    .filter((x): x is { o: Opened; s: Script } => !!x.s)
  const out = new Map<string, ScriptInPlay>()
  for (const c of concerns) {
    const titles = new Set(worryScriptTitles(c.slug))
    const shelf = categoryForConcern(c.slug, c.label)
    const hit = live.find(x => titles.has(x.s.title)) ?? (shelf ? live.find(x => x.s.category === shelf) : undefined)
    if (!hit) continue
    const w = hit.o.worked
    out.set(c.id, {
      sortOrder: hit.s.sort_order,
      title: hit.s.title,
      worked: w === 'yes' || w === 'somewhat' || w === 'no' ? w : null,
    })
  }
  return out
}

/** Its own reads, allowed to fail: the faces are the job, this is the memory. */
export async function scriptsInPlay(
  supabase: Pick<SupabaseClient, 'from'>,
  userId: string,
  childId: string | null,
  concerns: { id: string; slug: string; label: string }[],
): Promise<Map<string, ScriptInPlay>> {
  if (concerns.length === 0) return new Map()
  try {
    let q = supabase.from('script_completions')
      .select('script_sort_order, worked, status, completed_at')
      .eq('user_id', userId)
    if (childId) q = q.or(`child_id.eq.${childId},child_id.is.null`)
    const { data: opened } = await q.order('completed_at', { ascending: false }).limit(60)
    const rows = (opened ?? []) as Opened[]
    if (rows.length === 0) return new Map()
    const { data: scripts } = await supabase.from('scripts')
      .select('sort_order, title, category').in('sort_order', [...new Set(rows.map(r => r.script_sort_order))])
    return matchScripts(concerns, rows, (scripts ?? []) as Script[])
  } catch { return new Map() }
}
