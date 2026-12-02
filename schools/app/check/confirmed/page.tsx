import type { Metadata } from 'next'
import Link from 'next/link'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'

// Where the confirm link in the double opt in email lands, after the parent
// app's /api/checker/confirm has made the subscription active.
export const metadata: Metadata = { title: 'You are signed up for rule changes', robots: { index: false, follow: false } }

export default function CheckConfirmedPage() {
  return (
    <main style={{ minHeight: '60vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <div style={{ maxWidth: '620px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.page, color: 'var(--ink)', marginBottom: 'var(--space-3)' }}>Confirmed. Thank you.</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: 'var(--space-5)' }}>
          When one of the rules on your checklist changes, we will tell you what changed and where it says so. About once a month at most, and every email has a one click stop link.
        </p>
        <Link href="/check" className="btn btn-gold">Back to the checklist</Link>
      </div>
    </main>
  )
}
