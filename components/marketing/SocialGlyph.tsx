import type { BrandProfile } from '@/lib/content/brand-profiles'

// Small line glyphs for the brand profiles in the homepage footer (17 December
// 2026). Drawn here in currentColor, so they take the footer's own text colour
// and its hover, rather than platform logos in their brand colours. Each is
// a plain shape a parent recognises: the rounded camera, the f, the in, the
// play button and an open page for the newsletter. Decorative: the link carries the aria-label.
export default function SocialGlyph({ kind, size = 20 }: { kind: BrandProfile['key']; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true as const, focusable: false as const }
  switch (kind) {
    case 'instagram':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.9" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.4 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21h3.1z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...common} fill="currentColor">
          <rect x="3.6" y="9" width="3.4" height="11.4" rx=".6" />
          <circle cx="5.3" cy="5.3" r="2" />
          <path d="M9.6 9h3.2v1.6c.5-.9 1.7-1.9 3.6-1.9 3.3 0 3.9 2.1 3.9 4.9v6.8h-3.4v-6c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6.1H9.6V9z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" />
          <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" />
        </svg>
      )
    case 'newsletter':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4.5h11.5a2 2 0 0 1 2 2V18a1.5 1.5 0 0 0 3 0V9.5h-3" />
          <path d="M5 4.5v13.5A1.5 1.5 0 0 0 6.5 19.5h13.5" />
          <path d="M8.5 8.5h6.5M8.5 12h6.5M8.5 15.5h4" />
        </svg>
      )
  }
}
