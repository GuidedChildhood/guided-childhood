// Draws the words and the stamp that sit on the blank booklet in shot 2 (never
// left to the picture model), in the same roundel style as components/passport/
// StageSticker.tsx. Quads are the page corners in the 1920 by 1080 frame.
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const { chromium } = createRequire(import.meta.url)('playwright')
const here = path.dirname(new URL(import.meta.url).pathname)
const root = path.resolve(here, '../../..')
const work = path.join(here, 'work'); fs.mkdirSync(work, { recursive: true })
const url = f => pathToFileURL(path.join(root, f)).href
const W = 800, H = 460
// solve the eight numbers that carry the flat page onto the page in the picture
const homography = q => {
  const s = [[0, 0], [W, 0], [W, H], [0, H]], A = []
  s.forEach(([x, y], i) => { const [u, v] = q[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]) })
  for (let c = 0; c < 8; c++) {
    let p = c; for (let r = c; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r
    ;[A[c], A[p]] = [A[p], A[c]]
    for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k] }
  }
  const [a, b, c, d, e, f, g, h] = A.map((r, i) => r[8] / r[i])
  return `matrix3d(${a},${d},0,${g},${b},${e},0,${h},0,0,1,0,${c},${f},0,1)`
}
const LEFT = [[690, 822], [932, 806], [930, 926], [668, 934]]
const RIGHT = [[990, 806], [1234, 822], [1256, 934], [992, 926]]
const css = `
@font-face{font-family:Nunito;src:url(${url('app/fonts/nunito-latin-wght-normal.woff2')});font-weight:200 1000}
@font-face{font-family:Plex;src:url(${url('app/fonts/ibm-plex-mono-latin-600-normal.woff2')});font-weight:600}
*{box-sizing:border-box;margin:0} body{background:transparent;color:#1A1A2E;font-family:Nunito}
.p{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;display:flex;align-items:center;justify-content:center;gap:34px}
.r{position:relative;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
.r i{position:absolute;inset:20px;border-radius:50%;border:5px dashed #C99A28;opacity:.6}`
const friend = `<div class="p" style="transform:${homography(LEFT)}">
 <div class="r" style="width:300px;height:300px;border:12px solid #EDC35F"><img src="${url('public/digi-squad/friends/pebble.png')}" style="width:78%;height:78%;object-fit:contain"></div>
 <div><div style="font-weight:900;font-size:92px;line-height:1;letter-spacing:-.02em">Pebble</div><div style="font-family:Plex;font-weight:600;font-size:46px;letter-spacing:.06em;color:#8A6410;margin-top:14px">STAGE 1</div></div></div>`
const star = `<svg viewBox="-100 -100 200 200" style="width:66%;height:66%"><path d="M0-84 24-30 84-24 38 16 52 76 0 44-52 76-38 16-84-24-24-30Z" fill="#EDC35F" stroke="#C99A28" stroke-width="12" stroke-linejoin="round"/></svg>`
const stamp = `<div class="p" style="transform:${homography(RIGHT)}"><div class="r" style="width:420px;height:420px;border:20px solid #C99A28;transform:rotate(-9deg)"><i></i>${star}</div></div>`
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
for (const [name, body] of [['page', friend], ['stamp', stamp]]) {
  const tmp = path.join(work, '_p.html')
  fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${css}</style>${body}`)
  await page.goto(pathToFileURL(tmp).href); await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(work, `${name}.png`), omitBackground: true })
}
await browser.close()
