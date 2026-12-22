// NO NEW DESIGN THAT READS AS MACHINE MADE.
//
// Justin, 19 November 2026: "make sure we apply a non AI tool to everything we
// build relating to design as don't want it to look AI, I want it to be
// visually like a top Apple UX designer has made this". The checklist, the
// sources and the judgement half are in .claude/skills/uiux-pro-max/design-tells.md.
// This file is the half a machine can judge: no model, just patterns.
//
// ── WHAT IT LOOKS FOR ───────────────────────────────────────────────────────
//
// The visual tells of AI generated sites that designers named in 2024 to 2026
// (the defaults v0, Lovable and template Tailwind leave behind), plus the
// checkable parts of Apple's Human Interface Guidelines. Each rule below says
// where it came from. None of them is proof a page was machine made; each is a
// sign that a default was left untouched, which is the thing worth removing.
//
// ── A RATCHET, NOT A SWEEP ──────────────────────────────────────────────────
//
// The site already holds some of these (the house mono eyebrow, a few glass
// headers, the odd 0.6rem label). Rewriting them all at once would touch
// hundreds of files for no visible gain. So scripts/design-tells-baseline.json
// records today's count per file and per rule, and the guard fails only when a
// file holds MORE than that. Old pages are left alone; a new page starts at
// zero, so it is built clean. Same pattern as check-hex-ratchet.mjs.
//
// A line carrying `design-ok:` with a reason is skipped, for the rare place a
// pattern is the right call (a sticky header that genuinely needs the blur).
// A bare design-ok with no reason does not count.
//
// Usage: node scripts/check-design-tells.mjs [--update] [--list] [--seed=rule,rule]
//   --update  writes lower counts back (never raises one, never adds a file)
//   --list    prints every current finding, for a cleanup pass
//   --seed    records today's hits for a newly added rule (once, at the time it is added)

import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = new URL('..', import.meta.url).pathname
const BASELINE = join(ROOT, 'scripts/design-tells-baseline.json')
const DIRS = ['app', 'components', 'shared', 'schools/app', 'schools/components']
const EXT = /\.(tsx|css)$/
const UPDATE = process.argv.includes('--update')
// --seed=rule-a,rule-b records today's hits for a rule that has just been
// added, so the new rule starts as a ratchet instead of failing old pages.
// It refuses a rule that already has baseline entries: seeding can never be
// used to raise an existing allowance.
const SEED = (process.argv.find(a => a.startsWith('--seed=')) || '').slice(7).split(',').filter(Boolean)
const LIST = process.argv.includes('--list')

// A purple, indigo or violet hex: hue 240 to 290 degrees with real saturation.
// Tailwind UI's indigo defaults went into the training data, which is why
// generated sites reach for them (Adam Wathan, August 2025).
function isPurple(hex) {
  let h = hex.replace('#', '')
  if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split('').map(c => c + c).join('')
  h = h.slice(0, 6)
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  if (d < 0.15) return false
  const l = (max + min) / 2
  const s = d / (1 - Math.abs(2 * l - 1))
  if (s < 0.3) return false
  let hue = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  hue = (hue * 60 + 360) % 360
  return hue >= 240 && hue <= 290
}

function remToPx(v, unit) { return unit === 'rem' || unit === 'em' ? v * 16 : v }

// Each rule: an id, what it is in a sentence, and a test on one line of code
// (comments already removed). Returns how many times the line breaks the rule.
export const RULES = [
  {
    id: 'gradient-text',
    what: 'gradient text (background clipped to the letters), the most common generated heading',
    test: l => (l.match(/background-?clip['"]?\s*[:=]\s*['"]?text|backgroundClip:\s*['"]text|WebkitBackgroundClip:\s*['"]text|\bbg-clip-text\b/gi) || []).length,
  },
  {
    id: 'purple-gradient',
    what: 'a gradient through purple, indigo or violet',
    test: l => {
      let n = 0
      for (const m of l.matchAll(/(?:linear|radial|conic)-gradient\(([^)]*(?:\([^)]*\)[^)]*)*)\)/gi)) {
        if ((m[1].match(/#[0-9a-f]{3,8}\b/gi) || []).some(isPurple) || /\b(?:indigo|violet|purple|blueviolet|rebeccapurple)\b/i.test(m[1])) n++
      }
      n += (l.match(/\b(?:from|via|to)-(?:indigo|violet|purple)-\d{2,3}\b/g) || []).length
      return n
    },
  },
  {
    id: 'glass',
    what: 'a frosted glass panel (backdrop blur)',
    test: l => (l.match(/backdrop-?filter['"]?\s*[:=]\s*['"]?blur|backdropFilter:\s*['"`]blur|\bbackdrop-blur(?:-\w+)?\b/gi) || []).length,
  },
  {
    id: 'edge-stripe',
    what: 'a thick coloured stripe down one edge of a card',
    test: l => (l.match(/border-?left['"]?\s*[:=]\s*['"`]?(?:[3-9]|\d{2})px\s+solid|borderLeft:\s*['"`](?:[3-9]|\d{2})px\s+solid|\bborder-l-(?:4|8)\b/gi) || []).length,
  },
  {
    id: 'banned-font',
    what: 'a default AI font (Inter, Roboto, Arial, Space Grotesk, Geist, Syne)',
    test: l => (/font-?family|fontFamily|next\/font|from ['"]geist/i.test(l) ? (l.match(/\b(?:Inter|Roboto|Arial|Space[ _]Grotesk|Geist|Syne)\b/g) || []).length : 0),
  },
  {
    id: 'emoji-icon',
    what: 'an emoji standing in for an icon (sparkles, rockets, lightbulbs)',
    test: l => (l.match(/[✨\u{1F680}\u{1F4A1}\u{1F525}\u{1F31F}\u{2B50}\u{1F3AF}\u{1F48E}\u{26A1}]/gu) || []).length,
  },
  {
    id: 'glow-shadow',
    what: 'a big soft or coloured glow shadow (blur of 40px or more)',
    test: l => {
      let n = 0
      for (const m of l.matchAll(/box-?shadow['"]?\s*[:=]\s*['"`]?([^;'"`]+)|boxShadow:\s*['"`]([^'"`]+)/gi)) {
        const v = m[1] || m[2] || ''
        if (v.split(/,(?![^(]*\))/).some(part => {
          const nums = [...part.matchAll(/(-?\d*\.?\d+)px/g)].map(x => parseFloat(x[1]))
          return nums.length >= 3 && nums[2] >= 40
        })) n++
      }
      return n + (l.match(/\bshadow-(?:xl|2xl)\b/g) || []).length
    },
  },
  {
    id: 'bouncy-ease',
    what: 'bounce or elastic easing (Apple: motion is purposeful and brief)',
    test: l => (l.match(/ease:\s*['"`](?:bounce|elastic|back)[\w.()]*/gi) || []).length,
  },
  {
    id: 'light-weight',
    what: 'a light or thin font weight under 400 (Apple: avoid Ultralight, Thin and Light)',
    test: l => (l.match(/font-?weight['"]?\s*[:=]\s*['"]?[123]00\b|fontWeight:\s*['"]?[123]00\b|\bfont-(?:thin|extralight|light)\b/gi) || []).length,
  },
  {
    id: 'tiny-text',
    what: 'text set under 11px (Apple: 11pt is the smallest legible size)',
    test: l => {
      let n = 0
      for (const m of l.matchAll(/font-?size['"]?\s*[:=]\s*['"`]?(\d*\.?\d+)(px|rem|em)\b|fontSize:\s*['"`](\d*\.?\d+)(px|rem|em)['"`]|fontSize:\s*(\d+)(?=\s*[,}])/gi)) {
        const v = parseFloat(m[1] ?? m[3] ?? m[5]); const unit = (m[2] ?? m[4] ?? 'px').toLowerCase()
        if (remToPx(v, unit) < 11) n++
      }
      return n
    },
  },
  {
    id: 'arrow-glyph',
    what: 'a "→" tacked on to a button or link (named as the next wave of generated defaults)',
    test: l => (l.match(/→/g) || []).length,
  },
  {
    id: 'dot-meta-line',
    what: 'an "A · B · C" meta line (named as the next wave of generated defaults)',
    test: l => (l.match(/\s·\s/g) || []).length,
  },

  // ── Added 17 December 2026, weighed from two public anti slop skills ──────
  // leonxlnx/taste-skill and samber/cc-skills frontend-design-deslop (both MIT).
  // Used as input only, through the feedback filter: the verdict table for
  // every point they make is in design-tells.md. No wording or code is theirs.
  {
    id: 'pure-black',
    what: 'pure black (#000) as a text or ground colour; our darkest ink is --ink, our darkest ground --deep-teal',
    test: l => {
      let n = (l.match(/(?:^|[\s{;'"`(,])(?:color|background(?:-color)?|backgroundColor)['"]?\s*[:=]\s*['"`]?(?:#000(?:000)?|black)(?![\w-])/gi) || []).length
      n += (l.match(/(?<![\w:-])(?:[a-z]+:)*(?:bg|text)-black(?![\w/-])/g) || []).length
      return n
    },
  },
  {
    id: 'transition-all',
    what: 'transition on every property at once (animate everything), which also animates layout and colour by accident',
    test: l => (l.match(/transition['"]?\s*[:=]\s*['"`]?all\b|\btransition-all\b/gi) || []).length,
  },
  {
    id: 'layout-transition',
    what: 'a transition on width, height, top, left, margin or padding, which reflows the page every frame (animate transform and opacity)',
    test: l => {
      let n = 0
      for (const m of l.matchAll(/transition(?:-property|Property)?['"]?\s*[:=]\s*['"`]?([^;'"`}]+)/gi)) {
        if (/(?:^|[\s,])(?:(?:max|min)-)?(?:width|height|top|left|right|bottom|margin|padding)(?:-\w+)?\b/i.test(m[1])) n++
      }
      return n + (l.match(/\btransition-\[(?:[\w-]*,)*(?:(?:max|min)-)?(?:width|height|top|left|margin|padding)/g) || []).length
    },
  },
  {
    id: 'scale-from-zero',
    what: 'an element growing from scale 0 (start from about 0.95 so it already has a shape)',
    test: l => (l.match(/\bscale['"]?\s*:\s*0(?![.\d])|\bscale\(\s*0\s*\)|(?<![\w-])scale-0(?![\w.-])/g) || []).length,
  },
  {
    id: 'crushed-tracking',
    what: 'letter spacing tighter than -0.03em, which squeezes Nunito until the letters lose their shape',
    test: l => {
      let n = 0
      for (const m of l.matchAll(/letter-?spacing['"]?\s*[:=]\s*['"`]?(-\d*\.?\d+)em\b|letterSpacing:\s*['"`](-\d*\.?\d+)em/gi)) {
        if (parseFloat(m[1] ?? m[2]) < -0.03) n++
      }
      return n + (l.match(/\btracking-tighter\b/g) || []).length
    },
  },
  {
    id: 'justified-text',
    what: 'justified text, which opens rivers of white on a phone width',
    test: l => (l.match(/text-?align['"]?\s*[:=]\s*['"`]?justify|textAlign:\s*['"`]justify|\btext-justify\b/gi) || []).length,
  },
  {
    id: 'pattern-ground',
    what: 'a decorative stripe or grid line background with no job (graph paper, diagonal stripes)',
    test: l => (l.match(/repeating-(?:linear|radial)-gradient\(|linear-gradient\([^)]*\b1px,\s*transparent\s+1px/gi) || []).length,
  },
  {
    // 22 December 2026, Justin on the films and then the app: "the colouring
    // looks really AI". A soft fade from one pale colour to the next behind a
    // card was the largest single cause. A fade to transparent has a job (it
    // hides a scroll edge) and is not counted. Drawn objects that already had
    // one, like the Passport cover, sit in the baseline.
    id: 'soft-gradient',
    what: 'a colour fade used as a card or page ground (use one flat brand colour)',
    test: l => /transparent|mask/i.test(l) ? 0 : (l.match(/(?<!repeating-)(?:linear|radial|conic)-gradient\(/gi) || []).length,
  },
  {
    id: 'blur-blob',
    what: 'a heavily blurred blob or orb used as ambient decoration (filter blur of 24px or more)',
    test: l => {
      let n = 0
      for (const m of l.matchAll(/(?<!backdrop-?)(?<!backdrop)filter['"]?\s*[:=]\s*['"`]?[^;'"`]*?blur\((\d*\.?\d+)(px|rem)\)/gi)) {
        if (remToPx(parseFloat(m[1]), m[2]) >= 24) n++
      }
      return n + (l.match(/(?<![\w-])blur-(?:2xl|3xl)\b/g) || []).length
    },
  },
  {
    id: 'default-indigo',
    what: 'a flat Tailwind indigo, violet or purple class, the stock accent of generated sites (our lavender is the --stage-5 token)',
    test: l => (l.match(/(?<![\w-])(?:[a-z]+:)*(?:bg|text|border|ring|fill|stroke|outline|decoration|accent|shadow|divide|placeholder)-(?:indigo|violet|purple)-\d{2,3}\b/g) || []).length,
  },
  {
    id: 'stock-font',
    what: 'a stock or system face set as the first family (Open Sans, Lato, Montserrat, Poppins, Instrument Serif, system-ui, Helvetica)',
    test: l => {
      let n = 0
      for (const m of l.matchAll(/font-?family['"]?\s*[:=]\s*['"`]?\s*([^;`]+)|fontFamily:\s*([^,}\n]+)/gi)) {
        const first = (m[1] ?? m[2] ?? '').replace(/^[\s'"`]+/, '').split(/[,;]/)[0].replace(/['"`]/g, '').trim()
        if (/^(?:Open Sans|Lato|Montserrat|Poppins|Instrument Serif|system-ui|-apple-system|BlinkMacSystemFont|Helvetica(?: Neue)?|sans-serif|serif)$/i.test(first)) n++
      }
      return n
    },
  },
  {
    id: 'hover-weight',
    what: 'font weight changing on hover, which shifts the layout under the pointer',
    test: l => (l.match(/(?<![\w-])(?:group-|peer-)?hover:font-(?:thin|light|normal|medium|semibold|bold|extrabold|black)\b/g) || []).length,
  },
  {
    id: 'autofocus',
    what: 'autofocus, which throws the iPhone keyboard over the screen before the person has read it',
    test: l => (l.match(/\bautoFocus\b|\bautofocus\b/g) || []).length,
  },
  {
    id: 'scroll-jack',
    what: 'a smooth scroll library or scroll hijack (Lenis, Locomotive, ScrollSmoother)',
    test: l => (l.match(/from\s+['"](?:lenis|@studio-freight\/lenis|locomotive-scroll)['"]|\bScrollSmoother\b/g) || []).length,
  },
  {
    id: 'fake-live',
    what: 'a ping, marquee or ticker that suggests something live when nothing is changing',
    test: l => (l.match(/(?<![\w-])animate-(?:ping|marquee)\b|@keyframes\s+(?:marquee|ticker)\b|<marquee\b/g) || []).length,
  },
  {
    id: 'outline-none',
    what: 'the focus outline removed; keyboard users lose their place unless a ring replaces it on the same line',
    test: l => (/focus(?:-visible)?:(?:ring|shadow|outline-(?!none))|box-?[sS]hadow|outline-?offset|outlineOffset/.test(l)
      ? 0
      : (l.match(/(?<![\w-])outline['"]?\s*:\s*['"`]?(?:none|0)\b(?!\.)|(?<![\w-])(?:[a-z-]+:)*outline-none\b/g) || []).length),
  },
  {
    id: 'stock-icon-set',
    what: 'a starter kit icon library (Lucide, Heroicons, react-icons, Tabler, Phosphor) in place of our drawn icons',
    test: l => (l.match(/from\s+['"](?:lucide-react|@heroicons\/[\w/-]+|react-icons(?:\/\w+)?|@tabler\/icons-react|@phosphor-icons\/react|phosphor-react)['"]/g) || []).length,
  },
  {
    id: 'hover-zoom',
    what: 'a hover zoom past 1.03, the stock card and image grow (a lift of 2px or a 1.02 zoom inside the frame is enough)',
    test: l => (l.match(/(?<![\w-])(?:group-)?hover:scale-(?:10[5-9]|1[1-9]\d)\b/g) || []).length,
  },
]

function* walk(dir) {
  let entries
  try { entries = readdirSync(dir) } catch { return }
  for (const name of entries) {
    if (name === 'node_modules' || name.startsWith('.')) continue
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) yield* walk(p)
    else if (EXT.test(name)) yield p
  }
}

// Comments out, keeping the newlines so line numbers still point at the code.
function stripComments(src) {
  return src
    .replace(/(^|[\s{(,;])\/\*[\s\S]*?\*\//gm, (m, pre) => pre + m.slice(pre.length).replace(/[^\n]/g, ' '))
    .replace(/(^|[^:'"`\\])\/\/[^\n]*/gm, (m, pre) => pre + ' '.repeat(m.length - pre.length))
}

const OK = /design-ok:\s*\S/

export function findings(src) {
  const raw = src.split('\n')
  const lines = stripComments(src).split('\n')
  const out = []
  lines.forEach((line, i) => {
    if (OK.test(raw[i]) || (i > 0 && OK.test(raw[i - 1]))) return
    for (const r of RULES) {
      const n = r.test(line)
      for (let k = 0; k < n; k++) out.push({ rule: r.id, line: i + 1 })
    }
  })
  return out
}

// Run as a script only. Imported (by the test file), it hands over RULES and
// findings without scanning the repo or touching the baseline.
const IS_MAIN = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (IS_MAIN) main()

function main() {
const current = {}
const where = {}
for (const dir of DIRS) {
  for (const file of walk(join(ROOT, dir))) {
    const rel = relative(ROOT, file)
    const f = findings(readFileSync(file, 'utf8'))
    if (!f.length) continue
    current[rel] = {}
    where[rel] = {}
    for (const { rule, line } of f) {
      current[rel][rule] = (current[rel][rule] || 0) + 1
      ;(where[rel][rule] ||= []).push(line)
    }
  }
}

const baseline = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : null
const WHAT = Object.fromEntries(RULES.map(r => [r.id, r.what]))

if (baseline && SEED.length) {
  const known = new Set(RULES.map(r => r.id))
  const used = new Set(Object.values(baseline).flatMap(r => Object.keys(r)))
  for (const rule of SEED) {
    if (!known.has(rule)) { console.error(`design-tells: no rule called ${rule}.`); process.exit(1) }
    if (used.has(rule)) { console.error(`design-tells: ${rule} already has a baseline; --seed only starts a new rule.`); process.exit(1) }
    let n = 0
    for (const [file, rules] of Object.entries(current)) if (rules[rule]) { (baseline[file] ||= {})[rule] = rules[rule]; n += rules[rule] }
    console.log(`design-tells: seeded ${rule} with ${n} existing hits.`)
  }
  writeFileSync(BASELINE, JSON.stringify(baseline, null, 2) + '\n')
  process.exit(0)
}

if (!baseline) {
  writeFileSync(BASELINE, JSON.stringify(current, null, 2) + '\n')
  const total = Object.values(current).reduce((a, r) => a + Object.values(r).reduce((x, y) => x + y, 0), 0)
  console.log(`design-tells: no baseline yet, wrote one with ${total} existing findings across ${Object.keys(current).length} files.`)
  process.exit(0)
}

if (LIST) {
  for (const [file, rules] of Object.entries(where)) for (const [rule, lines] of Object.entries(rules)) console.log(`${file}  ${rule}  lines ${lines.join(', ')}`)
}

const problems = []
let fewer = 0
for (const [file, rules] of Object.entries(current)) {
  for (const [rule, n] of Object.entries(rules)) {
    const allowed = baseline[file]?.[rule] ?? 0
    if (n > allowed) problems.push(`${file}: ${n - allowed} new ${rule} (${WHAT[rule]}), lines ${where[file][rule].join(', ')}`)
    else if (n < allowed) fewer += allowed - n
  }
}
for (const [file, rules] of Object.entries(baseline)) {
  for (const [rule, allowed] of Object.entries(rules)) if (!(current[file]?.[rule])) fewer += allowed
}

if (UPDATE) {
  const next = {}
  for (const [file, rules] of Object.entries(baseline)) {
    for (const [rule, allowed] of Object.entries(rules)) {
      const n = Math.min(allowed, current[file]?.[rule] ?? 0)
      if (n > 0) (next[file] ||= {})[rule] = n
    }
  }
  writeFileSync(BASELINE, JSON.stringify(next, null, 2) + '\n')
}

if (problems.length) {
  console.error('design-tells FAILED: new design that reads as machine made.\n')
  for (const p of problems) console.error('  ' + p)
  console.error('\nThe fix and the reason for each are in .claude/skills/uiux-pro-max/design-tells.md.')
  console.error('If the pattern is genuinely right here, add `design-ok: <reason>` on the line.')
  process.exit(1)
}

console.log(`design-tells: no new machine made design.${fewer ? ` ${fewer} fewer than the baseline${UPDATE ? ', written back' : ': run with --update to lock that in'}.` : ''}`)
}
