import type { Metadata } from 'next'

import AgeHub from '@/components/age-questions/AgeHub'
import { SCREEN_HUB } from '@/lib/age-questions/hubs'
import { pageMetadata } from '@/lib/seo/meta'

// The hub for /how-much-screen-time-for-a-<age>-year-old, ages 4 to 15 (28 November 2026).
export const metadata: Metadata = pageMetadata({
  title: SCREEN_HUB.metaTitle,
  description: SCREEN_HUB.description,
  path: '/how-much-screen-time-should-a-child-have',
  type: 'article',
})

export default function Page() {
  return <AgeHub kind="screen" />
}
