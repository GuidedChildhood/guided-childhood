import type { Metadata } from 'next'
import { comebackTokenValid, checkComeback } from '@/lib/comeback'
import { WelcomeBackOffer, WelcomeBackNotice as Notice } from '@/components/comeback/WelcomeBack'
import { comebackDb } from '@/lib/comeback-db'
import { getTrialConfig } from '@/lib/config/trial'

// THE FREE WEEK BACK, AS A PAGE (Justin, 28 November 2026: "make sure pages
// highest quality, non AI ... look super professional").
//
// The link in win back 2 and 3 lands here (via /api/comeback, so links already
// in inboxes keep working). Shaped on the 5 Minute Journal "how your free trial
// works" screen and Duolingo's trial offer on Mobbin: the mascot, a short
// timeline that says exactly what happens and when it ends, one chunky button,
// and the reassurance under it. Translated into our cream, butter, Nunito and
// the existing DiGi art, never a copy of either.
//
// Viewing grants nothing. The button POSTs to /api/comeback, so a mail scanner
// that opens the link cannot spend a family's one chance.

export const metadata: Metadata = {
  title: 'A free week back',
  robots: { index: false, follow: false },
}

export default async function WelcomeBackPage({ searchParams }: { searchParams: Promise<{ u?: string; k?: string; e?: string }> }) {
  const { u, k, e } = await searchParams
  if (!comebackTokenValid(u, k)) {
    return <Notice title="This link has expired" body="It may have been copied only in part. The button in the email from Justin still works." />
  }

  const { days } = await getTrialConfig()
  const state = await checkComeback(comebackDb(), u!, Date.now(), days)
  if (state.kind === 'missing') return <Notice title="This link has expired" body="We could not find that account. The button in the email from Justin still works." />
  if (state.kind === 'refused' && state.reason === 'paying') return <Notice title="You already have everything" body="Your plan is active, so there is nothing to unlock. It is all waiting in your dashboard." />
  if (state.kind === 'refused' && state.reason === 'still_free') return <Notice title="Your free days are still running" body="Everything is open for you right now, so keep this week for another time." />
  if (state.kind === 'refused') return <Notice title="Your free week has been used" body="Each family gets one free week back, and yours has gone. Everything you set up is saved, and the plans are on the upgrade page whenever you want them." />

  return <WelcomeBackOffer u={u!} k={k!} e={e} />
}
