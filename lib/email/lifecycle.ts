// The one place that decides what state a contact is in, so every email can
// branch on it instead of on raw day counts. This is the spine of the status
// aware funnel: trial nurture stops the moment someone pays, and win back
// starts the moment a trial lapses unpaid.
//
// Card door trials (the Stripe subscription whose trial_period_days is the
// same configured trial, set in app/api/stripe/checkout/route.ts) come through
// the webhook as subscription_status 'active' already (decision 2026-07-10),
// so 'active' covers both paying members and card holding trialists. The no
// card trial lives only in trial_ends_at, so a future trial_ends_at with no
// active subscription is the no card trialist, and a past one with no active
// subscription is the lapse we win back.

export type LifecycleState =
  | 'lead' // an email with no account yet (starter_leads, magnet leads)
  | 'trialing' // no card trial running, more than two days left
  | 'trial_ending' // no card trial running, two days or less left
  | 'active' // paying, or a card door trial holding a place
  | 'past_due' // was paying, the card failed, Stripe is retrying
  | 'lapsed' // trial ended or subscription cancelled, now on the free tier
  | 'unknown'

export function trialDaysLeft(trialEndsAt: string | null): number | null {
  if (!trialEndsAt) return null
  const ms = new Date(trialEndsAt).getTime() - Date.now()
  return Math.ceil(ms / 86400000)
}

export function lifecycleState(p: {
  subscription_status: string | null
  trial_ends_at: string | null
}): LifecycleState {
  const status = (p.subscription_status ?? '').toLowerCase()
  if (status === 'active') return 'active'
  // A failed card, not a decision. They have not left and nothing has been
  // taken away yet, so this is neither active nor lapsed and must not be
  // treated as either: win back copy would be wrong, and silence loses a
  // member who wanted to stay. It fell through to 'unknown' before this,
  // which is why nothing was ever sent.
  if (status === 'past_due') return 'past_due'
  if (status === 'canceled' || status === 'cancelled') return 'lapsed'

  const left = trialDaysLeft(p.trial_ends_at)
  if (left != null) {
    if (left > 0) return left <= 2 ? 'trial_ending' : 'trialing'
    return 'lapsed' // trial end date has passed and they never became active
  }
  return 'unknown'
}

/**
 * When the free days end, in the words a parent would use, by the UK date.
 *
 * trialDaysLeft rounds up, so a trial ending at eleven tonight reads as 1 and
 * the morning's push and email both said "tomorrow" about a door that shut the
 * same evening (22 December 2026).
 */
export function trialEndsWord(trialEndsAt: string | null, now: Date = new Date()): string {
  if (!trialEndsAt) return 'soon'
  const day = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(d)
  const n = Math.round((Date.parse(day(new Date(trialEndsAt))) - Date.parse(day(now))) / 86400000)
  return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`
}
