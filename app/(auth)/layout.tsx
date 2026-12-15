import type { Metadata } from 'next'

// SIGN IN PAGES STAY OUT OF SEARCH (search audit, 14 December 2026).
//
// /login, /signup, /forgot-password and /reset-password all carried the site's
// default title and no canonical, so a search engine saw four pages with the
// same name and nothing a parent would search for. They are doors for people
// who already have an account. The links on them are still followed.
export const metadata: Metadata = { robots: { index: false, follow: true } }

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children
}
