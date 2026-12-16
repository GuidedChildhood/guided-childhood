// The last shot (tenth cut, second pass, 16 December 2026). Justin on the
// first pass: "needs much better colours to match the look of the whole site
// on the last 16 page, a squiggle line under just Ready at 16, and glass pop
// up notifications with actual platform logos like WhatsApp, Facebook, ticked
// with secure settings done for each age and educated in how to use, what to
// watch out for".
//
// So this shot is drawn in the site's own tokens (shared/tokens.css: cream
// F9F8F6, butter EDC35F with its darker edge, the pastel stage colours, the
// sage tick) and the site's own button. Four glass notifications drop in the
// way the ones over the film do on the page (.hero-note, .hero-check), each
// with the platform's mark and a tick, then they settle into a row of ticked
// marks above the button.
// - The marks are the platforms' own glyphs (cardkit/app-icons.json, from the
//   Simple Icons set), used to name the apps a family meets. Justin asked for
//   them by name. Nothing says those companies endorse us.
// - "Ready at sixteen" is the name of the Passport's last page
//   (shared/stage-map.ts). The ticks say what a family has DONE. We never say
//   a child is safe.
//   node make-fin.mjs   (frames land in fin/, not committed)
//   DIR=fin-ad BG='#FFFBEE' SUB='Three questions, no sign up.' node make-fin.mjs  (advert)
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'fs'
const DIR = process.env.DIR || 'fin'
// BG: the advert sits this shot on the film's cream, so its edges melt into it.
const BG = process.env.BG || ''
const SUB = process.env.SUB || 'Three questions. Two minutes.'
mkdirSync(DIR, { recursive: true })
const font = readFileSync('../2026-09-29-penny-smart-glasses/full/assets/fonts/captured-nunito_latin_wght_normal-s.p.1wzrasd95pxo_.woff2').toString('base64')
const mono = readFileSync('../../app/fonts/ibm-plex-mono-latin-600-normal.woff2').toString('base64')
const ICON = JSON.parse(readFileSync('cardkit/app-icons.json', 'utf8'))
const FRAMES = Number(process.env.FRAMES || 225) // 7.5 seconds
const APPS = [
  ['WhatsApp', 'background:#25D366', 'Secure settings done'],
  ['Instagram', 'background:radial-gradient(circle at 28% 108%,#FFD600 0%,#FF7A00 26%,#FF0069 52%,#D300C5 76%,#7638FA 100%)', 'Taught what to watch out for'],
  ['Roblox', 'background:#121215', 'Secure settings done'],
  ['Facebook', 'background:#0866FF', 'Taught what to watch out for'],
]
const glyph = (n, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="#fff"><path d="${ICON[n]}"/></svg>`
const tick = (s, w = 3.4) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`
const html = `<style>
@font-face{font-family:N;src:url(data:font/woff2;base64,${font});font-weight:200 1000}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono});font-weight:600}
:root{--cream:#F9F8F6;--ink:#1A1A2E;--soft:#52526A;--butter:#EDC35F;--butter-dk:#C99A28;--butter-lt:#FEF7E0;--amber:#713F12;--sage:#2D5016;--border:#EAEAF0}
html,body{margin:0}
body{width:1080px;height:1080px;overflow:hidden;font-family:N;color:var(--ink);background:${BG || 'var(--cream)'};position:relative}
.abs{position:absolute;will-change:transform,opacity}
.blob{border-radius:50%;filter:blur(80px);opacity:.6}
#eye{left:0;top:64px;width:1080px;text-align:center;font:600 30px M;letter-spacing:.14em;text-transform:uppercase;color:var(--amber)}
#h{left:0;top:104px;width:1080px;text-align:center;font-weight:900;font-size:132px;letter-spacing:-.04em;line-height:1.1}
#sq{left:250px;top:248px}
.note{left:70px;top:330px;width:940px;height:152px;border-radius:40px;box-sizing:border-box;padding:0 30px 0 24px;display:flex;align-items:center;gap:26px;
  background:rgba(255,255,255,.66);backdrop-filter:blur(26px) saturate(1.6);border:2px solid rgba(255,255,255,.92);box-shadow:0 26px 50px -24px rgba(26,26,46,.5)}
.logo{width:104px;height:104px;border-radius:26px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.note b{display:block;font-weight:900;font-size:44px;letter-spacing:-.02em;line-height:1.1}
.note span{display:block;font-weight:700;font-size:37px;color:var(--soft);letter-spacing:-.01em;margin-top:4px;white-space:nowrap}
.ok{margin-left:auto;width:66px;height:66px;border-radius:50%;background:var(--sage);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.tile{top:324px;width:150px;height:150px;border-radius:38px;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 34px -18px rgba(26,26,46,.55)}
.tile i{position:absolute;right:-14px;bottom:-14px;width:58px;height:58px;border-radius:50%;background:var(--sage);border:5px solid var(--cream);display:flex;align-items:center;justify-content:center}
.line{left:0;width:1080px;display:flex;align-items:center;justify-content:center;gap:18px;font-weight:900;font-size:50px;letter-spacing:-.025em}
.line i{width:52px;height:52px;border-radius:50%;background:var(--sage);display:flex;align-items:center;justify-content:center;flex-shrink:0}
#btn{left:150px;top:790px;width:780px;height:128px;border-radius:32px;background:var(--butter);box-shadow:0 12px 0 var(--butter-dk);
  display:flex;align-items:center;justify-content:center;font-weight:900;font-size:60px;letter-spacing:-.025em}
#sub{left:0;top:962px;width:1080px;text-align:center;font-weight:800;font-size:40px;color:var(--amber)}
</style>
<div class="blob abs" id="b1" style="left:-140px;top:300px;width:560px;height:560px;background:#FEF08A"></div>
<div class="blob abs" id="b2" style="left:640px;top:180px;width:560px;height:560px;background:#BAE6FD"></div>
<div class="blob abs" id="b3" style="left:300px;top:640px;width:600px;height:520px;background:#FECDD3"></div>
${BG ? `<div class="abs" style="inset:0;box-shadow:inset 0 0 110px 70px ${BG}"></div>` : ''}
<div id="eye" class="abs">The goal</div>
<div id="h" class="abs">Ready at 16</div>
<svg id="sq" class="abs" width="580" height="44" viewBox="0 0 580 44" fill="none"><path id="sqp" d="M8 26c36-26 60-26 96 0s60 26 96 0 60-26 96 0 60 26 96 0 60-26 96 0 52 22 84 2" stroke="#EDC35F" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>
${APPS.map(([n, bg, say], i) => `<div class="note abs" data-i="${i}"><div class="logo" style="${bg}">${glyph(n, 62)}</div><div><b>${n}</b><span>${say}</span></div><div class="ok">${tick(38)}</div></div>`).join('')}
${APPS.map(([n, bg], i) => `<div class="tile abs" data-i="${i}" style="left:${150 + i * 210}px;${bg}">${glyph(n, 88)}<i>${tick(30, 4)}</i></div>`).join('')}
<div class="line abs" id="l1" style="top:540px"><i>${tick(30, 4)}</i>Secure settings, done for each age</div>
<div class="line abs" id="l2" style="top:628px"><i>${tick(30, 4)}</i>Taught what to watch out for</div>
<div id="btn" class="abs">Check your child&rsquo;s stage</div>
<div id="sub" class="abs">${SUB}</div>
<script>
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const out=x=>1-Math.pow(1-cl(x),3)
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const sp=$('#sqp'); sp.L=sp.getTotalLength(); sp.style.strokeDasharray=sp.L
const T0=[.9,1.45,2.0,2.55], STEP=170, OUT=3.75
window.render=t=>{
  // The pastel light behind the glass drifts, slowly.
  $('#b1').style.transform='translate('+Math.sin(t*.5)*40+'px,'+Math.cos(t*.4)*30+'px)'
  $('#b2').style.transform='translate('+Math.cos(t*.45)*36+'px,'+Math.sin(t*.5)*34+'px)'
  $('#b3').style.transform='translate('+Math.sin(t*.4+2)*44+'px,'+Math.cos(t*.5+1)*24+'px)'
  // The headline lands, and the squiggle is drawn under it.
  const e=out((t-.05)/.45); $('#eye').style.opacity=e
  const h=out((t-.1)/.55); $('#h').style.opacity=cl(h*1.6); $('#h').style.transform='translateY('+((1-h)*34)+'px)'
  sp.style.strokeDashoffset=sp.L*(1-io((t-.5)/.6))
  // A notification a platform drops in at the top and pushes the others down.
  const gone=io((t-OUT)/.45)
  all('.note').forEach((el,i)=>{
    const a=back((t-T0[i])/.5); let y=-70*(1-a)
    for(let k=i+1;k<4;k++) y+=STEP*io((t-T0[k])/.42)
    el.style.opacity=cl((t-T0[i])/.16)*(1-gone)
    el.style.transform='translateY('+(y-gone*40)+'px) scale('+((.9+.1*a)*(1-.08*gone))+')'
    const ok=el.querySelector('.ok'); ok.style.transform='scale('+back((t-T0[i]-.3)/.3)+')'
  })
  // They settle into a row of ticked marks, with the two things done.
  all('.tile').forEach((el,i)=>{
    const a=back((t-OUT-.25-i*.09)/.45); el.style.opacity=cl((t-OUT-.25-i*.09)/.15)
    el.style.transform='translateY('+((1-a)*60+Math.sin(t*1.6+i*1.3)*5)+'px) scale('+(.7+.3*a)+')'
    el.querySelector('i').style.transform='scale('+back((t-OUT-.6-i*.09)/.3)+')'
  })
  ;[['#l1',OUT+.75],['#l2',OUT+1.0]].forEach(([s,at])=>{const a=out((t-at)/.45); $(s).style.opacity=a; $(s).style.transform='translateY('+((1-a)*26)+'px)'})
  const k=out((t-OUT-1.35)/.5), press=t>6.5&&t<6.82?Math.sin((t-6.5)/.32*Math.PI):0
  const bt=$('#btn'); bt.style.opacity=cl(k*1.8)
  bt.style.transform='translateY('+((1-k)*50+press*9)+'px) scale('+(.95+.05*back((t-OUT-1.35)/.5))+')'
  bt.style.boxShadow='0 '+(12-press*9)+'px 0 #C99A28'
  const s=out((t-OUT-1.75)/.45); $('#sub').style.opacity=s; $('#sub').style.transform='translateY('+((1-s)*18)+'px)'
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
