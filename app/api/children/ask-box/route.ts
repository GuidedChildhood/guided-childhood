import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { askBoxFlagOn } from '@/lib/kid/ask-box'

// The parent's switch for Tell me what is happening (DiGi feature G), per
// child. GET says whether the feature is offered at all (the KID_ASK_BOX flag)
// and whether this child has it on; PATCH turns it on or off. Signed in parents
// only, and only for their own child: both calls are scoped by parent_id.

export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f-]{36}$/

export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'sign in' }, { status: 401 })
  const flag = askBoxFlagOn()
  if (!flag) return NextResponse.json({ offered: false, on: false })
  const child = request.nextUrl.searchParams.get('child') ?? ''
  if (!UUID.test(child)) return NextResponse.json({ error: 'bad request' }, { status: 400 })
  const { data, error } = await supabase.from('children').select('ask_box_on')
    .eq('id', child).eq('parent_id', user.id).maybeSingle()
  // Before migration 414 the column is missing: not offered yet.
  if (error || !data) return NextResponse.json({ offered: false, on: false })
  return NextResponse.json({ offered: true, on: data.ask_box_on === true })
}

export async function PATCH(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'sign in' }, { status: 401 })
  if (!askBoxFlagOn()) return NextResponse.json({ error: 'off' }, { status: 403 })
  const body = await request.json().catch(() => null)
  const child = typeof body?.child === 'string' && UUID.test(body.child) ? body.child : ''
  if (!child || typeof body?.on !== 'boolean') return NextResponse.json({ error: 'bad request' }, { status: 400 })
  const { data, error } = await supabase.from('children').update({ ask_box_on: body.on })
    .eq('id', child).eq('parent_id', user.id).select('ask_box_on').maybeSingle()
  if (error || !data) return NextResponse.json({ error: 'could not save' }, { status: 500 })
  return NextResponse.json({ ok: true, on: data.ask_box_on === true })
}
