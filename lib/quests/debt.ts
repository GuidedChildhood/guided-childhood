import { minutesToStars } from '@/lib/quests/device-time'

// OWED STARS (Justin, 5 December 2026, migration 429).
//
// The rule, in one line: screen time always costs stars, and when there are
// not enough the rest is owed, and the next jobs pay it back first.
//
// Three doors lead here. A grown up gifts a block (parent-start, gift), a
// grown up adds minutes to a running timer (time/extend), or a grown up says
// yes to an ask the child's stars cannot cover (time/start, approved ask).
// Each used to cost nothing: the gift was "settled" by the next single job
// whatever its size, the extension did not exist, and the shortfall was the
// grown up's treat. So a timer could run for thirty minutes and the balance
// never moved, which is what Justin saw on Teo's Smart TV on 3 December.
//
// It is still never a punishment and never a refusal. Nothing here stops a
// block starting. It only makes the paper honest: the debt is a number the
// child can see going down each time a job is agreed.
//
// The pure parts are here so the arithmetic is tested without a database
// (scripts/check-owed-stars.mjs); the two helpers at the foot do the reads
// and writes and fail soft on a database still short of migration 429.

export type DebtRow = { id: string; stars_owed: number | null; stars_paid?: number | null }

/** The note on the star_spends row a repayment writes. The bank reads it. */
export const DEBT_REPAID_NOTE = 'Owed stars paid back'
export function isDebtRepayNote(note: unknown): boolean {
  return typeof note === 'string' && note.startsWith(DEBT_REPAID_NOTE)
}

/** What is still owed across a child's open debts. */
export function starsStillOwed(debts: DebtRow[]): number {
  return debts.reduce((n, d) => n + Math.max(0, (Number(d.stars_owed) || 0) - (Number(d.stars_paid) || 0)), 0)
}

export type RepayPlan = { payments: { id: string; pay: number; paidTotal: number; settled: boolean }[]; paid: number; stillOwed: number }

/**
 * Pay `stars` towards the debts, oldest first. A job worth two stars against
 * a debt of one pays one and keeps one. Debts must arrive oldest first.
 */
export function planRepay(debts: DebtRow[], stars: number): RepayPlan {
  let left = Math.max(0, Math.floor(stars))
  const payments: RepayPlan['payments'] = []
  let stillOwed = 0
  for (const d of debts) {
    const owed = Math.max(0, Number(d.stars_owed) || 0)
    const already = Math.max(0, Number(d.stars_paid) || 0)
    const open = Math.max(0, owed - already)
    const pay = Math.min(open, left)
    left -= pay
    stillOwed += open - pay
    // A debt of nothing (an old row with no amount) is simply closed.
    if (pay > 0 || open === 0) payments.push({ id: d.id, pay, paidTotal: already + pay, settled: open - pay === 0 })
  }
  return { payments, paid: payments.reduce((n, p) => n + p.pay, 0), stillOwed }
}

/**
 * A block that stops early only owes the unpaid minutes it actually used.
 * Paid minutes are used first: a child who hands the tablet back before the
 * extension began owes nothing for it.
 */
export function debtAfterStop(plannedMinutes: number, debtMinutes: number, usedMinutes: number, rate: number): { paidPlanned: number; paidUsed: number; debtUsedMinutes: number; starsOwed: number } {
  const planned = Math.max(0, Math.round(plannedMinutes))
  const debt = Math.max(0, Math.min(planned, Math.round(debtMinutes)))
  const used = Math.max(0, Math.min(planned, Math.round(usedMinutes)))
  const paidPlanned = planned - debt
  const paidUsed = Math.min(used, paidPlanned)
  const debtUsedMinutes = used - paidUsed
  return { paidPlanned, paidUsed, debtUsedMinutes, starsOwed: debtUsedMinutes > 0 ? minutesToStars(debtUsedMinutes, rate) : 0 }
}

type Db = Pick<import('@supabase/supabase-js').SupabaseClient, 'from'>

/** Record stars owed for minutes nothing paid for. Best effort: a block is never held up by its paperwork. */
export async function recordDebt(supabase: Db, d: { userId: string; childId: string; minutes: number; rate: number; note: string; sessionId?: string | null }): Promise<number> {
  const stars = minutesToStars(d.minutes, d.rate)
  if (stars <= 0) return 0
  const base: Record<string, unknown> = { user_id: d.userId, child_id: d.childId, minutes: d.minutes, stars_owed: stars, note: d.note }
  try {
    const { error } = await supabase.from('gift_debts').insert(d.sessionId ? { ...base, session_id: d.sessionId } : base)
    // Before 429 there is no session_id: the debt still stands, it just cannot be trimmed by an early stop.
    if (error && d.sessionId) await supabase.from('gift_debts').insert(base)
  } catch { /* the block runs either way */ }
  return stars
}

/**
 * An approved job pays its stars towards what the child owes. Each payment
 * is also a star_spends row with no minutes in it: no minutes, because the
 * screen time was already counted when the block ran, and a spend, because
 * that is what takes the stars off this week's balance (lib/quests/bank.ts
 * counts these by their note).
 *
 * Before migration 429 there is no stars_paid, so it falls back to the old
 * rule (the next job closes the oldest debt) rather than leave debts open
 * for ever.
 */
export async function payOwedStars(supabase: Db, userId: string, childId: string, starsEarned: number): Promise<{ paid: number; stillOwed: number }> {
  try {
    const { data, error } = await supabase
      .from('gift_debts').select('id, stars_owed, stars_paid')
      .eq('user_id', userId).eq('child_id', childId).eq('settled', false)
      .order('created_at', { ascending: true }).limit(20)
    if (error) {
      const { data: old } = await supabase
        .from('gift_debts').select('id')
        .eq('user_id', userId).eq('child_id', childId).eq('settled', false)
        .order('created_at', { ascending: true }).limit(1).maybeSingle()
      if (old?.id) await supabase.from('gift_debts').update({ settled: true }).eq('id', old.id)
      return { paid: 0, stillOwed: 0 }
    }
    const debts = (data ?? []) as DebtRow[]
    if (debts.length === 0) return { paid: 0, stillOwed: 0 }
    const plan = planRepay(debts, starsEarned)
    for (const p of plan.payments) {
      await supabase.from('gift_debts').update({ stars_paid: p.paidTotal, settled: p.settled }).eq('id', p.id)
    }
    if (plan.paid > 0) {
      await supabase.from('star_spends').insert({ user_id: userId, child_id: childId, stars: plan.paid, minutes: 0, note: `${DEBT_REPAID_NOTE}: ${plan.paid}` })
    }
    return { paid: plan.paid, stillOwed: plan.stillOwed }
  } catch { return { paid: 0, stillOwed: 0 } }
}
