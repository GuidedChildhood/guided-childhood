const {chromium}=require('playwright');const fs=require('fs');
const src=fs.readFileSync(process.argv[2],'utf8');
const faces=src.match(/@font-face\{[^}]*\}/g).join('\n');
const base=`<style>${faces}
body{margin:0;width:1080px;height:1920px;background:transparent;position:relative}
.c{position:absolute;left:70px;right:70px;top:1150px;display:flex;justify-content:center}
.c span{font:900 68px/1.15 N;color:#2E2818;background:#F9F8F6;border-radius:28px;padding:26px 40px;text-align:center;box-shadow:0 8px 0 rgba(46,40,24,.25)}
.l{position:absolute;left:60px;top:1400px;font:600 32px M;letter-spacing:2px;color:#fff;background:rgba(46,40,24,.78);padding:10px 16px;border-radius:10px;text-transform:uppercase}
.t{position:absolute;left:80px;right:80px;top:210px;height:230px;display:flex;align-items:center;justify-content:center;text-align:center;font:900 62px/1.15 N;color:#2E2818}
.e{position:absolute;left:60px;top:150px;font:600 28px M;letter-spacing:3px;color:#2E2818;opacity:.6;text-transform:uppercase;width:960px;text-align:center}
.end{position:absolute;inset:0;background:#F9F8F6;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 90px}
.end h1{font:900 96px/1.08 N;color:#2E2818;margin:0 0 36px}
.end p{font:700 50px/1.2 N;color:#2E2818;margin:0 0 70px}
.end b{font:900 48px N;color:#2E2818;background:#F5C84B;border-radius:16px;padding:26px 44px;box-shadow:0 5px 0 #C99A1E}
</style>`;
const acted=[['a1','All he said was<br>“time’s up”.'],['a2','“You made me lose!”'],['a3','He’s not being rude.<br>He’s mid match.']];
const real=[['s1','Agree the ending before the screen goes on.'],['s2','One tap. Thirty minutes.'],['s3','He can stop it himself. Unused stars go back.']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const shot=async(n,h)=>{await p.setContent(base+h);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.png',omitBackground:true});};
for(const [n,t] of acted) await shot('o-'+n,`<div class=c><span>${t}</span></div><div class=l>Acted scene, made with AI</div>`);
for(const [n,t] of real) await shot('o-'+n,`<div class=e>The real app</div><div class=t>${t}</div>`);
await shot('o-end',`<div class=end><h1>What stage is your child?</h1><p>Three questions, no sign up.</p><b>guidedchildhood.com</b></div>`);
await b.close()})();
