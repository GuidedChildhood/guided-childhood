import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/seo/meta'

// The stage check page is a client component, which cannot export metadata, so
// it went out under the home page's title and with no canonical. This layout
// only names it; it renders nothing of its own.
export const metadata: Metadata = pageMetadata({
  title: 'Free screen time plan for your child\'s age',
  description: 'The Guided Childhood stage check is a free screen time plan for your child\'s age. Answer three questions and you see the words to use tonight and the plan, before you sign up.',
  path: '/starter-pack',
})

export default function StarterPackLayout({ children }: { children: React.ReactNode }) {
  return children
}
