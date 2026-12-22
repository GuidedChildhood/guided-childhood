import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/seo/meta'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SharedLessonStart from '@/components/school/SharedLessonStart'
import { parseSlides, visibleSlides } from '@gc/shared/lesson-slides'
import { characterKeyFor, registerFor } from '@gc/shared/friend-register'
import { createAdminClient } from '@/lib/supabase/admin'
import { getStarLessonForShare, listStarLessons } from '@/lib/quests/star-lesson-catalogue'
import { shareTeaser, shareFull } from '@/lib/school/share'
import { isTryModule, sampleSlides } from '@/lib/content/try-lessons'
import { LandingTop, EYEBROW, BODY } from '@/components/marketing/EmailLanding'
import SamplePath from '@/components/marketing/SamplePath'

// TRY A LESSON, NO ACCOUNT (Justin, 26 November 2026).
//
// One real lesson per stage, open to anyone, linked from the homepage cards.
// The same together deck and the same parent note a family gets when a school
// shares a lesson (app/(marketing)/from-school), without the account door,
// for the five modules in lib/content/try-lessons.ts and nothing else. Any
// other module id is a 404 before the database is asked anything.
//
// Read with the admin client because migration 275 took the curriculum away
// from anonymous reads; getStarLessonForShare selects only the safe columns
// (no teacher notes, no DSL note). The player records nothing.

export const dynamic = 'force-dynamic'

type Params = Promise<{ module: string }>

async function load(params: Params) {
  const { module: raw } = await params
  const moduleId = decodeURIComponent(raw)
  if (!isTryModule(moduleId)) return null
  try {
    const admin = createAdminClient()
    const row = await getStarLessonForShare(admin, moduleId)
    if (!row) return null
    // The stage's own lessons in the curriculum's order, titles only, for the
    // path under the sample. A failed read just leaves the path out.
    const all = await listStarLessons(admin).catch(() => null)
    const stage = (all ?? []).filter(l => l.key_stage && l.key_stage === row.key_stage)
    return { moduleId, row, stage }
  } catch { return null }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const hit = await load(params)
  const title = hit ? `Try a lesson: ${hit.row.title}` : 'Try a lesson'
  // Each sample names its own lesson (search review, 21 December 2026): all
  // five carried one description, so a search engine read them as one page.
  const description = hit
    ? `${hit.row.title}: the first part of a real lesson to go through with your child at home, free, no account.`
    : 'The first part of a real Guided Childhood lesson to go through with your child at home, free, no account.'
  // Indexed since 30 November 2026 (Justin): Google flagged these five as
  // "Excluded by noindex", and a real lesson is what a parent or teacher
  // searching the topic should find. Only the five ids in try-lessons.ts
  // resolve, and only the together deck is shown, so nothing private is
  // opened to search. A module that fails to load stays out of the index.
  if (!hit) return { title, description, robots: { index: false, follow: true } }
  return pageMetadata({ title, description, path: `/try/${hit.moduleId}`, type: 'article' })
}

const card: React.CSSProperties = {
  background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '18px 20px',
}
const label: React.CSSProperties = { ...EYEBROW, color: 'var(--ink-muted)', marginBottom: 8 }

function NoteCard({ title, children, quote = false }: { title: string; children: React.ReactNode; quote?: boolean }) {
  return (
    <div style={card}>
      <p style={label}>{title}</p>
      <p style={{ ...BODY, color: 'var(--ink)', fontStyle: quote ? 'italic' : 'normal' }}>{quote ? <>&ldquo;{children}&rdquo;</> : children}</p>
    </div>
  )
}

// How a lesson works at home, said once, short. The from-school page's
// "go through it together" wording, as steps.
const HOW = [
  ['Sit together', 'One screen, you and your child. Pick a few quiet minutes, not the middle of an argument.'],
  ['Go through the slides', 'The friend on screen does the talking. You read along, answer the questions together and stop wherever you like.'],
  ['Ask the question tonight', 'The note below gives you one question to ask later.'],
]

export default async function TryLessonPage({ params }: { params: Params }) {
  const hit = await load(params)
  if (!hit) notFound()

  const { moduleId, row, stage } = hit
  const teaser = shareTeaser(row)
  const full = shareFull(row)
  const whole = visibleSlides(parseSlides(row.slides) ?? [], 'together').slides
  // Only the first part is sent to the browser, then one closing slide that
  // says so and points at the path below.
  const sample = sampleSlides(whole)
  const slides: typeof whole = sample.held > 0
    ? [...sample.slides, { type: 'concept', phase: 'close', heading: 'That is the sample', body: `There are ${sample.held} more slides in this lesson: the rest of the teaching, the practice and the two questions that show it has landed. Close this to see the lessons that come before and after it.` } as (typeof whole)[number]]
    : whole
  const path = `/try/${encodeURIComponent(moduleId)}`

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100dvh' }}>
      <LandingTop signInHref="/login" />

      <div style={{ maxWidth: 680, margin: '0 auto', padding: 'clamp(16px, 4vw, 40px) 20px clamp(64px, 9vw, 96px)' }}>
        <p style={{ ...EYEBROW, marginBottom: 10 }}>{teaser.yearBand ? `A sample lesson for ${teaser.yearBand}` : 'A sample lesson'}</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.8rem, 5.8vw, 2.6rem)', letterSpacing: '-0.025em', lineHeight: 1.1, color: 'var(--ink)', margin: '0 0 12px' }}>
          {teaser.title}
        </h1>
        <p style={{ ...BODY, marginBottom: 22 }}>
          The first part of a real lesson from the road to 16, the same one schools teach, worded for a child and a grown up on one screen. Free, no account, and nothing is saved.
        </p>

        {teaser.learned && (
          <div style={{ marginBottom: 24 }}>
            <NoteCard title="By the end, your child can">{teaser.learned}</NoteCard>
          </div>
        )}

        <section aria-label="How it works at home" style={{ marginBottom: 28 }}>
          <p style={{ ...EYEBROW, marginBottom: 10 }}>How it works at home</p>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
            {HOW.map(([title, body], i) => (
              <li key={title} style={{ ...card, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span aria-hidden style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: 'var(--terracotta)', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 900, display: 'grid', placeItems: 'center' }}>{i + 1}</span>
                <span>
                  <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--ink)', marginBottom: 2 }}>{title}</span>
                  <span style={{ ...BODY, display: 'block' }}>{body}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {slides.length > 0 && (
          <section aria-label="The lesson" style={{ marginBottom: 32 }}>
            <SharedLessonStart
              lessonId={row.id}
              slides={slides}
              startLabel="Start the sample"
              sampleEnd={{ href: '/starter-pack', label: "Find my child\u2019s stage" }}
              backHref={path}
              character={characterKeyFor(row.character_cast)}
              register={registerFor(row.key_stage)}
            />
          </section>
        )}

        <div style={{ display: 'grid', gap: 12, marginBottom: 32 }}>
          {teaser.askAtHome && <NoteCard title="Ask at home tonight" quote>{teaser.askAtHome}</NoteCard>}
          {/* One note is open. The rest of the parent note comes with the full
              lesson, and is named here so a parent knows it exists. */}
          {(full.listenFor || full.thenAsk || full.sayThis || full.tryThis) && (
            <NoteCard title="With the full lesson">What to listen for in their answer, what to ask next, the words to say tonight and one thing to try at home.</NoteCard>
          )}
        </div>

        <SamplePath stage={stage} moduleId={moduleId} />
      </div>
    </div>
  )
}
