#!/usr/bin/env node
// Reads an app's files and points at places worth checking. Changes nothing, sends nothing. node scan-code.mjs <app-folder> [--json]
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'coverage', '.venv', 'vendor', '.vercel', 'out'])
const TEXT = /\.(m?[jt]sx?|cjs|sql|json|env|ya?ml|toml|html|vue|svelte|py|rb|php|txt|md)$|(^|\/)\.env[^/]*$/
const MAX = 1_000_000 // bytes: bigger files are data or bundles, and would swamp the results
// Prefixes the providers use for private keys. Publishable ones are meant to be public, so they are left out.
const KEYS = [['Stripe secret key', /\b[sr]k_live_[A-Za-z0-9]{16,}/], ['Anthropic key', /\bsk-ant-[A-Za-z0-9_-]{20,}/], ['OpenAI key', /\bsk-(?:proj-)?[A-Za-z0-9]{32,}/], ['Google key', /\bAIza[A-Za-z0-9_-]{35}\b/], ['AWS key', /\bAKIA[A-Z0-9]{16}\b/], ['GitHub key', /\bgh[pousr]_[A-Za-z0-9]{36}/], ['Resend key', /\bre_[A-Za-z0-9]{8,}_[A-Za-z0-9]{16,}/], ['Supabase secret key', /\bsb_secret_[A-Za-z0-9_-]{20,}/], ['Private key file', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/]]
const jwt = t => { for (const m of t.matchAll(/\beyJ[\w-]{10,}\.(eyJ[\w-]{10,})\.[\w-]{20,}/g)) try { if (JSON.parse(Buffer.from(m[1], 'base64url')).role === 'service_role') return true } catch {} return false }
const nm = s => s.replace(/"/g, '').toLowerCase().replace(/^public\./, '')

export function scan(files) {
  const out = [], add = (check, file, what) => out.push({ check, file, what }), sql = files.filter(f => /\.sql$/.test(f.name)).sort((a, b) => a.name.localeCompare(b.name))
  const made = new Map(), on = new Set()
  for (const f of sql) {
    const t = f.text.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '')
    for (const m of t.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?((?:"?\w+"?\.)?"?\w+"?)/gi)) { const n = nm(m[1]); if (!n.includes('.') && !made.has(n)) made.set(n, f.name) }
    for (const m of t.matchAll(/drop\s+table\s+(?:if\s+exists\s+)?((?:"?\w+"?\.)?"?\w+"?)/gi)) made.delete(nm(m[1]))
    for (const m of t.matchAll(/alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?((?:"?\w+"?\.)?"?\w+"?)\s+(enable|disable)\s+row\s+level\s+security/gi)) m[2].toLowerCase() === 'enable' ? on.add(nm(m[1])) : on.delete(nm(m[1]))
    for (const m of t.matchAll(/create\s+policy\s+("[^"]+"|\w+)\s+on\s+((?:"?\w+"?\.)?"?\w+"?)([^;]*)/gi)) if (/\bfor\s+(all|insert|update|delete)\b|^(?!.*\bfor\s+)/is.test(m[3]) && /(using|with\s+check)\s*\(\s*true\s*\)/i.test(m[3]) && !/\bto\s+service_role\b/i.test(m[3])) add(1, f.name, `Policy ${m[1]} lets anyone it applies to change ${nm(m[2])}`)
  }
  if (made.size) for (const [n, f] of made) if (!on.has(n)) add(1, f, `Table ${n} is made without row security being turned on`)
  for (const f of files) {
    const base = path.basename(f.name), test = /(^|\/)(tests?|__tests__|fixtures|evals)\/|\.test\.|\.spec\./.test(f.name)
    if (/^\.env/.test(base) && !/example|sample|template/.test(base)) add(4, f.name, 'Settings file with real values. Check it was never saved to the code history')
    if (!test) { for (const [n, re] of KEYS) { const m = f.text.match(re); if (m && !/x{4,}|your|example|placeholder/i.test(m[0])) add(4, f.name, `${n} written in the file`) }; if (jwt(f.text)) add(4, f.name, 'Supabase secret key written in the file') }
    if (!/\.(m?[jt]sx?|cjs|vue|svelte)$/.test(f.name) || test) continue
    if (/(NEXT_PUBLIC|VITE|REACT_APP|EXPO_PUBLIC)_\w*(SECRET|SERVICE_ROLE|PRIVATE)/.test(f.text)) add(4, f.name, 'A setting that is sent to browsers has a secret-looking name')
    if (/^\s*['"]use client['"]/m.test(f.text) && /SERVICE_ROLE/.test(f.text)) add(4, f.name, 'Browser code mentions the database master key')
    if (/webhook/i.test(f.name) && /stripe/i.test(f.text) && !/constructEvent/.test(f.text)) add(7, f.name, 'Payment messages may not be verified')
    if (/(^|\/)(api|functions|routes)\//.test(f.name)) {
      if (/\/admin\//i.test(f.name) && !/auth|session|admin\w*\(|token|secret|user/i.test(f.text)) add(3, f.name, 'Admin address with no sign of a login check')
      if (/api\.anthropic\.com|api\.openai\.com|@anthropic-ai|from ['"]openai['"]|generateText|streamText/.test(f.text) && !/limit|quota|budget|throttle|\bcap\b/i.test(f.text)) add(10, f.name, 'Calls a paid AI service with no sign of a limit')
    }
  }
  const seen = new Set(); return out.filter(x => { const k = x.check + x.file + x.what; return seen.has(k) ? false : seen.add(k) }).sort((a, b) => a.check - b.check || a.file.localeCompare(b.file))
}
export function readFolder(root) {
  const files = []
  const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(p) } else if (e.isFile() && TEXT.test(p)) try { if (fs.statSync(p).size <= MAX) files.push({ name: path.relative(root, p).split(path.sep).join('/'), text: fs.readFileSync(p, 'utf8') }) } catch (x) { console.error(`Skipped ${p}: ${x.message}`) } } }
  walk(root); return files
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = process.argv[2]; if (!root || !fs.existsSync(root)) { console.error(root ? 'Folder not found: ' + root : 'node scan-code.mjs <app-folder> [--json]'); process.exit(2) }
  const files = readFolder(root), r = scan(files)
  if (process.argv.includes('--json')) console.log(JSON.stringify(r, null, 2)); else {
    console.log(`${files.length} files read. ${r.length} places to look. None is a verdict until you have checked it.`)
    for (const c of [...new Set(r.map(x => x.check))]) { const g = r.filter(x => x.check === c); console.log(`\nCheck ${c} (${g.length})`); for (const x of g.slice(0, 25)) console.log(`- ${x.file}: ${x.what}`); if (g.length > 25) console.log(`- and ${g.length - 25} more, use --json`) }
    if (!files.some(f => f.name.endsWith('.sql'))) console.log('\nNo database files found, so row security was not checked. Look in the database dashboard.')
  }
}
