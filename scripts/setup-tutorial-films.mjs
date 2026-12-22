// Settings tutorials: one saveable vertical film per app or device.
//
//   npm run setup-tutorials -- roblox iphone        (out/setup-tutorials/<key>.mp4)
//
// Justin, 22 December 2026: "we can start doing walkthrough videos of how to
// set settings in top 30 apps ... step by step ... so the video can be saved
// and used as tutorial."
//
// The words on screen are the walk's own steps (lib/setup-with-me), so a film
// can only say what was read on the maker's help page, and it carries that day.
// When a step changes, run it again. The menu names are drawn as OUR cards and
// say so. It never draws a copy of another app's screen: the rule in
// plans/week-of-2026-12-07-real-app-footage-plan.md is real screens or none.
//
// Hold times follow the product shorts reading rule: 0.8s plus words / 2.5,
// never under 1.8s. Menu names already shown on the step before are dimmed and
// not counted. Silent, 1080 x 1920, text inside x 90 to 990 and y 285 to 1550.
// Needs ffmpeg and Playwright.
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { platformByKey, longDate } from '../lib/setup-with-me/walk.ts'

const FPS = 30
const OUT = join(process.cwd(), 'out/setup-tutorials')
mkdirSync(OUT, { recursive: true })
const b64 = f => readFileSync(join(process.cwd(), f)).toString('base64')
const NUNITO = b64('videos/2026-10-09-languages-y3-lesson1/assets/fonts/nunito-latin-wght-normal.woff2')
const DIGI = b64('public/digi-squad/DiGi-star-3d.png')
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
const words = s => String(s).split(/\s+/).filter(Boolean).length
const readFor = n => Math.max(1.8, 0.8 + n / 2.5)
// A step that is only for some ages says so. The app hides it from the others,
// and a film cannot. The bands of a step always run on from one another.
const FROM = { '4-7': 4, '8-10': 8, '11-13': 11, '13-15': 13, '16+': 16 }
const TO = { '4-7': 7, '8-10': 10, '11-13': 13, '13-15': 15 }
const onlyFor = bands => {
  if (!bands || bands.length >= 5) return ''
  const last = bands[bands.length - 1]
  return TO[last] ? `Ages ${FROM[bands[0]]} to ${TO[last]}` : `Ages ${FROM[bands[0]]} and up`
}
const BANDS = { '4-7': 'Ages 4 to 7', '8-10': 'Ages 8 to 10', '11-13': 'Ages 11 to 13', '13-15': 'Ages 13 to 15' }

const CSS = `@font-face{font-family:N;src:url(data:font/woff2;base64,${NUNITO});font-weight:200 1000}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;background:#FAF9F7;color:#1A1A2E;font-family:N,sans-serif;overflow:hidden}
.p{position:absolute;left:90px;width:900px}.top{top:285px;display:flex;align-items:center;gap:22px;font-weight:800;font-size:34px;color:#52526A}
.top img{width:76px}.bar{top:392px;display:flex;gap:10px}.bar i{height:12px;flex:1;border-radius:6px;background:#E7E3DA}.bar i.on{background:#EDC35F}
h1{font-weight:900;font-size:104px;line-height:1.04;letter-spacing:-3px}h2{font-weight:900;font-size:72px;line-height:1.08;letter-spacing:-1.8px}
.only{display:inline-block;margin-top:22px;background:#FEF7E0;border-radius:18px;padding:8px 24px;font-size:36px;font-weight:800}
.path{display:flex;flex-direction:column;gap:14px;margin-top:40px}.path div{opacity:0;align-self:flex-start;background:#fff;border:3px solid #1A1A2E;border-radius:22px;padding:14px 30px;font-weight:800;font-size:42px;line-height:1.2;box-shadow:0 7px 0 #1A1A2E}
.tight .path{gap:8px;margin-top:26px}.tight .path div{padding:7px 26px}.tight .d{margin-top:28px}
.path div.old{border-color:#D9D4C8;box-shadow:none;color:#65657C;font-size:34px;padding:10px 26px}.path div.last{background:#EDC35F}
.d{opacity:0;margin-top:44px;font-size:41px;line-height:1.42;color:#3A3A50;font-weight:600}.age{margin-top:26px;background:#FEF7E0;border-radius:22px;padding:22px 30px;font-size:36px;line-height:1.45;font-weight:700}
.src{opacity:0;top:1488px;font-size:28px;font-weight:700;color:#65657C;line-height:1.4}.btn{display:inline-block;margin-top:56px;background:#EDC35F;border-radius:26px;box-shadow:0 10px 0 #C99A28;padding:28px 46px;font-weight:900;font-size:46px}`

const top = (name, n, total) => `<div class="p top"><img src="data:image/png;base64,${DIGI}"><span>${esc(name)}${n ? `, step ${n} of ${total}` : ''}</span></div>
<div class="p bar">${Array.from({ length: total }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`

async function film(browser, key) {
  const pf = platformByKey(key)
  if (!pf) throw new Error(`no walk called ${key}`)
  // A film cannot ask which provider or which age, so those walks are not made
  // as one film: they need one film per provider.
  if (pf.variants) throw new Error(`${key} has providers: make one film per provider`)
  const dir = mkdtempSync(join(tmpdir(), `tut-${key}-`))
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } })
  const list = []
  let n = 0, seconds = 0
  const shot = async s => {
    const f = join(dir, `${String(n++).padStart(4, '0')}.jpg`)
    await page.screenshot({ path: f, type: 'jpeg', quality: 95 })
    list.push(f, s); seconds += s
  }
  const show = async html => {
    await page.setContent(`<style>${CSS}</style>${html}`)
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode())) })
  }
  // Fade and rise, five frames, on whatever the selector finds.
  const enter = async sel => {
    for (let i = 1; i <= 5; i++) {
      const e = 1 - Math.pow(1 - i / 5, 3)
      await page.$$eval(sel, (els, v) => els.forEach(x => { x.style.opacity = v; x.style.transform = `translateY(${(1 - v) * 24}px)` }), e)
      if (i < 5) await shot(1 / FPS)
    }
  }
  const total = pf.steps.length
  const overflow = []

  await show(`${top(pf.name, 0, total)}<div class="p" style="top:560px"><h1>${esc(pf.name)}. Set it up for your child.</h1>
    <p class="d" style="opacity:1;font-size:50px">${total} steps. Save this, sit side by side, and pause on each one.</p></div>`)
  await shot(readFor(words(pf.name) + 18))

  let prev = []
  for (const [i, s] of pf.steps.entries()) {
    let same = 0
    while (same < s.path.length - 1 && s.path[same] === prev[same]) same++
    prev = s.path
    const ages = Object.entries(s.byBand ?? {}).map(([b, t]) => `<b>${BANDS[b] ?? b}.</b> ${esc(t.replace(/^For a child this age, /, '').replace(/^./, c => c.toUpperCase()))}`)
    await show(`${top(pf.name, i + 1, total)}<div class="p body" style="top:450px"><h2>${esc(s.title)}</h2>${onlyFor(s.bands) ? `<span class="only">${onlyFor(s.bands)}</span>` : ''}
      <div class="path">${s.path.map((l, j) => `<div class="${j < same ? 'old' : ''} ${j === s.path.length - 1 ? 'last' : ''}">${esc(l)}</div>`).join('')}</div>
      <div class="d">${esc(s.detail)}${ages.length ? `<div class="age">${ages.join('<br>')}</div>` : ''}</div></div>
      <div class="p src">Menu names from ${esc(pf.maker)}'s help pages, read ${longDate(s.checked)}. Menus can move after an update.</div>`)
    const end = () => page.$eval('.body', e => e.getBoundingClientRect().bottom)
    // A long menu path closes up a little before it is called too long.
    if (await end() > 1476) await page.$eval('.body', e => e.classList.add('tight'))
    const bottom = await end()
    if (bottom > 1476) overflow.push(`step ${i + 1} ends at ${Math.round(bottom)}`)
    if (same) await page.$$eval('.path .old', els => els.forEach(x => { x.style.opacity = 1 }))
    await shot(readFor(words(s.title)))
    for (let j = same; j < s.path.length; j++) {
      await enter(`.path div:nth-child(${j + 1})`)
      await shot(Math.max(0.8, words(s.path[j]) / 2.5))
    }
    await enter('.d, .src')
    await shot(readFor(words(s.detail) + ages.reduce((a, t) => a + words(t.replace(/<[^>]+>/g, '')), 0)))
  }

  await show(`${top(pf.name, 0, 0)}<div class="p" style="top:560px"><h1>What stage is your child?</h1>
    <p class="d" style="opacity:1;font-size:50px">Settings are half of it. The other half is what you agree together.</p>
    <span class="btn">Three questions, no sign up</span><p class="d" style="opacity:1;font-size:46px;font-weight:800;color:#1A1A2E">guidedchildhood.com</p></div>`)
  await shot(readFor(24) + 0.8)
  await page.close()

  if (overflow.length) { rmSync(dir, { recursive: true }); throw new Error(`${key} runs past the safe zone: ${overflow.join(', ')}`) }
  let txt = ''
  for (let i = 0; i < list.length; i += 2) txt += `file '${list[i]}'\nduration ${list[i + 1].toFixed(4)}\n`
  writeFileSync(join(dir, 'l.txt'), `${txt}file '${list[list.length - 2]}'\n`)
  const out = join(OUT, `${key}.mp4`)
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(dir, 'l.txt'), '-vf', `fps=${FPS},format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-movflags', '+faststart', out])
  rmSync(dir, { recursive: true })
  return `${key}: ${total} steps, ${Math.round(seconds)}s, ${out}`
}

const keys = process.argv.slice(2)
if (!keys.length) { console.error('name at least one walk, for example: roblox iphone'); process.exit(1) }
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
let failed = 0
for (const k of keys) try { console.log(await film(browser, k)) } catch (e) { failed++; console.error(`FAILED ${e.message}`) }
await browser.close()
process.exit(failed ? 1 : 0)
