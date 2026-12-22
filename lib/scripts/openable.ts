// Which scripts the script page will really open for a parent. This mirrors the
// two read policies on public.scripts, on purpose and exactly: a live trial sees
// the starter set (even on a subscription that has started), a paying member
// sees everything, anyone else sees none.
//
// Emails and reminders read with the service role, so nothing told them a trial
// parent could not open the script they were sending (22 December 2026).
// Pure, so it is tested (openable.test.ts).

export type ScriptsOpen = 'all' | 'starter' | 'none'

type Access = { subscription_status?: string | null; trial_ends_at?: string | null } | null | undefined

export function scriptsOpenTo(profile: Access, now: Date = new Date()): ScriptsOpen {
  if (profile?.trial_ends_at && new Date(profile.trial_ends_at).getTime() > now.getTime()) return 'starter'
  return ['active', 'past_due'].includes(profile?.subscription_status ?? '') ? 'all' : 'none'
}

export function canOpenScript(open: ScriptsOpen, script: { starter_set?: boolean | null }): boolean {
  return open === 'all' || (open === 'starter' && script.starter_set === true)
}
