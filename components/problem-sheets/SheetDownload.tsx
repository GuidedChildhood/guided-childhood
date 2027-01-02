'use client'

import { useState } from 'react'
import Link from 'next/link'

// The download button for one tonight sheet. Once it is tapped, the stage
// check takes the gold: one clear thing to do at a time, before and after.
// The tap is counted by the shared link listener through data-track.

const BTN = { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 52, padding: '12px 18px', borderRadius: 16, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', lineHeight: 1.25, textAlign: 'center', textDecoration: 'none', color: 'var(--ink)' } as const
const GOLD = { ...BTN, background: 'var(--terracotta)', boxShadow: '0 5px 0 var(--terracotta-dark)' } as const
const QUIET = { ...BTN, background: 'var(--white)', border: '1.5px solid var(--border)' } as const

export default function SheetDownload({ slug, title, from }: { slug: string; title: string; from: 'guide' | 'free' }) {
  const [taken, setTaken] = useState(false)
  return (
    <div>
      <a
        href={`/api/tonight-sheet/${slug}`} download
        data-track={`tonight-sheet-${from}-${slug}`}
        aria-label={`${taken ? 'Download again' : 'Download'}: ${title}`}
        onClick={() => setTaken(true)}
        style={taken ? QUIET : GOLD}
      >
        {taken ? 'Download again' : from === 'free' ? 'Download' : 'Download the sheet'}
      </a>
      <div role="status">
        {taken && (
          <div style={{ marginTop: 14 }}>
            <p style={{ margin: '0 0 10px', fontSize: 'var(--text-base)', lineHeight: 1.5, color: 'var(--ink)' }}>
              On its way to your downloads. Next, see what matters most at your child&rsquo;s age.
            </p>
            <Link href="/starter-pack" data-track={`tonight-sheet-${from}-stage-check`} style={GOLD}>Take the free stage check</Link>
          </div>
        )}
      </div>
    </div>
  )
}
