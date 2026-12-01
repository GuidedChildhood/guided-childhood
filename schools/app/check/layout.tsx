import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import { navAccess } from '@/lib/licence'

// The Requirement checker sits in the open site, with the same nav and footer
// as the pilot it leads to (Justin, decision 3, 1 December 2026).
export default async function CheckLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="no-print"><SiteNav {...await navAccess()} /></div>
      {children}
      <div className="no-print"><SiteFooter /></div>
    </>
  )
}
