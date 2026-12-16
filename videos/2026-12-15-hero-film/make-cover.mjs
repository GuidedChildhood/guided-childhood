// The film's cover (16 December 2026). Justin: "should we have a better
// thumbnail that says explore the Guided Childhood from 4 to 16". The cover
// was a frame lifted out of the middle of the film (the script card), which
// said nothing about what the film is. This one is drawn for the job: the
// invitation in words, the two ages as butter badges, and the five Planet
// Friends in a row on their stage colours with the ages each stage covers
// (the same ages the homepage's stage cards print, app/page.tsx).
// Real art only: the logo and the friends are the approved files in public/.
//   node make-cover.mjs   writes the homepage poster and the advert's cover
import { chromium } from 'playwright'
import { readFileSync } from 'fs'
const b64 = f => readFileSync(f).toString('base64')
const F = '../2026-09-29-penny-smart-glasses/full/assets/fonts/'
const nunito = b64(F + 'captured-nunito_latin_wght_normal-s.p.1wzrasd95pxo_.woff2')
const mono = b64(F + 'captured-ibm_plex_mono_latin_600_normal-s.p.30e0eqd5fxn92.woff2')
const png = f => `data:image/png;base64,${b64(f)}`
// The 3D DiGi, not the flat app icon (Justin: "the proper DiGi Pixar version").
const LOGO = png('../../public/digi-squad/DiGi-star-3d.png')
const STAGES = [
  ['pebble', '#FEF08A', '4 to 7'],
  ['bloop', '#BAE6FD', '8 to 10'],
  ['orbit', '#FECDD3', '11 to 12'],
  ['nova', '#FBCFE8', '13 to 15'],
  ['cosmo', '#DDD6FE', '16'],
]
const friends = STAGES.map(([n, bg, age]) => `<div class="st"><div class="disc" style="background:${bg}"><img src="${png(`../../public/digi-squad/friends/${n}.png`)}"></div><div class="age">${age}</div></div>`).join('')
const page = (w, h, k) => `<style>
@font-face{font-family:N;src:url(data:font/woff2;base64,${nunito});font-weight:200 1000}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono});font-weight:600}
html,body{margin:0}
body{width:${w}px;height:${h}px;overflow:hidden;font-family:N;color:#1A1A2E;background:linear-gradient(#F9F8F6 55%,#FEF7E0);position:relative}
.blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55}
.wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${44 * k}px}
.brand{display:flex;align-items:center;gap:20px;font-family:M;font-weight:600;font-size:30px;letter-spacing:.16em;text-transform:uppercase;color:#52526A}
.brand img{width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 10px 12px rgba(26,26,46,.22))}
h1{margin:0;text-align:center;font-weight:900;font-size:${124 * k}px;line-height:1.12;letter-spacing:-.035em}
h1 small{display:block;font-size:${92 * k}px;font-weight:900;color:#713F12;letter-spacing:-.02em;margin-bottom:${6 * k}px}
.ages{display:flex;align-items:center;justify-content:center;gap:${30 * k}px;font-weight:900;font-size:${96 * k}px;letter-spacing:-.03em}
.n{display:inline-flex;align-items:center;justify-content:center;width:${190 * k}px;height:${190 * k}px;border-radius:50%;background:#EDC35F;box-shadow:0 ${12 * k}px 0 #C99A28;font-size:${118 * k}px}
.row{display:flex;gap:${18 * k}px;margin-top:${10 * k}px}
.st{display:flex;flex-direction:column;align-items:center;gap:14px}
.disc{width:${172 * k}px;height:${172 * k}px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 16px 26px -18px rgba(26,26,46,.45)}
.disc img{width:${150 * k}px;height:${150 * k}px;object-fit:contain}
.age{font-family:M;font-weight:600;font-size:${27 * k}px;color:#52526A}
</style>
<div class="blob" style="left:-140px;top:-120px;width:520px;height:520px;background:#FEF08A"></div>
<div class="blob" style="right:-160px;top:${h * 0.3}px;width:480px;height:480px;background:#BAE6FD"></div>
<div class="blob" style="left:-120px;bottom:-140px;width:500px;height:500px;background:#FECDD3"></div>
<div class="wrap">
  <div class="brand"><img src="${LOGO}">Guided Childhood</div>
  <h1><small>Explore</small>Guided Childhood</h1>
  <div class="ages">from <span class="n">4</span> to <span class="n">16</span></div>
  <div class="row">${friends}</div>
</div>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' })
for (const [w, h, k, out] of [
  [1080, 1080, 1, 'cut10/cover-square.png'],
  [1080, 1920, 1.08, 'cut10/cover-tall.png'],
]) {
  const pg = await b.newPage({ viewport: { width: w, height: h } })
  await pg.setContent(page(w, h, k))
  await pg.evaluate(() => document.fonts.ready)
  await pg.waitForTimeout(300)
  await pg.screenshot({ path: out })
  await pg.close()
}
await b.close()
