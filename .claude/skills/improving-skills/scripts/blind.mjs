#!/usr/bin/env node
// Hides which result is old and which is new: node blind.mjs <old-folder> <new-folder> <judging-folder>
// Each folder holds one subfolder per test case, with the same names in both.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { randomInt } from 'node:crypto'
import { join } from 'node:path'
const [oldDir, newDir, out] = process.argv.slice(2)
if (!oldDir || !newDir || !out) { console.error('node blind.mjs <old-folder> <new-folder> <judging-folder>'); process.exit(2) }
for (const d of [oldDir, newDir]) if (!existsSync(d)) { console.error('Folder not found: ' + d); process.exit(1) }
if (existsSync(out)) { console.error(`${out} already exists. Use a new folder, so old answers can't be mixed with new ones.`); process.exit(1) }
const cases = readdirSync(oldDir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name), missing = cases.filter(c => !existsSync(join(newDir, c)))
if (!cases.length || missing.length) { console.error(cases.length ? 'Missing from the new folder: ' + missing.join(', ') : 'No test case folders in ' + oldDir); process.exit(1) }
const key = {}
for (const c of cases) { const flip = randomInt(2) === 1; mkdirSync(join(out, c), { recursive: true }); cpSync(join(flip ? newDir : oldDir, c), join(out, c, 'A'), { recursive: true }); cpSync(join(flip ? oldDir : newDir, c), join(out, c, 'B'), { recursive: true }); key[c] = flip ? { A: 'new', B: 'old' } : { A: 'old', B: 'new' } }
writeFileSync(join(out, 'key.json'), JSON.stringify(key, null, 2))
console.log(`${cases.length} pairs ready. Give judges only the A and B folders, never key.json.`)
