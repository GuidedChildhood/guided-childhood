'use client'

import KidScreenTimeButton from '@/components/kid/KidScreenTimeButton'
import { ParentScreenTimeRow, type ScreenTimeKid } from '@/components/home/ParentScreenTimeButton'

// Fixture for the screen time button on both Homes (7 December 2026): every
// state side by side, no sign in. /dev/screen-time-button

const base: ScreenTimeKid = { id: 'c1', name: 'Ella', balance: 6, starMinutes: 5, session: null, request: null, giftOwed: 0, jobsLeft: { count: 2, first: 'Lay the table' } }
const PARENT: ScreenTimeKid[] = [
  base,
  { ...base, balance: 0 },
  { ...base, balance: 0, giftOwed: 3 },
  { ...base, request: { minutes: 30 } },
  { ...base, session: { ends_at: new Date(Date.now() + 18 * 60000).toISOString() } },
]

export default function ScreenTimeButtonFixture() {
  const noop = () => {}
  return (
    <main style={{ maxWidth: 430, margin: '0 auto', padding: '20px 16px 60px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', margin: '0 0 12px' }}>Child home</h1>
      <KidScreenTimeButton minutesReady={30} live={false} owedStars={0} earnJob={null} grownUp="Mum" onUse={noop} jobsHref="#" />
      <KidScreenTimeButton minutesReady={0} live={false} owedStars={0} earnJob={{ title: 'Lay the table', minutes: 10 }} grownUp="Mum" onUse={noop} jobsHref="#" />
      <KidScreenTimeButton minutesReady={0} live={false} owedStars={3} earnJob={{ title: 'Lay the table', minutes: 10 }} grownUp="Mum" onUse={noop} jobsHref="#" />
      <KidScreenTimeButton minutesReady={10} live owedStars={0} earnJob={null} grownUp="Mum" onUse={noop} jobsHref="#" />
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', margin: '24px 0 12px' }}>Parent home</h1>
      {PARENT.map((k, i) => <ParentScreenTimeRow key={i} kid={k} />)}
    </main>
  )
}
