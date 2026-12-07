'use client'

import { useEffect, useState } from 'react'
import ParentDeviceTime from '@/components/quests/ParentDeviceTime'

// Layout harness for the short this week offer on the parent's timer card.
// The component fetches its own data, so both calls are stubbed with a child
// who has 1 star in the bank and a 30 minute ask sitting above it, which is
// the state that used to render a dead "Needs 3 stars" button.

const KIDS = {
  children: [{
    id: 'teo', name: 'Teo', balance: 1, session: null, trust: 'trusted',
    request: null, ageBand: '8-10', usedToday: 0, recommended: 60,
    week: [], sessionsToday: 0, giftOwed: 0, agreedAt: null,
  }],
}

export default function Page() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const real = window.fetch
    window.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url)
      if (url.includes('/api/devices/family')) {
        return new Response(JSON.stringify({ devices: [] }), { status: 200, headers: { 'Content-Type': 'application/json' } })
      }
      // ?running=1: a block is running, so the Add time row shows, and adding
      // answers the way the extend route does when the stars run out part way.
      const running = new URLSearchParams(window.location.search).get('running') === '1'
      if (url.includes('/api/quests/time/extend')) {
        return new Response(JSON.stringify({ ok: true, starsUsed: 1, starsOwed: 1 }), { status: 200, headers: { 'Content-Type': 'application/json' } })
      }
      if (running && url.includes('/api/quests/time')) {
        const now = Date.now()
        const kid = { ...KIDS.children[0], giftOwed: 2, starMinutes: 5, session: { id: 's1', child_id: 'teo', device: 'tv', minutes: 30, stars: 6, started_at: new Date(now - 22 * 60000).toISOString(), ends_at: new Date(now + 8 * 60000).toISOString() } }
        return new Response(JSON.stringify({ children: [kid] }), { status: 200, headers: { 'Content-Type': 'application/json' } })
      }
      if (url.includes('/api/quests/time')) {
        return new Response(JSON.stringify(KIDS), { status: 200, headers: { 'Content-Type': 'application/json' } })
      }
      return real(input as RequestInfo, init)
    }) as typeof window.fetch
    setReady(true)
    return () => { window.fetch = real }
  }, [])

  return (
    <main style={{ background: 'var(--cream)', minHeight: '100vh', padding: '24px 16px' }}>
      <div style={{ maxWidth: '460px', margin: '0 auto' }}>
        {ready && <ParentDeviceTime />}
      </div>
    </main>
  )
}
