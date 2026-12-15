import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { forgetCasebook } from '@/lib/digi/casebook'
import { embedText, embeddingsConfigured } from '@/lib/digi/embeddings'
import { checkCaseText } from '@/lib/digi/casebook-rank'

// Founder only. The Casebook queue (DiGi plan week 3, Day 13; migration 434).
//
// GET lists cases by status (draft by default). POST decides one:
//   approve  a draft goes live for DiGi (when DIGI_CASEBOOK is on), with any
//            edits Justin made to the reply or the why, checked first
//   decline  a draft is kept as the record and never read
//   retire   an approved case comes out of DiGi, the record stays
//   reopen   a declined or retired case goes back to draft
//
// The founder check is the knowledge bank's (app/api/admin/knowledge-bank),
// so this is the same human gate: nothing a model or a draft says reaches a
// parent until Justin has read it here. The plan named the signed link
// pattern; a signed in page needs no email to carry a link, and a forwarded
// link can decide nothing.

export const dynamic = 'force-dynamic'

const FOUNDER_EMAIL = (process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com').toLowerCase()
const STATUSES = ['draft', 'approved', 'declined', 'retired'] as const
type Status = typeof STATUSES[number]

async function requireFounder() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || (user.email ?? '').toLowerCase() !== FOUNDER_EMAIL) return null
  return user
}

export async function GET(req: NextRequest) {
  if (!(await requireFounder())) return NextResponse.json({ error: 'Not authorised' }, { status: 403 })
  const asked = req.nextUrl.searchParams.get('status') ?? 'draft'
  const status: Status = (STATUSES as readonly string[]).includes(asked) ? asked as Status : 'draft'
  const admin = createAdminClient()
  const [{ data, error }, counts] = await Promise.all([
    admin.from('digi_casebook')
      .select('id, slug, from_ref, age_band, situation, reply, why, evidence, sources, tags, status, decided_at')
      .eq('status', status)
      .order('slug', { ascending: true })
      .limit(200),
    Promise.all(STATUSES.map(s => admin.from('digi_casebook').select('id', { count: 'exact', head: true }).eq('status', s)
      .then(r => [s, r.count ?? 0] as const))),
  ])
  if (error) return NextResponse.json({ error: 'The Casebook is not there yet. Run migration 434.' }, { status: 502 })
  return NextResponse.json({ cases: data ?? [], counts: Object.fromEntries(counts), status })
}

export async function POST(req: NextRequest) {
  if (!(await requireFounder())) return NextResponse.json({ error: 'Not authorised' }, { status: 403 })
  const body = await req.json().catch(() => ({})) as { id?: string; action?: string; reply?: string; why?: string }
  const { id, action } = body
  if (!id || !['approve', 'decline', 'retire', 'reopen'].includes(action ?? '')) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
  const admin = createAdminClient()
  const { data: row } = await admin.from('digi_casebook')
    .select('id, situation, reply, why, tags, status').eq('id', id).maybeSingle()
  if (!row) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // Only the moves that make sense from where it stands.
  const next: Status | null =
    action === 'approve' && row.status === 'draft' ? 'approved'
    : action === 'decline' && row.status === 'draft' ? 'declined'
    : action === 'retire' && row.status === 'approved' ? 'retired'
    : action === 'reopen' && (row.status === 'declined' || row.status === 'retired') ? 'draft'
    : null
  if (!next) return NextResponse.json({ error: 'Already decided' }, { status: 409 })

  const patch: Record<string, unknown> = {
    status: next,
    decided_at: next === 'draft' ? null : new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  if (next === 'approved') {
    // Justin's edits, held to the same rules the drafts are tested against.
    const reply = typeof body.reply === 'string' && body.reply.trim() ? body.reply.trim() : String(row.reply)
    const why = typeof body.why === 'string' && body.why.trim() ? body.why.trim() : String(row.why)
    const problem = checkCaseText(reply) ?? checkCaseText(why)
    if (problem) return NextResponse.json({ error: problem }, { status: 422 })
    patch.reply = reply
    patch.why = why
    // The meaning search, when the embedding service is set up. Best effort:
    // without it the case is still found by its words.
    if (embeddingsConfigured()) {
      const vector = await embedText(`${row.situation}\n${(row.tags as string[] | null ?? []).join(', ')}`, 'document').catch(() => null)
      if (vector) patch.embedding = vector
    }
  }

  const { error } = await admin.from('digi_casebook').update(patch).eq('id', id).eq('status', row.status)
  if (error) return NextResponse.json({ error: 'That did not save. Please try again.' }, { status: 502 })
  forgetCasebook()
  return NextResponse.json({ ok: true, status: next })
}
