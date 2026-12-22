import ShowSteps from '@/components/notifications/ShowSteps'
import ShowPromise from '@/components/settings/ShowPromise'
import NotificationCard from '@/components/notifications/NotificationCard'
import { showPush, isPromiseKind, type PromiseKind } from '@/lib/kid/show-grown-up'

// Dev fixture: the parent's side of "I need to show you something". Made up
// child, no database.
//
//   /dev/show-parent                       the six lines, promise standing
//   /dev/show-parent?promise=none          no promise made, so five lines
//   /dev/show-parent?view=promise          the setting, before it is made
//   /dev/show-parent?view=promise&promise=no_take             made
//   /dev/show-parent?view=promise&promise=no_cross            made at five, now older
//   /dev/show-parent?view=promise&offer=no_cross              4 to 7
//   /dev/show-parent?view=card             the bell card

export const dynamic = 'force-dynamic'

export default async function ShowParentFixture({ searchParams }: { searchParams: Promise<{ view?: string; promise?: string; offer?: string }> }) {
  const q = await searchParams
  const kind: PromiseKind | null = isPromiseKind(q.promise) ? q.promise : null
  if (q.view === 'promise') {
    return (
      <div style={{ maxWidth: 620, margin: '0 auto', padding: 20 }}>
        <ShowPromise childId="fixture" childName="Jonny" initial={{ offer: q.offer === 'no_cross' ? 'no_cross' : 'no_take', promise: kind ? { kind, madeAt: '2026-12-22T12:00:00Z' } : null }} />
      </div>
    )
  }
  if (q.view === 'card') {
    return (
      <div style={{ maxWidth: 620, margin: '0 auto', padding: 20 }}>
        <NotificationCard n={{ id: 'show-11111111-1111-1111-1111-111111111111', kind: 'tell', icon: '🙋', urgent: true, title: showPush('Jonny').title, body: 'Go to them now. Stay calm.', href: '/dev/show-parent', at: '2026-12-22' }} />
      </div>
    )
  }
  return <ShowSteps title={showPush('Jonny').title} promise={q.promise === 'none' ? null : kind ?? 'no_take'} />
}
