// The captions of the advert cut (build-ad.sh), one transparent plate a line.
// On the homepage the captions are real text beside the film (HeroFilm.tsx);
// an advert has no page round it, so the same lines are baked in above it.
//   node make-ad-captions.mjs   (plates land in adcap/, not committed)
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'fs'
mkdirSync('adcap', { recursive: true })
const b64 = f => readFileSync(f).toString('base64')
const nunito = b64('../2026-09-29-penny-smart-glasses/full/assets/fonts/captured-nunito_latin_wght_normal-s.p.1wzrasd95pxo_.woff2')
const mono = b64('../../app/fonts/ibm-plex-mono-latin-600-normal.woff2')
export const LINES = [
  ['Guided Childhood', 'Ready for social media by 16', 'by 16'],
  ['Every app', 'A guide for each app they ask for', 'each app'],
  ['The fight', 'Sound familiar?', 'familiar'],
  ['The way out', 'Here is how it works', 'how it works'],
  ['Every day', 'One path, ten minutes a day', 'ten minutes'],
  ['Check in', 'We remember what you tried', 'remember'],
  ['Fix it', 'DiGi finds the next thing to try', 'the next thing'],
  ['Fix it', 'The words to say tonight', 'words to say'],
  ['Fix it', 'Jobs done in real life', 'real life'],
  ['Sorted', 'Going great, and it comes off your list', 'comes off your list'],
  ['Learn', 'Lessons by age and key stage', 'age and key stage'],
  ['The Passport', 'The Passport, page by page', 'page by page'],
  ['The Passport', 'First steps, from Reception', 'Reception'],
  ['The Passport', 'Good habits, from Year 3', 'Year 3'],
  ['The Passport', 'Asking questions, from Year 7', 'Year 7'],
  ['The Passport', 'Making choices, from Year 10', 'Year 10'],
  ['The Passport', 'Ready at sixteen, from Year 12', 'Year 12'],
  ['The goal', 'Social media opens at 16. No cliff edge.', 'No cliff edge.'],
  ['By then', 'Secure settings done, taught what to watch out for', 'what to watch out for'],
  ['guidedchildhood.com', 'What stage is your child?', 'your child'],
]
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' })
const pg = await b.newPage({ viewport: { width: 1080, height: 300 } })
for (let i = 0; i < LINES.length; i++) {
  const [part, line, em] = LINES[i]
  await pg.setContent(`<style>@font-face{font-family:N;src:url(data:font/woff2;base64,${nunito});font-weight:200 1000}
  @font-face{font-family:M;src:url(data:font/woff2;base64,${mono});font-weight:600}
  html,body{margin:0;background:transparent}
  body{width:1080px;height:300px;box-sizing:border-box;padding:0 64px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;color:#1A1A2E}
  i{font:600 30px M;font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:#713F12}
  b{font:900 68px/1.08 N;letter-spacing:-.03em;text-wrap:balance}em{font-style:normal;color:#713F12}</style>
  <i>${part}</i><b>${line.replace(em, `<em>${em}</em>`)}</b>`)
  await pg.evaluate(() => document.fonts.ready)
  await pg.screenshot({ path: `adcap/c${String(i).padStart(2, '0')}.png`, omitBackground: true })
}
await b.close()
