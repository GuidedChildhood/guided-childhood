// Justin's LinkedIn cover, 1584 by 396 (LinkedIn's recommended size). Run from
// this folder: node build.mjs. Fonts and character come from files already in
// the repo; colours are read from shared/tokens.css so nothing drifts.
//
// The left third stays empty on purpose: the profile photo sits on it.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')

const css = readFileSync('../../../shared/tokens.css', 'utf8')
const token = n => css.match(new RegExp(`--${n}:\\s*(#[0-9A-Fa-f]{6})`))[1]
const b64 = f => readFileSync(f).toString('base64')
const font = (fam, w, f) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${b64(f)}) format('woff2');font-display:block}`

const steps = [['4 to 7', 1], ['8 to 10', 2], ['11 to 12', 3], ['13 to 15', 4], ['16', 5]]
const ink = token('ink')
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
${font('Nunito', '400 1000', '../featured-banner/nunito-latin.woff2')}
${font('Plex', 600, '../featured-banner/plexmono-latin.woff2')}
*{box-sizing:border-box;margin:0}
body{width:1584px;height:396px;background:${token('stage-1')};color:${ink};font-family:Nunito;position:relative;overflow:hidden}
.t{position:absolute;left:520px;top:46px;width:700px}
.e{font:600 21px Plex;letter-spacing:.02em;margin-bottom:14px}
h1{font-weight:900;font-size:78px;line-height:.98;letter-spacing:-.035em}
p{font-weight:700;font-size:31px;line-height:1.25;margin-top:20px}
.s{position:absolute;bottom:0;width:100px;border:2.5px solid ${ink};border-bottom:0;border-radius:16px 16px 0 0;font-weight:900;font-size:21px;text-align:center;padding-top:14px}
img{position:absolute;height:118px}
</style></head><body>
<div class="t"><div class="e">The rules say when. We help with how.</div><h1>What stage is<br>your child?</h1><p>Three questions, no sign up.<br>First link in Featured, just below.</p></div>
${steps.map(([l, n], i) => `<div class="s" style="left:${1040 + i * 100}px;height:${62 + i * 46}px;background:${token(`stage-${n}-bold`)}">${l}</div>`).join('')}
<img src="data:image/png;base64,${b64('../../../public/digi-squad/DiGi-star-3d.png')}" style="left:1432px;top:30px" alt="">
</body></html>`
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {})
const p = await b.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: 1 })
await p.setContent(html); await p.evaluate(() => document.fonts.ready)
await p.screenshot({ path: 'banner-1584x396.png' })
await b.close()
