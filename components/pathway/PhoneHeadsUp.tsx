import Link from 'next/link'
import HappyIcon from '@/components/kid/HappyIcon'

// The phone conversation, looked ahead to. It usually starts around 9 to 10,
// with independence as the reason, not apps. This gentle Builder stage heads up
// carries the ladder's own answer for this age (PHONE_LADDER): a phone that
// calls and texts if one is needed, the smartphone later. It used to argue for
// a locked down smartphone here, which cut across the ladder and the primary
// age advice the government will consult on (docs/11, 23 December 2026). Light and calm, links to the full setup and the
// habit lessons. Rotates with the social media heads up so only one shows at a
// time. Additive, no redesign.

export default function PhoneHeadsUp({ childName }: { childName?: string | null }) {
  const name = childName && childName !== 'Your child' ? childName : 'your child'
  return (
    <div style={{ background: 'var(--tint-sage)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-card)', padding: '20px 22px', marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '10px' }}>
        <span aria-hidden style={{ width: 38, height: 38, borderRadius: '11px', background: '#fff', border: 'var(--edge)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><HappyIcon name="phonebed" size={26} /></span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)' }}>
          DiGi, looking ahead
        </span>
      </div>

      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--ink)', marginBottom: '8px' }}>
        The phone conversation starts around now
      </h3>
      <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: '0 0 16px' }}>
        Around 9 to 10 the question of a first phone arrives, usually for the walk home rather than the apps. If {name} needs to reach you, a phone that calls and texts covers it. A smartphone can wait for secondary, and there is plenty to practise on shared screens before then. If {name} already has one, start from the phone they have.
      </p>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <Link href="/dashboard/phone-setup" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'var(--terracotta)', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 18px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: 'var(--lift)' }}>
          What phone, at what age
        </Link>
        <Link href="/dashboard/digi?q=When%20should%20my%20child%20get%20their%20first%20phone%2C%20and%20how%20do%20I%20set%20it%20up%3F" style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--ink)', background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 18px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', boxShadow: 'var(--lift)' }}>
          Ask DiGi
        </Link>
      </div>
    </div>
  )
}
