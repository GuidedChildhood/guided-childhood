import type { Metadata } from 'next'
import Link from 'next/link'
import { MODULE_COUNT, FLAGGED_MODULES } from '@gc/shared/schools-curriculum'
import { PILOT_AREA, PILOT_PLACES, PILOT_REGION, PILOT_ROUND, placesInWords, placesInWordsCap } from '@/lib/pilot'
import { pilotPlacesLeft } from '@/lib/pilot-places'
import { TASTER_MODULES } from '@/lib/taster'
import PilotForm from './PilotForm'
import { pilotSource, pilotAttribution } from '@/lib/pilot-source'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'

// THE PILOT PAGE. Open to the world, the door every "Request a pilot" button
// on the site goes through (the schools review, decision 2: bring the request
// into the product). It used to be a Mailchimp form in a new tab.
//
// A pilot is two lessons, free, for one term, matched to the phase the school
// teaches (Justin, 14 September 2026: the pilot has to make paying customers,
// not give the scheme away). Five places, all for West Country schools this
// spring, run as one group (Justin, 22 December 2026). The number, the round and the area are read from
// lib/pilot.ts and the places left are counted from the requests themselves,
// so the page can never claim a place it does not have. When the places are
// gone the form stays open and says so: the next round starts with whoever
// asks.

export const metadata: Metadata = {
  title: 'Request a free pilot',
  description: `The online side of RSHE and bringing parents with you, without the extra staff time. Teach two lessons free for one term, with the parent pack. ${placesInWordsCap()} places for ${PILOT_REGION} schools ${PILOT_ROUND}, no card, no contract, no pupil data.`,
  alternates: { canonical: 'https://schools.guidedchildhood.com/pilot' },
}

export const dynamic = 'force-dynamic'

const eyebrow: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)',
}
const body: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.7,
}

export default async function PilotPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams
  // The lesson whose Request a pilot button brought them here, if any.
  const from = pilotSource(typeof query.from === 'string' ? query.from : null)
  // The post that brought them, if its link said so: ?src= and the utm_*
  // values, cleaned to slugs (lib/pilot-source pilotAttribution).
  const source = pilotAttribution(query)
  const left = await pilotPlacesLeft()
  const full = left !== null && left <= 0

  const included = [
    'Two lessons matched to the phase you teach (four for an all through school, its primary pair and its secondary pair), on one code for the whole staff room',
    'The classroom player with the word for word script on every slide',
    'Every printable for both: the pack, the pupil booklet, the organiser, the two quizzes, the learning record',
    `The compliance Hub, the RSHE mapping matrix and the ${FLAGGED_MODULES.length} staff briefings`,
    `The map of all ${MODULE_COUNT} modules, Reception to Year 13, open to read`,
    'The parent pack for your newsletter: what each lesson covers and the question to ask at home, so parents hear at home what pupils hear in class',
    'One short call each half term with Justin and the other pilot schools',
    'A reply within two working days, usually the same day',
  ]

  return (
    <main style={{ minHeight: '100vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <div style={{ maxWidth: '980px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(28px, 5vw, 64px)', alignItems: 'start' }}>
        <div>
          <p style={{ ...eyebrow, marginBottom: '12px' }}>A free one term pilot</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.hero, color: 'var(--ink)', marginBottom: 'var(--space-4)', textWrap: 'balance' }}>
            Teach it for a term. Decide after.
          </h1>
          {/* THE TWO JOBS FIRST (23 November 2026). Oak's partnerships lead:
              schools hear from a lot of EdTech, so lead with what very few do,
              the online side of RSHE and bringing parents with you, and the
              staff time both cost (plans/2026-11-23-oak-call-notes.md). */}
          <p style={{ ...body, marginBottom: '14px' }}>
            Two parts of RSHE take far more staff time than they should: teaching the online safety content well when it is not your specialism, and bringing parents with you on phones and social media. This is built for both.
          </p>
          <p style={{ ...body, marginBottom: '14px' }}>
            The first {placesInWords(PILOT_PLACES)} {PILOT_REGION} schools get two lessons free for a term, matched to the phase they teach, with every printable and the Hub. No card, no contract, no pupil data.
          </p>
          <p style={{ ...body, marginBottom: '14px' }}>
            All {placesInWords(PILOT_PLACES)} run as one group {PILOT_ROUND}, so you can compare notes with a school near you: {PILOT_AREA}. Somewhere else? Ask anyway, and you are first in line for the next round.
          </p>
          <p style={{ ...body, marginBottom: '22px' }}>
            At the end of the term you carry on with a licence or you stop, and either way we will have learned something from you.
          </p>

          {/* THE TEACHER START FILM (24 November 2026). The real site: the
              school code, pick your year, press Teach, and the player with the
              words to say. Silent, so it starts muted and the captions carry it.
              Made in the walkthrough film engine from real screens with a made
              up code: videos/2026-11-24-schools-teacher-start.

              Two cuts, one shown. A 16:9 film in a phone wide column is a strip
              about 200px tall with its captions too small to read, which is how
              it looked on 24 November ("squashed and horizontal"). Most teachers
              open the invitation on a phone, so a phone gets the vertical cut,
              held below 70 percent of the screen so the button under it is still
              in reach, and a wider screen gets the 16:9 cut. preload none on
              both, so the hidden one never downloads. */}
          <figure className="gc-pilot-film" style={{ margin: '0 0 26px' }}>
            <video
              className="gc-film-v"
              controls
              muted
              playsInline
              preload="none"
              poster="/films/teacher-start-poster-v.jpg"
              aria-label="The teacher start film: your school code, your year, Teach"
            >
              <source src="/films/teacher-start-v.mp4" type="video/mp4" />
            </video>
            <video
              className="gc-film-h"
              controls
              muted
              playsInline
              preload="none"
              poster="/films/teacher-start-poster.jpg"
              aria-label="The teacher start film: your school code, your year, Teach"
            >
              <source src="/films/teacher-start-h.mp4" type="video/mp4" />
            </video>
            <figcaption style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 'var(--space-2)' }}>
              A short silent film: enter your school code, choose your year, press Teach.
            </figcaption>
            <style>{`
              .gc-pilot-film video { display: block; border-radius: var(--radius-card); border: 1px solid var(--border); background: var(--white); }
              .gc-pilot-film .gc-film-v { aspect-ratio: 9 / 16; height: min(70vh, 640px); width: auto; max-width: 100%; margin: 0 auto; }
              .gc-pilot-film .gc-film-h { display: none; width: 100%; aspect-ratio: 16 / 9; }
              @media (min-width: 720px) {
                .gc-pilot-film .gc-film-v { display: none; }
                .gc-pilot-film .gc-film-h { display: block; }
              }
            `}</style>
          </figure>

          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: full ? 'var(--ink-muted)' : 'var(--stage-1-text)',
            background: full ? 'var(--border)' : 'var(--stage-1)', border: `1.5px solid ${full ? 'var(--border)' : 'var(--stage-1-bold)'}`,
            borderRadius: 'var(--radius-pill)', padding: '8px 14px', display: 'inline-block', marginBottom: '26px',
          }}>
            {left === null
              ? `${PILOT_PLACES} places`
              : full
                ? `The first ${placesInWords()} places are taken`
                : `${left} of ${PILOT_PLACES} places left`}
          </p>

          <div style={{ ...eyebrow, color: 'var(--ink-muted)', marginBottom: '10px' }}>What the pilot includes</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {included.map(line => (
              <li key={line} style={{ ...body, display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                <span aria-hidden style={{ color: 'var(--terracotta-dark)', fontWeight: 900, flexShrink: 0 }}>✓</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <p style={{ ...body, fontSize: 'var(--text-base)', marginBottom: 'var(--space-3)' }}>
            Part of a trust? Say so in the form, and we will set up a few of your schools together. <Link href="/trusts" style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>How it works for trusts</Link>.
          </p>
          <p style={{ ...body, fontSize: 'var(--text-base)' }}>
            Not ready to ask yet? <Link href={`/lesson/${TASTER_MODULES[0]}`} style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>Teach the sample lesson first</Link>. It is the real thing, nothing locked. Or see what your school needs in place with the <Link href="/check" style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>free online safety checklist</Link>.
          </p>
        </div>

        <PilotForm full={full} from={from} source={source} />
      </div>
    </main>
  )
}
