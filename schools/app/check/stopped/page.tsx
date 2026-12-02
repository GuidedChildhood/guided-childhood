import type { Metadata } from 'next'
import Link from 'next/link'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'

// Where the stop link lands, after the parent app's /api/checker/stop has
// unsubscribed the address. One click, no form, no "are you sure".
export const metadata: Metadata = { title: 'You will not hear about rule changes', robots: { index: false, follow: false } }

export default function CheckStoppedPage() {
  return (
    <main style={{ minHeight: '60vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <div style={{ maxWidth: '620px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.page, color: 'var(--ink)', marginBottom: 'var(--space-3)' }}>Done. No more rule change emails.</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: 'var(--space-5)' }}>
          You are off the list. The checklist is still here whenever you want to look something up.
        </p>
        <Link href="/check" className="btn btn-outline">Open the checklist</Link>
      </div>
    </main>
  )
}
