import Link from 'next/link'
import { PHONE_HUB_PATH, isPhoneAge, phonePath, phoneTitle } from '@/lib/age-questions/paths'
import { checkHref, walkHref } from '@/lib/app-safety/handoff'
import { platformByKey } from '@/lib/setup-with-me/walk'
import { WORRIES_FOR_CATEGORY, scriptsForAppPage } from '@/lib/app-safety/page-help'
import type { CSSProperties, ReactNode } from 'react'

import ReadinessCheck from '@/components/app-safety/ReadinessCheck'
import { DigiWalkAsk, DigiWalkCard } from '@/components/setup-with-me/DigiWalk'
import { MAKER_VIDEOS, videoForStep } from '@/lib/app-safety/maker-videos'
import MagnetGate from '@/components/marketing/MagnetGate'
import { SITE_URL } from '@/lib/config/site'
import { FOUNDER_AUTHOR, JsonLd, faqPage } from '@/lib/seo/json-ld'
import AuthorCard from '@/components/app-safety/AuthorCard'
import { appBySlug } from '@/lib/app-safety/apps'
import { GUIDES } from '@/lib/content/guides'
import { AGE_NOTES, gapSentence } from '@/lib/app-safety/ages'
import { ageHref, agesCoveredBy } from '@/lib/app-safety/age-keepers'
import { ageRuleFor, nextChangeLine } from '@/lib/app-safety/age-rules'
import { ageBands } from '@/lib/app-safety/age-bands'
import { HUB_PATH, agePath, appPath, directAnswer, faqs, leadAnswer, leadControl, notListed, shortRating, stageFor, appLastModified } from '@/lib/app-safety/content'
import { aAge, type Age, type AppEntry, type Sourced } from '@/lib/app-safety/types'
import { AGE_TABLE_PATH } from '@/lib/app-safety/age-table'
import { CONSOLE_PAGES_FOR_APP, devicePage, devicePath } from '@/lib/device-setup/pages'

import css from './AppSafetyPage.module.css'

// One app page, with or without an age. Server rendered: everything a search
// engine or an AI tool reads is in the HTML; only the free check runs in the
// browser. Built to the checklist in .claude/skills/uiux-pro-max/design-tells.md:
// one primary action, hierarchy by size, left aligned, one accent, no eyebrow
// over every heading.

const WRAP: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '28px 16px 88px' }
const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-2xl)', lineHeight: 1.2, letterSpacing: '-0.02em', color: 'var(--ink)', margin: '52px 0 12px' }
const P: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 14px', maxWidth: '64ch' }
const SMALL: CSSProperties = { fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.6 }
const H3: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.3, color: 'var(--ink)', margin: '28px 0 8px' }
const LINK: CSSProperties = { color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }
const ROW: CSSProperties = { ...LINK, display: 'flex', alignItems: 'center', minHeight: '44px' }

function Fact({ label, value, url }: { label: string; value: ReactNode; url?: string }) {
  return (
    <div style={{ padding: '14px 0', borderTop: '1px solid var(--border)', minWidth: 0 }}>
      <dt style={{ ...SMALL, marginBottom: '2px' }}>{label}</dt>
      <dd style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.3, color: 'var(--ink)', overflowWrap: 'break-word' }}>
        {value}
        {url && <a href={url} rel="noopener" target="_blank" style={{ ...LINK, ...SMALL, display: 'block', width: 'fit-content', fontFamily: 'var(--font-body)', fontWeight: 600, padding: '10px 12px 10px 0', margin: '-8px 0 -10px' }}>Source</a>}
      </dd>
    </div>
  )
}

function rating(r: Sourced<string>): ReactNode {
  if (!r.checked || !r.value) return <span style={{ ...SMALL, fontWeight: 600 }}>See the listing</span>
  if (notListed(r.value)) return <span style={{ ...SMALL, fontWeight: 600 }}>Not listed in the UK</span>
  return r.value.toLowerCase() === 'none' ? 'Not rated' : shortRating(r.value)
}

export default function AppSafetyPage({ app, age }: { app: AppEntry; age: Age | null }) {
  const title = age ? `Is ${app.name} safe for ${aAge(age)}?` : `Is ${app.name} safe for children?`
  // The page opens on what the app does at this age where it has a rule for
  // it; the structured data keeps the general answer, which names the setting.
  const answer = directAnswer(app, age)
  const lead = leadAnswer(app, age)
  const bands = ageBands(app)
  // The other ages this page answers for (lib/app-safety/age-keepers.ts, 10
  // December 2026): one page per band now, so it carries each age in its band.
  const covered = age ? agesCoveredBy(app.slug, age) : []
  const qa = faqs(app, age, covered)
  const note = age ? AGE_NOTES[age] : null
  const stage = age ? stageFor(age) : null
  const rule = age ? ageRuleFor(app.slug, age) : null
  const nextLine = age && rule ? nextChangeLine(app, age) : null
  const pageScripts = scriptsForAppPage(app.slug, app.category, stage?.id ?? null)
  const under = age !== null && age < app.minAge.gapAge
  const url = `${SITE_URL}${age ? agePath(app.slug, age) : appPath(app.slug)}`
  const similar = app.similar.map(appBySlug).filter((a): a is AppEntry => !!a)
  // The guides that already name this app (Guide.apps), so the link runs both
  // ways. List order decides, which puts the Christmas set first in December.
  const guides = GUIDES.filter(g => g.apps?.includes(app.slug)).slice(0, 3)
  // The console it is played on has its own settings (2 December 2026): the
  // device setup pages, for the games lib/device-setup/pages.ts lists.
  const consoles = (CONSOLE_PAGES_FOR_APP[app.slug] ?? []).map(devicePage).filter(p => p !== null)
  // DiGi's Set it up with me walk for this app, when it has one (7 December
  // 2026). The walk is built from these same setup steps
  // (lib/setup-with-me/from-guide.ts), so the card under them offers nothing
  // the page has not just shown: the same steps, one screen at a time.
  const walk = walkHref(app.slug, age)
  const walkPlatform = walk ? platformByKey(app.slug) : null
  const makerVideos = MAKER_VIDEOS[app.slug] ?? null

  return (
    <main style={WRAP}>
      <JsonLd data={[
        faqPage(qa),
        {
          '@context': 'https://schema.org', '@type': 'Article', headline: title, description: answer,
          // The same date the sitemap gives (search review, 21 December 2026): this
          // said 22 November while the sitemap said 14 December, two answers to
          // one question. The "Checked" date a parent sees is still the facts.
          dateModified: appLastModified(app),
          mainEntityOfPage: url, author: FOUNDER_AUTHOR, publisher: { '@id': `${SITE_URL}/#organization` },
          // The app the page is about, named as a work with a maker, and
          // pointed at SoftwareApplication through additionalType. Typed as
          // SoftwareApplication itself, Google's rich result check asks for a
          // price and a star rating, and we will not invent a rating for
          // someone else's app: the Ahrefs audit of 28 December 2026 counted
          // that as a validation error on every one of these pages.
          about: { '@type': 'CreativeWork', additionalType: 'https://schema.org/SoftwareApplication', name: app.name, author: { '@type': 'Organization', name: app.maker } },
        },
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'App safety guide', item: `${SITE_URL}${HUB_PATH}` },
            { '@type': 'ListItem', position: 2, name: app.name, item: `${SITE_URL}${appPath(app.slug)}` },
            ...(age ? [{ '@type': 'ListItem', position: 3, name: `Age ${age}`, item: url }] : []),
          ],
        },
      ]} />

      <nav aria-label="Breadcrumb" style={{ ...SMALL, marginBottom: '16px' }}>
        <Link href={HUB_PATH} style={LINK}>App safety guide</Link>
        <span aria-hidden style={{ margin: '0 8px' }}>/</span>
        {age ? <Link href={appPath(app.slug)} style={LINK}>{app.name}</Link> : <span>{app.name}</span>}
        {age && <><span aria-hidden style={{ margin: '0 8px' }}>/</span><span>Age {age}</span></>}
      </nav>

      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 3rem)', letterSpacing: '-0.035em', lineHeight: 1.08, color: 'var(--ink)', margin: '0 0 18px', maxWidth: '20ch' }}>{title}</h1>
      {/* A step smaller on a phone so the worry question below reaches the
          first screen (7 December 2026); full size from about 600px wide. */}
      <p style={{ ...P, fontSize: 'clamp(var(--text-md), 0.6rem + 2vw, var(--text-lg))', lineHeight: 1.6, color: 'var(--ink)' }}>{lead}</p>
      {/* THE PLAN, NEAR THE TOP (27 November 2026). The only way into the
          stage check was a button at the very foot of a long page, and from 24
          to 27 November 51 visits to these pages reached it zero times. This
          one sits under the answer and carries the age and the app, so the
          check skips the age and starts on this app's worry. */}
      {/* THE CHECK'S FIRST QUESTION, ON THE PAGE (28 November 2026). One
          button under the answer took 4 in 100 of these visitors into the
          stage check. Answering a question is a smaller step than pressing a
          button to start a quiz, so the page asks the check's own worry
          question here, and each answer carries the app, the age and the
          worry in (lib/app-safety/handoff.ts), landing them one tap from
          their plan. Plain links: no script, nothing for Google to wait on. */}
      <section aria-labelledby="worry-q" style={{ margin: '18px 0 0', background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(18px, 4vw, 24px)' }}>
        <h2 id="worry-q" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.25, color: 'var(--ink)', margin: '0 0 6px' }}>
          What worries you most about {app.name}{age ? ` at ${age}` : ''}?
        </h2>
        <p style={{ ...SMALL, margin: '0 0 14px' }}>Tap one, answer {age ? 'one more question' : 'two quick questions'}, and see your plan. Free, no sign up.</p>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
          {WORRIES_FOR_CATEGORY[app.category].map(w => (
            <li key={w.id}>
              <Link
                href={checkHref(app.slug, age, w.id)}
                data-track="app-page-worry"
                style={{ display: 'flex', alignItems: 'center', minHeight: '52px', padding: '12px 16px', background: 'var(--white)', border: '1.5px solid var(--ink)', borderRadius: '14px', boxShadow: '0 3px 0 var(--ink)', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}
              >
                {w.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {/* What the app is and when it was checked, moved under the worry
          question (7 December 2026). On a phone the question started 72px
          below the first screen, so most parents never saw the one step that
          works: in the 14 days to 7 December it took 21 of the 32 tracked
          clicks on these pages, the header button 5. */}
      <p style={{ ...SMALL, margin: '18px 0 0' }}>{app.whatItIs} By <a href="#author" style={LINK}>Justin Phillips</a>, checked against {app.maker}&apos;s own pages on {formatDate(app.checked)}.</p>

      {/* Two across on a phone, four on a desktop: one column spent about 360px
          of the phone's height on four short facts (28 November 2026). */}
      <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', columnGap: '20px', margin: '26px 0 34px' }}>
        {/* A game with no account age of its own (GTA, Call of Duty) showed "Its
            own minimum age: PEGI 18 rating"; the hub already calls that an age
            rating, so this does too (28 November 2026 quality pass). */}
        <Fact label={app.minAge.basis === 'rating' ? 'Age rating' : 'Its own minimum age'} value={app.minAge.checked ? (app.minAge.basis === 'rating' ? app.minAge.label.replace(/ rating$/, '') : app.minAge.label) : <span style={{ ...SMALL, fontWeight: 600 }}>See its terms</span>} url={app.minAge.sourceUrl} />
        <Fact label="App Store" value={rating(app.ratings.appStore)} url={app.ratings.appStore.url || undefined} />
        <Fact label="Google Play" value={rating(app.ratings.googlePlay)} url={app.ratings.googlePlay.url || undefined} />
        <Fact label="PEGI" value={rating(app.ratings.pegi)} url={app.ratings.pegi.url || undefined} />
      </dl>

      {/* WHAT TO SET AT THIS AGE (lib/app-safety/age-rules.ts). The page now
          opens on what the app does at this age, so this section goes straight
          to what to set and what comes next (7 December 2026 rebuild). */}
      {rule && age && rule.set.length > 0 && (
        <section aria-labelledby="app-at-age">
          <h2 id="app-at-age" style={{ ...H2, marginTop: '8px' }}>What to set on {app.name} for {aAge(age)}</h2>
          <ul className={css.setList}>
            {rule.set.map(item => (
              <li key={item}><span aria-hidden className={css.box} /><span>{item}</span></li>
            ))}
          </ul>
          {walk && <DigiWalkAsk href={walk} walkKey={app.slug} name={app.name} track="app-page-walk-list" />}
          {nextLine && <p style={{ ...P, margin: '16px 0 0' }}><strong style={{ color: 'var(--ink)' }}>{nextLine.slice(0, nextLine.indexOf(':') + 1)}</strong>{nextLine.slice(nextLine.indexOf(':') + 1)}</p>}
          <p style={{ ...SMALL, margin: '12px 0 0' }}>What {app.name} does at {age} is from <a href={rule.sourceUrl} rel="noopener" target="_blank" style={LINK}>{app.maker}&apos;s own pages</a>. The settings to choose are our guidance.</p>
        </section>
      )}

      {/* THE APP'S AGES ON ONE CARD (lib/app-safety/age-bands.ts). Parents
          ask about their child's age, and the apps change at set ages, so
          every page lays the ages out in the app's own bands, marks this one
          and links the rest. It replaces the grid of ten age tiles on the
          app's main page and the nearby age links at the foot of an age page. */}
      <section aria-labelledby="by-age">
        <h2 id="by-age" style={rule && age && rule.set.length > 0 ? H2 : { ...H2, marginTop: '8px' }}>{app.name}, age by age</h2>
        <p style={P}>{age ? `Your child is ${age}. Tap another age to see what changes.` : 'Tap your child\'s age for the page written for that year.'}</p>
        <ol className={css.rail}>
          {bands.map(b => {
            const here = age !== null && b.ages.includes(age)
            return (
              <li key={`${b.label}-${b.range}`} className={here ? `${css.band} ${css.bandOn}` : css.band}>
                <div className={css.bandText}>
                  <span className={css.bandName}>{b.label}</span>
                  {/* The line only on the app's main page: on an age page the
                      first lines and the section above already say it. */}
                  {b.line && !age && <p className={css.bandLine}>{b.line}</p>}
                  {!b.ages.length && (age || !b.line) && <p className={css.bandLine}>{b.range}</p>}
                </div>
                {b.ages.length > 0 && (
                  <ul className={css.chips} aria-label={`${b.label}, ages`}>
                    {b.ages.map(a => (
                      <li key={a}>
                        {a === age
                          ? <span aria-current="page" aria-label={`Age ${a}, this page`} className={`${css.chip} ${css.chipOn}`}>{a}</span>
                          : <Link href={ageHref(app.slug, a)} aria-label={`${app.name} at age ${a}`} data-track="app-page-age" className={css.chip}>{a}</Link>}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {note && stage && age && (
        <section aria-labelledby="this-age">
          <h2 id="this-age" style={H2}>What changes at {age}</h2>
          <p style={P}>{note.changes}</p>
          <p style={P}><strong style={{ color: 'var(--ink)' }}>This month:</strong> {note.thisMonth}</p>
          <p style={SMALL}>Most {age} year olds are in {note.years}. In Guided Childhood that is Stage {stage.id}, {stage.name}: {lowerFirst(stage.focus)}.</p>
        </section>
      )}

      {/* EVERY AGE IN THIS BAND (10 December 2026). The ages around this one
          used to have pages of their own that were 94% the same words; they
          now redirect here, so this page answers for each of them: where that
          age sits against the app's rules, what changes at it, and the one
          thing for this month. The age card above links each to its section. */}
      {covered.length > 0 && (
        <section aria-labelledby="band-ages">
          <h2 id="band-ages" style={H2}>{app.name} at {joinAges(covered)}</h2>
          <p style={P}>{app.name} treats these ages the same way it treats {age}, so this page covers them too. What is different is your child.</p>
          {covered.map(c => (
            <div key={c} id={`age-${c}`} style={{ scrollMarginTop: '88px' }}>
              <h3 style={H3}>Is {app.name} safe for {aAge(c)}?</h3>
              <p style={P}>{gapSentence(app, c)} {AGE_NOTES[c as Age].changes}</p>
              <p style={P}><strong style={{ color: 'var(--ink)' }}>This month:</strong> {AGE_NOTES[c as Age].thisMonth}</p>
              <p style={SMALL}>Most {c} year olds are in {AGE_NOTES[c as Age].years}.</p>
            </div>
          ))}
        </section>
      )}

      <div style={{ marginTop: '44px' }}>
        <ReadinessCheck
          slug={app.slug}
          presetAge={age}
          app={{ name: app.name, minAge: app.minAge.gapAge, rule: app.minAge.rule, firstControl: leadControl(app), hasUnderAgeOption: !!app.underAge.text, underAgeText: lowerFirst(app.underAge.text) }}
        />
      </div>

      {under && app.underAge.text && (
        <section aria-labelledby="younger">
          <h2 id="younger" style={H2}>Under {app.minAge.gapAge}: what {app.maker} offers instead</h2>
          <p style={P}>{app.underAge.text}{app.underAge.sourceUrl && <> <a href={app.underAge.sourceUrl} rel="noopener" target="_blank" style={LINK}>Source</a></>}</p>
        </section>
      )}

      <section aria-labelledby="setup">
        <h2 id="setup" style={H2}>{age ? `Setting up ${app.name} for ${aAge(age)}` : `Setting up ${app.name} for your child`}</h2>
        <p style={P}>{under ? `If ${app.name} is part of your child's life before ${app.minAge.gapAge}, set it up together, with these steps done before they use it on their own.` : 'Do these together, side by side, before they use it on their own. Your child seeing what each setting does is half the point.'}</p>
        {/* The global reset strips list numbers, so the steps read as loose
            indented paragraphs. Drawn numbers make them a sequence to follow
            with the phone in the other hand (28 November 2026). */}
        <ol style={{ listStyle: 'none', margin: '4px 0 12px', padding: 0, maxWidth: '64ch' }}>
          {app.setupSteps.steps.map((s, i) => (
            <li key={i} style={{ display: 'grid', gridTemplateColumns: '30px 1fr', columnGap: '12px', alignItems: 'start', margin: '0 0 12px' }}>
              <span aria-hidden style={{ width: '28px', height: '28px', marginTop: '1px', borderRadius: '50%', background: 'var(--ink)', color: 'var(--white)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)' }}>{i + 1}</span>
              <span style={{ ...P, margin: 0 }}>
                {s}
                {(() => {
                  // The maker's own film of this step, where one exists
                  // (lib/app-safety/maker-videos.ts). A link out, never a
                  // copy: the film and the screens in it are theirs.
                  const film = videoForStep(app.slug, s)
                  return film && (
                    <a href={film.url} rel="noopener" target="_blank" aria-label={`${film.title}, a video by ${makerVideos!.by} on YouTube`} data-track="app-page-maker-video" className={css.film}>
                      <span aria-hidden className={css.filmPlay} />
                      Watch {makerVideos!.by}&apos;s own video
                    </a>
                  )
                })()}
              </span>
            </li>
          ))}
        </ol>
        {makerVideos?.page && (
          <p style={P}>{makerVideos.page.line} <a href={makerVideos.page.url} rel="noopener" target="_blank" data-track="app-page-maker-video" style={LINK}>{makerVideos.page.label}</a>.</p>
        )}
        <p style={SMALL}>From <a href={app.setupSteps.sourceUrl} rel="noopener" target="_blank" style={LINK}>{app.maker}&apos;s own help pages</a>. Menus move after updates, so the names may differ slightly.</p>

        {walk && walkPlatform && <DigiWalkCard href={walk} walkKey={app.slug} name={app.name} minutes={walkPlatform.minutes} track="app-page-walk" />}

        {consoles.length > 0 && (
          <>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '30px 0 4px' }}>On a console, the console&apos;s settings too</h3>
            <p style={{ ...P, margin: '0 0 6px' }}>The console has its own settings for play time and spending, set from your phone or the maker&apos;s website:</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {consoles.map(c => (
                <li key={c.slug}><Link href={devicePath(c.slug)} data-track={`app-page-device-${c.slug}`} style={ROW}>{c.h1}</Link></li>
              ))}
            </ul>
          </>
        )}

        {app.controls.length > 0 && (
          <>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '30px 0 8px' }}>The parental controls {app.name} has</h3>
            <dl style={{ margin: 0 }}>
              {app.controls.map(c => (
                <div key={c.name} style={{ padding: '12px 0', borderTop: '1px solid var(--border)' }}>
                  <dt style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 'var(--text-md)' }}>{c.name}</dt>
                  <dd style={{ ...P, margin: '2px 0 0' }}>{c.what} <a href={c.sourceUrl} rel="noopener" target="_blank" style={{ ...LINK, ...SMALL }}>Source</a></dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </section>

      {/* The guides for what comes up with this app, moved up from the foot
          of More on this (30 November 2026). The app pages had 221 views in
          the week to 30 November and the guides had 1: the links were there,
          below nearby ages and similar apps, where nobody reached them. */}
      {guides.length > 0 && (
        <section aria-labelledby="comes-up">
          <h2 id="comes-up" style={H2}>When it comes up at home</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {guides.map(g => (
              <li key={g.slug}><Link href={`/guides/${g.slug}`} data-track={`app-page-guide-${g.slug}`} style={{ ...ROW, minHeight: '48px', padding: '10px 0', borderTop: '1px solid var(--border)', fontFamily: 'var(--font-display)', fontWeight: 800, lineHeight: 1.35, textDecoration: 'none' }}>{g.question}</Link></li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="how-it-works">
        <h2 id="how-it-works" style={H2}>How {app.name} is designed</h2>
        <p style={P}>Most of what parents worry about comes from a few design choices. Knowing them tells you which setting matters.</p>
        <dl style={{ margin: 0 }}>
          {app.risks.map(r => (
            <div key={r.title} style={{ padding: '12px 0', borderTop: '1px solid var(--border)' }}>
              <dt style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 'var(--text-md)' }}>{r.title}</dt>
              <dd style={{ ...P, margin: '2px 0 0' }}>{r.detail}{r.sourceUrl && <> <a href={r.sourceUrl} rel="noopener" target="_blank" style={{ ...LINK, ...SMALL }}>Source</a></>}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* One card of rows that open, with where the answers come from said
          once under the heading (7 December 2026 rebuild). The questions are
          the ones parents ask on Mumsnet, from the weekly question sweep. */}
      <section aria-labelledby="faq">
        <h2 id="faq" style={H2}>Questions parents ask about {app.name}</h2>
        <p style={{ ...SMALL, margin: '0 0 14px' }}>Answered from {app.maker}&apos;s own pages, checked on {formatDate(app.checked)}.</p>
        <div className={css.faq}>
          {qa.map(f => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p className={css.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {pageScripts.length > 0 && (
        <section aria-labelledby="words" style={{ marginTop: '56px' }}>
          <h2 id="words" style={{ ...H2, margin: '0 0 10px' }}>The words for tonight</h2>
          <p style={P}>Scripts for this, written for {age ? `${age} year olds` : 'this age'}. Open one, read it once, and you have the first line ready.</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
            {pageScripts.map(s => (
              <li key={s.id}>
                <Link href={`/say/${s.id}`} data-track="app-page-script" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px', minHeight: '56px', padding: '12px 16px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '14px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.35, color: 'var(--ink)' }}>
                  <span>{s.title}</span>
                  <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'underline', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>Read it</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <AuthorCard maker={app.maker} checked={formatDate(app.checked)} />

      <section aria-labelledby="more" style={{ marginTop: '48px' }}>
        <h2 id="more" style={{ ...H2, fontSize: 'var(--text-xl)', margin: '0 0 12px' }}>More on this</h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', columnGap: '24px' }}>
          {age && <li><Link href={appPath(app.slug)} style={ROW}>{app.name} at every age</Link></li>}
          {similar.map(s => (
            <li key={s.slug}><Link href={age ? ageHref(s.slug, age) : appPath(s.slug)} style={ROW}>Is {s.name} safe{age ? ` for ${aAge(age)}` : ' for children'}?</Link></li>
          ))}
          {/* The first phone pages had no Google impressions at all by 20 December
              2026, while the app pages had 48,697, so the app pages lead to them. */}
          <li>{isPhoneAge(age)
            ? <Link href={phonePath(age)} data-track="app-page-phone-age" style={ROW}>{phoneTitle(age)}</Link>
            : <Link href={PHONE_HUB_PATH} data-track="app-page-phone-hub" style={ROW}>Should my child have a phone?</Link>}</li>
          <li><Link href={HUB_PATH} style={ROW}>Every app in the guide</Link></li>
          <li><Link href={AGE_TABLE_PATH} style={ROW}>Every app&apos;s minimum age in one table</Link></li>
        </ul>
      </section>

      <section aria-labelledby="sources" style={{ marginTop: '44px' }}>
        <h2 id="sources" style={{ ...H2, fontSize: 'var(--text-lg)', margin: '0 0 8px' }}>Sources</h2>
        <ul style={{ ...SMALL, listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '4px' }}>
          {sources(app).map(s => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" style={LINK}>{s.label}</a></li>)}
        </ul>
        <p style={{ ...SMALL, marginTop: '12px' }}>Guided Childhood is independent of {app.maker}. Apps change their settings often; tell us at hello@guidedchildhood.com if something here has moved.</p>
      </section>

      {/* The page ends at the stage check (28 November 2026 quality pass).
          The related pages and the sources sat after the plan, so the last
          screen of every app page was a list of links; they now come first. */}
      <section aria-labelledby="next" style={{ marginTop: '56px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(22px, 4vw, 32px)' }}>
        <h2 id="next" style={{ ...H2, margin: '0 0 10px' }}>One app is one part of it</h2>
        <p style={P}>Guided Childhood is the plan for all of it, ten minutes at a time from 4 to 16: the words for the arguments, a plan for your child&apos;s age, and their own app where jobs earn the screen time you agree.</p>
        <Link href={checkHref(app.slug, age)} className="btn btn-gold" data-track="app-page-cta" style={{ minHeight: '48px' }}>Find your child&apos;s stage</Link>
        <p style={{ ...SMALL, margin: '12px 0 0' }}>Three questions, no sign up.</p>
      </section>

      <div style={{ marginTop: '28px' }}>
        <MagnetGate
          slug="starter-pack"
          heading="Or start on paper: the free Starter Pack"
          sub="The jobs you agree together, a star chart for the fridge and the tokens to cut out. Free to print, sent to your inbox."
        />
      </div>

    </main>
  )
}

function sources(app: AppEntry): { label: string; url: string }[] {
  const out: { label: string; url: string }[] = []
  const add = (label: string, url: string) => { if (url && !out.some(o => o.url === url)) out.push({ label, url }) }
  add(app.minAge.sourceName, app.minAge.sourceUrl)
  add(`${app.name} on the App Store`, app.ratings.appStore.url)
  add(`${app.name} on Google Play`, app.ratings.googlePlay.url)
  add(`PEGI rating for ${app.name}`, app.ratings.pegi.url)
  add(`${app.maker} help: setting up ${app.name}`, app.setupSteps.sourceUrl)
  for (const c of app.controls) add(`${app.maker}: ${c.name}`, c.sourceUrl)
  for (const r of app.risks) add(`${app.maker}: ${r.title}`, r.sourceUrl)
  add(`${app.maker}: for younger children`, app.underAge.sourceUrl)
  return out
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** "10, 11 and 12". */
function joinAges(ages: number[]): string {
  return ages.length <= 1 ? ages.join('') : `${ages.slice(0, -1).join(', ')} and ${ages[ages.length - 1]}`
}

function lowerFirst(s: string): string {
  return s ? s[0].toLowerCase() + s.slice(1) : s
}
