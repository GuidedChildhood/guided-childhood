import LegalDocument from '@/components/LegalDocument'
import { TERMS } from '@/lib/legal/terms'

export const metadata = {
  title: TERMS.title,
  description: TERMS.description,
  // Its own address as the canonical (search review, 21 December 2026).
  alternates: { canonical: 'https://schools.guidedchildhood.com/terms' },
}

export default function TermsPage() {
  return <LegalDocument doc={TERMS} />
}
