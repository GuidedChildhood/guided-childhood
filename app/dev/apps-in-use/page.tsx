import { notFound } from 'next/navigation'
import AppsInUse from '@/components/apps/AppsInUse'
import { appStatus, pickerApps, type AppStatus } from '@/lib/apps-in-use/apps-in-use'
import { platformByKey, stepsFor } from '@/lib/setup-with-me/walk'

// Dev fixture: the apps a child uses, with made up data. Ella, 12. Never on the
// live site.
//
//   /dev/apps-in-use           a list part way along, with one question
//   /dev/apps-in-use?empty=1   the first visit, the picker
const ELLA = { id: 'demo', name: 'Ella', age_band: '11-13' }

export default async function AppsInUseFixture({ searchParams }: { searchParams: Promise<{ empty?: string }> }) {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') notFound()
  const empty = (await searchParams).empty === '1'
  const ids = (key: string) => stepsFor(platformByKey(key)!, '11-13').map(s => s.id)
  const row = (app_slug: string, age_band = '11-13') => ({ app_slug, age_band })
  const walk = (platform_key: string, steps_done: string[], finished_at: string | null) => ({ platform_key, steps_done, steps_skipped: [], finished_at })
  const uses = empty ? [] : [
    appStatus(row('youtube', '8-10'), ELLA, walk('youtube', ids('youtube').slice(1), '2026-03-01')),
    appStatus(row('roblox'), ELLA, walk('roblox', ids('roblox').slice(0, 2), null)),
    appStatus(row('whatsapp'), ELLA, null),
    appStatus(row('minecraft'), ELLA, walk('minecraft', ids('minecraft'), '2026-12-01')),
  ].filter((s): s is AppStatus => s !== null)
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '20px 20px 48px' }}>
      <AppsInUse demo childId="demo" childName="Ella" uses={uses} ask={empty ? [] : [{ slug: 'snapchat', name: 'Snapchat' }]} apps={pickerApps('11-13')} />
    </div>
  )
}
