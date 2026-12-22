// Reads the family online safety plan for one child, from rows that exist.
//
//   devices and accounts   family_devices, device_setup_progress (169, 217, 306)
//   settings done          device_setup_walks (411, feature D)
//   apps they use          child_apps (443), as the parent told us
//   apps checked           child_app_checks (415, feature C's checks)
//   hard conversations     script_completions, titles from scripts
//   lessons                getJourney (the child's school path) and lesson_completions
//   agreement              family_agreements (the child's, else the household's)
//   the way to sixteen     passport_pages stamps (378)
//
// Every read is guarded: a table one migration behind returns nothing for its
// part and the rest of the page still stands.

import type { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getJourney } from '@/lib/pathway/journey'
import type { StageId } from '@/lib/pathway/progress'
import { listStarLessons } from '@/lib/quests/star-lesson-catalogue'
import { appBySlug } from '@/lib/app-safety/apps'
import { platformByKey, recheckDue, stepsFor, asBand, asVariant } from '@/lib/setup-with-me/walk'
import { getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { loadAppsInUse } from '@/lib/apps-in-use/load'
import type { PlanDevice, PlanInput } from './plan'

type Db = Awaited<ReturnType<typeof createClient>>

const STAGE_IDS: StageId[] = ['foundation', 'builder', 'explorer', 'shaper', 'independent']

export async function loadSafetyPlan(
  supabase: Db,
  userId: string,
  child: { id: string; name: string | null; age_band: string | null } | null,
): Promise<PlanInput> {
  const band = asBand(child?.age_band)
  const stage = band ? getStageFromAgeBand(band as AgeBand).id : 3
  const childId = child?.id ?? null
  const forChild = <T extends { or: (f: string) => T }>(q: T) => childId ? q.or(`child_id.eq.${childId},child_id.is.null`) : q
  const safe = async <T,>(p: PromiseLike<{ data: T | null; error: unknown }>): Promise<T | null> => {
    try { const r = await p; return r.error ? null : r.data } catch { return null }
  }

  const [devices, progress, walks, apps, scriptRows, agreements, stamps, journey, completions, inUse] = await Promise.all([
    safe(forChild(supabase.from('family_devices').select('id, label, guide_key, child_id, retired_at').eq('user_id', userId).is('retired_at', null))),
    safe(supabase.from('device_setup_progress').select('device_key, status, family_device_id, child_id').eq('user_id', userId)),
    safe(supabase.from('device_setup_walks').select('platform_key, family_device_id, child_id, variant, steps_done, finished_at').eq('user_id', userId)),
    safe(forChild(supabase.from('child_app_checks').select('app_slug, checked_at, child_id').eq('user_id', userId)).order('checked_at', { ascending: false }).limit(12)),
    safe(forChild(supabase.from('script_completions').select('script_sort_order, completed_at, child_id').eq('user_id', userId)).order('completed_at', { ascending: false }).limit(8)),
    safe(supabase.from('family_agreements').select('child_id, signed_by_parent, signed_by_child').eq('user_id', userId)),
    childId ? safe(supabase.from('passport_pages').select('stage_num, stamped_at').eq('child_id', childId).not('stamped_at', 'is', null)) : Promise.resolve(null),
    getJourney(supabase, userId, STAGE_IDS[stage - 1], childId).catch(() => null),
    childId ? safe(supabase.from('lesson_completions').select('lesson_id, passed, completed_at, child_id').eq('user_id', userId).eq('child_id', childId).eq('passed', true).order('completed_at', { ascending: false }).limit(20)) : Promise.resolve(null),
    loadAppsInUse(supabase, userId, child).catch(() => null),
  ])

  type Prog = { device_key: string; status: string | null; family_device_id: string | null; child_id: string | null }
  type Walk = { platform_key: string; family_device_id: string | null; child_id: string | null; variant: string | null; steps_done: string[]; finished_at: string | null }
  const progs = (progress ?? []) as Prog[]
  const walkRows = ((walks ?? []) as Walk[]).filter(w => !w.child_id || w.child_id === childId)

  const planDevices: PlanDevice[] = ((devices ?? []) as { id: string; label: string; guide_key: string | null }[]).map(d => {
    const row = progs.find(p => p.family_device_id === d.id && p.status !== 'not_owned')
    const platform = platformByKey(d.guide_key)
    const walk = walkRows.find(w => w.family_device_id === d.id)
    const steps = platform ? stepsFor(platform, band, platform.variants ? asVariant(platform, walk?.variant) : null) : []
    const status = row ? (row.status === 'agreed' ? 'agreed' : 'done') : null
    return {
      id: d.id,
      label: d.label,
      walkKey: platform?.key ?? null,
      status,
      walkDone: walk ? walk.steps_done.filter(id => steps.some(s => s.id === id)).length : 0,
      walkTotal: steps.length,
      recheck: platform && walk?.finished_at ? recheckDue(platform.key, walk.finished_at)?.name ?? null : null,
    }
  })

  // Accounts: walks done without a screen (TikTok, the broadband).
  const accounts = walkRows.filter(w => !w.family_device_id).map(w => {
    const platform = platformByKey(w.platform_key)
    const row = progs.find(p => p.device_key === w.platform_key && !p.family_device_id && p.status !== 'not_owned')
    return {
      key: w.platform_key,
      name: platform?.key === 'home_broadband' ? 'Home broadband filter' : platform?.name ?? w.platform_key,
      status: (w.finished_at ? (row?.status === 'agreed' ? 'agreed' : 'done') : null) as 'done' | 'agreed' | null,
    }
  })

  const appList = ((apps ?? []) as { app_slug: string; checked_at: string }[])
    .map(a => ({ slug: a.app_slug, name: appBySlug(a.app_slug)?.name ?? a.app_slug, checkedAt: a.checked_at }))

  // Script and lesson titles live in catalogue tables the parent's session
  // cannot read, so the titles come through the admin client, ids only in.
  const admin = createAdminClient()
  const scriptOrders = [...new Set(((scriptRows ?? []) as { script_sort_order: number }[]).map(s => s.script_sort_order))]
  const [scriptTitles, lessonCatalogue] = await Promise.all([
    scriptOrders.length ? safe(admin.from('scripts').select('sort_order, title').in('sort_order', scriptOrders)) : Promise.resolve([]),
    (completions ?? []).length ? listStarLessons(admin).then(r => r ?? []).catch(() => []) : Promise.resolve([]),
  ])
  const titleOf = new Map(((scriptTitles ?? []) as { sort_order: number; title: string }[]).map(s => [s.sort_order, s.title]))
  const scripts = ((scriptRows ?? []) as { script_sort_order: number; completed_at: string }[])
    .filter(s => titleOf.has(s.script_sort_order))
    .map(s => ({ title: titleOf.get(s.script_sort_order)!, usedAt: s.completed_at }))
    .slice(0, 5)

  const lessonTitle = new Map((Array.isArray(lessonCatalogue) ? lessonCatalogue as { id: string; title: string }[] : []).map(l => [l.id, l.title]))
  const recent = [...new Set(((completions ?? []) as { lesson_id: string }[]).map(c => lessonTitle.get(c.lesson_id)).filter((t): t is string => !!t))].slice(0, 3)

  const agreementRows = (agreements ?? []) as { child_id: string | null; signed_by_parent: boolean; signed_by_child: boolean }[]
  const agreement = agreementRows.find(a => childId && a.child_id === childId) ?? agreementRows.find(a => !a.child_id) ?? null

  return {
    childName: child?.name ?? null,
    childId,
    devices: planDevices,
    accounts,
    apps: appList,
    ...(inUse?.ready ? { appsInUse: inUse.uses } : {}),
    scripts,
    lessons: {
      done: journey?.lessons.done ?? 0,
      total: journey?.lessons.total ?? 0,
      nextTitle: journey?.lessons.nextTitle ?? null,
      href: journey?.lessons.href ?? '/dashboard/lessons/path',
      recent,
    },
    agreement: { exists: Boolean(agreement), signed: Boolean(agreement?.signed_by_parent && agreement?.signed_by_child) },
    stamped: ((stamps ?? []) as { stage_num: number }[]).map(s => s.stage_num),
    stage,
  }
}
