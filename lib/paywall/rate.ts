/**
 * What each plan costs, in the words a parent reads. Any plan can now sit inside
 * free days, so nothing may assume "not monthly" means the founder rate.
 */
export function rateWords(tier: string | null | undefined): string {
  if (tier === 'annual') return '£99 a year'
  if (tier === 'standard') return '£12.99 a month'
  return '£7.99 a month'
}

/** Is this the founder rate, the only one held for life? */
export function isFounderRate(tier: string | null | undefined): boolean {
  return tier !== 'annual' && tier !== 'standard'
}
