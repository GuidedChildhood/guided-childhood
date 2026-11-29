import PlainHeader from '@/components/marketing/PlainHeader'

// The phone by age hub wears the guides' plain header, pointing back at the guides.
export default function PhoneHubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <PlainHeader section={{ href: '/guides', label: 'Guides' }} track="phone-hub-header" />
      {children}
    </div>
  )
}
