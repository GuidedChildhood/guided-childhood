import Link from 'next/link'
import { PASSPORT_ANALOGY } from '@/lib/content/passport'
import PassportPages from '@/components/marketing/PassportPages'

// The passport, on the homepage. The one idea the whole platform turns on,
// stated where a first visitor meets it: the digital pathway is your child's
// social media passport. A digital passport book with five stamps, one earned
// each stage from 4 to 16, so that 16, the moment social media and the first
// vote arrive together, is a step and not a cliff edge. Not a ban, an
// education. Device settings relax as each stamp is earned, and a family
// joining late never misses a stamp, there is always a catch up plan.


export default function PassportSection({ problem }: { problem?: React.ReactNode } = {}) {
  return (
    <section aria-label="The social media passport" style={{ padding: 'clamp(72px, 9vw, 112px) 24px', background: 'var(--stage-1)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Heading */}
        <div className="sec-head" style={{ textAlign: 'center', marginBottom: '44px' }}>
          {problem ?? <p className="eyebrow fu" style={{ marginBottom: '12px' }}>The idea behind the pathway</p>}
          <h2 className="fu" style={{ marginBottom: '16px' }}>
            Your child&apos;s{' '}
            <span className="hl">social media passport</span>
          </h2>
          <p className="fu" style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.75, maxWidth: '600px', margin: '0 auto' }}>
            {PASSPORT_ANALOGY} The point is getting them ready, with the skills to use the digital world well rather than hide from it. Your child earns the passport page by page: safe digital usage, healthy habits from the start, no matter what age they join.
          </p>
        </div>

        {/* The passport book: a deep teal cover beside a stamped page */}
        <div className="passport-book fu" style={{ display: 'flex', gap: '18px', alignItems: 'stretch', marginBottom: '36px', flexWrap: 'wrap', justifyContent: 'center' }}>

          {/* Cover: a real passport book, burgundy with gold foil */}
          <div className="passport-cover" style={{
            // A passport is about 5 by 7; stretched to the row it was 300 by 770.
            flex: '1 1 240px', minWidth: 240, maxWidth: 320, alignSelf: 'flex-start', aspectRatio: '5 / 7',
            background: 'linear-gradient(160deg, #6B2333 0%, #571C2A 55%, #4A1723 100%)',
            borderRadius: '14px 18px 18px 14px',
            padding: '30px 26px', color: 'var(--terracotta)', position: 'relative',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            boxShadow: '0 4px 24px rgba(26,26,46,0.12), inset 0 0 0 2px rgba(237,195,95,0.55), inset 0 0 0 5px rgba(237,195,95,0.14), inset 12px 0 24px rgba(0,0,0,0.25)',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(237,195,95,0.8)', marginBottom: '8px' }}>
                Guided Childhood
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', letterSpacing: '0.02em', lineHeight: 1.05 }}>
                Digital Childhood Passport
              </div>
              <div style={{ width: '46px', height: '1.5px', background: 'rgba(237,195,95,0.55)', margin: '12px auto 0' }} />
            </div>
            <div style={{ margin: '26px 0', display: 'flex', justifyContent: 'center' }}>
              {/* Gold foil crest: the rising bars in a ring */}
              <div style={{
                width: 88, height: 88, borderRadius: '50%',
                border: '2.5px solid rgba(237,195,95,0.85)',
                boxShadow: 'inset 0 0 0 4px rgba(237,195,95,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4.5px', height: '36px' }}>
                  {[5, 9, 14, 8].map((h, i) => (
                    <div key={i} style={{ width: '6.5px', height: `${(h / 14) * 36}px`, background: 'var(--terracotta)', borderRadius: '3px' }} />
                  ))}
                </div>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(237,195,95,0.65)', textAlign: 'center' }}>
              Ages 4 to 16<br />Prepared, not postponed
            </div>
          </div>

          {/* Stamp page, openable: each stamp turns to its page */}
          <PassportPages />

          {/* The real thing: the passport as it looks in the app today */}
          <div style={{
            flex: '0 1 240px', minWidth: 200, maxWidth: 250, alignSelf: 'flex-start',
            display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center',
          }}>
            <div style={{ borderRadius: 'var(--radius-card)', overflow: 'hidden', border: '6px solid var(--ink)', boxShadow: '0 4px 24px rgba(26,26,46,0.07)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/marketing/passport-mobile-stage.png"
                alt="The passport inside the child app: their Foundation page and their sticker book"
                loading="lazy"
                style={{ width: '100%', display: 'block', aspectRatio: '390 / 680', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              Live in the app today
            </div>
          </div>
        </div>

        {/* Two supporting points: device settings, and catch up at any age */}
        <div className="fu passport-notes" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '34px' }}>
          <div style={{ background: 'var(--stage-2)', border: '1.5px solid var(--stage-2)', borderRadius: 'var(--radius-btn)', padding: '20px 22px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--stage-2-text)', marginBottom: '8px' }}>
              Settings that grow with them
            </div>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.6, margin: 0 }}>
              The parental device settings relax as each stamp is earned, so freedom is age related and earned, never handed over all at once. A feature phone around 9, a guided smartphone later, real social media at 16.
            </p>
          </div>
          <div style={{ background: 'var(--stage-4)', border: '1.5px solid var(--stage-4)', borderRadius: 'var(--radius-btn)', padding: '20px 22px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--stage-4-text)', marginBottom: '8px' }}>
              Start at any age
            </div>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.6, margin: 0 }}>
              Joining when your child is 13 or 15? You never miss a stamp. We start where they are and build a catch up plan to get them up to speed, so the passport still completes by 16.
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="fu" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/starter-pack" className="btn btn-gold" style={{ fontSize: 'var(--text-md)', padding: '15px 32px' }}>
            Find my child&rsquo;s stage
          </Link>
          <Link href="/passport" className="passport-more" style={{ display: 'inline-flex', alignItems: 'center', padding: '15px 28px', background: '#fff', color: 'var(--ink)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-btn)', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)' }}>
            See how it works
          </Link>
        </div>
      </div>
    </section>
  )
}
