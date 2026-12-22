import { FoundingParentsLine, FoundingParentsOffer } from '@/components/comeback/FoundingParents'

// Layout fixture for /founding-parents, which needs a signed link and the
// database. ?home=1 shows the line Home carries. 404s in production.

export default async function RefFoundingParents({ searchParams }: { searchParams: Promise<{ home?: string; e?: string }> }) {
  const { home, e } = await searchParams
  if (home) return <main style={{ padding: 16, maxWidth: 560, margin: '0 auto' }}><FoundingParentsLine until="2027-01-09T09:00:00Z" /></main>
  return <FoundingParentsOffer u="00000000-0000-0000-0000-000000000000" k="fixture" e={e} />
}
