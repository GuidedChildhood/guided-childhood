// Screenshots of the family online safety plan (DiGi feature E), made up data.
//
//   npm run dev &   then   node scripts/safety-plan-shots.mjs
//
// Opens /dev/safety-plan (Alma, 9), saves mobile and desktop shots of the plan,
// the empty state and the fridge copy (as an A4 PDF too) to
// content/marketing-briefs/digi-safety/shots/plan-*, and runs the larger text
// check: the plan at 150 percent text must not scroll sideways.
import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import { join } from 'path'

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const OUT = join(process.cwd(), 'content/marketing-briefs/digi-safety/shots')
mkdirSync(OUT, { recursive: true })
const SIZES = { mobile: { width: 390, height: 844 }, desktop: { width: 1280, height: 860 } }
const problems = []
const HIDE = 'nextjs-portal { display: none !important; }'

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
for (const [size, viewport] of Object.entries(SIZES)) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const shot = async (url, name) => {
    await page.goto(`${BASE}${url}`, { waitUntil: 'networkidle' })
    await page.addStyleTag({ content: HIDE })
    await page.screenshot({ path: join(OUT, `plan-${name}-${size}.png`), fullPage: true })
  }
  await shot('/dev/safety-plan', '1-plan')
  await shot('/dev/safety-plan?empty=1', '2-empty')
  await shot('/dev/safety-plan?print=1', '3-print')
  if (size === 'mobile') {
    await page.goto(`${BASE}/dev/safety-plan`, { waitUntil: 'networkidle' })
    await page.addStyleTag({ content: `${HIDE} html { font-size: 150% !important; }` })
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (over > 1) problems.push(`plan scrolls sideways by ${over}px at 150% text`)
    await page.screenshot({ path: join(OUT, `plan-1-plan-large-text-${size}.png`), fullPage: true })
  } else {
    await page.goto(`${BASE}/dev/safety-plan?print=1`, { waitUntil: 'networkidle' })
    await page.emulateMedia({ media: 'print' })
    await page.pdf({ path: join(OUT, 'plan-3-print-a4.pdf'), format: 'A4', printBackground: true })
    const pages = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / 1040))
    if (pages > 1) console.log(`note: print sheet is about ${pages} A4 pages tall on screen measure`)
  }
  if (errors.length) problems.push(`${size}: ${errors.join(' | ')}`)
  await page.close()
}
await browser.close()
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log('safety plan shots saved, no sideways scroll at 150% text, no page errors')
