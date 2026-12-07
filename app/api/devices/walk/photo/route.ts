import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { DIGI_MODEL, DIGI_MODEL_FALLBACKS } from '@/lib/config/digi'
import { firstText } from '@/lib/digi/text'
import { platformByKey, stepsFor, asBand, asVariant } from '@/lib/setup-with-me/walk'
import { answerWalk } from '@/lib/setup-with-me/answer'
import { photoCheckSystem, parsePhotoCheck, CANNOT_TELL_NOTE } from '@/lib/setup-with-me/photo-check'

// SET IT UP WITH ME, checked by photo (migration 430).
//
// POST { platform, device?, child?, variant?, step, image, media_type }
//
// The parent sends a screenshot of the setting they have just changed. DiGi
// reads it against that ONE step and answers right, not_quite or cannot_tell
// (lib/setup-with-me/photo-check.ts). A "right" ticks the step through the
// same code a tap does (lib/setup-with-me/answer.ts) and marks it checked.
// Anything else changes nothing: the step stays as it was, and the parent can
// still tick it by their own word.
//
// PRIVACY. A screenshot of a child's phone can show names, messages and
// notifications. The picture goes to the model for one read and nowhere else:
// it is not written to storage, not put in a table, and never logged. There
// is no console call in this file on purpose, and the error paths return a
// word, never the body. Only the step id and the three way answer are kept.
//
// The model comes from DIGI_MODEL (lib/config/digi.ts), with the same fallback
// ladder the rest of DiGi uses, never a name written here.

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY ?? 'build-placeholder' })

// A screenshot resized in the browser is well under this.
const MAX_BASE64 = 7_000_000
const TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const
type ImageType = typeof TYPES[number]

async function readPicture(params: Omit<Anthropic.MessageCreateParamsNonStreaming, 'model'>): Promise<Anthropic.Message> {
  const models = [DIGI_MODEL, ...DIGI_MODEL_FALLBACKS.filter(m => m !== DIGI_MODEL)]
  let lastError: unknown
  for (const model of models) {
    try {
      return await anthropic.messages.create({ ...params, model })
    } catch (err) {
      const isModelError = err instanceof Anthropic.APIError && (err.status === 404 || err.status === 400)
      if (!isModelError) throw err
      lastError = err
    }
  }
  throw lastError
}

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const body = await req.json().catch(() => null) as Record<string, unknown> | null
  const platform = platformByKey(typeof body?.platform === 'string' ? body.platform : null)
  if (!body || !platform) return NextResponse.json({ error: 'unknown platform' }, { status: 400 })
  const image = typeof body.image === 'string' ? body.image.replace(/^data:[^,]+,/, '') : ''
  const mediaType = (TYPES as readonly string[]).includes(String(body.media_type)) ? body.media_type as ImageType : 'image/jpeg'
  if (!image) return NextResponse.json({ error: 'bad request' }, { status: 400 })
  if (image.length > MAX_BASE64) return NextResponse.json({ error: 'too big' }, { status: 413 })

  // The child's band decides which steps this walk has and what each asks
  // for, exactly as the walk route works it out. Ownership checked, not trusted.
  let ageBand: string | null = null
  if (typeof body.child === 'string' && body.child) {
    const { data } = await supabase.from('children').select('age_band')
      .eq('id', body.child).eq('parent_id', user.id).maybeSingle()
    ageBand = (data?.age_band as string | null) ?? null
  }
  const band = asBand(ageBand)
  const variant = asVariant(platform, typeof body.variant === 'string' ? body.variant : null)
  if (platform.variants && !variant) return NextResponse.json({ error: 'choose a provider' }, { status: 400 })
  // Only one of this platform's verified steps can be checked, so a picture
  // can never tick a setting the walk did not show.
  const step = stepsFor(platform, band, variant).find(s => s.id === body.step)
  if (!step) return NextResponse.json({ error: 'unknown step' }, { status: 400 })

  let raw = ''
  try {
    const res = await readPicture({
      max_tokens: 300,
      system: photoCheckSystem(platform, step, band),
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
          { type: 'text', text: 'Is this setting set as the step asks?' },
        ],
      }],
    })
    // A refusal or a cut off reply is not an answer: it falls to cannot tell.
    raw = res.stop_reason === 'end_turn' ? firstText(res) : ''
  } catch {
    return NextResponse.json({ error: 'could not read' }, { status: 502 })
  }

  const check = parsePhotoCheck(raw)
  if (check.verdict !== 'right') {
    return NextResponse.json({ verdict: check.verdict, note: check.note || CANNOT_TELL_NOTE })
  }

  const answer = await answerWalk(supabase, user.id, { ...body, image: undefined, action: 'done', step: step.id }, { checkedByPhoto: true })
  if (answer.status !== 200) {
    // It read as right and could not be saved. Say so rather than tick nothing silently.
    return NextResponse.json({ verdict: 'right', note: check.note, saved: false, error: answer.json.error }, { status: 200 })
  }
  return NextResponse.json({ verdict: 'right', note: check.note, saved: true, ...answer.json })
}
