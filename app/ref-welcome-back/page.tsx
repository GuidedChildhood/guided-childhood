import { WelcomeBackOffer, WelcomeBackNotice } from '@/components/comeback/WelcomeBack'

// Layout fixture for the free week back page (/welcome-back), which needs a
// signed link and the database. ?used=1 shows the refusal, ?e=1 the retry line.
//
// 404s in production via middleware, like every other ref- page.

export default async function RefWelcomeBack({ searchParams }: { searchParams: Promise<{ used?: string; e?: string }> }) {
  const { used, e } = await searchParams
  if (used) return <WelcomeBackNotice title="Your free week has been used" body="Each family gets one free week back, and yours has gone. Everything you set up is saved, and the plans are on the upgrade page whenever you want them." />
  return <WelcomeBackOffer u="00000000-0000-0000-0000-000000000000" k="fixture" e={e} />
}
