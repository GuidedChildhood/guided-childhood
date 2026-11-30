import { NextResponse, type NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createAdminClient } from '@/lib/supabase/admin'
import { DIGI_MODEL, supportsEffort } from '@/lib/config/digi'
import { firstText } from '@/lib/digi/text'
import { handleAskBox, type AskBoxDb, type ClassifyCall } from '@/lib/kid/ask-box'

// Tell me what is happening (DiGi feature G). The child's typed worry comes in,
// one of F's six situation keys or "none" goes out. All the rules, and why the
// words are never kept, are in lib/kid/ask-box.ts.
//
// THIS FILE MUST NEVER LOG. No console call, no error reporter, no analytics:
// the request body is a child's own words. Every failure answers "none", which
// the screen turns into the six tiles.
//
// The model is DIGI_MODEL (a config value, default claude-fable-5-1), at low
// effort since it is choosing one word, with room for the thinking it does
// before that word.

export const dynamic = 'force-dynamic'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY ?? 'build-placeholder',
  timeout: 10_000,
  maxRetries: 0,
})

const classify: ClassifyCall = async (system, user) => {
  const params = {
    model: DIGI_MODEL,
    max_tokens: 1024,
    system,
    messages: [{ role: 'user' as const, content: user }],
    ...(supportsEffort(DIGI_MODEL) ? { output_config: { effort: 'low' } } : {}),
  }
  const msg = await anthropic.messages.create(params as Anthropic.MessageCreateParamsNonStreaming)
  return firstText(msg)
}

export async function POST(request: NextRequest) {
  // Any failure answers none, quietly: no throw, so nothing reaches the
  // platform's error log with the request around it.
  try {
    return await answer(await request.json().catch(() => null))
  } catch {
    return NextResponse.json({ key: 'none' }, { headers: { 'Cache-Control': 'no-store' } })
  }
}

async function answer(body: unknown) {
  const admin = createAdminClient()
  const db: AskBoxDb = {
    async linkFor(token) {
      const { data } = await admin.from('kid_links').select('user_id, child_id').eq('token', token).maybeSingle()
      return data ? { user_id: data.user_id as string, child_id: data.child_id as string } : null
    },
    async childAskBoxOn(childId) {
      // Before migration 414 the column is missing, the read errors, and the
      // box stays off.
      const { data, error } = await admin.from('children').select('ask_box_on').eq('id', childId).maybeSingle()
      return !error && data?.ask_box_on === true
    },
  }
  const out = await handleAskBox(db, classify, body)
  if (!out.ok) return NextResponse.json({ error: out.error, key: 'none' }, { status: out.status })
  return NextResponse.json({ key: out.key }, { headers: { 'Cache-Control': 'no-store' } })
}
