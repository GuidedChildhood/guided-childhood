// Monthly recurring revenue from Stripe subscriptions, pure (no imports), so
// lib/ops/heartbeat.test.ts loads it with nothing installed. Read daily by
// /api/cron/mrr-check, which opens the held model jobs at £5,000
// (lib/ops/ai-hold.ts, Justin 26 December 2026).
//
// Counts paying subscriptions only: active or past due (still owed, still a
// customer). A trial has paid nothing yet. Pounds only: a price in another
// currency is left out and counted separately, so it can be seen. Schools pay
// on invoice outside subscriptions and are not in this figure. Coupons are
// not subtracted (this API version gives discounts as ids only), so the
// figure is list price: a referral month off counts as full price.

export type SubLike = {
  status: string
  items: { data: { quantity?: number | null; price: { unit_amount: number | null; currency: string; recurring: { interval: string; interval_count?: number | null } | null } }[] }
}

const PER_MONTH: Record<string, number> = { day: 365 / 12, week: 52 / 12, month: 1, year: 1 / 12 }

export function monthlyRevenue(subs: SubLike[]): { pence: number; paying: number; otherCurrency: number } {
  let pence = 0
  let paying = 0
  let otherCurrency = 0
  for (const s of subs) {
    if (s.status !== 'active' && s.status !== 'past_due') continue
    let sub = 0
    for (const item of s.items.data) {
      const { unit_amount, currency, recurring } = item.price
      if (!recurring || unit_amount == null) continue
      if (currency.toLowerCase() !== 'gbp') { otherCurrency++; continue }
      const every = (PER_MONTH[recurring.interval] ?? 0) / (recurring.interval_count || 1)
      sub += unit_amount * (item.quantity ?? 1) * every
    }
    if (sub > 0) { pence += sub; paying++ }
  }
  return { pence: Math.round(pence), paying, otherCurrency }
}
