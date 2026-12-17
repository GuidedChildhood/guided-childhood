// One hit and one clean line for every detector added on 17 December 2026,
// so a regex that drifts is caught here rather than on a real page.
// Run: npm run design-tells-test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findings, RULES } from './check-design-tells.mjs'

const hits = (src, rule) => findings(src).filter(f => f.rule === rule).length

const CASES = {
  'pure-black': {
    bad: ["  color: #000;", "<div className=\"bg-black p-4\">", "style={{ background: 'black' }}"],
    good: ["  color: var(--ink);", "<div className=\"bg-black/40\">", "<path fill=\"#000\" opacity=\"0.1\" />", "  box-shadow: 0 2px 0 #00000014;"],
  },
  'transition-all': {
    bad: ["  transition: all .2s ease;", "<button className=\"transition-all\">"],
    good: ["  transition: transform .2s ease, opacity .2s ease;"],
  },
  'layout-transition': {
    bad: ["  transition: width .3s ease;", "style={{ transition: 'max-height 0.4s ease' }}", "<div className=\"transition-[width]\">"],
    good: ["  transition: transform .3s ease;", "  transition: opacity .2s, background .2s;"],
  },
  'scale-from-zero': {
    bad: ["gsap.from(el, { scale: 0, duration: 0.4 })", "  transform: scale(0);", "<span className=\"scale-0\">"],
    good: ["gsap.from(el, { scale: 0.95, duration: 0.4 })", "  transform: scale(0.96);"],
  },
  'crushed-tracking': {
    bad: ["  letter-spacing: -0.04em;", "style={{ letterSpacing: '-0.05em' }}", "<h1 className=\"tracking-tighter\">"],
    good: ["  letter-spacing: -0.02em;", "  letter-spacing: -0.03em;", "  letter-spacing: 0.08em;"],
  },
  'justified-text': {
    bad: ["  text-align: justify;", "style={{ textAlign: 'justify' }}"],
    good: ["  text-align: left;"],
  },
  'pattern-ground': {
    bad: ["  background: repeating-linear-gradient(45deg, #eee 0 4px, transparent 4px 8px);", "  background-image: linear-gradient(to right, #eee 1px, transparent 1px);"],
    good: ["  background: linear-gradient(var(--cream), var(--white));"],
  },
  'blur-blob': {
    bad: ["  filter: blur(60px);", "<div className=\"blur-3xl rounded-full\">"],
    good: ["  filter: blur(2px);", "  backdrop-filter: blur(40px);"],
  },
  'default-indigo': {
    bad: ["<button className=\"bg-indigo-600 text-white\">", "<p className=\"hover:text-violet-500\">"],
    good: ["<div className=\"bg-[var(--stage-5)]\">"],
  },
  'stock-font': {
    bad: ["  font-family: 'Poppins', sans-serif;", "style={{ fontFamily: 'system-ui, sans-serif' }}"],
    good: ["  font-family: 'Nunito', system-ui, sans-serif;", "  font-family: var(--font-body);"],
  },
  'hover-weight': {
    bad: ["<a className=\"hover:font-bold\">"],
    good: ["<a className=\"font-bold hover:underline\">"],
  },
  'autofocus': {
    bad: ["<input autoFocus value={v} />"],
    good: ["<input value={v} />"],
  },
  'scroll-jack': {
    bad: ["import Lenis from 'lenis'", "gsap.registerPlugin(ScrollSmoother)"],
    good: ["import { gsap } from 'gsap'"],
  },
  'fake-live': {
    bad: ["<span className=\"animate-ping\" />", "@keyframes marquee { from { transform: none } }"],
    good: ["<span className=\"animate-spin\" />"],
  },
  'outline-none': {
    bad: ["  outline: none;", "<input className=\"outline-none\" />"],
    good: ["<input className=\"outline-none focus-visible:ring-2\" />", "  outline: none; box-shadow: 0 0 0 3px var(--terracotta);", "  outline: 2px solid var(--ink);"],
  },
  'stock-icon-set': {
    bad: ["import { Star } from 'lucide-react'", "import { HomeIcon } from '@heroicons/react/24/outline'"],
    good: ["import StarIcon from '@/components/icons/Star'"],
  },
  'hover-zoom': {
    bad: ["<img className=\"hover:scale-110\" />", "<div className=\"group-hover:scale-105\">"],
    good: ["<img className=\"hover:scale-[1.02]\" />", "<div className=\"hover:-translate-y-0.5\">"],
  },
}

for (const [rule, { bad, good }] of Object.entries(CASES)) {
  test(`${rule}: catches the tell`, () => {
    assert.ok(RULES.some(r => r.id === rule), `rule ${rule} exists`)
    for (const line of bad) assert.ok(hits(line, rule) >= 1, `expected a hit on: ${line}`)
  })
  test(`${rule}: leaves the clean version alone`, () => {
    for (const line of good) assert.equal(hits(line, rule), 0, `expected no hit on: ${line}`)
  })
}

test('design-ok with a reason skips the line, a bare one does not', () => {
  assert.equal(hits("  transition: width .3s ease; /* design-ok: the progress bar fills */", 'layout-transition'), 0)
  assert.equal(hits("  transition: width .3s ease; // design-ok:", 'layout-transition'), 1)
})
