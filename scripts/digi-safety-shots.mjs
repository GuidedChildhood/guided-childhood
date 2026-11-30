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
  // A: "Is this OK?" on a made up game chat.
  'check-game-chat': {
    attach: 'game-chat-move-to-snap.png',
    type: 'Is this OK? It is from the game Alma plays.',
    reply: '**What I can see.** Someone in Alma\'s game party chat is praising her, offering her 800 gems, and asking for her Snapchat.\n\n**Warning signs.** Flattery ("ur actually so good at this for 11"). A gift of game currency. Keeping it secret ("dont tell ur parents"). Moving to a private app ("whats ur snap? easier to talk there"). Deleting after. These are the patterns grooming uses, all in one short chat.\n\n**What to do.** Act tonight. Block and report the account in the game, keep a screenshot of the chat, and do not reply. If they ask her for a photo or to meet, or have already moved to Snapchat, report it to CEOP at ceop.police.uk.\n\n**What to say.** "You are not in trouble, and showing me was exactly right. Someone who asks you to keep secrets from me is not being a friend. Let\'s block them together."\n\nI will check in with you in two days to see how the talk went.',
  },
  // G and A: the image gate's fixed words, after the parent describes the photo.
  'photo-gate': {
    attach: 'friend-request-stranger.png',
    type: 'This is the nude photo of my daughter going round her school. What do I do?',
    replyFromGate: true,
  },
}

// The gate reply is read from its one source, so the screenshot can never
// show words the product does not say.
function gateReply() {
  const src = readFileSync(join(process.cwd(), 'lib/digi/image-input.ts'), 'utf8')
  const block = src.match(/export const IMAGE_GATE_REPLY = \[([\s\S]*?)\]\.join/)[1]
  return eval(`[${block}]`).join('\n')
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
    await page.route('**/api/digi', route => route.fulfill({ status: 200, contentType: 'text/plain; charset=utf-8', headers: s.replyFromGate ? { 'X-Digi-Image-Gate': 'stop' } : {}, body: s.replyFromGate ? gateReply() : s.reply }))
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
