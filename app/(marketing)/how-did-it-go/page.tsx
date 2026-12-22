import type { Metadata } from 'next'
import Link from 'next/link'
import { howLinkValid } from '@/lib/asks/how-did-it-go'
import { createAdminClient } from '@/lib/supabase/admin'
import { categoryForConcern } from '@/lib/content/signal-map'
import HowDidItGo from '@/components/asks/HowDidItGo'

export const metadata: Metadata = { title: 'How did it go?', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function HowDidItGoPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const p = await searchParams
  const band = Number(p.b)
  let label: string | null = null
  let words = '/dashboard/scripts'
  if (howLinkValid(p)) {
    const { data } = await createAdminClient().from('concerns').select('slug, label').eq('id', p.c).eq('user_id', p.u).maybeSingle()
    label = (data?.label as string | undefined) ?? null
    const shelf = data ? categoryForConcern(String(data.slug), label) : null
    if (shelf) words = `/dashboard/scripts/category/${shelf}`
  }
  return (
    <main style={{ minHeight: '100dvh', background: 'var(--cream)', padding: '32px 16px 64px', fontFamily: 'var(--font-body)' }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        {label ? (
          <HowDidItGo link={{ u: p.u!, c: p.c!, d: p.d!, k: p.k! }} label={label} words={words} first={Number.isInteger(band) && band >= 1 && band <= 5 ? band : 0} />
        ) : (
          <>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', color: 'var(--ink)', lineHeight: 1.15, margin: '0 0 12px' }}>This link has run out</h1>
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.55, margin: '0 0 20px' }}>You can still say how it went in the app.</p>
            <Link href="/dashboard/checkin" className="btn btn-gold">Open the check in</Link>
          </>
        )}
      </div>
    </main>
  )
}
