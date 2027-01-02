import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo/meta'
import { SHEET_LIST, sheetPreview } from '@/lib/problem-sheets/list'
import { guideBySlug } from '@/lib/content/guides'
import SheetDownload from '@/components/problem-sheets/SheetDownload'

// TEN TONIGHT SHEETS (2 January 2027). One page of paper for each of the ten
// screen problems parents raise most. Each is its guide's own answer, so the
// tile offers both: take the sheet, or read the whole thing.

export const metadata: Metadata = pageMetadata({
  title: 'Ten free sheets for the ten hardest screen moments',
  description: 'Free printable sheets for parents: gaming, meltdowns, phones in bedrooms, strangers, group chats, AI chatbots and more. The words to say, five steps and the research on the back.',
  path: '/free/tonight-sheets',
  image: sheetPreview('child-cannot-stop-gaming'),
})

const H1: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 2.8rem)', letterSpacing: '-0.03em', lineHeight: 1.08, margin: '0 0 12px', color: 'var(--ink)' }
const EYEBROW: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', margin: '0 0 10px' }
const LEAD: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '0 0 26px', maxWidth: 640 }
const TILE: CSSProperties = { background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: 14, display: 'flex', flexDirection: 'column' }
const MORE: CSSProperties = { display: 'flex', alignItems: 'center', minHeight: 48, fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: 3 }

export default function TonightSheetsPage() {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '44px 18px 80px' }}>
      <p style={EYEBROW}>Free, no sign up</p>
      <h1 style={H1}>What to say tonight</h1>
      <p style={LEAD}>
        Ten sheets for the ten screen problems parents ask about most. The words to say and five steps on the front, and what the research really shows on the back.
      </p>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: 20 }}>
        {SHEET_LIST.map((x, i) => (
          <li key={x.slug} style={TILE}>
            {/* The top of the sheet only, so ten of them are not a mile of scrolling on a phone. */}
            <Image src={sheetPreview(x.slug)} alt="" width={745} height={1053} sizes="(max-width: 600px) 92vw, 290px" priority={i < 2}
              style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', objectPosition: 'top', display: 'block', borderRadius: 8, border: '1.5px solid var(--border)' }} />
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', lineHeight: 1.2, minHeight: '2.4em', display: 'flex', alignItems: 'flex-end', margin: '12px 0 2px', color: 'var(--ink)' }}>{x.title}</h2>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '0 0 14px' }}>{guideBySlug(x.slug)?.ages}</p>
            <div>
              <SheetDownload slug={x.slug} title={x.title} from="free" />
              <Link href={`/guides/${x.slug}`} style={MORE} aria-label={`Read the full answer: ${x.title}`}>Read the full answer</Link>
            </div>
          </li>
        ))}
      </ul>
      <section style={{ marginTop: 44 }}>
        <h2 style={{ ...H1, fontSize: 'var(--text-2xl)' }}>Not sure which one you need?</h2>
        <p style={{ ...LEAD, margin: '0 0 10px' }}>The free stage check takes three questions and shows you what matters most at your child&rsquo;s age.</p>
        <Link href="/starter-pack" data-track="tonight-sheets-foot" style={{ ...MORE, fontWeight: 800, fontSize: 'var(--text-md)' }}>Take the stage check</Link>
      </section>
    </div>
  )
}
