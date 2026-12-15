import { notFound } from 'next/navigation'
import SetupWalk, { type WalkStepView } from '@/components/devices/SetupWalk'
import { platformByKey, stepsFor, agreementLine, longDate, asBand } from '@/lib/setup-with-me/walk'

// Dev fixture: Set it up with me (DiGi feature D) with made up data. The made
// up family is Alma, 9, with "Alma's iPad" and a household agreement that says
// screens off by 7.30pm. The walk answers locally (demo), so nothing is saved
// and nothing calls a model. Used by scripts/setup-walk-shots.mjs and the
// marketing brief (content/marketing-briefs/digi-safety/set-it-up-with-me.md).
//
//   /dev/setup-walk                    the iPad walk, Alma, 8 to 10
//   /dev/setup-walk?p=switch&band=11-13
//   /dev/setup-walk?p=iphone&done=1    a finished walk, with the iOS 27 recheck
export default async function SetupWalkFixture({ searchParams }: { searchParams: Promise<{ p?: string; band?: string; done?: string; photo?: string; name?: string }> }) {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') notFound()
  const q = await searchParams
  const platform = platformByKey(q.p ?? 'iphone')
  if (!platform) notFound()
  const band = asBand(q.band) ?? '8-10'
  // ?name=Ava: the example child, for any frame that leaves this repo.
  const name = q.name ?? 'Alma'
  const terms = { bedroom_rule_time: '7.30pm', extra_agreements: 'We ask before we buy anything in a game.' }
  const view = (v: string | null): WalkStepView[] => stepsFor(platform, band, v).map(s => ({
    id: s.id, title: s.title, path: s.path, detail: s.detail,
    forAge: s.byBand?.[band] ?? null, agreement: agreementLine(s.agreement, terms),
    source: s.sourceUrl, checked: longDate(s.checked),
  }))
  const stepsByVariant: Record<string, WalkStepView[]> = {}
  for (const v of platform.variants ?? [{ key: '', name: '' }]) stepsByVariant[v.key] = view(v.key || null)
  const all = stepsByVariant[platform.variants ? platform.variants[0].key : '']
  const finished = q.done === '1'
  const label = platform.key === 'iphone' ? `${name}’s iPad` : platform.key === 'switch' ? `${name}’s Switch` : null

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '20px 20px 48px' }}>
      <SetupWalk
        demo
        // ?photo=right|not_quite|cannot_tell: the answer a made up photo gets.
        demoPhoto={q.photo === 'not_quite' || q.photo === 'cannot_tell' ? q.photo : 'right'}
        platform={{ key: platform.key, name: platform.name, maker: platform.maker, youNeed: platform.youNeed, minutes: platform.minutes, limits: platform.limits }}
        variants={platform.variants ?? null}
        stepsByVariant={stepsByVariant}
        initial={finished ? { done: all.slice(0, -1).map(s => s.id), checked: all.slice(0, 2).map(s => s.id), skipped: all.slice(-1).map(s => s.id), finished: true, variant: platform.variants ? platform.variants[0].key : '' } : null}
        recheck={false}
        update={finished && platform.key === 'iphone' ? { name: 'iOS 27', source: 'https://support.apple.com/en-gb/100100' } : null}
        device={label ? { id: 'demo-device', label } : null}
        childId={null}
        childName={name}
        underAge={null}
        appCheckHref={null}
      />
    </div>
  )
}
