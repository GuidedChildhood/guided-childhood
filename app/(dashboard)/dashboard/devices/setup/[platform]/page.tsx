import { notFound, redirect } from 'next/navigation'
import { getChildren } from '@/lib/children/server'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import BackTo from '@/components/nav/BackTo'
import { appBySlug } from '@/lib/app-safety/apps'
import {
  platformByKey, stepsFor, agreementLine, asBand, recheckDue, longDate, type AgreementTerms,
} from '@/lib/setup-with-me/walk'
import SetupWalk, { type WalkStepView } from '@/components/devices/SetupWalk'

// SET IT UP WITH ME (DiGi feature D, 30 November 2026).
//
// One walk, for one screen or account, for one child. The steps, the agreement
// lines and the age choice are worked out here on the server and handed down
// as plain data, so the browser never loads the app safety guide behind them.
//
// The real screen for the marketing brief, with made up data, is
// /dev/setup-walk (content/marketing-briefs/digi-safety/set-it-up-with-me.md).

export default async function SetupWalkPage({
  params, searchParams,
}: {
  params: Promise<{ platform: string }>
  searchParams: Promise<{ device?: string; child?: string; recheck?: string; from?: string }>
}) {
  const { platform: key } = await params
  const { device: deviceParam, child: childParam, recheck, from } = await searchParams
  const platform = platformByKey(key)
  if (!platform) notFound()

  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  const { child } = await getChildren<{ id: string; name: string | null; age_band: string | null; is_primary: boolean | null }>(
    supabase, user.id, childParam, 'name, age_band')
  const band = asBand(child?.age_band)

  const [deviceRes, agreementRes, walkRes] = await Promise.all([
    deviceParam
      ? supabase.from('family_devices').select('id, label').eq('id', deviceParam).eq('user_id', user.id).maybeSingle()
      : Promise.resolve({ data: null }),
    // The child's own agreement first (migration 215), the household's if not.
    supabase.from('family_agreements')
      .select('child_id, bedroom_rule_time, bedroom_rule_location, social_media_terms, extra_agreements')
      .eq('user_id', user.id),
    (() => {
      let q = supabase.from('device_setup_walks').select('*')
        .eq('user_id', user.id).eq('platform_key', platform.key)
      q = deviceParam ? q.eq('family_device_id', deviceParam) : q.is('family_device_id', null)
      q = child ? q.eq('child_id', child.id) : q.is('child_id', null)
      // Before migration 413 this errors, and the walk simply starts fresh.
      return q.maybeSingle()
    })(),
  ])

  const device = (deviceRes.data as { id: string; label: string } | null) ?? null
  const agreements = (agreementRes.data ?? []) as (AgreementTerms & { child_id: string | null })[]
  const terms = agreements.find(a => child && a.child_id === child.id) ?? agreements.find(a => !a.child_id) ?? null
  const walk = (walkRes.error ? null : walkRes.data) as { steps_done: string[]; steps_skipped: string[]; steps_checked?: string[] | null; finished_at: string | null; variant: string | null } | null

  const view = (variant: string | null): WalkStepView[] => stepsFor(platform, band, variant).map(s => ({
    id: s.id,
    title: s.title,
    path: s.path,
    detail: s.detail,
    forAge: band ? s.byBand?.[band] ?? null : null,
    agreement: agreementLine(s.agreement, terms),
    source: s.sourceUrl,
    checked: longDate(s.checked),
  }))
  const stepsByVariant: Record<string, WalkStepView[]> = {}
  for (const v of platform.variants ?? [{ key: '', name: '' }]) stepsByVariant[v.key] = view(v.key || null)

  // TikTok and Snapchat set 13 in their own terms. Under that, the walk says
  // the rule plainly and points to the app check, never a verdict.
  const app = platform.fromGuide ? appBySlug(platform.fromGuide) : null
  const underAge = app?.minAge.value && app.minAge.value >= 13 && (band === '4-7' || band === '8-10')
    ? `${app.minAge.rule}. These settings are for when they reach it. Until then, the app check has the pathway for the ask.`
    : null

  const update = walk?.finished_at && !recheck ? recheckDue(platform.key, walk.finished_at) : null
  const who = child?.name && child.name !== 'Your child' ? child.name : null

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '20px 20px 48px' }}>
      <BackTo from={from} fallback={{ href: '/dashboard/devices', label: 'Devices' }} />
      <SetupWalk
        platform={{ key: platform.key, name: platform.name, maker: platform.maker, youNeed: platform.youNeed, minutes: platform.minutes, limits: platform.limits }}
        variants={platform.variants ?? null}
        stepsByVariant={stepsByVariant}
        initial={walk ? { done: walk.steps_done, skipped: walk.steps_skipped, checked: walk.steps_checked ?? [], finished: Boolean(walk.finished_at), variant: walk.variant } : null}
        recheck={recheck === '1'}
        update={update ? { name: update.name, source: update.sourceUrl } : null}
        device={device}
        childId={child?.id ?? null}
        childName={who}
        underAge={underAge}
        appCheckHref={app ? `/is-${app.slug}-safe` : null}
      />
    </div>
  )
}
