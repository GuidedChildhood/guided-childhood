import PlainHeader from '@/components/marketing/PlainHeader'
import { HUB_PATH } from '@/lib/app-safety/content'
import { PHONE_HUB_PATH, SCREEN_HUB_PATH, parseAgeQuestion } from '@/lib/age-questions/paths'

// The pages in this segment wear the guides' plain header, pointing back at
// their own hub: the app safety guide, or since 28 November 2026 the phone by
// age and screen time by age hubs for the age question pages.
export default async function TopLevelLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const question = parseAgeQuestion((await params).slug)
  const section = question?.kind === 'phone'
    ? { href: PHONE_HUB_PATH, label: 'Phone by age', track: 'phone-age-header' }
    : question?.kind === 'screen'
      ? { href: SCREEN_HUB_PATH, label: 'Screen time', track: 'screen-age-header' }
      : { href: HUB_PATH, label: 'App guide', track: 'app-guide-header' }
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <PlainHeader section={{ href: section.href, label: section.label }} track={section.track} />
      {children}
    </div>
  )
}
