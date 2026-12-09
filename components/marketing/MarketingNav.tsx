'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

// Log in lives in the header actions, not here, so it is always visible
// even when this section nav collapses to the menu button on mobile.
const LINKS = [
  { label: 'What They Learn', href: '#stages', section: 'stages' },
  { label: 'About', href: '#about', section: 'about' },
  { label: 'FAQs', href: '#faqs', section: 'faqs' },
  { label: 'For Schools', href: 'https://schools.guidedchildhood.com', section: null },
  { label: 'Pricing', href: '#pricing', section: 'pricing' },
]

// Marketing header nav: plain text links (9 December 2026). It used the
// dashboard's segmented pill, a cream capsule with a butter filled active
// tab, which on the home page put three butter shapes in the first view
// (the active tab, Get Started and the hero button) and read as a template.
// Now the section in view gets an ink link with a short butter underline,
// and nothing is marked while the hero is on screen. Under 1121px the links
// give way to a menu button opening a dropdown sheet.
export default function MarketingNav() {
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // The hero is watched too, so scrolling back to the top clears the mark.
    const ids = ['hero', ...(LINKS.map(l => l.section).filter(Boolean) as string[])]
    // Only a section actually in the reading band is marked. It used to keep
    // the last one lit, so What They Learn stayed lit through four sections
    // it is not.
    const inBand = new Set<string>()
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id)
          else inBand.delete(entry.target.id)
        }
        setActive(ids.find(id => inBand.has(id)) ?? null)
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav className="nav-links-desktop" aria-label="Page sections">
        {LINKS.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={`mkt-link${link.section && active === link.section ? ' mkt-link-active' : ''}`}
            aria-current={link.section && active === link.section ? 'location' : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="nav-burger"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(o => !o)}
      >
        <span /><span /><span />
      </button>

      {open && (
        <nav className="nav-sheet" aria-label="Page sections">
          {LINKS.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}
