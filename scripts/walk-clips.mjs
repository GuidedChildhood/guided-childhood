// The short clips of Set it up with me that play on the public pages
// (components/setup-with-me/DigiWalk.tsx). Justin, 7 December 2026: "can you
// use animations of actually doing it on the app".
//
//   npm run dev &   then   BASE_URL=http://localhost:3000 node scripts/walk-clips.mjs [key ...]
//
// For every walk it opens /dev/setup-walk (the real walk component, the made
// up family, nothing saved, no model called) and does what a parent does: reads
// a step, ticks it, checks the next one with a photo, moves on. Every frame is
// a screenshot of the real screen. The only thing added is the dot that shows
// where the finger taps.
//
// Out: public/walk-clips/<key>.mp4 and <key>.webp (the still shown before it
// plays), and lib/setup-with-me/clips.ts, the list the pages read so a walk
// with no clip shows none. Run it again when a walk's steps change. Needs ffmpeg.
import { chromium } from 'playwright'
import { execFileSync } from 'child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, readdirSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const OUT = join(process.cwd(), 'public/walk-clips')
const W = 320, H = 400, FPS = 12
mkdirSync(OUT, { recursive: true })

const keysFile = readFileSync(join(process.cwd(), 'lib/setup-with-me/keys.ts'), 'utf8')
const ALL = [...keysFile.slice(keysFile.indexOf('new Set')).matchAll(/'([a-z0-9_-]+)'/g)].map(m => m[1])
const keys = process.argv.slice(2).length ? process.argv.slice(2) : ALL

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
const failed = []

for (const key of keys) {
  const dir = mkdtempSync(join(tmpdir(), `walk-${key}-`))
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 })
  const frames = [] // [file, seconds]
  let n = 0
  const frame = async seconds => {
    const file = join(dir, `${String(n++).padStart(4, '0')}.png`)
    await page.screenshot({ path: file })
    frames.push([file, seconds])
  }
  const hold = seconds => frame(seconds)
  // Scroll the way a thumb does, a frame at a time.
  const scrollTo = async locator => {
    const from = await page.evaluate(() => window.scrollY)
    const to = await locator.evaluate((el, h) => Math.max(0, Math.min(document.documentElement.scrollHeight - h, el.getBoundingClientRect().bottom + window.scrollY - h + 28)), H)
    if (Math.abs(to - from) < 4) return
    const steps = 7
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      await page.evaluate(y => window.scrollTo(0, y), from + (to - from) * ease)
      await frame(1 / FPS)
    }
  }
  const tap = async locator => {
    await scrollTo(locator)
    await hold(0.35)
    const box = await locator.boundingBox()
    await page.evaluate(([x, y]) => {
      const d = document.createElement('div'); d.id = 'tap-dot'
      d.style.cssText = `position:fixed;left:${x - 22}px;top:${y - 22}px;width:44px;height:44px;border-radius:50%;background:rgba(26,26,46,.28);border:2px solid rgba(26,26,46,.55);z-index:99999;pointer-events:none`
      document.body.appendChild(d)
    }, [box.x + box.width / 2, box.y + box.height / 2])
    await frame(0.3)
    await page.evaluate(() => document.getElementById('tap-dot')?.remove())
    await locator.click()
  }

  try {
    await page.goto(`${BASE}/dev/setup-walk?p=${key}&band=11-13`, { waitUntil: 'networkidle', timeout: 120000 })
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; } html { scroll-behavior: auto !important; }' })
    const start = page.getByRole('button', { name: 'Start' })
    if (await start.isDisabled()) await page.locator('button[aria-pressed]').first().click()
    await start.click()
    const done = page.getByRole('button', { name: 'I have done this' })
    await done.waitFor()

    // Step one: read it, tick it.
    await hold(1.7)
    await tap(done)
    await page.waitForTimeout(150)

    // Step two: read it, check it with a photo.
    await hold(1.5)
    const photo = page.locator('button[data-photo-check]')
    if (await photo.count()) {
      await tap(photo)
      await frame(0.5) // DiGi is looking...
      const result = page.locator('[data-photo-result]')
      await result.waitFor()
      await scrollTo(page.getByRole('button', { name: /Next step|Finish/ }))
      await hold(1.8)
      const next = page.getByRole('button', { name: 'Next step' })
      if (await next.count()) {
        await tap(next)
        await page.waitForTimeout(150)
        await hold(1.3)
      }
    }

    // Stitch: each screenshot held for its time.
    const list = join(dir, 'frames.txt')
    writeFileSync(list, frames.map(([f, s]) => `file '${f}'\nduration ${s.toFixed(3)}`).join('\n') + `\nfile '${frames[frames.length - 1][0]}'\n`)
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list,
      '-vf', `fps=${FPS},scale=${W * 2}:${H * 2}:flags=lanczos,format=yuv420p`,
      '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '32', '-tune', 'stillimage', '-movflags', '+faststart', '-an', join(OUT, `${key}.mp4`)])
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', frames[0][0], '-vf', `scale=${W * 2}:${H * 2}`, '-quality', '70', join(OUT, `${key}.webp`)])
    console.log(key, frames.length, 'frames', frames.reduce((a, [, s]) => a + s, 0).toFixed(1) + 's')
  } catch (e) {
    failed.push(key); console.error(key, 'FAILED', String(e.message).split('\n')[0])
  } finally {
    await page.close(); rmSync(dir, { recursive: true, force: true })
  }
}
await browser.close()

// The list the pages read: a clip is only offered when both files are here.
const have = ALL.filter(k => existsSync(join(OUT, `${k}.mp4`)) && existsSync(join(OUT, `${k}.webp`)))
const stray = readdirSync(OUT).filter(f => !ALL.includes(f.replace(/\.(mp4|webp)$/, '')))
writeFileSync(join(process.cwd(), 'lib/setup-with-me/clips.ts'),
  `// Written by scripts/walk-clips.mjs. The walks with a clip in public/walk-clips.\n// Do not edit by hand: run the script again when a walk's steps change.\nexport const WALK_CLIPS = new Set([\n${have.map(k => `  '${k}',`).join('\n')}\n])\n\n/** The clip's size as recorded (two device pixels to one CSS pixel). */\nexport const WALK_CLIP = { width: ${W}, height: ${H} }\n`)
console.log(`${have.length} of ${ALL.length} walks have a clip`)
if (stray.length) console.log('files for no walk:', stray.join(', '))
if (failed.length) { console.error('failed:', failed.join(', ')); process.exit(1) }
