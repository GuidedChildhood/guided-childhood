// Draws every word on the animated 1.4 pilot as transparent PNGs in the house
// fonts, from work/overlays.json (python3 build.py overlays), plus the soft
// cloud that C1 blows away.
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const { chromium } = createRequire(import.meta.url)('playwright')
const here = path.dirname(new URL(import.meta.url).pathname)
const root = path.resolve(here, '../../../..')
const work = path.join(here, 'work'); const ov = path.join(work, 'ov'); fs.mkdirSync(ov, { recursive: true })
const font = f => pathToFileURL(path.join(root, 'app/fonts', f)).href
const css = `
@font-face{font-family:Nunito;src:url(${font('nunito-latin-wght-normal.woff2')});font-weight:200 1000}
@font-face{font-family:Plex;src:url(${font('ibm-plex-mono-latin-600-normal.woff2')});font-weight:600}
*{box-sizing:border-box;margin:0}
body{font-family:Nunito;color:#1A1A2E;background:transparent}
.eye{font-family:Plex;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#C99A28}
.h{font-weight:900;letter-spacing:-.02em;line-height:1.1}
.cap{font-weight:800;font-size:44px;line-height:1.25;color:#1A1A2E;background:rgba(249,248,246,.94);border-radius:22px;padding:14px 34px;max-width:1500px;text-align:center}
.pill{position:absolute;font-weight:900;letter-spacing:-.01em;background:#F9F8F6;color:#1A1A2E;border-radius:999px;padding:.24em .9em;box-shadow:0 7px 0 #C99A28;white-space:nowrap}
.card{position:absolute;background:#F9F8F6;border-radius:32px;box-shadow:0 9px 0 #C99A28,0 18px 40px rgba(26,26,46,.18)}
`
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage()
const shot = async (body, w, h, file) => {
  await page.setViewportSize({ width: w, height: h })
  const tmp = path.join(work, '_page.html')
  fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${css}</style><div style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${body}</div>`)
  await page.goto(pathToFileURL(tmp).href)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(ov, file), omitBackground: true })
}
const specs = JSON.parse(fs.readFileSync(path.join(work, 'overlays.json'), 'utf8'))
for (const s of specs) await shot(s.html, s.W, s.H, s.file)
const puff = (x, y, r) => `<div style="position:absolute;left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#ffffff,#d9dbe3 75%)"></div>`
await shot(`<div style="filter:drop-shadow(0 10px 18px rgba(26,26,46,.18))">${puff(150, 190, 95)}${puff(270, 140, 120)}${puff(390, 185, 100)}${puff(270, 220, 90)}</div>`, 520, 320, 'cloud.png')
await browser.close()
console.log('drawn', specs.length + 1)
