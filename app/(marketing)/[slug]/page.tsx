import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import AppSafetyPage from '@/components/app-safety/AppSafetyPage'
import PhoneAgePage from '@/components/age-questions/PhoneAgePage'
import ScreenTimeAgePage from '@/components/age-questions/ScreenTimeAgePage'
import { PHONE_NOTES } from '@/lib/age-questions/phone'
import { SCREEN_NOTES } from '@/lib/age-questions/screen-time'
import { ageQuestionSegments, parseAgeQuestion, phonePath, phoneTitle, screenPath, screenTitle } from '@/lib/age-questions/paths'
import { APPS, appBySlug } from '@/lib/app-safety/apps'
import { agePath, appPageTitle, appPath, parseSegment } from '@/lib/app-safety/content'
import { appDescription } from '@/lib/app-safety/description'
import { searchSnippet } from '@/lib/app-safety/snippets'
import { isKeptAge } from '@/lib/app-safety/age-keepers'
import { AGES, type Age } from '@/lib/app-safety/types'
import { pageMetadata } from '@/lib/seo/meta'

// THE APP SAFETY PAGES: /is-<app>-safe and /is-<app>-safe-for-<age>-year-old.
//
// Next cannot put a parameter inside a segment (is-[app]-safe), so this one
// top level segment is built for exactly the pages in lib/app-safety/apps.ts
// and nothing else: generateStaticParams lists them all, every one is static
// HTML made at build, and dynamicParams = false makes any other top level
// address a 404, exactly as it was before this route existed. Static routes
// (/guides, /join and the rest) always win over a dynamic one, so none of them
// can be shadowed.
//
// The age question pages share the segment (28 November 2026):
// /should-my-<age>-year-old-have-a-phone and
// /how-much-screen-time-for-a-<age>-year-old, listed the same way from
// lib/age-questions/paths.ts, so every other address still 404s.

export const dynamicParams = false

export function generateStaticParams() {
  return APPS.flatMap(app => [
    { slug: appPath(app.slug).slice(1) },
    // Only the kept age pages (lib/app-safety/age-keepers.ts, 10 December
    // 2026). Every other age address is a 308 in next.config.ts, which runs
    // before this route, so it never reaches the 404 below.
    ...AGES.filter(age => isKeptAge(app.slug, age)).map(age => ({ slug: agePath(app.slug, age).slice(1) })),
  ]).concat(ageQuestionSegments().map(slug => ({ slug })))
}

function resolve(segment: string) {
  const parsed = parseSegment(segment)
  if (!parsed) return null
  const app = appBySlug(parsed.slug)
  if (!app) return null
  if (parsed.age !== null && !(AGES as readonly number[]).includes(parsed.age)) return null
  if (parsed.age !== null && !isKeptAge(app.slug, parsed.age)) return null
  return { app, age: parsed.age as Age | null }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const segment = (await params).slug
  const question = parseAgeQuestion(segment)
  if (question) {
    return question.kind === 'phone'
      ? pageMetadata({ title: phoneTitle(question.age), description: PHONE_NOTES[question.age].description, path: phonePath(question.age), type: 'article' })
      : pageMetadata({ title: screenTitle(question.age), description: SCREEN_NOTES[question.age].description, path: screenPath(question.age), type: 'article' })
  }
  const hit = resolve(segment)
  if (!hit) return {}
  const { app, age } = hit
  // A search result written to be clicked, for the apps lib/app-safety/snippets.ts
  // lists (Roblox first, 1 December 2026); every other app keeps the question.
  const snippet = searchSnippet(app, age)
  if (snippet) {
    return pageMetadata({
      title: snippet.title,
      absoluteTitle: true,
      description: snippet.description,
      path: age ? agePath(app.slug, age) : appPath(app.slug),
      type: 'article',
    })
  }
  return pageMetadata({
    // The question a parent types, and nothing after it: with the template's
    // " | Guided Childhood" every app title stays under 60 characters, where
    // Google stops cutting it off (Ahrefs audit, 23 November 2026: 281 titles
    // too long, these 220 among them). `npm run seo-titles` holds the line.
    title: appPageTitle(app, age),
    description: appDescription(app, age),
    path: age ? agePath(app.slug, age) : appPath(app.slug),
    type: 'article',
  })
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const segment = (await params).slug
  const question = parseAgeQuestion(segment)
  if (question) return question.kind === 'phone' ? <PhoneAgePage age={question.age} /> : <ScreenTimeAgePage age={question.age} />
  const hit = resolve(segment)
  if (!hit) notFound()
  return <AppSafetyPage app={hit.app} age={hit.age} />
}

