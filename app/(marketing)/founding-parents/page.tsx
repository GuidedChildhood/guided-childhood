import type { Metadata } from 'next'
import { foundingTestState, foundingTestTokenValid } from '@/lib/founding-test'
import { foundingTestDb } from '@/lib/founding-test-db'
import { FoundingParentsOffer } from '@/components/comeback/FoundingParents'
import { WelcomeBackNotice as Notice } from '@/components/comeback/WelcomeBack'

// Viewing grants nothing: mail scanners open links before a parent does. The
// button posts to /api/founding-test.

export const metadata: Metadata = { title: 'Founding parents', robots: { index: false, follow: false } }

export default async function FoundingParentsPage({ searchParams }: { searchParams: Promise<{ u?: string; k?: string; e?: string }> }) {
  const { u, k, e } = await searchParams
  const state = foundingTestTokenValid(u, k) ? await foundingTestState(foundingTestDb(), u!) : 'missing'
  if (state === 'missing') return <Notice title="This link does not work" body="It may have been copied only in part. Try it again from the email, or reply to Justin." />
  if (state === 'paying') return <Notice title="You already have everything" body="Your plan is active, so there is nothing to open." />
  if (state === 'used') return <Notice title="You have already started" body="Your fourteen days began when you first tapped the button. Your dashboard shows the day they end." />
  return <FoundingParentsOffer u={u!} k={k!} e={e} />
}
