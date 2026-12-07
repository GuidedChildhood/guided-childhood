import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { platformByKey } from '@/lib/setup-with-me/walk'
import { answerWalk } from '@/lib/setup-with-me/answer'

// SET IT UP WITH ME: one walk, one screen or account, one child (migration 413).
//
// POST { platform, device?, child?, variant?, step, action }
//   action done | skip | undo  answers one step, or takes the answer back
//   action recheck             opens a finished walk again after a big update
//
// The step must be one of this platform's verified steps for the child's band,
// so a request can never tick a setting the walk did not show.
//
// When the last step is answered, and only then, the ordinary row goes into
// device_setup_progress (done, or agreed when every step was "not for us yet"),
// so the passport and the devices page count it exactly as they always have,
// and DiGi books its check back for three weeks later.

// The answering itself lives in lib/setup-with-me/answer.ts, shared with the
// photo check, so a step is ticked one way whoever asks.

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const p = req.nextUrl.searchParams
  const platform = platformByKey(p.get('platform'))
  if (!platform) return NextResponse.json({ error: 'unknown platform' }, { status: 404 })
  let q = supabase.from('device_setup_walks').select('*')
    .eq('user_id', user.id).eq('platform_key', platform.key)
  q = p.get('device') ? q.eq('family_device_id', p.get('device')!) : q.is('family_device_id', null)
  q = p.get('child') ? q.eq('child_id', p.get('child')!) : q.is('child_id', null)
  const { data, error } = await q.maybeSingle()
  if (error) return NextResponse.json({ walk: null, error: error.message })
  return NextResponse.json({ walk: data })
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as Record<string, unknown>
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const answer = await answerWalk(supabase, user.id, body)
  return NextResponse.json(answer.json, { status: answer.status })
}
