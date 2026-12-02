import { guideBySlug } from '@/lib/checker/guides'
import GuidePage, { guideMetadata } from '../GuidePage'

// A checker guide. The words are in lib/checker/guides.ts, under 'mobile-phones-in-schools'.
const guide = guideBySlug('mobile-phones-in-schools')!

export const metadata = guideMetadata(guide)

export default function Page() {
  return <GuidePage guide={guide} />
}
