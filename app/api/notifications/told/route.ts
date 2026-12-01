import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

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

  const { error } = await createAdminClient()
    .from('ask_before_tap_alerts')
    .update({ seen_at: new Date().toISOString() })
    .eq('id', id)
    .eq('user_id', user.id)
    .is('seen_at', null)
  if (error) return NextResponse.json({ error: 'could not save' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
