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
const EYEBROW: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--stage-1-text)', margin: '0 0 10px' }
const LEAD: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '0 0 26px', maxWidth: 640 }
// On a phone each sheet is a row, the whole page small beside its button, so
// ten of them are a list and not a mile of pictures. Wider, they are tiles.
const CSS = `
.ts-grid { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.ts-tile { background: var(--white); border: var(--edge); border-radius: var(--radius-card); box-shadow: var(--lift); padding: 14px; display: flex; gap: 14px; align-items: flex-start; }
.ts-pic { width: 104px; height: auto; flex-shrink: 0; border-radius: 6px; border: 1.5px solid var(--border); }
.ts-body { flex: 1; min-width: 0; }
.ts-title { font-family: var(--font-display); font-weight: 900; font-size: var(--text-lg); line-height: 1.2; margin: 0 0 2px; color: var(--ink); }
.ts-last { padding: 22px 4px 0; }
@media (max-width: 600px) {
  /* After the tap, the next step runs the full width of the card. */
  .ts-tile [role=status] > div { margin-left: -120px; }
}
@media (min-width: 601px) {
  .ts-grid { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; align-items: start; }
  .ts-tile { flex-direction: column; gap: 12px; }
  .ts-pic { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: top; border-radius: 8px; }
  .ts-body { width: 100%; }
  .ts-title { min-height: 2.4em; display: flex; align-items: flex-end; }
  .ts-last { grid-column-end: span 2; align-self: center; padding: 12px 20px; }
}
`
const MORE: CSSProperties = { display: 'flex', alignItems: 'center', minHeight: 48, fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: 3 }

export default function TonightSheetsPage() {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '44px 18px 80px' }}>
      <p style={EYEBROW}>Free, no sign up</p>
      <h1 style={H1}>What to say tonight</h1>
      <p style={LEAD}>
        Ten sheets for the ten screen problems parents ask about most. The words to say and five steps on the front, and what the research really shows on the back.
      </p>
      <ul className="ts-grid">
        {SHEET_LIST.map((x, i) => (
          <li key={x.slug} className="ts-tile">
            <Image src={sheetPreview(x.slug)} alt="" width={745} height={1053} sizes="(max-width: 600px) 104px, 290px" priority={i < 3} className="ts-pic" />
            <div className="ts-body">
              <h2 className="ts-title">{x.title}</h2>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '0 0 12px' }}>{guideBySlug(x.slug)?.ages}</p>
              <SheetDownload slug={x.slug} title={x.title} from="free" />
              <Link href={`/guides/${x.slug}`} style={MORE} aria-label={`Read the full answer: ${x.title}`}>Read the full answer</Link>
            </div>
          </li>
        ))}
        {/* The stage check takes the space beside tile ten. */}
        <li className="ts-last">
          <h2 style={{ ...H1, fontSize: 'var(--text-2xl)' }}>Not sure which one you need?</h2>
          <p style={{ ...LEAD, margin: '0 0 18px' }}>The free stage check takes three questions and shows you what matters most at your child&rsquo;s age.</p>
          <Link href="/starter-pack" data-track="tonight-sheets-foot" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 52, padding: '12px 24px', borderRadius: 16, background: 'var(--terracotta)', boxShadow: '0 5px 0 var(--terracotta-dark)', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', textDecoration: 'none' }}>Take the stage check</Link>
        </li>
      </ul>
      <style>{CSS}</style>
    </div>
  )
}
