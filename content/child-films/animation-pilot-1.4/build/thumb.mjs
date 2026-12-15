import { createRequire } from 'node:module'
import path from 'node:path'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
const [,, root, bg, out] = process.argv
const { chromium } = createRequire(path.join(root, 'package.json'))('playwright')
const font = f => pathToFileURL(path.join(root, 'app/fonts', f)).href
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Nunito;src:url(${font('nunito-latin-wght-normal.woff2')});font-weight:200 1000}
@font-face{font-family:Plex;src:url(${font('ibm-plex-mono-latin-600-normal.woff2')});font-weight:600}
*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;font-family:Nunito;position:relative}
img{position:absolute;left:-470px;top:-130px;width:1760px}
.t{position:absolute;right:56px;top:150px;width:600px;color:#1A1A2E}
.e{font-family:Plex;font-weight:600;font-size:30px;letter-spacing:.12em;text-transform:uppercase;background:#1A1A2E;color:#F9F8F6;display:inline-block;padding:8px 18px;border-radius:12px}
.h{font-weight:900;font-size:128px;line-height:.98;letter-spacing:-.03em;margin-top:22px}
.p{display:inline-block;margin-top:30px;font-weight:900;font-size:44px;background:#F9F8F6;border-radius:999px;padding:12px 34px;box-shadow:0 7px 0 #C99A28}
</style><img src="${pathToFileURL(bg).href}"><div class="t"><div class="e">Ages 4 to 7</div><div class="h">The uh oh feeling</div><div class="p">Turn it over. Go and tell!</div></div>`
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const p = await b.newPage(); await p.setViewportSize({ width: 1280, height: 720 })
const tmp = path.join(path.dirname(out), '_thumb.html'); fs.writeFileSync(tmp, html)
await p.goto(pathToFileURL(tmp).href); await p.evaluate(() => document.fonts.ready)
await p.screenshot({ path: out }); await b.close(); fs.unlinkSync(tmp)
