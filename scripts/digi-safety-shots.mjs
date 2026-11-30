// Screenshots of the DiGi safety features on the real chat, with made up data.
//
//   npm run dev &   then   npm run digi-safety-shots -- [scene]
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
  // B: Something happened, someone threatening to share images.
  'happened-sextortion': {
    incident: 'sextortion',
    reply: '**What to say to them tonight.** "You are not in trouble. The person doing this is committing a crime, and you did exactly the right thing telling me. We are going to sort this out together, and I am not going anywhere."\n\n**The next few days.** Watch for trouble sleeping, not eating, or not wanting to go to school or open their phone. If any of that lasts more than a few days, or they say anything about hurting themselves, see the GP and tell the school\'s Designated Safeguarding Lead.\n\nI will check in with you tomorrow, and again in a few days.',
  },
  // C: an app check. Every setting here is one the Roblox guide lists
  // (lib/app-safety/apps.ts, checked 22 November 2026), so the screen never
  // shows a setting the product would not name.
  'appcheck-roblox': {
    type: 'My 9 year old wants Roblox. All her friends have it.',
    reply: '**The real risks at 9.** Roblox is built around chat with other players, including people she does not know, and around Robux, which are bought with real money. Some games inside it are made for older players.\n\n**The settings to change first.** Link your own account to hers. Turn experience chat off, and set friends chat to trusted friends or no one. Set a monthly spending limit. Set content maturity to Minimal or Mild.\n\n**A stepped pathway.** First, play together on the family screen for two weeks, with chat off. Then her own account with those settings on, and the console in a shared room. Then review together at the end of term, and decide what changes.\n\n**One line for your agreement.** "If anyone in a game asks me to keep a secret or move to another app, I tell Mum or Dad, and I am never in trouble for it."\n\n[Is Roblox safe?](/is-roblox-safe)',
  },
  // G and A: the image gate's fixed words, after the parent describes the photo.
  'photo-gate': {
    attach: 'friend-request-stranger.png',
    type: 'This is the nude photo of my daughter going round her school. What do I do?',
    replyFromGate: true,
  },
}

// Fixed words come from their one source, so a screenshot can never show
// words the product does not say. Run through the TypeScript loader for that
// (the npm script does it).
const { IMAGE_GATE_REPLY } = await import('../lib/digi/image-input.ts')
const { incidentOpener, INCIDENTS } = await import('../lib/digi/incident.ts')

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
    await page.route('**/api/digi', route => route.fulfill({ status: 200, contentType: 'text/plain; charset=utf-8', headers: s.replyFromGate ? { 'X-Digi-Image-Gate': 'stop' } : {}, body: s.replyFromGate ? IMAGE_GATE_REPLY : s.incident ? incidentOpener(s.incident) + s.reply : s.reply }))
    await page.goto(`${BASE}/dev/digi-photo`, { waitUntil: 'networkidle' })
    // The Next dev badge is not part of the product.
    await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' })
    if (s.attach) {
      await page.setInputFiles('input[type=file][accept="image/*"]', { name: s.attach, mimeType: 'image/png', buffer: readFileSync(join(FIX, s.attach)) })
      await page.waitForSelector('img[alt="The photo you are about to send"]')
    }
    if (s.incident) {
      await page.click('text=Something happened')
      await page.screenshot({ path: join(OUT, `${name}-1-before-${label}.png`) })
      await page.click(`text=${INCIDENTS[s.incident].label}`)
    } else {
      if (s.type) await page.fill('textarea', s.type)
      await page.screenshot({ path: join(OUT, `${name}-1-before-${label}.png`) })
      await page.click('button[aria-label="Send to DiGi"]')
    }
    await page.waitForTimeout(2500)
    await page.screenshot({ path: join(OUT, `${name}-2-after-${label}.png`) })
    // Further down the same answer: the routes and DiGi's own words.
    await page.mouse.move(opts.viewport.width / 2, opts.viewport.height / 2)
    await page.mouse.wheel(0, opts.viewport.height * 0.8)
    await page.waitForTimeout(400)
    await page.screenshot({ path: join(OUT, `${name}-3-more-${label}.png`) })
    console.log(name, label, errors.length ? `page errors: ${errors.join(' | ')}` : 'ok')
    await ctx.close()
  }
}
await browser.close()
