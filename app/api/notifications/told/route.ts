import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { SHOW_KEY } from '@/lib/kid/show-grown-up'

// The parent opened a child's Tell my grown up (Ask before you tap, DiGi
// feature F), so it leaves their Home and bell. Signed in parents only, and
// only their own family's row: the update is scoped to their user id.

export const dynamic = 'force-dynamic'

export async function PATCH(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'sign in' }, { status: 401 })

  const body = await request.json().catch(() => null)
  const id = typeof body?.id === 'string' && /^[0-9a-f-]{36}$/.test(body.id) ? body.id : ''
  if (!id) return NextResponse.json({ error: 'bad request' }, { status: 400 })

  const admin = createAdminClient()
  const seen_at = new Date().toISOString()
  const { data, error } = await admin
    .from('ask_before_tap_alerts')
    .update({ seen_at })
    .eq('id', id)
    .eq('user_id', user.id)
    .is('seen_at', null)
    .select('child_id, situation_key')
    .maybeSingle()
  if (error) return NextResponse.json({ error: 'could not save' }, { status: 500 })
  // "I need to show you something" says no reason, so a child who tapped twice
  // said one thing twice. Opening one opens them all, or the parent's phone
  // would go on being told about a child they are already sitting with.
  if (data?.situation_key === SHOW_KEY) {
    await admin.from('ask_before_tap_alerts').update({ seen_at })
      .eq('user_id', user.id).eq('child_id', data.child_id).eq('situation_key', SHOW_KEY).is('seen_at', null)
  }
  return NextResponse.json({ ok: true })
}
