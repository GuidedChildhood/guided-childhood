#!/usr/bin/env node
// Token audit: where Claude usage actually goes, measured from the session
// transcripts Claude Code keeps on this Mac (~/.claude/projects/**.jsonl).
//
// Why this exists (Justin, 21 December 2026): "I am worried the schedules are
// not all necessary and can be made more efficient." Guessing which routine is
// expensive is how the wrong one gets cut, so this reads the real usage figures
// the API returned for every message, groups them by scheduled task (or
// "interactive" for sessions Justin drove himself), and ranks them.
//
// Usage:
//   npm run token-audit                 last 14 days, table to stdout
//   npm run token-audit -- --days 30    a longer window
//   npm run token-audit -- --json out.json   also write the raw numbers
//
// Units. Raw token counts mislead because a cached read costs a tenth of a fresh
// one and an output token costs five times an input token. So every figure is
// also given in "weighted tokens": the input equivalent cost, using the API's
// published price ratios (input 1, 5 minute cache write 1.25, 1 hour cache
// write 2, cache read 0.1, output 5). Plan limits track cost, so weighted is the
// column to rank by. Model is reported separately because the Fable weekly
// limit is its own bucket.
//
// Read only. It never changes a schedule; it only tells you which ones to look at.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import readline from 'node:readline';

const args = process.argv.slice(2);
const argVal = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : dflt;
};
const DAYS = Number(argVal('--days', 14));
const JSON_OUT = argVal('--json', null);
const ROOT = argVal('--root', path.join(os.homedir(), '.claude', 'projects'));
const MATCH = argVal('--project', ''); // default: every project folder, since routines run from several
const since = Date.now() - DAYS * 864e5;

const W = { input: 1, cw5m: 1.25, cw1h: 2, read: 0.1, output: 5 };

function listSessionFiles() {
  const out = [];
  for (const proj of fs.readdirSync(ROOT)) {
    if (!proj.includes(MATCH)) continue;
    const dir = path.join(ROOT, proj);
    let entries;
    try { entries = fs.readdirSync(dir); } catch { continue; }
    for (const e of entries) {
      if (!e.endsWith('.jsonl')) continue;
      const full = path.join(dir, e);
      const st = fs.statSync(full);
      if (st.mtimeMs < since) continue;
      const id = e.replace(/\.jsonl$/, '');
      const subDir = path.join(dir, id, 'subagents');
      let subs = [];
      try {
        subs = fs.readdirSync(subDir).filter((f) => f.endsWith('.jsonl')).map((f) => path.join(subDir, f));
      } catch {}
      out.push({ id, file: full, subs, project: proj });
    }
  }
  return out;
}

const empty = () => ({ input: 0, cw5m: 0, cw1h: 0, read: 0, output: 0, msgs: 0 });

async function scan(file, acc, seen, meta) {
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity });
  for await (const line of rl) {
    // The label comes from the FIRST user message only. A scheduled run opens
    // with <scheduled-task name="...">; an interactive session that later quotes
    // or edits a routine also contains that tag, and must not be billed to it.
    if (!meta.sawUser && line.includes('"type":"user"')) {
      const m = line.match(/<scheduled-task name=\\"([^\\"]+)\\"/);
      if (m) meta.label = m[1];
      meta.sawUser = true;
    }
    if (!line.includes('"usage"') || !line.includes('"type":"assistant"')) continue;
    let o;
    try { o = JSON.parse(line); } catch { continue; }
    const msg = o.message;
    if (!msg || !msg.usage || !msg.id || seen.has(msg.id)) continue;
    seen.add(msg.id);
    const ts = Date.parse(o.timestamp || 0);
    if (ts && ts < since) continue;
    if (!meta.first || ts < meta.first) meta.first = ts;
    const u = msg.usage;
    const model = msg.model || 'unknown';
    if (model === '<synthetic>') continue;
    const a = (acc[model] ||= empty());
    a.input += u.input_tokens || 0;
    const cc = u.cache_creation || {};
    const c1h = cc.ephemeral_1h_input_tokens ?? 0;
    const c5m = cc.ephemeral_5m_input_tokens ?? Math.max(0, (u.cache_creation_input_tokens || 0) - c1h);
    a.cw1h += c1h;
    a.cw5m += c5m;
    a.read += u.cache_read_input_tokens || 0;
    a.output += u.output_tokens || 0;
    a.msgs += 1;
    const ctx = (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0);
    meta.ctxSum = (meta.ctxSum || 0) + ctx;
    meta.ctxMax = Math.max(meta.ctxMax || 0, ctx);
    meta.n = (meta.n || 0) + 1;
    if (ts) meta.last = Math.max(meta.last || 0, ts);
  }
}

const weighted = (a) => a.input * W.input + a.cw5m * W.cw5m + a.cw1h * W.cw1h + a.read * W.read + a.output * W.output;
const raw = (a) => a.input + a.cw5m + a.cw1h + a.read + a.output;
const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(Math.round(n)));

const files = listSessionFiles();
process.stderr.write(`Scanning ${files.length} sessions from the last ${DAYS} days...\n`);

const sessions = [];
const SEEN = new Set();
let done = 0;
const queue = [...files];
async function worker() {
  while (queue.length) {
    const f = queue.shift();
    const acc = {};
    const seen = SEEN; // global: a resumed or forked session repeats its parent's messages
    const meta = { label: null };
    await scan(f.file, acc, seen, meta);
    const subMeta = { label: 'x', sawUser: true };
    for (const s of f.subs) await scan(s, acc, seen, subMeta);
    sessions.push({
      id: f.id, project: f.project.replace(/^-Users-[^-]+-/, ''), label: meta.label || 'interactive',
      first: meta.first, last: meta.last, msgs: meta.n || 0, avgCtx: meta.n ? meta.ctxSum / meta.n : 0, maxCtx: meta.ctxMax || 0,
      subagents: f.subs.length, acc,
    });
    done++;
    if (done % 100 === 0) process.stderr.write(`  ${done}/${files.length}\n`);
  }
}
await Promise.all(Array.from({ length: 8 }, worker));

// Group by label
const groups = {};
for (const s of sessions) {
  const g = (groups[s.label] ||= { label: s.label, runs: 0, byModel: {}, total: empty() });
  let any = false;
  for (const [model, a] of Object.entries(s.acc)) {
    if (!a.msgs) continue;
    any = true;
    const m = (g.byModel[model] ||= empty());
    for (const k of Object.keys(a)) { m[k] += a[k]; g.total[k] += a[k]; }
  }
  if (any) g.runs++;
}

const rows = Object.values(groups)
  .filter((g) => g.runs)
  .map((g) => ({
    label: g.label,
    runs: g.runs,
    weighted: weighted(g.total),
    raw: raw(g.total),
    perRun: weighted(g.total) / g.runs,
    output: g.total.output,
    models: Object.entries(g.byModel)
      .sort((a, b) => weighted(b[1]) - weighted(a[1]))
      .map(([m, a]) => `${m.replace('claude-', '')} ${Math.round((weighted(a) / weighted(g.total)) * 100)}%`)
      .join(', '),
  }))
  .sort((a, b) => b.weighted - a.weighted);

const grand = rows.reduce((s, r) => s + r.weighted, 0);
const sched = rows.filter((r) => r.label !== 'interactive').reduce((s, r) => s + r.weighted, 0);

const pad = (s, n) => String(s).padEnd(n).slice(0, n);
const lpad = (s, n) => String(s).padStart(n);
console.log(`\nToken audit, last ${DAYS} days (weighted = input equivalent cost)\n`);
console.log(`Total weighted: ${fmt(grand)}   scheduled tasks: ${fmt(sched)} (${Math.round((sched / grand) * 100)}%)   interactive: ${fmt(grand - sched)}\n`);
console.log(pad('task', 36) + lpad('runs', 6) + lpad('weighted', 10) + lpad('share', 7) + lpad('per run', 9) + lpad('raw', 9) + '  models');
for (const r of rows) {
  console.log(
    pad(r.label, 36) + lpad(r.runs, 6) + lpad(fmt(r.weighted), 10) + lpad(((r.weighted / grand) * 100).toFixed(1) + '%', 7) +
      lpad(fmt(r.perRun), 9) + lpad(fmt(r.raw), 9) + '  ' + r.models,
  );
}

// The biggest single lever on interactive use: every turn re-reads the whole
// conversation, so a session left open for days with 300k+ of context pays that
// on every message. These are the ones that would have been cheaper as several
// fresh sessions.
const sessW = (s) => Object.values(s.acc).reduce((t, a) => t + weighted(a), 0);
const longOnes = sessions
  .filter((s) => s.label === 'interactive' && s.msgs > 50 && (s.avgCtx > 200e3 || (s.last - s.first) > 3 * 864e5))
  .sort((a, b) => sessW(b) - sessW(a));
if (longOnes.length) {
  const longW = longOnes.reduce((t, s) => t + sessW(s), 0);
  console.log(`\nLong running sessions (over 200k average context, or open more than 3 days): ${longOnes.length}, ${fmt(longW)} weighted, ${Math.round((longW / grand) * 100)}% of everything\n`);
  console.log(pad('session', 10) + pad('  folder', 44) + lpad('days', 5) + lpad('msgs', 6) + lpad('avg ctx', 9) + lpad('max ctx', 9) + lpad('weighted', 10));
  for (const s of longOnes.slice(0, 12)) {
    const days = s.last && s.first ? Math.max(1, Math.round((s.last - s.first) / 864e5)) : 1;
    console.log(pad(s.id.slice(0, 8), 10) + '  ' + pad(s.project, 42) + lpad(days, 5) + lpad(s.msgs, 6) + lpad(fmt(s.avgCtx), 9) + lpad(fmt(s.maxCtx), 9) + lpad(fmt(sessW(s)), 10));
  }
  console.log('\nRule of thumb: one task per session. Start a fresh one once the context passes about 200k, or the next day.');
}

if (JSON_OUT) {
  fs.writeFileSync(JSON_OUT, JSON.stringify({ days: DAYS, generated: new Date().toISOString(), weights: W, rows, sessions: sessions.map((s) => ({ id: s.id, project: s.project, label: s.label, first: s.first, last: s.last, msgs: s.msgs, avgCtx: Math.round(s.avgCtx), maxCtx: s.maxCtx, weighted: Math.round(Object.values(s.acc).reduce((t, a) => t + weighted(a), 0)) })) }, null, 2));
  console.log(`\nWrote ${JSON_OUT}`);
}
