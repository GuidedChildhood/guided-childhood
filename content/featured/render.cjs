const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:627}});
for(const c of ['checker','readiness','pilot']){await p.goto('file://'+__dirname+'/featured.html?c='+c);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:__dirname+`/featured-${c}.png`});}
await b.close()})();
