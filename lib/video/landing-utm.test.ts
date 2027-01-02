// The post's tag, kept from any public page to the stage check and counted once.
// Run: npm run utm-test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { LANDING_UTM_KEY, keepsLandingUtm, takeLandingUtm } from '@/lib/video/landing-utm'

test('a landing on any public page but the stage check keeps its tag', () => {
  for (const p of ['/guides/first-phone', '/kids-app', '/scripts', '/parental-controls', '/should-my-child-have-a-phone', '/starter-packs-explained']) {
    assert.equal(keepsLandingUtm(p), true, p)
  }
  for (const p of ['/starter-pack', '/starter-pack/']) assert.equal(keepsLandingUtm(p), false, p)
})

test('the kept tag is read once, so a second stage check is not counted again', () => {
  const store = new Map<string, string>([[LANDING_UTM_KEY, 'utm_source=linkedin']])
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: { getItem: (k: string) => store.get(k) ?? null, removeItem: (k: string) => { store.delete(k) } },
  })
  try {
    assert.equal(takeLandingUtm(), 'utm_source=linkedin')
    assert.equal(takeLandingUtm(), '')
  } finally {
    delete (globalThis as { sessionStorage?: unknown }).sessionStorage
  }
})

test('it is mounted once, in the marketing layout, and on no page', () => {
  const mounted: string[] = []
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name)
      if (e.isDirectory()) walk(p)
      else if (p.endsWith('.tsx') && readFileSync(p, 'utf8').includes('<LandingUtm />')) mounted.push(p)
    }
  }
  walk('app')
  walk('components')
  assert.deepEqual(mounted, [join('app', '(marketing)', 'layout.tsx')])
})
