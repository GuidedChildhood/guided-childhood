import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isStageId, phonePlanFor, phonePlanFilename } from '@/lib/phone-plan/content'
import { renderPhonePlan } from '@/lib/phone-plan/document'
import { countPhonePlanClaim } from '@/lib/phone-plan/claim'

// The family phone plan, straight to the parent's device (2 January 2027). No
// email asked: the stage check promises "no sign up", and the plan is theirs
// either way. POST, not GET, so a child's name never sits in a URL, a server
// log or a browser history. Counted as a claim with no lead.

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'bad request' }, { status: 400 }) }
  const stageId = Number(body.stageId)
  if (!isStageId(stageId)) return NextResponse.json({ error: 'unknown stage' }, { status: 400 })

  const pdf = await renderPhonePlan(phonePlanFor(stageId, body.name))

  try { await countPhonePlanClaim(req, createAdminClient(), body, { id: null, isNew: false }) } catch { /* the count never blocks the plan */ }

  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${phonePlanFilename(stageId)}"`,
      'Cache-Control': 'no-store',
    },
  })
}
