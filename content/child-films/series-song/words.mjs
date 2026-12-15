// Draws the sung words (work/words.json) as transparent PNGs, in the film's own caption style, at the top.
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const { chromium } = createRequire(import.meta.url)('playwright')
const here = path.dirname(new URL(import.meta.url).pathname)
const work = path.join(here, 'work')
const font = pathToFileURL(path.resolve(here, '../../../app/fonts/nunito-latin-wght-normal.woff2')).href
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
for (const [i, w] of JSON.parse(fs.readFileSync(path.join(work, 'words.json'), 'utf8')).entries()) {
  const tmp = path.join(work, '_w.html')
  fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Nunito;src:url(${font});font-weight:200 1000}*{margin:0}body{background:transparent}
div{position:absolute;top:46px;left:50%;transform:translateX(-50%);white-space:nowrap;font:900 62px/1.2 Nunito;letter-spacing:-.01em;color:#1A1A2E;background:#F9F8F6;border-radius:999px;padding:16px 52px;box-shadow:0 7px 0 #C99A28}</style><div>${w}</div>`)
  await page.goto(pathToFileURL(tmp).href); await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(work, `w${i}.png`), omitBackground: true })
}
await browser.close()
