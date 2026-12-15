import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import BackTo from '@/components/nav/BackTo'
import CasebookQueue from '@/components/insights/CasebookQueue'
import { casebookOn } from '@/lib/digi/casebook-rank'

// Founder only. The DiGi Casebook queue (plans/2026-12-15-digi-casebook-plan.md).
// Gated here and in the route, the same rule as the Insights board.

const FOUNDER_EMAIL = (process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com').toLowerCase()

export default async function CasebookPage() {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  if ((user.email ?? '').toLowerCase() !== FOUNDER_EMAIL) notFound()
  const on = casebookOn()

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '20px 16px 56px' }}>
      <BackTo fallback={{ href: '/dashboard/insights', label: 'Insights' }} />
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '8px 0 6px' }}>DiGi Casebook</p>
      <h1 style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.15, margin: '0 0 10px' }}>Model answers for DiGi</h1>
      <p style={{ fontSize: 17, lineHeight: 1.6, margin: '0 0 8px' }}>
        Each card is a question a parent might ask and the answer DiGi should give. Approve the ones that sound right. Edit a line first if one is off. When a parent asks something close, DiGi sees the nearest approved answers as examples, never as rules.
      </p>
      <p style={{ fontSize: 15, lineHeight: 1.6, margin: '0 0 22px', color: 'var(--ink-soft)' }}>
        {on
          ? 'DiGi is using approved answers now.'
          : 'DiGi is not using them yet. Approving is safe: they switch on only after the tests show DiGi answers at least as well with them.'}
      </p>
      <CasebookQueue />
    </div>
  )
}
