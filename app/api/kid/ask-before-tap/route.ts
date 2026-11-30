import { NextResponse, type NextRequest } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendPush } from '@/lib/push/send'
import { recordAskAlert, type AlertDb } from '@/lib/kid/ask-before-tap-alert'

// Tell my grown up, from Ask before you tap (DiGi feature F). The child taps
// one of six fixed situations; this keeps the key and the time and tells their
// parent. All the logic, and why it keeps so little, is in
// lib/kid/ask-before-tap-alert.ts.
//
// Same trust model as the rest of the child app: the link token is the auth
// and scopes everything to one child.

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const admin = createAdminClient()

  const db: AlertDb = {
    async linkFor(token) {
      const { data } = await admin.from('kid_links').select('user_id, child_id').eq('token', token).maybeSingle()
      return data ? { user_id: data.user_id as string, child_id: data.child_id as string } : null
    },
    async childName(childId) {
      const { data } = await admin.from('children').select('name').eq('id', childId).maybeSingle()
      return (data?.name as string | undefined) ?? null
    },
    async recentAlert(childId, key, sinceIso) {
      const { data } = await admin.from('ask_before_tap_alerts').select('id')
        .eq('child_id', childId).eq('situation_key', key).gte('created_at', sinceIso).limit(1)
      return (data?.length ?? 0) > 0
    },
    async insertAlert(row) {
      const { data, error } = await admin.from('ask_before_tap_alerts').insert(row).select('id').maybeSingle()
      return { data: data as Record<string, unknown> | null, error: error ? { message: error.message } : null }
    },
    async purgeOlderThan(userId, beforeIso) {
      await admin.from('ask_before_tap_alerts').delete().eq('user_id', userId).lt('created_at', beforeIso)
    },
  }

  const out = await recordAskAlert(db, input => sendPush(input), body)
  if (!out.ok) return NextResponse.json({ error: out.error }, { status: out.status })
  return NextResponse.json({ ok: true, told: true, repeat: out.repeat })
}
