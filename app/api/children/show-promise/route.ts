import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { promiseKindFor } from '@/lib/kid/show-grown-up'
import { showReady, standingPromise } from '@/lib/kid/show-grown-up-server'

// The parent's promise for "I need to show you something" (migration 442), one
// per child. GET says which promise fits this child's age and whether one
// stands; PATCH makes it or takes it back. The child's page reads the same row
// on every load, so a promise taken back leaves their screen at once.
//
// Signed in parents only, and only for their own child: the child is checked
// against parent_id before anything is read or written.

export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f-]{36}$/

async function ownChild(childId: unknown) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: NextResponse.json({ error: 'sign in' }, { status: 401 }) }
  if (typeof childId !== 'string' || !UUID.test(childId)) return { error: NextResponse.json({ error: 'bad request' }, { status: 400 }) }
  const { data } = await supabase.from('children').select('id, age_band').eq('id', childId).eq('parent_id', user.id).maybeSingle()
  if (!data) return { error: NextResponse.json({ error: 'not found' }, { status: 404 }) }
  const stage = getStageFromAgeBand((data.age_band as AgeBand | null) ?? '8-10').name.toLowerCase()
  return { userId: user.id, childId, offer: promiseKindFor(stage) }
}

export async function GET(request: NextRequest) {
  const own = await ownChild(request.nextUrl.searchParams.get('child'))
  if ('error' in own) return own.error
  const admin = createAdminClient()
  if (!(await showReady(admin))) return NextResponse.json({ offer: null, promise: null })
  return NextResponse.json({ offer: own.offer, promise: await standingPromise(admin, own.childId) })
}

export async function PATCH(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const own = await ownChild(body?.child)
  if ('error' in own) return own.error
  if (typeof body?.on !== 'boolean') return NextResponse.json({ error: 'bad request' }, { status: 400 })

  const admin = createAdminClient()
  const standing = await standingPromise(admin, own.childId)
  // Already as asked: a double tap must not move the date they promised on.
  if (body.on ? standing?.kind === own.offer : !standing) {
    return NextResponse.json({ ok: true, offer: own.offer, promise: standing })
  }
  if (standing) {
    const { error } = await admin.from('show_promises').update({ taken_back_at: new Date().toISOString() })
      .eq('child_id', own.childId).eq('user_id', own.userId).is('taken_back_at', null)
    if (error) return NextResponse.json({ error: 'could not save' }, { status: 500 })
  }
  if (body.on) {
    const { error } = await admin.from('show_promises').insert({ user_id: own.userId, child_id: own.childId, kind: own.offer })
    if (error) return NextResponse.json({ error: 'could not save' }, { status: 500 })
  }
  return NextResponse.json({ ok: true, offer: own.offer, promise: await standingPromise(admin, own.childId) })
}
