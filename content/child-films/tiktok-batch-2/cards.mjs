// Frames and captions for TikTok batch 2. Same look as batch 1, but this one
// needs nothing from the films' work folders: the captions are drawn here from
// each film's own subtitle file. node cards.mjs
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
body{font-family:Nunito;color:#1A1A2E;width:1080px}
.eye{font-family:Plex;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#C99A28}
.h{font-weight:900;letter-spacing:-.02em;line-height:1.08}
`
const frame = f => `<style>${css}body{background:#F9F8F6;height:1920px}</style>
<div style="position:absolute;left:90px;top:300px;width:900px;height:320px;display:flex;flex-direction:column;justify-content:flex-end">
  <div class="h" style="font-size:${f.hook.length > 56 ? 62 : 70}px">${f.hook}</div>
  <div class="eye" style="font-size:26px;margin-top:20px">A lesson from our app, ages 4 to 7</div>
</div>
<div style="position:absolute;left:84px;top:634px;width:912px;height:518px;border-radius:28px;border:6px solid #EDC35F"></div>`
const cap = t => `<style>${css}body{background:transparent}</style>
<div style="width:900px;font-weight:800;font-size:50px;line-height:1.2;letter-spacing:-.01em">${t}</div>`
const secs = x => { const [h, m, s] = x.replace(',', '.').split(':'); return h * 3600 + m * 60 + +s }
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } })
const shot = async (html, file, opts) => {
  const p = path.join(out, '_page.html'); fs.writeFileSync(p, html)
  await page.goto(pathToFileURL(p).href); await page.waitForTimeout(250)
  await page.screenshot({ path: path.join(out, file), ...opts })
}
for (const f of films) {
  await shot(frame(f), `frame-${f.slug}.png`)
  const dir = path.resolve(here, '..', f.dir)
  const srt = fs.readFileSync(path.join(dir, fs.readdirSync(dir).find(n => n.endsWith('.srt'))), 'utf8')
  const cues = [...srt.matchAll(/(\d\d:\d\d:\d\d,\d+) --> (\d\d:\d\d:\d\d,\d+)\n([\s\S]*?)(?:\n\n|$)/g)]
    .map(m => ({ s: secs(m[1]), e: secs(m[2]), t: m[3].trim().replace(/\n/g, ' ') }))
    .filter(c => c.e > f.s + 0.3 && c.s < f.e - 0.3)
  let i = 0
  for (const c of cues) await shot(cap(c.t), `cap-${f.slug}-${String(i++).padStart(2, '0')}.png`,
    { omitBackground: true, clip: { x: 0, y: 0, width: 900, height: 260 } })
  fs.writeFileSync(path.join(out, `caps-${f.slug}.json`), JSON.stringify(cues))
}
await browser.close(); console.log('frames and captions drawn')
