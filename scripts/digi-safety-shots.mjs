// Screenshots of the DiGi safety features on the real chat, with made up data.
//
//   npm run dev &   then   node scripts/digi-safety-shots.mjs [scene]
//
// Opens /dev/digi-photo, answers /api/digi with a made up reply for the scene
// (no model, no account, no family), and saves mobile and desktop shots to
// content/marketing-briefs/digi-safety/shots/. These are the screens the
// marketing briefs point to. Scenes are added as each feature lands.
import { chromium } from 'playwright'
import { mkdirSync, readFileSync } from 'fs'
import { join } from 'path'

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const OUT = join(process.cwd(), 'content/marketing-briefs/digi-safety/shots')
const FIX = join(process.cwd(), 'lib/digi/eval-fixtures')

export const SCENES = {
  // G: a photo attached, waiting to send, then DiGi reading it.
  'photo-read': {
    attach: 'group-chat-plans.png',
    type: 'Found this on his tablet. Should I be worried?',
    reply: 'This is a group of four children in Year 6 sorting out the park after school tomorrow, meeting at the gate at 3.20. Nothing in it asks him for anything or moves him somewhere private.\n\n**Ask, do not inspect.** Tonight, try: "Who is coming to the park tomorrow? How are you getting home?" You are finding out the plan, not checking his phone.\n\n**Know the group.** Worth knowing who the four are. If a name in a group is someone nobody has met, that is the moment to ask more.\n\nI will check in on Monday to see how the park went.',
  },
}

const scene = process.argv[2]
const names = scene ? [scene] : Object.keys(SCENES)
mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {})
for (const name of names) {
  const s = SCENES[name]
  for (const [label, opts] of [['mobile', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }], ['desktop', { viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 }]]) {
    const ctx = await browser.newContext(opts)
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', e => errors.push(String(e)))
    await page.route('**/api/digi', route => route.fulfill({ status: 200, contentType: 'text/plain; charset=utf-8', body: s.reply }))
    await page.goto(`${BASE}/dev/digi-photo`, { waitUntil: 'networkidle' })
    // The Next dev badge is not part of the product.
    await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' })
    if (s.attach) {
      await page.setInputFiles('input[type=file][accept="image/*"]', { name: s.attach, mimeType: 'image/png', buffer: readFileSync(join(FIX, s.attach)) })
      await page.waitForSelector('img[alt="The photo you are about to send"]')
    }
    if (s.type) await page.fill('textarea', s.type)
    await page.screenshot({ path: join(OUT, `${name}-1-before-${label}.png`) })
    await page.click('button[aria-label="Send to DiGi"]')
    await page.waitForTimeout(2500)
    await page.screenshot({ path: join(OUT, `${name}-2-after-${label}.png`) })
    console.log(name, label, errors.length ? `page errors: ${errors.join(' | ')}` : 'ok')
    await ctx.close()
  }
}
await browser.close()
