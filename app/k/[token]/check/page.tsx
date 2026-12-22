import { notFound } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/admin'
import KidScreenChrome from '@/components/kid/KidScreenChrome'
import KidAskBeforeTap, { type TapAnswer } from '@/components/kid/KidAskBeforeTap'
import { getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { characterForStage } from '@/lib/content/stage-characters'
import { resolveTheme } from '@/lib/kid/theme'
import { isSituationKey, stepsWithRule, helpLinesFor } from '@/lib/kid/ask-before-tap'
import { showStateOf } from '@/lib/kid/show-grown-up'
import { showReady, standingPromise, latestShow, parentNameOf } from '@/lib/kid/show-grown-up-server'
import { askBoxFlagOn, askBoxEnabled } from '@/lib/kid/ask-box'

// Ask before you tap (DiGi feature F, approved by Justin 30 November 2026).
//
// The child's own helper for a worry in the moment: is this a scam, someone
// wants a photo, a stranger messaged me. Their stage's Planet Friend asks
// which one, gives the reviewed answer for their age band, and offers one big
// Tell my grown up button. Fixed answers from the database, no chat, no free
// text: the reasons are in lib/kid/ask-before-tap.ts.
//
// Reading this page stores nothing. Only the Tell my grown up tap writes a row,
// and that row is the situation key and the time.
//
// Same trust model as the rest of the child app: the link token is the auth.

export const dynamic = 'force-dynamic'

export default async function KidAskBeforeTapPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  if (!/^[0-9a-f]{18}$/.test(token)) notFound()

  const supabase = createAdminClient()
  const { data: link } = await supabase
    .from('kid_links').select('user_id, child_id').eq('token', token).maybeSingle()
  if (!link) notFound()

  const { data: child } = await supabase
    .from('children').select('name, age_band, accent').eq('id', link.child_id).maybeSingle()

  const stage = getStageFromAgeBand((child?.age_band as AgeBand | null) ?? '8-10')
  const stageSlug = stage.name.toLowerCase()
  const friend = characterForStage(stage.id)
  const theme = resolveTheme(child?.accent as string | null)
  const childName = child?.name && child.name !== 'Your child' ? (child.name as string) : ''

  // Fails soft to an empty list, which the screen turns into Telling a grown
  // up and Childline rather than a blank page.
  const { data: rows } = await supabase
    .from('ask_before_tap_answers')
    .select('situation_key, label, emoji, headline, steps, tell_hint, sort_order')
    .eq('stage_id', stageSlug)
    .eq('active', true)
    .order('sort_order', { ascending: true })

  // Tell me what is happening (DiGi feature G): the config flag AND the
  // parent's toggle for this child. Read on its own so a database without
  // migration 414 errors here, quietly, and the box stays off.
  let askBox = false
  if (askBoxFlagOn()) {
    const { data: gate, error: gateErr } = await supabase
      .from('children').select('ask_box_on').eq('id', link.child_id).maybeSingle()
    askBox = !gateErr && askBoxEnabled(true, gate?.ask_box_on)
  }

  // "I need to show you something" (migration 442): the parent's promise if one
  // stands, and whether the last one they sent has been opened.
  const [ready, promise, sentShow, parentName] = await Promise.all([
    showReady(supabase),
    standingPromise(supabase, link.child_id as string),
    latestShow(supabase, link.child_id as string),
    parentNameOf(supabase, link.user_id as string).catch(() => null),
  ])
  const showState = showStateOf(sentShow, new Date())

  const answers: TapAnswer[] = (rows ?? [])
    .filter(r => isSituationKey(r.situation_key))
    .map(r => {
      const key = r.situation_key as TapAnswer['key']
      return {
        key,
        label: r.label as string,
        emoji: r.emoji as string,
        headline: r.headline as string,
        steps: stepsWithRule({ situation_key: key, headline: r.headline as string, steps: r.steps as string[] }),
        tellHint: r.tell_hint as string,
        help: helpLinesFor(key, stageSlug),
      }
    })

  return (
    <KidScreenChrome token={token} current="today">
      <KidAskBeforeTap
        token={token}
        childName={childName}
        friend={friend ? { name: friend.name, img: friend.cutout } : { name: 'DiGi', img: '/digi-squad/DiGi-star-3d.png' }}
        answers={answers}
        askBox={askBox}
        show={ready ? { stage: stageSlug, parentName, promise, state: showState, sentAt: sentShow?.created_at ?? null } : null}
        initialShow={showState === 'saved' || showState === 'unopened'}
        theme={{ bg: theme.bg, ink: theme.ink, inkSoft: theme.inkSoft, inkMuted: theme.inkMuted, panel: theme.panel, panelBorder: theme.panelBorder, shadow: theme.shadow }}
      />
    </KidScreenChrome>
  )
}
