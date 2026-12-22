import { owedFirstFive } from '@/lib/setup/first-five'
import { createAdminClient } from '@/lib/supabase/admin'
import { COMEBACK_KEY, type ComebackDb, type ComebackProfile } from '@/lib/comeback'

// The free week's database calls (lib/comeback.ts holds the rule), shared by
// the offer page and the route that grants it. Service role: the parent is
// not signed in when they open an email link, and trial_ends_at is not a
// column they may write.

export function comebackDb(): ComebackDb & { neverStarted(userId: string): Promise<boolean> } {
  const supabase = createAdminClient()
  return {
    async profile(userId) {
      const { data } = await supabase.from('profiles').select('subscription_status, trial_ends_at, created_at').eq('id', userId).maybeSingle()
      return (data as ComebackProfile | null) ?? null
    },
    async neverStarted(userId) {
      const { data } = await supabase.from('profiles').select('onboarding_complete, first_checkin_at, plan_choice').eq('id', userId).maybeSingle()
      return owedFirstFive(data)
    },
    async used(userId) {
      const { count } = await supabase.from('email_log').select('user_id', { count: 'exact', head: true }).eq('user_id', userId).eq('email_key', COMEBACK_KEY)
      return (count ?? 0) > 0
    },
    async claim(userId) {
      // email_log is unique on (user_id, email_key), so the second insert fails.
      const { error } = await supabase.from('email_log').insert({ user_id: userId, email_key: COMEBACK_KEY })
      return !error
    },
    async setTrialEnd(userId, iso) {
      const { error } = await supabase.from('profiles').update({ trial_ends_at: iso }).eq('id', userId)
      return !error
    },
    async unclaim(userId) {
      await supabase.from('email_log').delete().eq('user_id', userId).eq('email_key', COMEBACK_KEY)
    },
  }
}
