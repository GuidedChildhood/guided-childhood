// Load the requirements register into schools.requirements, with a version
// and a history row for every line that is new or changed.
//
//   npm run checker:import-register                     dry run
//   npm run checker:import-register -- --sql=out.sql    first load only (see below)
//   npm run checker:import-register -- --apply
//   ... --reviewed-on=2026-12-03   after Justin has read the register: fills
//                                  "Reviewed by Justin Phillips on" for every row
//
// After the first import the DATABASE is the source of truth (spec 5.4). From
// Phase 2 the one approval function changes rows, so --apply refuses to
// overwrite a row whose latest change did not come from this import, unless
// --force is given. --sql writes plain upserts with version 1 and is for the
// first load into an empty table.
import { buildRegister } from '../../lib/schools-data/register.ts'
import { londonToday } from '../../shared/schools-checker.ts'
import { args, config, readRepo, upsertSql, writeSql, restSelect, restUpsert, lit } from './lib.mjs'

const opt = args()
const cfg = config()
const overrides = JSON.parse(readRepo(cfg.register.overrides)).rows
const { rows, problems } = buildRegister(readRepo(cfg.register.csv), overrides, {
  today: londonToday(),
  allowedHosts: cfg.allowed_source_hosts,
  reviewedOn: opt.reviewedOn ?? undefined,
})

if (problems.length) {
  console.error('The register did not validate. Nothing written.\n  ' + problems.join('\n  '))
  process.exit(1)
}

const held = rows.filter(r => !r.public)
console.log(`Register as at ${cfg.register.as_at}: ${rows.length} rows, ${rows.length - held.length} public, ${held.length} held for review (${held.map(r => r.id).join(', ')})`)

if (opt.sql) {
  const now = new Date().toISOString()
  const first = rows.map(r => ({ ...r, version: 1, updated_at: now }))
  const history = rows.map(r =>
    `insert into schools.requirement_versions (requirement_id, version, snapshot, change_source) values (${lit(r.id)}, 1, ${lit(r)}, 'import') on conflict (requirement_id, version) do nothing;`,
  ).join('\n')
  writeSql(opt.sql, upsertSql('schools.requirements', first, ['id']) + history + '\n')
}

if (opt.apply) {
  const existing = await restSelect('requirements', 'select=*')
  const versions = await restSelect('requirement_versions', 'select=requirement_id,version,change_source&order=version.desc')
  const lastSource = new Map()
  for (const v of versions) if (!lastSource.has(v.requirement_id)) lastSource.set(v.requirement_id, v.change_source)
  const byId = new Map(existing.map(r => [r.id, r]))
  const now = new Date().toISOString()
  const write = [], history = [], refused = []
  for (const r of rows) {
    const cur = byId.get(r.id)
    if (!cur) { write.push({ ...r, version: 1, updated_at: now }); history.push({ requirement_id: r.id, version: 1, snapshot: r, change_source: 'import' }); continue }
    const changed = Object.keys(r).some(k => JSON.stringify(cur[k] ?? null) !== JSON.stringify(r[k] ?? null))
    if (!changed) continue
    if (lastSource.get(r.id) && lastSource.get(r.id) !== 'import' && !opt.force) { refused.push(r.id); continue }
    const version = (cur.version ?? 1) + 1
    write.push({ ...r, version, updated_at: now })
    history.push({ requirement_id: r.id, version, snapshot: r, change_source: 'import' })
  }
  if (refused.length) console.warn(`Left alone, changed by an approval since the last import (use --force to overwrite): ${refused.join(', ')}`)
  if (write.length) {
    await restUpsert('requirements', write, 'id')
    await restUpsert('requirement_versions', history, null)
  }
  console.log(`Applied: ${write.length} new or changed, ${rows.length - write.length - refused.length} unchanged.`)
}
if (!opt.sql && !opt.apply) console.log('Dry run: nothing written. Add --sql=<file> or --apply.')
