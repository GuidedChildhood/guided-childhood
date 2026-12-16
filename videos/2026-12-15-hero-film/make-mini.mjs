// Records the small passport (components/passport/PassportMini.tsx, the real
// component on /dev/passport-howto) frame by frame into mini/, for the last
// shot of the ninth cut. The clock is paused and stepped a thirtieth of a
// second at a time, so every frame is exact. The frames are not committed
// (43 MB): start the dev server on 3111 and run this before build9.sh.
// The signature line under the 16 is hidden here (Justin, 16 December: "wiggly
// line not needed at 16 under"). The component itself is unchanged.
//   node make-mini.mjs
import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
mkdirSync('mini', { recursive: true })
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' })
const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 6 })
const q = await c.newPage()
await q.clock.install({ time: new Date('2026-01-01T00:00:00') })
await q.goto('http://localhost:3111/dev/passport-howto?name=Ava&mini=all', { waitUntil: 'load', timeout: 120000 })
await q.waitForTimeout(3000)
await q.clock.pauseAt(new Date('2026-01-01T01:00:00'))
await q.addStyleTag({ content: 'nextjs-portal{display:none!important} html,body,main{background:transparent!important} body *{visibility:hidden} [data-passport-mini],[data-passport-mini] *{visibility:visible} svg:has(> [data-sign]){display:none!important}' })
const m = q.locator('[data-passport-mini]')
await m.click(); await q.clock.runFor(34)
const box = await m.boundingBox()
const clip = { x: box.x - 112, y: box.y - 14, width: box.width + 112 + 16, height: box.height + 34 }
for (let i = 0; i < 244; i++) {
  await q.screenshot({ path: `mini/f${String(i).padStart(3, '0')}.png`, clip, omitBackground: true })
  await q.clock.runFor(1000 / 30)
}
await b.close()
