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
    // One of the homepage's two moments with real scale (17 December 2026):
    // the passport sits on the full bleed espresso ground, so the burgundy book
    // and the stamped page read as the object they are. The section padding
    // comes from the homepage's one spacing scale (.home-main > section).
    <section aria-label="The social media passport" className="passport-sec" style={{ background: 'var(--deep-teal)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Heading */}
        <div className="sec-head">
          {problem ?? <p className="eyebrow fu" style={{ marginBottom: '12px' }}>The idea behind the pathway</p>}
          <h2 className="fu" style={{ margin: '0 0 12px' }}>
            Your child&apos;s{' '}
            <span className="hl">social media passport</span>
          </h2>
          <p className="fu sec-lead">
            {PASSPORT_ANALOGY} The point is getting them ready, with the skills to use the digital world well rather than hide from it. Your child earns the passport page by page: safe digital usage, healthy habits from the start, no matter what age they join.
          </p>
        </div>

        {/* The passport book: a deep teal cover beside a stamped page */}
        <div className="passport-book fu" style={{ display: 'flex', gap: '18px', alignItems: 'stretch', marginBottom: '36px', flexWrap: 'wrap', justifyContent: 'center' }}>

          {/* Cover: a real passport book, burgundy with gold foil */}
          <div className="passport-cover" style={{
            // A passport is about 5 by 7; stretched to the row it was 300 by 770.
            flex: '1 1 240px', minWidth: 240, maxWidth: 320, alignSelf: 'flex-start', aspectRatio: '5 / 7',
            background: 'linear-gradient(160deg, var(--passport-cover-hi) 0%, var(--passport-cover) 55%, var(--passport-cover-lo) 100%)',
            borderRadius: '14px 18px 18px 14px',
            padding: '30px 26px', color: 'var(--terracotta)', position: 'relative',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            boxShadow: 'inset 0 0 0 2px var(--passport-foil-rule), inset 0 0 0 5px var(--passport-foil-line), inset 12px 0 24px rgba(0,0,0,0.25)',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--passport-foil)', marginBottom: '8px' }}>
                Guided Childhood
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', letterSpacing: '0.02em', lineHeight: 1.05 }}>
                Digital Childhood Passport
              </div>
              <div style={{ width: '46px', height: '1px', background: 'var(--passport-foil-rule)', margin: '12px auto 0' }} />
            </div>
            <div style={{ margin: '26px 0', display: 'flex', justifyContent: 'center' }}>
              {/* Gold foil crest: the rising bars in a ring */}
              <div style={{
                width: 88, height: 88, borderRadius: '50%',
                border: '2px solid var(--passport-foil)',
                boxShadow: 'inset 0 0 0 4px var(--passport-foil-wash)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4.5px', height: '36px' }}>
                  {[5, 9, 14, 8].map((h, i) => (
                    <div key={i} style={{ width: '6.5px', height: `${(h / 14) * 36}px`, background: 'var(--terracotta)', borderRadius: '3px' }} />
                  ))}
                </div>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--passport-foil-text)', textAlign: 'center' }}>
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
            <div className="phone-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/marketing/passport-mobile-stage.png"
                alt="The passport inside the child app: their Foundation page and their sticker book"
                loading="lazy"
                style={{ width: '100%', display: 'block', aspectRatio: '390 / 680', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
            <div className="passport-live" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Live in the app today
            </div>
          </div>
        </div>

        {/* Two supporting points: device settings, and catch up at any age */}
        <div className="fu passport-notes">
          <div className="passport-note">
            <div className="passport-note-label">
              Settings that grow with them
            </div>
            <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.6, margin: 0 }}>
              The parental device settings relax as each stamp is earned, so freedom is age related and earned, never handed over all at once. A feature phone around 9, a guided smartphone later, real social media at 16.
            </p>
          </div>
          <div className="passport-note">
            <div className="passport-note-label">
              Start at any age
            </div>
            <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.6, margin: 0 }}>
              Joining when your child is 13 or 15? You never miss a stamp. We start where they are and build a catch up plan to get them up to speed, so the passport still completes by 16.
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="fu btn-pair">
          <Link href="/starter-pack" className="btn btn-gold btn-lg">
            Find my child&rsquo;s stage
          </Link>
          <Link href="/passport" className="btn-secondary passport-more">
            See how it works
          </Link>
        </div>
      </div>
    </section>
  )
}
