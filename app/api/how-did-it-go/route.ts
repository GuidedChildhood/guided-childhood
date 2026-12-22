import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { howLinkValid } from '@/lib/asks/how-did-it-go'
import { verdictFor, statusAfter } from '@/lib/concerns/verdict'
import { markFirstCheckIn } from '@/lib/checkin/first'
import { recordCheckInDay } from '@/lib/daily/record-day'

// One score from the day one email, no sign in: the signed link is the
// identity (lib/asks/how-did-it-go.ts), as it is on /tell-us. Saved by POST
// from the page, never by opening the link, because mail scanners open every
// link in an email and would otherwise score a family's evening for them.
//
// source 'email' marks the row. One row per link per day: changing the face
// on the page changes that row rather than adding a second reading.

export async function POST(req: Request) {
  const body = await req.json().catch(() => null) as Record<string, unknown> | null
  const band = Number(body?.band)
  if (!howLinkValid(body)) return NextResponse.json({ error: 'This link has expired.' }, { status: 401 })
  if (!Number.isInteger(band) || band < 1 || band > 5) return NextResponse.json({ error: 'Tap one of the five faces.' }, { status: 400 })
  const score = band * 2

  const admin = createAdminClient()
  const { data: concern } = await admin.from('concerns').select('id, status, child_id')
    .eq('id', body.c).eq('user_id', body.u).maybeSingle()
  if (!concern) return NextResponse.json({ error: 'This link has expired.' }, { status: 401 })

  const { data: rows, error: readError } = await admin.from('concern_events').select('id, score, source, created_at')
    .eq('concern_id', body.c).eq('user_id', body.u).not('score', 'is', null).order('created_at', { ascending: false }).limit(20)
  if (readError) return NextResponse.json({ error: 'That did not save. Tap a face to try again.' }, { status: 500 })
  const since = `${body.d}T00:00:00Z`
  const mine = (rows ?? []).find(r => r.source === 'email' && String(r.created_at) >= since)
  const before = (rows ?? []).find(r => r.id !== mine?.id && (!mine || String(r.created_at) < String(mine.created_at)))
  const verdict = verdictFor(score, before?.score as number | null | undefined)
  // Changing an answer must not count as a second good day.
  const status = mine && verdict === 'better' ? 'improving' : statusAfter(verdict, concern.status as string | null)

  const row = { score, answer: verdict, event: status === 'resolved' ? 'resolved' : 'checked' }
  const saved = mine
    ? await admin.from('concern_events').update(row).eq('id', mine.id).eq('user_id', body.u)
    : await admin.from('concern_events').insert({ ...row, concern_id: body.c, user_id: body.u, source: 'email' })
  if (saved.error) return NextResponse.json({ error: 'That did not save. Tap a face to try again.' }, { status: 500 })

  await admin.from('concerns').update({ status, last_checked_at: new Date().toISOString() }).eq('id', body.c).eq('user_id', body.u)
  await markFirstCheckIn(admin, body.u)
  await recordCheckInDay(admin, body.u, (concern.child_id as string | null) ?? null)

  return NextResponse.json({ ok: true, from: typeof before?.score === 'number' ? Math.ceil(before.score / 2) : null, band })
}
