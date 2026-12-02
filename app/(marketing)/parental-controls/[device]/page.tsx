import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import DeviceSetupPage from '@/components/device-setup/DeviceSetupPage'
import { DEVICE_PAGES, devicePage, devicePath, platformFor } from '@/lib/device-setup/pages'
import { pageMetadata } from '@/lib/seo/meta'

// /parental-controls/<device>: one public page per device with verified steps
// (plans/2026-12-02-device-setup-pages-plan.md). Every page is static HTML made
// at build from lib/device-setup/pages.ts, and any other address is a 404.

export const dynamicParams = false

export function generateStaticParams() {
  return DEVICE_PAGES.map(p => ({ device: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ device: string }> }): Promise<Metadata> {
  const page = devicePage((await params).device)
  if (!page) return {}
  return pageMetadata({ title: page.title, description: page.description, path: devicePath(page.slug), type: 'article' })
}

export default async function Page({ params }: { params: Promise<{ device: string }> }) {
  const page = devicePage((await params).device)
  if (!page) notFound()
  return <DeviceSetupPage page={page} platform={platformFor(page)} />
}
