// The recap before the Passport (seventh cut): three panels, three short
// lines, the way Apple's own how to films close ("Click. Touch. Done.").
// Their structure, our ink, white and butter and our Nunito.
// Run from this folder: node make-recap.mjs
import { chromium } from 'playwright'
import { readFileSync } from 'fs'
const font = readFileSync('../2026-09-29-penny-smart-glasses/full/assets/fonts/captured-nunito_latin_wght_normal-s.p.1wzrasd95pxo_.woff2').toString('base64')
const P = [
  { n: '1', word: 'Check in.', bg: '#1A1A2E', fg: '#FFFBEE', badge: '#FFFBEE', badgeFg: '#1A1A2E' },
  { n: '2', word: 'Fix it.', bg: '#FFFFFF', fg: '#1A1A2E', badge: '#1A1A2E', badgeFg: '#FFFFFF' },
  { n: '3', word: 'Learn.', bg: '#F0C050', fg: '#1A1A2E', badge: '#1A1A2E', badgeFg: '#F0C050' },
]
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' })
const pg = await b.newPage({ viewport: { width: 360, height: 1080 } })
for (const p of P) {
  await pg.setContent(`<style>@font-face{font-family:N;src:url(data:font/woff2;base64,${font});font-weight:200 1000}
  body{margin:0;width:360px;height:1080px;background:${p.bg};color:${p.fg};font-family:N;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:54px}
  i{font-style:normal;width:150px;height:150px;border-radius:50%;background:${p.badge};color:${p.badgeFg};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:84px}
  b{font-weight:900;font-size:66px;letter-spacing:-.02em}</style><i>${p.n}</i><b>${p.word}</b>`)
  await pg.evaluate(() => document.fonts.ready)
  await pg.screenshot({ path: `cardkit/recap-${p.n}.png` })
}
// The opening (eighth cut): the fight in the parent's own words, the line the
// example parent types to DiGi later in the film, one line a plate.
const t = await b.newPage({ viewport: { width: 1080, height: 190 } })
const L = [['Screens off.', '#1A1A2E'], ['Same fight,', '#1A1A2E'], ['every single day.', '#713F12']]
for (let i = 0; i < L.length; i++) {
  await t.setContent(`<style>@font-face{font-family:N;src:url(data:font/woff2;base64,${font});font-weight:200 1000}
  html,body{margin:0;background:transparent}body{width:1080px;height:190px;display:flex;align-items:center;justify-content:center;font-family:N;font-weight:900;font-size:124px;letter-spacing:-.03em;color:${L[i][1]}}</style>${L[i][0]}`)
  await t.evaluate(() => document.fonts.ready)
  await t.screenshot({ path: `cardkit/open-${i + 1}.png`, omitBackground: true })
}
await b.close()
