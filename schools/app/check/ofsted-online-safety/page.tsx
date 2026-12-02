import { guideBySlug } from '@/lib/checker/guides'
import GuidePage, { guideMetadata } from '../GuidePage'

// A checker guide. The words are in lib/checker/guides.ts, under 'ofsted-online-safety'.
const guide = guideBySlug('ofsted-online-safety')!

export const metadata = guideMetadata(guide)

export default function Page() {
  return <GuidePage guide={guide} />
}
