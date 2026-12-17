// The first four and a half seconds (16 December 2026). Justin, with a reel
// for a new AI assistant as the reference: "the first second needs to be
// attention grabbing ... quickly the brand logo, then what it does", and for
// its third shot, a grid of objects, "could use all the known icons of apps we
// help on".
//
// Their structure, our message (the ad studio rule): the logo lands alone, a
// line says what we do with our own characters set inside it, then a grid of
// the apps we have a guide for pulls back with our icon in the middle.
// - The line is the stage check's own first line, shortened. 17 December
//   2026: "ready for each step up to 16", the one line story since PR 2060
//   (it was "ready for social media by 16").
// - Every mark in the grid is an app with a page in lib/app-safety/apps.ts
//   (cardkit/app-grid.json, glyphs from Simple Icons). They name the apps a
//   family meets. Nothing says those companies endorse us.
//   node make-intro.mjs   (frames land in intro/, not committed)
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'fs'
mkdirSync('intro', { recursive: true })
const b64 = f => readFileSync(f).toString('base64')
const font = b64('../2026-09-29-penny-smart-glasses/full/assets/fonts/captured-nunito_latin_wght_normal-s.p.1wzrasd95pxo_.woff2')
const png = f => `data:image/png;base64,${b64(f)}`
// The 3D DiGi on a white tile, not the flat app icon (Justin, same evening:
// "the proper DiGi Pixar version").
const ORB = png('../../public/digi-squad/friends/orbit.png')
const DIGI = png('../../public/digi-squad/DiGi-star-3d.png')
const PEB = png('../../public/digi-squad/friends/pebble.png')
const BLO = png('../../public/digi-squad/friends/bloop.png')
const NOV = png('../../public/digi-squad/friends/nova.png')
const APPS = JSON.parse(readFileSync('cardkit/app-grid.json', 'utf8'))
const IG = 'radial-gradient(circle at 28% 108%,#FFD600 0%,#FF7A00 26%,#FF0069 52%,#D300C5 76%,#7638FA 100%)'
const dark = new Set(['snapchat', 'spotify', 'kick'])
const tile = a => `<div class="t" style="background:${a.bg === 'IG' ? IG : a.bg}"><svg width="92" height="92" viewBox="0 0 24 24" fill="${dark.has(a.slug) ? '#111' : '#fff'}"><path d="${a.path}"/></svg></div>`
const pic = src => `<div class="t pic"><img src="${src}"></div>`
// 25 cells: our icon in the middle, three of our own characters among the apps.
const cells = []
let k = 0
for (let i = 0; i < 25; i++) {
  if (i === 12) cells.push(`<div class="t me"><img src="${DIGI}"></div>`)
  else if (i === 3) cells.push(pic(PEB))
  else if (i === 10) cells.push(pic(ORB))
  else if (i === 21) cells.push(pic(BLO))
  else cells.push(tile(APPS[k++]))
}
const FRAMES = Number(process.env.FRAMES || 144) // 4.8 seconds
// START (17 December 2026): the homepage window now opens on the drawn cover,
// so the logo alone on cream for the first second was a second of nothing.
// build11.sh renders from START=1.0, the moment the line begins.
const START = Number(process.env.START || 0)
const html = `<style>
@font-face{font-family:N;src:url(data:font/woff2;base64,${font});font-weight:200 1000}
html,body{margin:0}
body{width:1080px;height:1080px;overflow:hidden;font-family:N;color:#1A1A2E;background:linear-gradient(#F9F8F6 62%,#FEF7E0);position:relative}
.abs{position:absolute;will-change:transform,opacity}
#logo{left:390px;top:390px;width:300px;height:300px;border-radius:70px;overflow:hidden;box-shadow:0 34px 60px -26px rgba(26,26,46,.5)}
#logo{background:#fff;display:flex;align-items:center;justify-content:center}#logo img{width:82%;height:82%;object-fit:contain;display:block}
#line{left:0;top:236px;width:1080px;text-align:center;font-weight:900;font-size:108px;line-height:1.36;white-space:nowrap;letter-spacing:-.035em}
#line span{display:inline-block;will-change:transform,opacity}
#line img{height:128px;vertical-align:-30px;margin:0 6px}
#line .six{display:inline-flex;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:#EDC35F;box-shadow:0 10px 0 #C99A28;vertical-align:-18px;margin-left:10px}
#grid{left:-60px;top:-60px;width:1200px;height:1200px;display:grid;grid-template-columns:repeat(5,1fr);place-items:center}
.t{width:150px;height:150px;border-radius:38px;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 30px -18px rgba(26,26,46,.5);will-change:transform,opacity}
.t.pic{background:none;box-shadow:none}.t.pic img{width:170px;height:170px;object-fit:contain}
.t.me{overflow:hidden;width:176px;height:176px;border-radius:42px}.t.me{background:#fff}.t.me img{width:82%;height:82%;object-fit:contain}
</style>
<div id="grid" class="abs">${cells.join('')}</div>
<div id="line" class="abs"><span>Guided</span> <span><img src="${DIGI}"></span> <span>Childhood</span><br><span>gets</span> <span>your</span> <span>child</span> <span><img src="${NOV}"></span><br><span>ready</span> <span>for</span> <span>each</span><br><span>step</span> <span>up</span> <span>to</span> <span class="six">16</span></div>
<div id="logo" class="abs"><img src="${DIGI}"></div>
<script>
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const out=x=>1-Math.pow(1-cl(x),3)
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
window.render=t=>{
  // 0 to 1.0: the logo, alone, already on screen in the first frame.
  const lg=$('#logo'), go=io((t-.85)/.3)
  lg.style.transform='scale('+((.82+.18*back(t/.4))*(1-.5*go))+')'; lg.style.opacity=1-go
  // 1.0 to 3.0: what we do, a word at a time.
  const leave=io((t-2.85)/.3)
  $('#line').style.opacity=1-leave; $('#line').style.transform='scale('+(1-.06*leave)+')'
  all('#line span').forEach((el,i)=>{const a=out((t-1.0-i*.075)/.32); el.style.opacity=cl(a*1.5); el.style.transform='translateY('+((1-a)*34)+'px) scale('+(.9+.1*a)+')'})
  // 3.0 on: the apps we have a guide for, pulling back, our icon in the middle.
  const g=$('#grid'), z=out((t-3.0)/1.6)
  g.style.opacity=cl((t-3.0)/.2); g.style.transform='scale('+(1.5-.64*z)+')'
  all('.t').forEach((el,i)=>{const r=Math.floor(i/5),c=i%5,d=Math.hypot(r-2,c-2); const a=back((t-3.0-d*.09)/.4); el.style.transform='scale('+a+')'; el.style.opacity=cl((t-3.0-d*.09)/.12)})
}
</script>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' })
const pg = await b.newPage({ viewport: { width: 1080, height: 1080 } })
await pg.setContent(html)
await pg.evaluate(() => document.fonts.ready)
await pg.waitForTimeout(400)
for (let i = 0; i < FRAMES; i++) {
  await pg.evaluate(t => window.render(t), START + i / 30)
  await pg.screenshot({ path: `intro/f${String(i).padStart(3, '0')}.png` })
}
await b.close()
