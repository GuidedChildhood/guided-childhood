import { createAdminClient } from '@/lib/supabase/admin'
import { FOUNDING_TEST_KEY, type FoundingTestDb } from '@/lib/founding-test'

// Service role: the parent may not be signed in when they open the link, and
// neither date is a column they may write (migrations 440 and 441).

export function foundingTestDb(): FoundingTestDb {
  const db = createAdminClient()
  return {
    async profile(id) {
      const { data } = await db.from('profiles').select('subscription_status').eq('id', id).maybeSingle()
      return data
    },
    async used(id) {
      const { count } = await db.from('email_log').select('user_id', { count: 'exact', head: true }).eq('user_id', id).eq('email_key', FOUNDING_TEST_KEY)
      return (count ?? 0) > 0
    },
    async claim(id) {
      const { error } = await db.from('email_log').insert({ user_id: id, email_key: FOUNDING_TEST_KEY })
      return !error
    },
    async open(id, until) {
      const { data, error } = await db.from('profiles').update({ trial_ends_at: until, open_access_until: until }).eq('id', id).select('id')
      return !error && (data?.length ?? 0) === 1
    },
    async unclaim(id) {
      await db.from('email_log').delete().eq('user_id', id).eq('email_key', FOUNDING_TEST_KEY)
    },
  }
}
