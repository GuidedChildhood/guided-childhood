import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import PlainHeader from '@/components/marketing/PlainHeader'
import { SITE_URL } from '@/lib/config/site'
import { APPS } from '@/lib/app-safety/apps'
import {
  AGE_TABLE_DESCRIPTION, AGE_TABLE_PATH, AGE_TABLE_TITLE,
  ageFaqs, ageRows, checkedRange, disagreeExamples, openingAnswer, type Cell,
} from '@/lib/app-safety/age-table'
import { HUB_PATH } from '@/lib/app-safety/content'
import { JsonLd, dataset, faqPage } from '@/lib/seo/json-ld'
import { pageMetadata } from '@/lib/seo/meta'
import { SOCIAL_MEDIA_LAW } from '@/shared/social-media-law'

// HOW OLD DO YOU HAVE TO BE FOR EACH APP? One table, every app in the guide.
//
// Teardown move 4, approved by Justin on 2 December 2026
// (plans/2026-12-02-app-age-table-plan.md). A static folder, so the [slug]
// catch all, which only answers is-<app>-safe and the age question segments,
// never sees this address.
//
// Every fact comes from lib/app-safety/apps.ts through lib/app-safety/age-table.ts,
// which also decides what reads as not confirmed. Server rendered, no script:
// the whole table is in the HTML for search and AI engines.
//
// The phone layout. Six columns do not fit 390px, and a sideways scrolling
// table hides the very column a parent came for. So under 760px each row
// becomes a short card: the app and its own age first, the three ratings side
// by side under it, the source last. Over 760px it is a plain table, inside a
// wrapper that scrolls on its own if the window is narrow, never the page.

export const metadata: Metadata = pageMetadata({
  title: AGE_TABLE_TITLE,
  description: AGE_TABLE_DESCRIPTION,
  path: AGE_TABLE_PATH,
  type: 'article',
})

const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-2xl)', lineHeight: 1.2, letterSpacing: '-0.02em', color: 'var(--ink)', margin: '56px 0 12px' }
const P: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 14px', maxWidth: '64ch' }
const SMALL: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.6 }
const LINK: CSSProperties = { color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }

const CSS = `
.agetab-scroll { overflow-x: auto; margin: 28px 0 0; }
.agetab { width: 100%; min-width: 900px; border-collapse: collapse; font-size: var(--text-sm); line-height: 1.45; color: var(--ink); }
.agetab caption { text-align: left; padding: 0 0 10px; color: var(--ink-muted); }
.agetab a { text-decoration: underline; text-decoration-thickness: 1px; }
.agetab thead th:nth-child(1) { width: 13%; }
.agetab thead th:nth-child(2) { width: 24%; }
.agetab thead th:nth-child(3) { width: 10%; }
.agetab thead th:nth-child(4), .agetab thead th:nth-child(5) { width: 16%; }
.agetab thead th { text-align: left; vertical-align: bottom; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-soft); padding: 0 14px 10px 0; border-bottom: 1.5px solid var(--ink); }
.agetab td, .agetab tbody th { text-align: left; font-weight: inherit; vertical-align: top; padding: 14px 14px 14px 0; border-top: 1px solid var(--border); }
.agetab tr.agetab-note td { border-top: 0; padding-top: 0; color: var(--ink-muted); }
.agetab .c-app a { font-family: var(--font-display); font-weight: 800; font-size: var(--text-md); }
.agetab .c-age .v { font-family: var(--font-display); font-weight: 800; font-size: var(--text-md); }
.agetab .detail { display: block; color: var(--ink-muted); margin-top: 2px; }
.agetab .flag { display: block; width: fit-content; margin-top: 4px; padding: 2px 8px; border-radius: 8px; background: var(--tint-amber); color: var(--ink); font-size: var(--text-xs); font-weight: 700; line-height: 1.5; }
.agetab .flag-why { display: block; color: var(--ink-muted); margin-top: 2px; }
.agetab .checked { display: block; color: var(--ink-muted); margin-top: 2px; }
.agetab .lbl { display: none; }
@media (max-width: 760px) {
  .agetab-scroll { overflow: visible; }
  .agetab { min-width: 0; }
  .agetab caption { display: block; }
  .agetab thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .agetab, .agetab tbody, .agetab tr, .agetab td, .agetab tbody th { display: block; }
  .agetab tr.agetab-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 12px; row-gap: 10px; padding: 16px 0; border-top: 1px solid var(--border); }
  .agetab tr.agetab-row td, .agetab tr.agetab-row th { border: 0; padding: 0; min-width: 0; overflow-wrap: anywhere; }
  .agetab .c-app, .agetab .c-age, .agetab .c-src { grid-column: 1 / -1; }
  .agetab .c-app a { display: inline-flex; align-items: center; min-height: 44px; font-size: var(--text-lg); }
  .agetab .c-app { margin-bottom: -10px; }
  .agetab .lbl { display: block; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 2px; }
  .agetab .c-age .v { font-size: var(--text-lg); }
  .agetab tr.agetab-note td { padding: 0 0 16px; }
}
`

function CellView({ cell, label, big = false }: { cell: Cell; label: string; big?: boolean }) {
  return (
    <>
      <span className="lbl">{label}</span>
      <span className={big ? 'v' : undefined}>{cell.text}</span>
      {cell.detail && <span className="detail">{cell.detail}</span>}
      {cell.unconfirmed && (
        <>
          <span className="flag">Not confirmed for the UK</span>
          <span className="flag-why">{cell.unconfirmed}</span>
        </>
      )}
    </>
  )
}

function formatDate(iso: string, month: 'short' | 'long' = 'long'): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' })
}

export default function AppAgeLimits() {
  const rows = ageRows()
  const qa = ageFaqs()
  const range = checkedRange()
  const url = `${SITE_URL}${AGE_TABLE_PATH}`

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <style>{CSS}</style>
      <PlainHeader section={{ href: HUB_PATH, label: 'App guide' }} track="app-ages-header" />
      <main style={{ maxWidth: '1080px', margin: '0 auto', padding: '36px 16px 88px' }}>
        <JsonLd data={[
          faqPage(qa),
          dataset({
            name: 'Minimum ages and age ratings for children\'s apps in the UK',
            description: AGE_TABLE_DESCRIPTION,
            url,
            dateModified: range.to,
            variables: ['The minimum age the app sets in its own terms', 'App Store age rating (UK)', 'Google Play rating (UK)', 'PEGI rating'],
            sources: [...new Set(APPS.map(a => a.minAge.sourceUrl))],
          }),
        ]} />

        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.035em', lineHeight: 1.08, color: 'var(--ink)', margin: '0 0 16px', maxWidth: '20ch' }}>
          How old do you have to be for each app?
        </h1>
        <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.65, color: 'var(--ink)', margin: '0 0 12px', maxWidth: '64ch' }}>
          {openingAnswer()}
        </p>
        <p style={{ ...SMALL, maxWidth: '64ch', margin: 0 }}>
          {rows.length} apps and games, each checked against the company&apos;s own terms and the UK store listings between {formatDate(range.from)} and {formatDate(range.to)}. Tap an app for the settings to switch on first and advice for your child&apos;s exact age.
        </p>

        <div className="agetab-scroll">
          <table className="agetab">
            <caption>Every app&apos;s own minimum age in the UK, its ratings, and where each age came from.</caption>
            <thead>
              <tr>
                <th scope="col">App</th>
                <th scope="col">Its own minimum age</th>
                <th scope="col">App Store</th>
                <th scope="col">Google Play</th>
                <th scope="col">PEGI</th>
                <th scope="col">Source of the age</th>
              </tr>
            </thead>
            <tbody>
              {rows.flatMap(r => {
                const out = [
                  <tr key={r.slug} className="agetab-row" id={r.slug}>
                    <th scope="row" className="c-app">
                      <Link href={r.href} data-track="app-ages-app" style={LINK}>{r.name}</Link>
                    </th>
                    <td className="c-age"><CellView cell={r.age} label="Its own minimum age" big /></td>
                    <td><CellView cell={r.appStore} label="App Store" /></td>
                    <td><CellView cell={r.googlePlay} label="Google Play" /></td>
                    <td><CellView cell={r.pegi} label="PEGI" /></td>
                    <td className="c-src">
                      <span className="lbl">Source of the age</span>
                      <a href={r.sourceUrl} rel="noopener" target="_blank" style={LINK}>{r.sourceName}</a>
                      <span className="checked">Checked {formatDate(r.checked, 'short')}</span>
                    </td>
                  </tr>,
                ]
                if (r.ratingsNote) out.push(
                  <tr key={`${r.slug}-note`} className="agetab-note">
                    <td colSpan={6}>{r.ratingsNote}</td>
                  </tr>,
                )
                return out
              })}
            </tbody>
          </table>
        </div>

        <div style={{ maxWidth: '760px' }}>
          <section aria-labelledby="age-or-rating">
            <h2 id="age-or-rating" style={H2}>An app&apos;s own age and a store rating are different things</h2>
            <p style={P}>
              An app&apos;s own minimum age is a rule in its terms: the youngest age the company will give an account to. A store rating is a judgement about the content and features, made by Apple, by Google Play, or by PEGI, which rates games. Neither one says a child is ready.
            </p>
            <p style={P}>
              {`The two often disagree. ${disagreeExamples()} On Google Play in the UK, “Parental guidance” is a label rather than an age. Where they differ, the app’s own age is the line for having an account, and the rating tells you what is inside.`}
            </p>
          </section>

          {/* The UK under 16 plan, only while the flag says it is announced and
              not in force (non negotiable 7, docs/11). The words rest on the
              GOV.UK release of 7 December 2026, read at the source on
              15 December 2026 and checked in
              content/packs/2026-11-30-schools-ofsted-series/facts-checked.md,
              section F (F5 to F10): the date and the regulations laid, never
              "law", because both Houses still have to approve the draft
              regulations. Nothing sourced exists yet for the in force
              wording, so full_ban_u16 shows nothing until it is written and
              checked. */}
          {SOCIAL_MEDIA_LAW === 'partial_ban' && (
            <section aria-labelledby="under-16">
              <h2 id="under-16" style={H2}>The UK under 16 rules</h2>
              <p style={P}>
                On 7 December 2026 the government said the age for social media accounts in the UK rises to 16 from 26 May 2027, under regulations laid in Parliament on 8 December, which both Houses still have to approve. The duty falls on the platforms, which will have to check ages. Ofcom, the regulator, will publish the list of large services in scope by 7 May 2027, and services whose main job is messaging, video calls, online games or audio streaming sit outside the rules. Until 26 May 2027 the ages in the table are each company&apos;s own rules, and they stay that way for apps outside the ban.
              </p>
              <p style={SMALL}>
                Source: <a href="https://www.gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027" rel="noopener" target="_blank" style={LINK}>Department for Digital, Culture, Media and Sport, 7 December 2026</a>
              </p>
            </section>
          )}

          <section aria-labelledby="faq">
            <h2 id="faq" style={H2}>Questions parents ask</h2>
            {qa.map(f => (
              <div key={f.q} style={{ padding: '16px 0', borderTop: '1px solid var(--border)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.3, color: 'var(--ink)', margin: '0 0 6px' }}>{f.q}</h3>
                <p style={{ ...P, margin: 0 }}>{f.a}</p>
              </div>
            ))}
          </section>

          <section aria-labelledby="next" style={{ marginTop: '56px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(22px, 4vw, 32px)' }}>
            <h2 id="next" style={{ ...H2, margin: '0 0 10px' }}>The age is the start, not the answer</h2>
            <p style={P}>
              A birthday tells you when a company will let your child sign up. It does not tell you whether they are ready, or what to set up before they start. Guided Childhood begins with your child&apos;s stage, and gives you a plan for the apps that come next, ten minutes at a time from 4 to 16.
            </p>
            <Link href="/starter-pack" className="btn btn-gold" data-track="app-ages-cta" style={{ minHeight: '48px' }}>Find your child&apos;s stage</Link>
            <p style={{ ...SMALL, margin: '12px 0 0' }}>Three questions, no sign up.</p>
          </section>

          <p style={{ ...SMALL, marginTop: '28px' }}>
            Guided Childhood is independent of every company in this table. Apps change their rules often; tell us at hello@guidedchildhood.com if an age here has moved. <Link href={HUB_PATH} style={LINK}>Every app in the guide</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
