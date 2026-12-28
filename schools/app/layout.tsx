import type { Metadata, Viewport } from 'next'
import { MODULE_COUNT } from '@gc/shared/schools-curriculum'
import { Nunito, IBM_Plex_Mono } from 'next/font/google'
// Shared tokens first (the same file the parents app imports), then the
// thin schools sheet on top. One brand, two apps.
import '@gc/shared/tokens.css'
import './schools.css'

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-nunito',
  display: 'swap',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://schools.guidedchildhood.com'),
  title: {
    default: 'Digital Literacy Curriculum, Reception to Year 13 | Guided Childhood Schools',
    template: '%s | Guided Childhood Schools',
  },
  description:
    `A digital literacy scheme of work for UK schools, Reception to Year 13. ${MODULE_COUNT} modules, zero prep, one licence for the whole school.`,
  // Launched 14 August 2026 on schools.guidedchildhood.com: indexable. The
  // open surface is home, pricing, the curriculum map, the RSHE mapping
  // matrix and the philosophy page (the open map decision, 30 August 2026,
  // extended 31 August), all pages we want indexed; everything else
  // redirects to /unlock, which sets noindex on itself, so crawlers never
  // reach the gated content. app/sitemap.ts lists the same open set.
  robots: { index: true, follow: true },
  // The site's face in a forwarded link and on a phone's home screen. The
  // share image is a static render (public/og.png), the icon an SVG star on
  // butter (app/icon.svg) with a PNG for iOS (app/apple-icon.png).
  //
  // `url: './'` is the page's own address, without any query string: Next
  // resolves it against metadataBase and the path of the page being rendered,
  // so one line here covers every page that does not write its own Open Graph.
  // The Ahrefs audit of 28 December 2026 found og:url missing on 96 of the
  // 106 open pages, which leaves a share card to guess its own link.
  openGraph: {
    type: 'website',
    url: './',
    siteName: 'Guided Childhood Schools',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Guided Childhood Schools: the digital literacy curriculum, Reception to Year 13' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
}

export const viewport: Viewport = {
  themeColor: '#F9F8F6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${nunito.variable} ${plexMono.variable}`}>
      <body>
        {/* Who publishes the site, on every page (search review, 21 December
            2026): twelve of the 21 open pages carried no structured data at
            all, pricing and the pilot among them. The home page adds its own
            WebSite, Course and questions on top of this. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': 'https://schools.guidedchildhood.com/#organization',
            name: 'Guided Childhood Schools',
            url: 'https://schools.guidedchildhood.com',
            parentOrganization: { '@type': 'Organization', name: 'Guided Childhood', url: 'https://www.guidedchildhood.com' },
          }) }}
        />
        {children}
      </body>
    </html>
  )
}
