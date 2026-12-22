import FirstFive from '@/components/setup/FirstFive'

// Layout fixture for a new parent's first five minutes (/dashboard/setup until
// the first score is given). ?beat=ask and ?beat=saved draw the other screens,
// ?nowords=1 the version with no script for the worry. The save cannot succeed
// here, so tapping a face shows the real failure line.
//
// 404s in production via middleware, like every other ref-* page.

export const dynamic = 'force-dynamic'

export default async function RefFirstFive({ searchParams }: { searchParams: Promise<{ beat?: string; nowords?: string }> }) {
  const { beat, nowords } = await searchParams
  return (
    <main style={{ background: 'var(--cream)', minHeight: '100dvh' }}>
      <FirstFive
        concern={{ id: 'fixture', label: 'Coming off screens' }}
        childName="Teo"
        words={nowords ? null : { sayThis: 'Time is up in five minutes. You can finish what you are doing, then you turn it off yourself. I would rather you did it than me.', pushBack: 'Teo may say it is not fair, or that everyone else gets longer. Stay where you are and keep it short: “I know. It is still time. Tell me about it while we turn it off.”' }}
        start={beat === 'ask' || beat === 'saved' ? beat : 'words'}
      />
    </main>
  )
}
