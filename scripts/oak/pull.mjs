#!/usr/bin/env node
// OAK OPEN API PULLER (30 November 2026).
//
// Justin has an Oak OpenAPI key (saved as a network secret, so the proxy adds
// it to every request here). This pulls what helps our service, for research
// and mapping only, into research/oak/:
//
//   index/<subject>-<ks>.json   every unit and lesson title (cheap, paginated)
//   lessons/<slug>.json         the lesson summary and its quizzes
//
// Subjects: rshe-pshe and computing (the online side of RSHE and the computing
// e safety strand we map against), french and spanish (our languages scheme).
//
// Licence: Oak's lesson content is under the Open Government Licence v3.0
// "except where otherwise stated". Anything that ever reaches a page must say
// "A [subject] lesson by Oak National Academy licensed under Open Government
// Licence (OGL)", link thenational.academy and the OGL, never imply Oak
// endorses us, never use Oak's logo, and check any third party asset's own
// licence. Pulling it here publishes nothing.
//
// Oak allows 1000 requests an hour. This stops at 950 used and can be rerun:
// files already saved are skipped, so a second run carries on where it left off.
//
// Run: node scripts/oak/pull.mjs [index|lessons] [subject...]
import { mkdirSync, existsSync, writeFileSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const BASE = 'https://open-api.thenational.academy/api/v0'
const OUT = 'research/oak'
const SUBJECTS = ['rshe-pshe', 'computing', 'french', 'spanish']
const STAGES = ['ks1', 'ks2', 'ks3', 'ks4']
const BUDGET = 950
let used = 0

async function get(path) {
  if (used >= BUDGET) throw new Error('budget')
  used += 1
  const res = await fetch(BASE + path)
  const left = Number(res.headers.get('x-ratelimit-remaining') ?? '999')
  if (res.status === 429 || left < 20) throw new Error('budget')
  // Some lessons have no quiz or no summary: Oak answers 400 or 404, which means none.
  if (res.status === 404 || res.status === 400) return null
  if (!res.ok) throw new Error(`${res.status} ${path}`)
  return res.json()
}

async function index(subjects) {
  mkdirSync(join(OUT, 'index'), { recursive: true })
  for (const s of subjects) for (const ks of STAGES) {
    const file = join(OUT, 'index', `${s}-${ks}.json`)
    if (existsSync(file)) continue
    // The page limit counts lessons, not units, and a unit can straddle two
    // pages, so lessons are merged back into their unit by slug.
    const units = []
    for (let offset = 0; ; offset += 100) {
      const page = await get(`/key-stages/${ks}/subject/${s}/lessons?offset=${offset}&limit=100`)
      const count = (page ?? []).reduce((n, u) => n + u.lessons.length, 0)
      if (count === 0) break
      for (const u of page) {
        const have = units.find(x => x.unitSlug === u.unitSlug)
        if (have) have.lessons.push(...u.lessons.filter(l => !have.lessons.some(h => h.lessonSlug === l.lessonSlug)))
        else units.push(u)
      }
      if (count < 100) break
    }
    writeFileSync(file, JSON.stringify(units, null, 1))
    console.log(`index ${s} ${ks}: ${units.length} units, ${units.reduce((n, u) => n + u.lessons.length, 0)} lessons`)
  }
}

async function lessons(subjects) {
  mkdirSync(join(OUT, 'lessons'), { recursive: true })
  for (const s of subjects) for (const ks of STAGES) {
    const file = join(OUT, 'index', `${s}-${ks}.json`)
    if (!existsSync(file)) continue
    for (const u of JSON.parse(readFileSync(file, 'utf8'))) for (const l of u.lessons) {
      const out = join(OUT, 'lessons', `${l.lessonSlug}.json`)
      if (existsSync(out)) continue
      const summary = await get(`/lessons/${l.lessonSlug}/summary`)
      const quiz = await get(`/lessons/${l.lessonSlug}/quiz`)
      writeFileSync(out, JSON.stringify({ subject: s, keyStage: ks, unit: u.unitSlug, unitTitle: u.unitTitle, slug: l.lessonSlug, title: l.lessonTitle, summary, quiz }, null, 1))
    }
  }
}

const [mode = 'index', ...picked] = process.argv.slice(2)
const subjects = picked.length ? picked : SUBJECTS
try {
  if (mode === 'index') await index(subjects)
  else await lessons(subjects)
  console.log(`done, ${used} requests`)
} catch (e) {
  if (e.message !== 'budget') throw e
  const have = existsSync(join(OUT, 'lessons')) ? readdirSync(join(OUT, 'lessons')).length : 0
  console.log(`stopped at the hourly limit after ${used} requests; ${have} lessons saved. Run again in an hour.`)
}
