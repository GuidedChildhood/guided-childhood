import HowDidItGo from '@/components/asks/HowDidItGo'

// The page behind the day one email, with a made up link. ?b=2 opens it as a
// tapped face does. Nothing here can save: the link is not signed.
export const metadata = { robots: { index: false, follow: false } }

export default async function Page({ searchParams }: { searchParams: Promise<{ b?: string }> }) {
  const { b } = await searchParams
  return (
    <main style={{ minHeight: '100dvh', background: 'var(--cream)', padding: '32px 16px 64px', fontFamily: 'var(--font-body)' }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        <HowDidItGo link={{ u: 'x', c: 'x', d: '2027-01-05', k: 'x' }} label="Coming off screens" words="/dashboard/scripts/category/screen-time" first={Number(b) || 0} />
      </div>
    </main>
  )
}
