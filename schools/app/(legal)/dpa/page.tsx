import LegalDocument from '@/components/LegalDocument'
import { DPA } from '@/lib/legal/dpa'

export const metadata = {
  title: DPA.title,
  description: DPA.description,
  // Its own address as the canonical (search review, 21 December 2026).
  alternates: { canonical: 'https://schools.guidedchildhood.com/dpa' },
}

export default function DpaPage() {
  return <LegalDocument doc={DPA} />
}
