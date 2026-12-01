// Screenshots of Set it up with me (DiGi feature D), with made up data.
//
//   npm run dev &   then   node scripts/setup-walk-shots.mjs
//
// Opens /dev/setup-walk (Alma, 9, Alma's iPad, an agreement that says screens
// off by 7.30pm), taps through the real walk, and saves mobile and desktop
// shots to content/marketing-briefs/digi-safety/shots/setup-*. It also runs the
// larger text check: the step screen at 150 percent text must not scroll
// sideways. Nothing is saved and nothing calls a model.
import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import { join } from 'path'

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const OUT = join(process.cwd(), 'content/marketing-briefs/digi-safety/shots')
mkdirSync(OUT, { recursive: true })

const SIZES = { mobile: { width: 390, height: 844 }, desktop: { width: 1280, height: 860 } }
const problems = []

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
for (const [size, viewport] of Object.entries(SIZES)) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const shot = async name => (await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' }), page.screenshot({ path: join(OUT, `setup-${name}-${size}.png`), fullPage: size === 'mobile' }))

  await page.goto(`${BASE}/dev/setup-walk`, { waitUntil: 'networkidle' })
  await shot('1-intro')
  await page.getByRole('button', { name: 'Start' }).click()
  await shot('2-step')
  // Through to the Screen Time Schedule, which quotes the agreement.
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'I have done this' }).click()
  await page.getByText('Your family agreement says').waitFor()
  await shot('3-agreement')

  // The larger text check, on the step screen.
  if (size === 'mobile') {
    await page.addStyleTag({ content: 'html { font-size: 150% !important; }' })
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (over > 1) problems.push(`step screen scrolls sideways by ${over}px at 150% text`)
    await shot('3-agreement-large-text')
  }

  // Tap every remaining step, mixing in a "not for us yet".
  let guard = 0
  while (await page.getByRole('button', { name: 'I have done this' }).count() && guard++ < 20) {
    const skip = guard === 2
    await page.getByRole('button', { name: skip ? 'Not for us yet' : 'I have done this' }).click()
  }
  await page.getByText('What these settings do not do').waitFor()
  await shot('4-end')

  await page.goto(`${BASE}/dev/setup-walk?p=iphone&done=1`, { waitUntil: 'networkidle' })
  await shot('5-recheck')

  await page.goto(`${BASE}/dev/setup-walk?p=home_broadband`, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'BT' }).click()
  await shot('6-broadband')

  if (errors.length) problems.push(`${size}: ${errors.join(' | ')}`)
  await page.close()
}
await browser.close()

if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log('setup walk shots saved, no sideways scroll at 150% text, no page errors')
