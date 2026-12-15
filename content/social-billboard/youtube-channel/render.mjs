// The Social Billboard's YouTube banner (2560 x 1440) and picture (800 x 800).
// YouTube shows only the middle 1546 x 423 on every device, so all words and
// the character sit inside that box. The cream running into yellow is the
// backdrop of the character's own animation: on plain yellow its light vanishes.
//   node content/social-billboard/youtube-channel/render.mjs
import { chromium } from 'playwright'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'
const here = path.dirname(fileURLToPath(import.meta.url))
const font = 'file://' + path.resolve(here, '../../../tools/tsb-playlist-card/fonts/Montserrat-latin-variable.woff2')
const head = `<style>@font-face{font-family:M;font-weight:100 900;src:url('${font}') format('woff2')}*{margin:0;box-sizing:border-box}body{font-family:M;color:#0A0A0A;overflow:hidden}`
const banner = `${head}body{width:2560px;height:1440px;background:linear-gradient(#F2F1EC 0 800px,#FFD100 1010px)}
.safe{position:absolute;left:507px;top:508.5px;width:1546px;height:423px;display:flex;align-items:center;justify-content:center;gap:72px;padding:0 24px}
img{height:350px;mix-blend-mode:multiply}.h{font-weight:900;font-size:104px;line-height:1;letter-spacing:-.03em}
.p{display:inline-block;margin-top:26px;background:#FFD100;color:#0A0A0A;border:5px solid #0A0A0A;box-shadow:0 7px 0 #0A0A0A;border-radius:18px;padding:14px 32px;font-weight:800;font-size:42px;letter-spacing:-.01em}</style>
<div class="safe"><img src="mascot.png"><div><div class="h">YouTube for kids,<br>chosen by you.</div><div class="p">Your first playlist is free. No card.</div></div></div>`
const avatar = `${head}body{width:800px;height:800px;background:linear-gradient(#F2F1EC 0 60%,#FFD100 100%);display:grid;place-items:center}img{height:520px;margin-left:14px;mix-blend-mode:multiply}</style><img src="mascot.png">`
const b = await chromium.launch({ channel: 'chrome' })
for (const [n, h, w, t] of [['banner', banner, 2560, 1440], ['picture', avatar, 800, 800]]) {
  const p = await b.newPage({ viewport: { width: w, height: t } }); const f = path.join(here, `_${n}.html`)
  fs.writeFileSync(f, `<meta charset="utf-8">${h}`); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300)
  await p.screenshot({ path: path.join(here, `${n}.png`) }); fs.unlinkSync(f)
}
await b.close()
