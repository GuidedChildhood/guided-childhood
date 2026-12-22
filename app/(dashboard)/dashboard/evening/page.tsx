import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import EveningAsk from '@/components/push/EveningAsk'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'One last thing, Guided Childhood' }

export default async function EveningPage() {
  const user = await sessionUser(await createClient())
  if (!user) redirect('/login')
  return <EveningAsk userId={user.id} />
}
