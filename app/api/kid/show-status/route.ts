import { NextResponse, type NextRequest } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { TOKEN_RE } from '@/lib/kid/ask-before-tap-alert'
import { showStateOf } from '@/lib/kid/show-grown-up'
import { latestShow } from '@/lib/kid/show-grown-up-server'

// Has anyone opened it? The child's screen asks this while it waits
// (migration 442). One word back, and when they sent it: never who opened it.
// Same trust model as the rest of the child app: the link token is the auth.

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token') ?? ''
  if (!TOKEN_RE.test(token)) return NextResponse.json({ error: 'unknown link' }, { status: 404 })
  const admin = createAdminClient()
  const { data: link } = await admin.from('kid_links').select('child_id').eq('token', token).maybeSingle()
  if (!link) return NextResponse.json({ error: 'unknown link' }, { status: 404 })
  const alert = await latestShow(admin, link.child_id as string)
  return NextResponse.json({ state: showStateOf(alert, new Date()), sentAt: alert?.created_at ?? null })
}
