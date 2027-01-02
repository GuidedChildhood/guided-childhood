import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/meta'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import PhonePlanOffer from '@/components/phone-plan/PhonePlanOffer'

// THE FAMILY PHONE PLAN, FREE (2 January 2027).
//
// The same plan the stage check result offers, for people who arrive from the
// Saturday post or the DM auto reply: pick the age, a first name if they like,
// then email it or download it. Every line on the sheet is the pathway's own
// words for that stage (lib/phone-plan/content.ts). The page hands on to the
// stage check, where every freebie ends.

export const metadata: Metadata = pageMetadata({
  title: 'Free family phone plan for your child\u2019s age',
  description: 'A free printable family phone plan for your child\u2019s age: what to agree now, where phones sleep, what to look out for and what comes next. Email it or download it.',
  path: '/free/phone-plan',
  image: '/printables/free/phone-plan-stage-2.png',
})

const WRAP: CSSProperties = { maxWidth: '600px', margin: '0 auto', padding: '44px 18px 80px' }
const EYEBROW: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--stage-1-text)', margin: '0 0 10px' }
const H1: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.03em', lineHeight: 1.06, margin: '0 0 14px', color: 'var(--ink)' }
const LEAD: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '0 0 26px', maxWidth: 620 }

export default function PhonePlanPage() {
  return (
    <div style={WRAP}>
      <p style={EYEBROW}>Free family phone plan</p>
      <h1 style={H1}>A phone plan for your child&rsquo;s age</h1>
      <p style={LEAD}>Agree it together, both sign it, and put it on the fridge. Made for your child&rsquo;s age, with their name on it if you like.</p>
      <PhonePlanOffer from="free" />
      <div style={{ marginTop: 32 }}>
        <p style={{ ...LEAD, margin: '0 0 10px' }}>Not sure what to agree first? The free stage check takes three questions, with no sign up.</p>
        <Link href="/starter-pack" style={{ display: 'flex', alignItems: 'center', minHeight: 48, color: 'var(--ink)', fontWeight: 800, fontSize: 'var(--text-md)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Take the stage check</Link>
      </div>
    </div>
  )
}
