import type { NextConfig } from "next";

import { ageRedirects } from "./lib/app-safety/age-keepers";

const nextConfig: NextConfig = {
  // The shared package ships as plain TypeScript (no build step), so Next
  // compiles it alongside the app. Both apps carry this same line.
  transpilePackages: ['@gc/shared'],
  // The family phone plan PDF (lib/phone-plan): react-pdf runs as plain Node,
  // not bundled, and its fonts are read from assets/fonts at request time, so
  // they are traced into the two routes that render it. So are the images it
  // draws: the Planet Friend cutouts and the DiGi star.
  serverExternalPackages: ['@react-pdf/renderer'],
  outputFileTracingIncludes: {
    '/api/phone-plan': ['./assets/fonts/**/*', './assets/pdf/**/*', './public/digi-squad/friends/**/*'],
    '/api/phone-plan/pdf': ['./assets/fonts/**/*', './assets/pdf/**/*', './public/digi-squad/friends/**/*'],
    '/api/tonight-sheet/[slug]': ['./assets/fonts/**/*', './assets/pdf/**/*', './public/digi-squad/friends/**/*'],
  },
  // The schools product moved to its own app at the split cutover
  // (plans/split-plan.md step 7). Old links land on the schools site.
  //
  // LAUNCHED 14 August 2026: schools.guidedchildhood.com is live and the
  // redirects are permanent 308s, so browsers and search engines move to
  // the schools site for good. SCHOOLS_SITE_URL stays as an escape hatch
  // for previews; production never needs it set.
  async redirects() {
    const SCHOOLS = process.env.SCHOOLS_SITE_URL || 'https://schools.guidedchildhood.com'
    return [
      { source: '/schools', destination: SCHOOLS, permanent: true },
      { source: '/educator', destination: SCHOOLS, permanent: true },
      { source: '/educator/:path*', destination: `${SCHOOLS}/:path*`, permanent: true },
      { source: '/class/:lessonId', destination: `${SCHOOLS}/class/:lessonId`, permanent: true },
      // The child's app has a public page (5 November 2026); /app is the
      // short name a parent might type from an email or a poster.
      { source: '/app', destination: '/kids-app', permanent: false },
      // One place for prices (22 December 2026): the old sales page folded into
      // the home page. Old emails and posts still link here, so it stays.
      { source: '/join', destination: '/#pricing', permanent: true },
      { source: '/star-quest', destination: '/kids-app', permanent: false },
      // One age page per band (10 December 2026): every other app age page
      // moves for good to its band's page, or to the app's hub when the app is
      // one band (lib/app-safety/age-keepers.ts). 331 redirects, no chains.
      ...ageRedirects(),
    ]
  },
  // PostHog, first party (components/Analytics.tsx). The browser posts to
  // /ingest on our own domain and Vercel forwards it to PostHog's EU cloud, so
  // there is no third party script host and the data stays in the EU.
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: 'https://eu-assets.i.posthog.com/static/:path*' },
      { source: '/ingest/:path*', destination: 'https://eu.i.posthog.com/:path*' },
    ]
  },
  // PostHog's API paths end in a slash, and Next would otherwise redirect them.
  skipTrailingSlashRedirect: true,
  images: {
    // DiGi the star is an SVG served through next/image (DigiCharacter). The
    // image optimizer refuses to serve SVGs unless this is set, which was
    // leaving DiGi as a broken image on the road to 16, the daily strip and
    // anywhere else DigiCharacter appears. Safe here: the SVG is our own
    // trusted asset, and the attachment + sandbox CSP are the recommended
    // guards so an SVG can never run script in the image context.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd8j0ntlcm91z4.cloudfront.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'd2ol7oe51mr4n9.cloudfront.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
