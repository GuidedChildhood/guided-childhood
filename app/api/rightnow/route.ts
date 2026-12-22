import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { raiseConcern } from '@/lib/concerns/raise'
import { ageNote, firstOpenable, isMomentTile, picksFor, type MomentTile } from '@/lib/scripts/moment-picks'

// The Right Now rescue: a parent taps the situation mid meltdown and this
// route returns the script chosen for it at their child's stage, in one round
// trip and with no model. It also logs the moment to the concerns ledger
// (source 'rightnow') so tomorrow's check in can ask how it went.
//
// Scripts stay in the database (non negotiable 6). Which script answers which
// tile is a hand picked list (lib/scripts/moment-picks.ts). RLS decides which
// of those this account can open, and when it is none of them we say so
// ({ none: true }) rather than serve words about something else.

const LABELS: Record<MomentTile, string> = {
  'wont-get-up': 'Will not get up, late night before',
  'morning-tv': 'Morning TV, will not get ready',
  'tv-off': 'TV or screen turned off',
  'phone-handover': 'Phone handover fight',
  'bedtime': 'Bedtime battle',
  'sibling-fight': 'Sibling fight over device',
  'homework': 'Homework refusal',
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  const { situation, child_id } = await request.json() as { situation: string; child_id?: string }
  if (!isMomentTile(situation)) return NextResponse.json({ error: 'Unknown situation' }, { status: 400 })

  // Every child, so the rescue and the concern land on the child the moment
  // is about (off the wire, validated) rather than always the primary one.
  const { data: kids } = await supabase.from('children').select('id, stage_id, is_primary').eq('parent_id', user.id)
  const child = (typeof child_id === 'string' && (kids ?? []).find(k => k.id === child_id))
    || (kids ?? []).find(k => k.is_primary)
    || (kids ?? [])[0]
    || null

  const picks = picksFor(situation, child?.stage_id)
  const { data: rows, error } = await supabase
    .from('scripts')
    .select('id, stage_id, title, say_this, not_this, if_they_push_back, sort_order')
    .in('sort_order', picks)

  // Concerns ledger: best effort, never blocks the rescue. Logged even when we
  // have no words, because the moment still happened.
  try {
    // Since migration 194 the key is (user_id, child_id, slug), so a lookup
    // filtered on slug alone can match a SIBLING's row and copy their count
    // and status onto this child. raiseConcern reads by the whole key.
    await raiseConcern(supabase, user.id, child?.id ?? null, {
      slug: `rightnow-${situation}`,
      label: LABELS[situation],
      source: 'rightnow',
      linkedType: 'rightnow',
    })
  } catch { /* the ledger never blocks the rescue */ }

  // A failed read is not "we have no words": the sheet shows its own message.
  if (error) return NextResponse.json({ error: 'Could not load the words' }, { status: 502 })
  const best = firstOpenable(picks, rows ?? [])
  if (!best) return NextResponse.json({ none: true })

  return NextResponse.json({
    id: best.id,
    stage_id: best.stage_id,
    title: best.title,
    say_this: best.say_this,
    not_this: best.not_this,
    push_back: best.if_they_push_back || null,
    age_note: ageNote(child?.stage_id, best.stage_id),
    sort_order: best.sort_order,
  })
}
