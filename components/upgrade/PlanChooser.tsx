'use client'

import { useState } from 'react'

// The standard plan chooser, with the yearly and monthly segmented toggle
// the top subscription apps use. Yearly leads with its saving, monthly is
// the quieter alternative. One clear price and one button, whichever is
// selected. Posts the matching tier to the Stripe checkout.

type Plan = 'annual' | 'standard'

const PLANS: Record<Plan, { tier: string; price: string; unit: string; sub: string; cta: string }> = {
  annual: { tier: 'annual', price: '£99', unit: '/ year', sub: 'Works out at £8.25 a month', cta: 'Start annual, £99 a year' },
  standard: { tier: 'standard', price: '£12.99', unit: '/ month', sub: 'Pay month to month, cancel any time', cta: 'Start monthly, £12.99 a month' },
}

export default function PlanChooser({ heading, firstPayment }: {
  heading: string
  /** When the card is first charged, in the upgrade page's own words. */
  firstPayment?: string
}) {
  const [plan, setPlan] = useState<Plan>('annual')
  const p = PLANS[plan]

  return (
    <div style={{ background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '22px', boxShadow: 'var(--lift)' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.2, marginBottom: '14px' }}>
        {heading}
      </div>

      {/* Segmented toggle */}
      <div style={{ display: 'flex', gap: '4px', background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)', padding: '4px', marginBottom: '20px' }}>
        {([['annual', 'Yearly'], ['standard', 'Monthly']] as [Plan, string][]).map(([key, label]) => {
          const on = plan === key
          return (
            <button
              key={key}
              onClick={() => setPlan(key)}
              style={{
                flex: 1, minWidth: 0, minHeight: 44, padding: '10px 6px', borderRadius: 'var(--radius-pill)', border: 'none', cursor: 'pointer',
                background: on ? 'var(--deep-teal)' : 'transparent',
                color: on ? '#fff' : 'var(--ink-soft)',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'background .15s ease, color .15s ease',
              }}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Price */}
      <div style={{ marginBottom: '18px' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-3xl)', color: 'var(--ink)', letterSpacing: '-0.03em' }}>{p.price}</span>
        <span style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-md)' }}> {p.unit}</span>
        <div style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', marginTop: '4px' }}>{p.sub}{plan === 'annual' ? '. You save £56.88.' : ''}</div>
      </div>

      <form action="/api/stripe/checkout" method="POST">
        <input type="hidden" name="tier" value={p.tier} />
        <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: 'var(--text-md)', padding: '16px' }}>
          {p.cta}
        </button>
      </form>
      {firstPayment && (
        <p style={{ margin: '12px 0 0', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, textAlign: 'center' }}>{firstPayment}</p>
      )}
    </div>
  )
}
