import Image from 'next/image'
import SheetDownload from './SheetDownload'
import { sheetPreview } from '@/lib/problem-sheets/list'

// The guide's answer on paper: page one shown, one button. Sits after the
// steps, which is the moment a parent knows what they want to do tonight.
export default function GuideSheet({ slug, title }: { slug: string; title: string }) {
  return (
    <section aria-labelledby="tonight-sheet" style={{ margin: '28px 0 0', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: 18, display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
      <Image src={sheetPreview(slug)} alt={`The first page of the sheet: ${title}`} width={745} height={1053} sizes="150px"
        style={{ width: 150, height: 'auto', borderRadius: 8, border: '1.5px solid var(--border)' }} />
      <div style={{ flex: '1 1 220px' }}>
        <h2 id="tonight-sheet" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 6px', color: 'var(--ink)' }}>This answer on one sheet</h2>
        <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.55, color: 'var(--ink-soft)', margin: '0 0 14px' }}>
          The words to say and the five steps on the front. What the research shows, and what it does not, on the back. Free, with no sign up.
        </p>
        <SheetDownload slug={slug} title={title} from="guide" />
      </div>
    </section>
  )
}
