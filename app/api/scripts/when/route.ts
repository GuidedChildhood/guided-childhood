import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { MAX_PENDING_REMINDERS, describeWhen, resolveReminderTime } from '@/lib/digi/reminders'

// "When will you say it?" on a script page (components/scripts/SayItWhen.tsx).
//
// One reminder at the moment the parent chose, written to digi_reminders, the
// table DiGi's set_reminder tool writes and the digi-reminders cron delivers,
// so the cap, the London clock and the delivery are the ones already proven.
// The slot is resolved on the server from a fixed list; the client never sends
// a time. A slot that has already passed today rolls to tomorrow, which
// resolveReminderTime does and describeWhen then says.
//
// RLS scopes the insert to the signed in user.

export const dynamic = 'force-dynamic'

const SLOTS: Record<string, { hour: number; minute: number; daysAhead: number }> = {
  tea: { hour: 18, minute: 0, daysAhead: 0 },
  bedtime: { hour: 19, minute: 30, daysAhead: 0 },
  'after-school': { hour: 16, minute: 0, daysAhead: 1 },
}

export async function POST(req: NextRequest) {
  const { sortOrder, slot, child_id } = await req.json().catch(() => ({}))
  const chosen = typeof slot === 'string' ? SLOTS[slot] : undefined
  if (typeof sortOrder !== 'number' || !Number.isFinite(sortOrder) || !chosen) {
    return NextResponse.json({ error: 'missing sortOrder or slot' }, { status: 400 })
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { data: script } = await supabase.from('scripts').select('title').eq('sort_order', sortOrder).maybeSingle()
  if (!script) return NextResponse.json({ error: 'no such script' }, { status: 404 })

  const { count } = await supabase
    .from('digi_reminders')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('status', 'pending')
  if ((count ?? 0) >= MAX_PENDING_REMINDERS) return NextResponse.json({ ok: false, reason: 'full' })

  const when = resolveReminderTime({ hour: chosen.hour, minute: chosen.minute }, chosen.daysAhead)
  const { error } = await supabase.from('digi_reminders').insert({
    user_id: user.id,
    child_id: typeof child_id === 'string' && child_id ? child_id : null,
    body: `The words you picked for now: "${String(script.title)}". Open the script when you are ready.`,
    remind_at: when.at.toISOString(),
    repeat_days: 0,
  })
  if (error) return NextResponse.json({ ok: false, reason: 'error' }, { status: 500 })
  return NextResponse.json({ ok: true, when: describeWhen(when.at) })
}
