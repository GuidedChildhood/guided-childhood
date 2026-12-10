// Stills for the ban date film (9 December 2026): the new guide, script 9600
// in the deck, and the passport. Same rules as capture.mjs: phone width, 3x,
// the film names swapped in before any frame exists.
//   DEV=http://localhost:3123 node tools/capture-ban.mjs
import { readFileSync } from 'node:fs'
const { chromium } = await import(process.env.PLAYWRIGHT_DIR || 'playwright')
const DEV = process.env.DEV || 'http://localhost:3000'
const out = new URL('../assets/captures/ban/', import.meta.url).pathname
const PHONE = { width: 390, height: 844 }
const NAMES = { ...JSON.parse(readFileSync(new URL('./names.json', import.meta.url), 'utf8')), 'Stage 3': 'Stage 2', '11 to 13': '8 to 10' }
const NAMES_JS = readFileSync(new URL('./names.js', import.meta.url), 'utf8')
const shots = [
  ['guide', `${DEV}/guides/uk-social-media-ban-2027`, true],
  ['deck-9600', `${DEV}/ref-script-deck?script=9600`, true],
  ['passport', `${DEV}/ref-passport-book?stage=2`, true],
]
const browser = await chromium.launch({ executablePath: process.env.CHROME, headless: true })
for (const [name, url, full] of shots) {
  const page = await browser.newPage({ viewport: PHONE, deviceScaleFactor: 3 })
  await page.addInitScript({ content: `window.__FILM_NAMES__ = ${JSON.stringify(NAMES)};\n${NAMES_JS}` })
  await page.goto(url, { waitUntil: 'networkidle', timeout: 180000 })
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' })
  await page.waitForTimeout(2500)
  await page.screenshot({ path: `${out}${name}.png`, fullPage: full })
  console.log('ok', name, await page.evaluate(() => document.documentElement.scrollHeight))
  await page.close()
}
await browser.close()
