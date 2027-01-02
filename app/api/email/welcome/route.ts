import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { sendEmail, unsubscribeUrl } from '@/lib/email'
import { sendWelcomeNow } from '@/lib/email/welcome-now'

// The welcome, on the day they join. Setup calls this when it finishes, and the
// 08:00 run (/api/email/cron) keeps its copy for anyone this misses. Justin,
// 11 September 2026: "do we send a confirmation email once set up, with welcome
// and user email confirmation?" The rules live in lib/email/welcome-now.ts.
//
// Who is asking comes from their own sign in. The writing is done with the
// service role, because a parent may read email_log and never write to it, and
// it only ever touches the signed in parent's own rows.
export async function POST() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user?.email) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  try {
    const result = await sendWelcomeNow(createAdminClient(), { id: user.id, email: user.email }, {
      send: sendEmail,
      unsubscribe: unsubscribeUrl(user.id),
    })
    if (!result.ok) console.error('[welcome] not sent, left for the morning run:', result.error)
    return NextResponse.json(result.ok ? result : { ok: false }, { status: result.ok ? 200 : 500 })
  } catch (err) {
    console.error('[welcome] not sent, left for the morning run:', err instanceof Error ? err.message : err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
