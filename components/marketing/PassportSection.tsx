import Link from 'next/link'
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
            Earned one stage at a time, like a driving licence. Each stamp is a skill they have learned, and it still completes by 16 if you join late.
          </p>
        </div>

        {/* The passport book: a deep teal cover beside a stamped page. Not in
            the fade batch: its motion is the stamps landing and the foil line
            drawing as it crosses the screen (HomeReveals). */}
        <div className="passport-book" style={{ display: 'flex', gap: '18px', alignItems: 'stretch', marginBottom: '36px', flexWrap: 'wrap', justifyContent: 'center' }}>

          {/* Cover: a real passport book, burgundy with gold foil */}
          <div className="passport-cover" style={{
            // A passport is about 5 by 7; stretched to the row it was 300 by 770.
            flex: '1 1 240px', minWidth: 240, maxWidth: 320, alignSelf: 'flex-start', aspectRatio: '5 / 7',
            background: 'linear-gradient(160deg, var(--passport-cover-hi) 0%, var(--passport-cover) 55%, var(--passport-cover-lo) 100%)',
            borderRadius: '14px 18px 18px 14px',
            padding: '30px 26px', color: 'var(--terracotta)', position: 'relative',
            boxShadow: 'inset 0 0 0 2px var(--passport-foil-rule), inset 0 0 0 5px var(--passport-foil-line), inset 12px 0 24px rgba(0,0,0,0.25)',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--passport-foil)', marginBottom: '8px' }}>
                Guided Childhood
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', letterSpacing: '0.02em', lineHeight: 1.05 }}>
                Digital Childhood Passport
              </div>
              <div className="pp-foil" style={{ width: '46px', height: '1px', background: 'var(--passport-foil-rule)', margin: '12px auto 0' }} />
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
          <div className="passport-live-col">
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

        {/* One supporting line (17 December 2026). The settings note left: it
            repeated the next section's heading word for word. Catch up at any
            age stays, as one line, because the lead above promises it. */}
        <p className="fu passport-note">
          <span className="passport-note-label">Start at any age</span>
          We start where they are and build a catch up plan.
        </p>

        {/* One link on (17 December 2026): the stage check buttons sit above
            and below, so this section hands on to the full passport page. */}
        <Link href="/passport" className="fu btn-secondary passport-more">
          See how it works
        </Link>
      </div>
    </section>
  )
}
