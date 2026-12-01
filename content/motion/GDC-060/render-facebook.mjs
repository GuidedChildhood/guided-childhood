#!/usr/bin/env node
// Render the GDC 060 Facebook card (facebook-card.html) to facebook/gdc-060-facebook.jpg,
// with the motion engine's pinned Playwright, the same way carousel.mjs does.
//   node content/motion/GDC-060/render-facebook.mjs
import { existsSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
const HERE = dirname(fileURLToPath(import.meta.url))
const require = createRequire(join(HERE, '../../../tools/motion-engine/package.json'))
const { chromium } = require('playwright')
const PW = '/opt/pw-browsers/chromium'
const out = join(HERE, 'facebook'); mkdirSync(out, { recursive: true })
const browser = await chromium.launch(existsSync(PW) && !process.env.CAROUSEL_OWN_BROWSER ? { executablePath: PW } : {})
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(join(HERE, 'facebook-card.html')).href)
await page.waitForSelector('body[data-ready="1"]')
const file = join(out, 'gdc-060-facebook.jpg')
await page.screenshot({ path: file, type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: 1080, height: 1350 } })
await browser.close()
console.log(`PASS  ${file}`)
