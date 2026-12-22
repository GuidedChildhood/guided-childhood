import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { appBySlug } from '@/lib/app-safety/apps'
import { asBand } from '@/lib/setup-with-me/walk'

// THE APPS A CHILD USES, as their parent told us (migration 443).
//
// POST { child, uses: [slug] }             the whole picker, saved at once. An
//                                          app that was ticked and is not now
//                                          comes off the list.
// POST { child, slug, answer }             one answer: uses or not_yet.
//
// Nothing here comes from a device. The app's slug, the answer, the age band
// and the day are all that is kept.

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as Record<string, unknown>
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const childId = typeof body.child === 'string' ? body.child : ''
  const { data: child } = childId
    ? await supabase.from('children').select('id, age_band').eq('id', childId).eq('parent_id', user.id).maybeSingle()
    : { data: null }
  if (!child) return NextResponse.json({ error: 'unknown child' }, { status: 404 })

  const now = new Date().toISOString()
  const row = (slug: string, answer: 'uses' | 'not_yet') => ({
    user_id: user.id, child_id: child.id, app_slug: slug, answer, age_band: asBand(child.age_band), answered_at: now,
  })
  const failed = () => NextResponse.json({ error: 'That could not be saved. Please try again.' }, { status: 503 })

  if (typeof body.slug === 'string') {
    if (!appBySlug(body.slug)) return NextResponse.json({ error: 'unknown app' }, { status: 400 })
    if (body.answer !== 'uses' && body.answer !== 'not_yet') return NextResponse.json({ error: 'unknown answer' }, { status: 400 })
    const { error } = await supabase.from('child_apps').upsert(row(body.slug, body.answer), { onConflict: 'user_id,child_id,app_slug' })
    return error ? failed() : NextResponse.json({ ok: true })
  }

  if (!Array.isArray(body.uses)) return NextResponse.json({ error: 'nothing to save' }, { status: 400 })
  const picked = [...new Set(body.uses.filter((s): s is string => typeof s === 'string' && Boolean(appBySlug(s))))]
  const { data: before, error: readError } = await supabase.from('child_apps').select('app_slug')
    .eq('user_id', user.id).eq('child_id', child.id).eq('answer', 'uses')
  if (readError) return failed()
  const had = ((before ?? []) as { app_slug: string }[]).map(r => r.app_slug)
  // An app already on the list keeps its day and its age, which is how a move
  // up an age is noticed later. Only new ticks are written.
  const added = picked.filter(s => !had.includes(s))
  const removed = had.filter(s => !picked.includes(s))
  if (added.length > 0) {
    const { error } = await supabase.from('child_apps').upsert(added.map(s => row(s, 'uses')), { onConflict: 'user_id,child_id,app_slug' })
    if (error) return failed()
  }
  if (removed.length > 0) {
    const { error } = await supabase.from('child_apps').delete()
      .eq('user_id', user.id).eq('child_id', child.id).eq('answer', 'uses').in('app_slug', removed)
    if (error) return failed()
  }
  return NextResponse.json({ ok: true, added: added.length, removed: removed.length })
}
