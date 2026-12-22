import type { Metadata } from 'next'
import Link from 'next/link'
import { PRICING_BANDS, LICENCE_INCLUDES, FOUNDING } from '@/lib/pricing'
import { foundingPlacesLeft } from '@/lib/founding-places'
import { VAT_LINE } from '@gc/shared/legal'
import InvoiceForm from './InvoiceForm'
import { FRENCH_TASTER_PATH, languagesOpenToSchools } from '@/lib/languages-access'
import { pilotPrefill } from '@/lib/pilot-prefill'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'

// The pricing page: five bands, decided 13 August 2026, with the per pupil
// figure next to every price because £795 and £2.65 per child per year are
// the same number and only one of them sounds like money. Payment is by
// invoice with 30 day terms, which is how schools actually buy things; the
// form below captures the purchase order number so the invoice never
// bounces off a finance desk.

export const metadata: Metadata = {
  title: 'Pricing',
  // Titles under 60 and descriptions under 160 characters, and a canonical on
  // every open page (search review, 21 December 2026): past those lengths a
  // search result cuts the line or writes its own.
  description: 'One annual licence per school, priced by phase and size, from £495 a year. Paid by invoice. One code opens the whole curriculum for every teacher.',
  alternates: { canonical: 'https://schools.guidedchildhood.com/pricing' },
}

const eyebrow: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)',
}

// The end of a pilot arrives here with the school already typed in, so a
// pilot turns into a licence in one click (decision 5, 13 September 2026).
// The confirmation email carries ?pilot=<token>, an opaque value looked up on
// the server (lib/pilot-prefill.ts, migration 387). It used to carry
// ?school=&name=&email=, which put a head's name and address in logs, history
// and Referer headers; those parameters are no longer read, and no pilot
// letter carrying them was ever sent (no pilot place had been taken).
export default async function PricingPage({ searchParams }: { searchParams: Promise<{ pilot?: string | string[] }> }) {
  const sp = await searchParams
  const prefill = await pilotPrefill(sp.pilot)
  // Counted from the requests; null when unreadable, and then the offer is
  // not shown at all rather than shown with a number that might be wrong.
  const founding = await foundingPlacesLeft()
  const foundingOpen = founding !== null && founding > 0
  return (
    <main style={{ minHeight: '100vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <div style={{ maxWidth: '1080px', margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <p style={{ ...eyebrow, marginBottom: '12px' }}>One licence per school · everything included</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.hero, color: 'var(--ink)', marginBottom: 'var(--space-3)' }}>
            Priced by phase and size,<br />paid the way schools pay.
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.7, maxWidth: '560px', margin: '0 auto' }}>
            From £495 a year. Invoice with 30 day terms, raised against your purchase
            order. One code opens everything for every teacher on your staff, with no seat counting.
          </p>
        </div>

        {/* The founding schools rate, while places remain (8 October 2026,
            schools/lib/pricing.ts FOUNDING). Above the bands because it is
            the price a primary will actually pay this year. */}
        {foundingOpen && (
          <div style={{
            background: '#fff', border: '2px solid var(--terracotta)', borderRadius: 'var(--radius-card)',
            padding: 'var(--space-4)', marginBottom: 'var(--space-4)',
            display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)',
          }}>
            <div style={{ flex: '1 1 320px' }}>
              <p style={{ ...eyebrow, marginBottom: '8px' }}>Founding schools · {founding} of {FOUNDING.places} places left</p>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', letterSpacing: '-0.01em', marginBottom: '6px' }}>
                Any primary, {FOUNDING.price} a year, held for as long as you stay.
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                The first {FOUNDING.places} schools get the full licence below at the founding rate, whatever their size.
                Pilot schools included. When the places are gone, the bands below are the price.
              </p>
            </div>
            <a href="#invoice" className="btn">Claim a founding place</a>
          </div>
        )}

        {/* The five bands */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-3)', marginBottom: '18px' }}>
          {PRICING_BANDS.map(band => (
            <div key={band.key} style={{
              background: band.featured ? 'var(--deep-teal)' : '#fff',
              color: band.featured ? '#fff' : 'var(--ink)',
              border: band.featured ? 'none' : '1px solid var(--border)',
              borderRadius: 'var(--radius-card)', padding: '24px 20px',
              display: 'flex', flexDirection: 'column', gap: 'var(--space-1)',
              boxShadow: band.featured ? '0 2px 4px rgba(46,40,24,0.1), 0 30px 55px -30px rgba(46,40,24,0.55)' : '0 1px 2px rgba(46,40,24,0.05)',
            }}>
              {/* "Most schools" used to be absolutely positioned in the corner, and
                  at the grid's 200px minimum column it sat straight on top of the
                  PRIMARY label (found by the 1440 render on 18 September 2026, not
                  by reading the code, because at a wide viewport the two clear each
                  other). In flow it cannot collide at any width, which is worth
                  more than the corner. */}
              <span style={{ ...eyebrow, color: 'var(--terracotta)', fontSize: 'var(--text-xs)', alignSelf: 'flex-end', visibility: band.featured ? 'visible' : 'hidden' }} aria-hidden={!band.featured}>Most schools</span>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: band.featured ? 'var(--terracotta)' : 'var(--ink-muted)' }}>
                {band.tier}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: band.featured ? 'rgba(255,250,240,0.75)' : 'var(--ink-muted)', marginBottom: '10px' }}>
                {band.pupils}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: band.onApplication ? '1.4rem' : '2.1rem', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                {band.price}
                {!band.onApplication && (
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600, color: band.featured ? 'rgba(255,250,240,0.64)' : 'var(--ink-muted)', marginLeft: '5px' }}>a year</span>
                )}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600, color: band.featured ? 'var(--terracotta)' : 'var(--terracotta-dark)', marginTop: '2px' }}>
                {band.perPupil}
              </div>
              {band.onApplication && (
                <Link href="/trusts" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--terracotta-dark)', marginTop: 'var(--space-2)', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}>
                  How it works for trusts
                </Link>
              )}
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginBottom: '48px' }}>
          One licence, every teacher, no seat counting. Invoice with 30 day terms. {VAT_LINE}
        </p>

        {/* Why pay at all. Added 10 September 2026.
            A head can get a complete statutory RSHE curriculum free from Oak
            National Academy, and SCARF free alongside a workshop booking. That
            is true and the page should say so, because a head who finds it out
            later stops trusting the rest. What free schemes do not hand over is
            the paperwork around the teaching, which is where the work actually
            sits. Two of the three are readable here without a code, because a
            school needs them to evaluate us rather than after it has paid. */}
        <div style={{ background: 'var(--terracotta-lt)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '26px 24px', marginBottom: '48px' }}>
          <p style={{ ...eyebrow, marginBottom: '12px' }}>The honest question</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', letterSpacing: '-0.01em', marginBottom: '12px' }}>
            Why pay, when good lessons are free?
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: '18px', maxWidth: '640px' }}>
            They are. Oak National Academy publishes a complete statutory RSHE curriculum
            for nothing, and it is good. If lessons are all you need, take them. What no free
            scheme hands you is the paperwork around the teaching, and that is where a subject
            lead actually loses their term. Four things, and you can read three of them right now
            without buying anything.
          </p>
          <ol style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: 'var(--space-3)' }}>
            {[
              { h: 'The sheet an inspector reads', b: 'One row per digital and online requirement of the statutory guidance, the module that teaches it, and the ones we leave to your wider scheme. Personal development and wellbeing is graded in its own right, and this is the page you hand over when someone asks to see coverage.', href: '/hub/rshe-mapping', cta: 'Open the mapping matrix' },
              { h: 'Ready for the new national curriculum before it starts', b: 'The government\'s consultation of 30 November 2026 puts spotting misinformation, how algorithms and AI made content shape what pupils see, and financial literacy into the curriculum from September 2028. The map shows which lessons already teach each one, and what is still missing.', href: '/hub/new-curriculum-mapping', cta: 'Open the new curriculum map' },
              { h: 'A teacher who never trained for this, made ready in fifteen minutes', b: 'Every slide carries the words to say, so a non specialist is not improvising about consent or sextortion at nine on a Monday. Staff briefings sit behind the licence, because that part is the product.', href: null, cta: null },
              { h: 'A purchase your data protection officer does not have to build a case for', b: 'No pupil logins, no pupil names, no tracking. The pack sets out what is processed, the lawful basis, retention, and consultation evidence for your DPIA. Read it before you decide, not after.', href: '/hub/data-protection', cta: 'Open the data protection pack' },
              { h: 'The page your designated safeguarding lead can file', b: 'Every safeguarding flagged module, the statutory ground it stands on, and the note its teachers get before they teach it. Two standing rules on every one: content is age appropriate and never graphic, and the platform records no disclosures, so every concern follows your own reporting systems. Written to be referenced from your safeguarding policy.', href: '/hub/dsl', cta: 'Open the safeguarding crosswalk' },
            ].map(item => (
              <li key={item.h} style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                <strong style={{ color: 'var(--ink)' }}>{item.h}.</strong>{' '}{item.b}
                {item.href && (
                  <>
                    {' '}
                    <Link href={item.href} style={{ color: 'var(--terracotta-dark)', fontWeight: 700, whiteSpace: 'nowrap' }}>{item.cta}</Link>
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* What is in the licence + the form, side by side */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-4)', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', letterSpacing: '-0.01em', marginBottom: '14px' }}>
              Every band includes the lot
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: '20px' }}>
              {LICENCE_INCLUDES.filter(item => languagesOpenToSchools() || !item.includes('French')).map(item => (
                <li key={item} style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start', fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55 }}>
                  <span style={{ color: 'var(--terracotta-dark)', fontWeight: 900, flexShrink: 0 }}>✓</span>{item}
                </li>
              ))}
            </ul>
            <div style={{ background: 'var(--terracotta-lt)', borderRadius: 'var(--radius-btn)', padding: '16px 18px' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.6 }}>
                <strong>Not sure yet?</strong> You do not need a licence to try it. The whole{' '}
                <Link href="/curriculum" style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>curriculum catalogue</Link>{' '}
                is open to read{languagesOpenToSchools() ? <>, and so is{' '}
                <Link href={FRENCH_TASTER_PATH} style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>one French lesson</Link></> : null}.{' '}
                Ask for a pilot code and teach two lessons matched to your phase this term, then decide.
              </p>
            </div>
          </div>

          <div id="invoice">
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', letterSpacing: '-0.01em', marginBottom: '14px' }}>
              Request your invoice
            </h2>
            <InvoiceForm prefill={prefill} foundingOpen={foundingOpen} />
          </div>
        </div>

      </div>
    </main>
  )
}
