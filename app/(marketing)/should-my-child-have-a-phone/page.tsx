import type { Metadata } from 'next'

import AgeHub from '@/components/age-questions/AgeHub'
import { PHONE_HUB } from '@/lib/age-questions/hubs'
import { pageMetadata } from '@/lib/seo/meta'

// The hub for /should-my-<age>-year-old-have-a-phone, ages 8 to 14 (28 November 2026).
export const metadata: Metadata = pageMetadata({
  title: PHONE_HUB.metaTitle,
  description: PHONE_HUB.description,
  path: '/should-my-child-have-a-phone',
  type: 'article',
})

export default function Page() {
  return <AgeHub kind="phone" />
}
