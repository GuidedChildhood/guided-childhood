import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/meta'
import type { CSSProperties } from 'react'
import Image from 'next/image'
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
  image: '/printables/free/phone-plan-p1.png',
})

const WRAP: CSSProperties = { maxWidth: '980px', margin: '0 auto', padding: '44px 18px 80px' }
const EYEBROW: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', margin: '0 0 10px' }
const H1: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.03em', lineHeight: 1.06, margin: '0 0 14px', color: 'var(--ink)' }
const LEAD: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '0 0 26px', maxWidth: 620 }

export default function PhonePlanPage() {
  return (
    <div style={WRAP}>
      <p style={EYEBROW}>Free family phone plan</p>
      <h1 style={H1}>A phone plan for your child&rsquo;s age</h1>
      <p style={LEAD}>
        What to agree now, where phones sleep, what to look out for and what comes next. Made for your child&rsquo;s stage, with their name on it if you like. Two pages to print and put on the fridge.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 28, alignItems: 'start' }}>
        <PhonePlanOffer from="free" />
        <figure style={{ margin: 0 }}>
          <Image src="/printables/free/phone-plan-p1.png" alt="Page one of a family phone plan for ages 8 to 10: what to agree now and where phones sleep" width={745} height={1053} sizes="(max-width: 760px) 100vw, 460px" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12, border: '1.5px solid var(--border)', boxShadow: 'var(--lift)' }} />
          <figcaption style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 8 }}>Page one, for ages 8 to 10.</figcaption>
        </figure>
      </div>
      <p style={{ ...LEAD, marginTop: 36 }}>
        Want the plan to keep going? The free stage check takes three questions, no sign up, and shows the whole road for your child.{' '}
        <Link href="/starter-pack" style={{ color: 'var(--ink)', fontWeight: 800 }}>Take the stage check</Link>
      </p>
    </div>
  )
}
