import type { SupabaseClient } from '@supabase/supabase-js'
import { londonToday } from '@/lib/pathway/today'

/**
 * A check in counts as the day (22 December 2026).
 *
 * No day had been written since 28 September and every weekly board called it
 * a failed save. The save worked. The day only counted when the rotation's
 * lead rung was done, and the rotation only moves on when a day counts, so a
 * parent who checked in on a lesson day, or before setup was finished, was
 * never recorded and met the same lesson day again tomorrow, for ever. The
 * account with the most use checked in on eight days in a row like that.
 *
 * So the check in writes the day itself, on the server, from the tap that
 * saved it. The lesson and the rest stay on the road as the next thing to do.
 *
 * An earlier completion's time is never moved. Never throws: the score is
 * already saved, and a lost day must not turn a good tap into an error. It is
 * logged, because this hid for three months by being quiet.
 */
export async function recordCheckInDay(
  supabase: SupabaseClient,
  userId: string,
  childId: string | null,
  today: string = londonToday(),
): Promise<boolean> {
  try {
    const at = new Date().toISOString()
    const { error: insertError } = await supabase.from('daily_sessions').upsert(
      { user_id: userId, child_id: childId, session_date: today, completed_at: at, focus: 'connect' },
      { onConflict: 'user_id,child_id,session_date', ignoreDuplicates: true },
    )
    // A row opened earlier today and not finished: finish it, touch no other.
    const open = supabase.from('daily_sessions').update({ completed_at: at })
      .eq('user_id', userId).eq('session_date', today).is('completed_at', null)
    const { error: updateError } = await (childId ? open.eq('child_id', childId) : open.is('child_id', null))
    if (insertError || updateError) {
      console.error('[check-in] the day was not saved', { insert: insertError?.code ?? null, update: updateError?.code ?? null })
      return false
    }
    return true
  } catch (err) {
    console.error('[check-in] the day was not saved', err instanceof Error ? err.message : 'unknown')
    return false
  }
}
