import { hasOpenAccess } from '@/lib/access'
import { COMEBACK_DAYS } from '@/lib/comeback'
import { comebackDb } from '@/lib/comeback-db'
import { FOUNDING_TEST_DAYS } from '@/lib/founding-test'

/**
 * How many free days this family was promised: the longest a card may wait.
 *
 * Read by the plan choice and by checkout, so the days on the screen and the day
 * the card is charged come from one place. A lookup that fails, or a missing
 * service key, gives the usual days: it must never stop a payment.
 */
export async function promisedFreeDays(userId: string, profile: { open_access_until?: string | null } | null | undefined, usualDays: number): Promise<number> {
  if (hasOpenAccess(profile)) return FOUNDING_TEST_DAYS
  try {
    return (await comebackDb().used(userId)) ? COMEBACK_DAYS : usualDays
  } catch {
    return usualDays
  }
}
