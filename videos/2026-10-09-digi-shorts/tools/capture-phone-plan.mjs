// The phone plan film's screens (2 January 2027): the live stage check walked by
// real taps for an 11 year old asking for a phone, then the offer on the result
// screen. Nothing is drawn. The plan's own two pages come from the real PDF the
// site hands out, turned into pictures with pdftoppm.
//   DEV=http://localhost:3123 node tools/capture-phone-plan.mjs
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_DIR || 'playwright')
const DEV = process.env.DEV || 'http://localhost:3000'
const out = new URL('../assets/captures/phone-plan/', import.meta.url).pathname
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {})
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 4 })
const shot = async (name, full) => {
  await p.addStyleTag({ content: 'nextjs-portal{display:none!important}' })
  await p.waitForTimeout(1500)
  await p.screenshot({ path: `${out}${name}.png`, fullPage: !!full })
  console.log(name, (await p.locator('button').evaluateAll((e) => e.filter((x) => x.offsetParent).map((x) => { const r = x.getBoundingClientRect(); return `${x.textContent.trim().slice(0, 24)} @${Math.round(r.x)},${Math.round(r.y + scrollY)},${Math.round(r.width)}x${Math.round(r.height)}` }))).slice(0, 26).join(' | '))
}
await p.goto(`${DEV}/starter-pack`, { waitUntil: 'load' })
await p.evaluate(() => document.fonts.ready)
await shot('q1')
await p.getByRole('button', { name: '11', exact: true }).click()
await shot('q2')
await p.locator('button', { hasText: 'Asking for a phone' }).first().click()
await shot('q2-picked')
await p.getByRole('button', { name: 'Next', exact: true }).click()
await shot('q3')
await p.locator('button', { hasText: /^3/ }).first().click()
await shot('q3-picked')
const go = p.locator('button', { hasText: /^(Next|See|Show)/ }).first()
if (await go.count()) await go.click()
await p.waitForTimeout(3500)
await shot('result', true)
await b.close()
