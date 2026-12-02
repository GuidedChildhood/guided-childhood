import PlainHeader from '@/components/marketing/PlainHeader'
import { HUB } from '@/lib/device-setup/pages'

// The device setup pages wear the same plain header as the guides and the app
// safety pages: the logo home, the way back to the list, and the stage check.
export default function ParentalControlsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <PlainHeader section={{ href: HUB, label: 'Devices' }} track="devices-header" />
      {children}
    </div>
  )
}
