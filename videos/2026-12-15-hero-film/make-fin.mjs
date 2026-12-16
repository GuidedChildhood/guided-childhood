// The last shot of the tenth cut (16 December 2026). Justin: make the ending
// "more like a CTA, check your child's stage", with "better motion graphics
// of 16, floating apps like Instagram, WhatsApp, Roblox, Facebook, with some
// illustration of now secure device settings and educated what to look out
// for".
//
// A motion graphic, drawn here and stepped a thirtieth of a second at a time,
// so every frame is exact. Three choices worth knowing:
// - The apps are name pills, the way the homepage shows them (app/page.tsx,
//   "home-apps"). Another company's logo in our advert is theirs, not ours.
// - The two ticks say what a family has DONE (settings set up, lessons
//   taught). Never that a child is safe or ready: we do not claim an outcome.
// - The button is the homepage's own: Check your child's stage.
//   node make-fin.mjs   (frames land in fin/, not committed)
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'fs'
// The advert cut (build-ad.sh) closes on the hook, word for word:
//   DIR=fin-ad SUB='Three questions, no sign up.' node make-fin.mjs
const DIR = process.env.DIR || 'fin'
const SUB = process.env.SUB || 'Three questions. Two minutes.'
mkdirSync(DIR, { recursive: true })
const font = readFileSync('../2026-09-29-penny-smart-glasses/full/assets/fonts/captured-nunito_latin_wght_normal-s.p.1wzrasd95pxo_.woff2').toString('base64')
const FRAMES = Number(process.env.FRAMES || 195) // 6.5 seconds
const html = `<style>
@font-face{font-family:N;src:url(data:font/woff2;base64,${font});font-weight:200 1000}
html,body{margin:0}
body{width:1080px;height:1080px;overflow:hidden;font-family:N;color:#1A1A2E;background:#FFFBEE;
  background-image:radial-gradient(rgba(26,26,46,.09) 2px,transparent 2.4px);background-size:36px 36px;position:relative}
#g{position:absolute;inset:0;transform-origin:540px 30px}
.abs{position:absolute;will-change:transform,opacity}
#ring{left:340px;top:150px;width:400px;height:400px;border-radius:50%;border:5px dashed rgba(26,26,46,.22);box-sizing:border-box}
#badge{left:390px;top:200px;width:300px;height:300px;border-radius:50%;background:#1A1A2E;border:6px solid #1A1A2E;box-shadow:0 12px 0 #F0C050;box-sizing:border-box;
  display:flex;align-items:center;justify-content:center;color:#F0C050;font-weight:900;font-size:168px;letter-spacing:-.04em}
.pill{height:92px;padding:0 38px;border-radius:999px;background:#fff;border:4px solid #1A1A2E;box-shadow:0 8px 0 #1A1A2E;
  display:flex;align-items:center;font-weight:900;font-size:46px;letter-spacing:-.02em;white-space:nowrap}
.row{left:100px;width:880px;height:124px;border-radius:28px;background:#fff;border:4px solid #1A1A2E;box-shadow:0 8px 0 #1A1A2E;box-sizing:border-box;
  display:flex;align-items:center;gap:24px;padding:0 30px;font-weight:900;font-size:48px;white-space:nowrap;letter-spacing:-.02em}
.row svg{flex-shrink:0}
.tick{margin-left:auto;width:64px;height:64px;border-radius:50%;background:#F0C050;border:4px solid #1A1A2E;box-sizing:border-box;display:flex;align-items:center;justify-content:center}
#btn{left:140px;top:800px;width:800px;height:132px;border-radius:32px;background:#F0C050;border:5px solid #1A1A2E;box-shadow:0 12px 0 #1A1A2E;box-sizing:border-box;
  display:flex;align-items:center;justify-content:center;font-weight:900;font-size:60px;letter-spacing:-.025em}
#sub{left:0;top:968px;width:1080px;text-align:center;font-weight:800;font-size:40px;color:#713F12}
</style>
<div id="g">
  <div id="ring" class="abs"></div>
  <div id="badge" class="abs">16</div>
  <div class="pill abs" data-x="96" data-y="150" data-fx="-420" data-fy="-200" data-p="0">Instagram</div>
  <div class="pill abs" data-x="718" data-y="128" data-fx="420" data-fy="-220" data-p="1.7">WhatsApp</div>
  <div class="pill abs" data-x="70" data-y="452" data-fx="-440" data-fy="160" data-p="3.1">Roblox</div>
  <div class="pill abs" data-x="742" data-y="474" data-fx="440" data-fy="180" data-p="4.6">Facebook</div>
  <div class="row abs" id="r1" style="top:636px">
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" stroke="#1A1A2E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="17" y="5" width="38" height="62" rx="9" fill="#FFFBEE"/><rect x="26" y="34" width="20" height="16" rx="4" fill="#F0C050"/><path d="M30 34v-6a6 6 0 0 1 12 0v6"/></svg>
    Device settings set up
    <span class="tick"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#1A1A2E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path id="t1" d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
  </div>
  <div class="row abs" id="r2" style="top:782px">
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" stroke="#1A1A2E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 36s11-19 31-19 31 19 31 19-11 19-31 19S5 36 5 36z" fill="#FFFBEE"/><circle cx="36" cy="36" r="10" fill="#F0C050"/></svg>
    Taught what to look out for
    <span class="tick"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#1A1A2E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path id="t2" d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
  </div>
</div>
<div id="btn" class="abs">Check your child&rsquo;s stage</div>
<div id="sub" class="abs">${SUB}</div>
<script>
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const out=x=>1-Math.pow(1-cl(x),3)
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
const $=s=>document.querySelector(s)
for(const id of ['t1','t2']){const p=$('#'+id);p.L=p.getTotalLength();p.style.strokeDasharray=p.L}
window.render=t=>{
  // The 16 lands first, then the apps drift in around it and keep floating.
  const b=back((t-.1)/.6); $('#badge').style.transform='scale('+b+')'; $('#badge').style.opacity=cl((t-.1)/.2)
  const r=out((t-.3)/.7); $('#ring').style.opacity=r; $('#ring').style.transform='scale('+(.7+.3*r)+') rotate('+(t*7)+'deg)'
  document.querySelectorAll('.pill').forEach((el,i)=>{
    const d=el.dataset,e=out((t-.5-i*.16)/.8),ph=+d.p
    const x=+d.x+(1-e)*+d.fx+Math.sin(t*1.5+ph)*9, y=+d.y+(1-e)*+d.fy+Math.cos(t*1.25+ph)*13
    el.style.transform='translate('+x+'px,'+y+'px) rotate('+(Math.sin(t*1.1+ph)*2.4)+'deg)'; el.style.opacity=cl(e*2.5)
  })
  // The two things a family has done by then, ticked one after the other.
  ;[['#r1','#t1',1.8],['#r2','#t2',2.35]].forEach(([row,tk,at])=>{
    const e=out((t-at)/.5); $(row).style.transform='translateY('+((1-e)*46)+'px)'; $(row).style.opacity=cl(e*1.6)
    const p=$(tk); p.style.strokeDashoffset=p.L*(1-out((t-at-.35)/.3))
  })
  // Everything steps back and up, and the button takes the floor.
  const m=io((t-3.5)/.7); $('#g').style.transform='scale('+(1-.18*m)+')'
  const k=out((t-3.9)/.55), press=t>5.3&&t<5.62?Math.sin((t-5.3)/.32*Math.PI):0
  const bt=$('#btn'); bt.style.opacity=cl(k*1.8)
  bt.style.transform='translateY('+((1-k)*60+press*9)+'px) scale('+(.94+.06*back((t-3.9)/.55))+')'
  bt.style.boxShadow='0 '+(12-press*9)+'px 0 #1A1A2E'
  const s=out((t-4.4)/.5); $('#sub').style.opacity=s; $('#sub').style.transform='translateY('+((1-s)*20)+'px)'
}
</script>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' })
const pg = await b.newPage({ viewport: { width: 1080, height: 1080 } })
await pg.setContent(html)
await pg.evaluate(() => document.fonts.ready)
for (let i = 0; i < FRAMES; i++) {
  await pg.evaluate(t => window.render(t), i / 30)
  await pg.screenshot({ path: `${DIR}/f${String(i).padStart(3, '0')}.png` })
}
await b.close()
