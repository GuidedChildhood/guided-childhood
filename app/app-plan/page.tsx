import type { Metadata } from 'next'
import Link from 'next/link'
import { PLAY_PLAN_LINE } from '@/lib/play/app'

// The one thing the Google Play app says about paying. Plain text, no price,
// no button to a payment and no link to one: lib/play/app.ts and
// app-stores/play-billing.md say why. Outside /dashboard on purpose, so the
// membership check in the middleware can send a family here without sending
// them round in a circle.

export const metadata: Metadata = {
  title: 'Your plan',
  robots: { index: false, follow: false },
}

export default function AppPlanPage() {
  return (
    <main style={{ minHeight: '100dvh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 20px' }}>
      <div style={{ width: '100%', maxWidth: '460px', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '28px 24px', textAlign: 'center' }}>
        {/* Says nothing about where this parent is in their free days: a push
            or an old link can land a family here on day two, and telling them
            their days have finished would be untrue. */}
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--ink)', margin: '0 0 12px' }}>
          Your plan
        </h1>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: '0 0 22px' }}>
          {PLAY_PLAN_LINE} Everything you have made so far is kept.
        </p>
        <Link href="/dashboard" className="btn btn-gold" style={{ display: 'inline-flex', justifyContent: 'center' }}>
          Back to the app
        </Link>
      </div>
    </main>
  )
}
