import { chartWeekStart } from '@/lib/quests/star-week'

// The weekly paper rhythm, said by DiGi (Justin, 30 November 2026: "it's a
// weekly print out, somehow giving it to them, maybe via DiGi each week,
// saying upload photo Sunday and print next week's, which has the previous
// update").
//
// Every Sunday evening each family with an After school list gets ONE card in
// DiGi's queue (Home and Notifications): snap this week's fridge chart so the
// stars count, then print next week's, which opens with how this week went.
// A card, not a push: the same Sunday job already sends the one weekly push,
// and the house rule is one a week. Keyed by the week, so a re-run never adds a
// second card, and last week's unanswered card is cleared rather than stacked.

type Admin = Pick<import('@supabase/supabase-js').SupabaseClient, 'from'>

export const FRIDGE_CARD_PREFIX = 'fridge-chart:'

export async function queueFridgeChartCards(admin: Admin, now: Date = new Date()): Promise<number> {
  // On a Sunday this is tomorrow's Monday: the week the new sheet is for.
  const nextWeek = chartWeekStart(now)
  const source = `${FRIDGE_CARD_PREFIX}${nextWeek}`

  const { data: rows } = await admin
    .from('family_quests').select('user_id')
    .eq('active', true)
    .or('band.eq.after_school,blocks_screens.eq.true')
    .limit(10000)
  const userIds = [...new Set((rows ?? []).map(r => r.user_id as string))]
  if (userIds.length === 0) return 0

  const { data: existing } = await admin
    .from('digi_prompts').select('user_id').eq('source', source).in('user_id', userIds)
  const already = new Set((existing ?? []).map(r => r.user_id as string))

  // Last Sunday's card, if it was never opened, goes rather than piling up.
  await admin.from('digi_prompts').update({ status: 'dismissed' })
    .like('source', `${FRIDGE_CARD_PREFIX}%`).neq('source', source).in('status', ['pending', 'seen'])

  const fresh = userIds.filter(id => !already.has(id))
  if (fresh.length === 0) return 0
  const { error } = await admin.from('digi_prompts').insert(fresh.map(user_id => ({
    user_id,
    kind: 'reminder',
    source,
    title: 'Snap the fridge chart, then print next week’s',
    body: 'One photo of this week’s chart and the stars update in the app. Next week’s sheet then prints with how this week went.',
    href: '/dashboard/quests/after-school#photo',
    cta: 'Snap and print',
  })))
  return error ? 0 : fresh.length
}
