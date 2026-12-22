import LegalDocument from '@/components/LegalDocument'
import { PRIVACY } from '@/lib/legal/privacy'

export const metadata = {
  title: 'Privacy notice for schools',
  description: PRIVACY.description,
  // Its own address as the canonical (search review, 21 December 2026).
  alternates: { canonical: 'https://schools.guidedchildhood.com/privacy' },
}

export default function PrivacyPage() {
  return <LegalDocument doc={PRIVACY} />
}
