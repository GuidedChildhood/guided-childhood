import PlainHeader from '@/components/marketing/PlainHeader'

// The screen time by age hub wears the guides' plain header, pointing back at the guides.
export default function ScreenHubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <PlainHeader section={{ href: '/guides', label: 'Guides' }} track="screen-hub-header" />
      {children}
    </div>
  )
}
