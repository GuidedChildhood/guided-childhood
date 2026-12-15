import { notFound } from 'next/navigation'
import CasebookQueue, { type Case } from '@/components/insights/CasebookQueue'
import { CASEBOOK_DRAFTS } from '@/lib/digi/casebook-drafts'

// Dev fixture: the DiGi Casebook queue with the real drafts and no database.
// Taps change nothing. Never on the live site.
//
//   /dev/casebook

export default function CasebookFixture() {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') notFound()
  const cases: Case[] = CASEBOOK_DRAFTS.slice(0, 6).map((d, i) => ({
    id: d.slug, slug: d.slug, from_ref: d.from, age_band: d.ageBand, situation: d.situation,
    reply: d.reply, why: d.why, evidence: d.evidence, sources: d.sources, tags: d.tags,
    status: i < 4 ? 'draft' : 'approved',
  }))
  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '20px 16px 56px' }}>
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '8px 0 6px' }}>DiGi Casebook</p>
      <h1 style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.15, margin: '0 0 18px' }}>Model answers for DiGi</h1>
      <CasebookQueue fixture={cases} />
    </div>
  )
}
