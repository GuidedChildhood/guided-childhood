// Frames and captions for the school lesson teasers. Same look as batches 1
// and 2. Each caption is the clip's own spoken words, as recorded in the
// lesson file (the "spoken" alternative on the video slide). node cards.mjs
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const { chromium } = createRequire(import.meta.url)('playwright')
const here = path.dirname(new URL(import.meta.url).pathname)
const root = path.resolve(here, '../../..')
const out = path.join(here, 'work'); fs.mkdirSync(out, { recursive: true })
const films = JSON.parse(fs.readFileSync(path.join(here, 'films.json'), 'utf8'))
const font = f => pathToFileURL(path.join(root, 'app/fonts', f)).href
const css = `
@font-face{font-family:Nunito;src:url(${font('nunito-latin-wght-normal.woff2')});font-weight:200 1000}
@font-face{font-family:Plex;src:url(${font('ibm-plex-mono-latin-600-normal.woff2')});font-weight:600}
*{box-sizing:border-box;margin:0}
body{font-family:Nunito;color:#1A1A2E;width:1080px;height:1920px;background:#F9F8F6}
.eye{font-family:Plex;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#C99A28}
.h{font-weight:900;letter-spacing:-.02em;line-height:1.08}
`
const frame = f => `<style>${css}</style>
<div style="position:absolute;left:90px;top:300px;width:900px;height:320px;display:flex;flex-direction:column;justify-content:flex-end">
  <div class="h" style="font-size:${f.hook.length > 56 ? 62 : 70}px">${f.hook}</div>
  <div class="eye" style="font-size:26px;margin-top:20px">From our school lessons, ${f.years}</div>
</div>
<div style="position:absolute;left:84px;top:634px;width:912px;height:518px;border-radius:28px;border:6px solid #EDC35F"></div>
<div style="position:absolute;left:90px;top:1196px;width:900px;font-weight:800;font-size:${f.spoken.length > 120 ? 42 : 48}px;line-height:1.22;letter-spacing:-.01em">${f.spoken}</div>`
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } })
for (const f of films) {
  const p = path.join(out, '_page.html'); fs.writeFileSync(p, frame(f))
  await page.goto(pathToFileURL(p).href); await page.waitForTimeout(250)
  await page.screenshot({ path: path.join(out, `frame-${f.slug}.png`) })
}
await browser.close(); console.log('frames drawn')
