// A pop up for each page of the small passport (16 December 2026). Justin:
// "just a pop up for each page, what each stage means, key points". As a page
// lands, a glass card rises under it with the stage's ages, the device it is
// about and its three key points. Every word is the homepage's own stage card
// (HOME_STAGES in app/page.tsx: ages, device, tags), so nothing is claimed
// here that the site does not already say.
//   node make-pops.mjs   writes cardkit/pop-1.png to pop-5.png
import { chromium } from 'playwright'
import { readFileSync } from 'fs'
const b64 = f => readFileSync(f).toString('base64')
const F = '../2026-09-29-penny-smart-glasses/full/assets/fonts/'
const nunito = b64(F + 'captured-nunito_latin_wght_normal-s.p.1wzrasd95pxo_.woff2')
const mono = b64(F + 'captured-ibm_plex_mono_latin_600_normal-s.p.30e0eqd5fxn92.woff2')
const STAGES = [
  ['Stage 1', 'Ages 4 to 7', 'Shared screen', ['TV routines', 'Co viewing', 'No solo device'], '#FEF08A'],
  ['Stage 2', 'Ages 8 to 10', 'Restricted phone', ['After school TV', 'Gaming time', 'Boredom'], '#BAE6FD'],
  ['Stage 3', 'Ages 11 to 12', 'Guided smartphone', ['Mood after screens', 'Sleep rules', 'Workarounds'], '#FECDD3'],
  ['Stage 4', 'Ages 13 to 15', 'Monitored social', ['VPNs', 'Unknown accounts', 'Reputation'], '#FBCFE8'],
  ['Stage 5', 'Ages 16 and above', 'Trust based', ['Full access', 'AI literacy', 'Readiness'], '#DDD6FE'],
]
const html = ([st, ages, device, tags, bg]) => `<style>
@font-face{font-family:N;src:url(data:font/woff2;base64,${nunito});font-weight:200 1000}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono});font-weight:600}
html,body{margin:0;background:transparent}
body{width:1080px;height:300px;font-family:N;color:#1A1A2E;display:flex;align-items:center;justify-content:center}
.pop{width:900px;box-sizing:border-box;padding:26px 34px 30px;border-radius:38px;background:rgba(255,255,255,.93);border:2px solid rgba(255,255,255,.9);box-shadow:0 26px 50px -22px rgba(26,26,46,.5),0 2px 0 rgba(255,255,255,.8) inset}
.top{display:flex;align-items:center;gap:16px}
.dot{width:26px;height:26px;border-radius:50%;background:${bg};box-shadow:0 0 0 2px rgba(26,26,46,.12)}
.st{font-family:M;font-weight:600;font-size:25px;letter-spacing:.14em;text-transform:uppercase;color:#52526A}
.dev{margin-left:auto;font-family:M;font-weight:600;font-size:23px;color:#713F12}
.ages{font-weight:900;font-size:50px;letter-spacing:-.02em;margin:8px 0 16px}
.tags{display:flex;gap:12px}
.tag{padding:10px 20px;border-radius:999px;background:${bg};font-weight:800;font-size:29px;white-space:nowrap}
</style><div class="pop"><div class="top"><span class="dot"></span><span class="st">${st}</span><span class="dev">${device}</span></div><div class="ages">${ages}</div><div class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div></div>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' })
const pg = await b.newPage({ viewport: { width: 1080, height: 300 } })
for (let i = 0; i < 5; i++) {
  await pg.setContent(html(STAGES[i]))
  await pg.evaluate(() => document.fonts.ready)
  await pg.waitForTimeout(200)
  await pg.screenshot({ path: `cardkit/pop-${i + 1}.png`, omitBackground: true })
}
await b.close()
