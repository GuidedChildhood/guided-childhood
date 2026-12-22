import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import ShowSteps from '@/components/notifications/ShowSteps'
import MarkShowOpened from '@/components/notifications/MarkShowOpened'
import { SHOW_KEY, showPush } from '@/lib/kid/show-grown-up'
import { standingPromise } from '@/lib/kid/show-grown-up-server'

// Where the parent lands when their child has tapped "I need to show you
// something" (migration 442). Fixed words, no DiGi and no screenshot check:
// there is no reason on the alert, so nothing here guesses one. It works when
// the model is down. The parent's own client reads it, so another family's
// alert is simply not found.

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Go to them now' }

export default async function ShowPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound()
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  const { data: alert } = await supabase.from('ask_before_tap_alerts').select('id, child_id')
    .eq('id', id).eq('user_id', user.id).eq('situation_key', SHOW_KEY).maybeSingle()
  if (!alert) notFound()

  const [{ data: child }, promise] = await Promise.all([
    supabase.from('children').select('name').eq('id', alert.child_id).eq('parent_id', user.id).maybeSingle(),
    standingPromise(supabase, alert.child_id as string),
  ])

  return (
    <>
      <MarkShowOpened id={id} />
      <ShowSteps title={showPush((child?.name as string | undefined) ?? null).title} promise={promise?.kind ?? null} />
    </>
  )
}
