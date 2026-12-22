import { notFound } from 'next/navigation'
import SafetyPlanView from '@/components/safety-plan/SafetyPlanView'
import PlanPrintSheet from '@/components/safety-plan/PlanPrintSheet'
import type { PlanInput } from '@/lib/safety-plan/plan'

// Dev fixture: the family online safety plan (DiGi feature E) with made up
// data. Alma, 9, Builder stage. Never on the live site.
//
//   /dev/safety-plan            a plan part way along
//   /dev/safety-plan?empty=1    the empty state, one first step
//   /dev/safety-plan?print=1    the fridge copy
const ALMA: PlanInput = {
  childName: 'Alma', childId: null, stage: 2, stamped: [1],
  devices: [
    { id: 'd1', label: 'Alma’s iPad', walkKey: 'iphone', status: 'done', walkDone: 12, walkTotal: 13, recheck: null },
    { id: 'd2', label: 'The Switch', walkKey: 'switch', status: null, walkDone: 3, walkTotal: 7, recheck: null },
    { id: 'd3', label: 'Living room TV', walkKey: null, status: 'agreed', walkDone: 0, walkTotal: 0, recheck: null },
  ],
  accounts: [{ key: 'home_broadband', name: 'Home broadband filter', status: 'done' }],
  appsInUse: [
    { slug: 'roblox', name: 'Roblox', state: 'half', note: '2 of 6 steps done', cta: 'Carry on', href: '/dashboard/devices/setup/roblox?child=demo', done: 2, total: 6 },
    { slug: 'minecraft', name: 'Minecraft', state: 'set', note: 'Settings in place', cta: 'Look again', href: '/dashboard/devices/setup/minecraft?child=demo', done: 5, total: 5 },
  ],
  apps: [
    { slug: 'roblox', name: 'Roblox', checkedAt: '2026-11-21T18:00:00Z' },
    { slug: 'youtube-kids', name: 'YouTube Kids', checkedAt: '2026-11-02T18:00:00Z' },
  ],
  scripts: [
    { title: 'When they want to play with people they do not know', usedAt: '2026-11-24T19:00:00Z' },
    { title: 'Coming off the game without a fight', usedAt: '2026-11-10T19:00:00Z' },
  ],
  lessons: { done: 4, total: 9, nextTitle: 'Who is really online?', href: '/dashboard/lessons/path', recent: ['Private things stay private', 'Kind words online', 'Asking before you share'] },
  agreement: { exists: true, signed: true },
}
const EMPTY: PlanInput = {
  childName: 'Alma', childId: null, stage: 2, stamped: [], devices: [], accounts: [], apps: [], scripts: [],
  lessons: { done: 0, total: 9, nextTitle: null, href: '/dashboard/lessons/path', recent: [] }, agreement: { exists: false, signed: false },
}

export default async function SafetyPlanFixture({ searchParams }: { searchParams: Promise<{ empty?: string; print?: string }> }) {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') notFound()
  const q = await searchParams
  const plan = q.empty === '1' ? EMPTY : ALMA
  if (q.print === '1') {
    return <PlanPrintSheet plan={plan} back="/dev/safety-plan" />
  }
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '20px 20px 48px' }}>
      <SafetyPlanView plan={plan} />
    </div>
  )
}
