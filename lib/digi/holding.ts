import { FRIDGE_CARD_PREFIX } from '@/lib/quests/fridge-sunday'

// Which waiting card keeps DiGi quiet.
//
// DiGi never stacks a new card on one the parent has not dealt with yet. That
// rule had no end, so a card nobody opened silenced it for good. On 22 December
// 2026, 36 of 38 families had one waiting, mostly research from three weeks
// before, and the morning look had stepped in once, ever.
//
// So a card holds DiGi for seven days (Justin, 22 December 2026: "yes build the
// 7 day fix"). It stays on Home after that, it just stops being a reason to say
// nothing. How OFTEN DiGi may speak is untouched: that is stepInAllowed.
//
// The Sunday fridge chart never holds. It is replaced every week, so it is
// never seven days old, and an unopened one would silence DiGi for ever.

export const CARD_HOLDS_DAYS = 7

/** The oldest a card can be and still hold DiGi, as an ISO time for a query. */
export function holdsSince(now: Date = new Date()): string {
  return new Date(now.getTime() - CARD_HOLDS_DAYS * 86_400_000).toISOString()
}

export function cardHolds(card: { created_at: string; source?: string | null }, now: Date = new Date()): boolean {
  if (card.source?.startsWith(FRIDGE_CARD_PREFIX)) return false
  return new Date(card.created_at).getTime() >= new Date(holdsSince(now)).getTime()
}
