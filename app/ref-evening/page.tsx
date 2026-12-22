import EveningAsk from '@/components/push/EveningAsk'

// Layout fixture for the one question after the plan choice. ?view=iphone, on
// or no draws the other faces. 404s in production, like every ref-* page.
export const dynamic = 'force-dynamic'

export default async function RefEvening({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams
  return (
    <main style={{ background: 'var(--cream)', minHeight: '100dvh' }}>
      <EveningAsk userId="fixture" start={view === 'iphone' || view === 'on' || view === 'no' ? view : 'ask'} />
    </main>
  )
}
