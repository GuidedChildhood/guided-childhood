// Load the school directory and the latest Ofsted inspections for the launch
// region from Ofsted's monthly management information file (OGL).
//
//   npm run checker:import-ofsted                 dry run: counts, nothing written
//   npm run checker:import-ofsted -- --sql=out.sql
//   npm run checker:import-ofsted -- --apply      needs the service role key
//
// Reads the local copy named in config/schools-checker.json (ofsted_mi), which
// holds the five launch LAs only. A different file can be passed with
// MI_FILE=<path>; the header check fails closed on any column change.
// The parser is lib/schools-data/ofsted-mi.ts, which the Phase 2 cron reuses.
import { readFileSync } from 'node:fs'
import { parseMi } from '../../lib/schools-data/ofsted-mi.ts'
import { CHECKER_REGION } from '../../shared/schools-checker.ts'
import { args, config, readRepo, upsertSql, writeSql, restUpsert } from './lib.mjs'

const opt = args()
const cfg = config()
const text = process.env.MI_FILE ? readFileSync(process.env.MI_FILE, 'utf8') : readRepo(cfg.ofsted_mi.local_copy)

const { directory, inspections } = parseMi(text, {
  localAuthorities: CHECKER_REGION.localAuthorities,
  sourceFileUrl: cfg.ofsted_mi.file_url,
  sourcePublished: cfg.ofsted_mi.as_at,
})

const byLa = {}
for (const d of directory) byLa[d.la_name] = (byLa[d.la_name] ?? 0) + 1
const rc = inspections.filter(i => i.framework === 'report_card')
const missingLa = CHECKER_REGION.localAuthorities.filter(la => !byLa[la])

console.log(`Ofsted MI as at ${cfg.ofsted_mi.as_at}`)
console.log(`  schools: ${directory.length}`, byLa)
console.log(`  inspections: ${inspections.length} (${rc.length} report cards, ${inspections.length - rc.length} previous framework)`)
console.log(`  report cards about a predecessor school: ${rc.filter(i => i.relates_to_current_urn === false).length}`)
console.log(`  not yet inspected: ${directory.filter(d => !inspections.some(i => i.urn === d.urn)).length}`)
if (missingLa.length) { console.error(`No schools found for: ${missingLa.join(', ')}. Nothing written.`); process.exit(1) }

if (opt.sql) {
  writeSql(opt.sql,
    upsertSql('schools.school_directory', directory, ['urn']) +
    upsertSql('schools.ofsted_inspections', inspections, ['urn', 'inspection_number'], ['areas']))
}
if (opt.apply) {
  await restUpsert('school_directory', directory, 'urn')
  await restUpsert('ofsted_inspections', inspections, 'urn,inspection_number')
  console.log('Applied.')
}
if (!opt.sql && !opt.apply) console.log('Dry run: nothing written. Add --sql=<file> or --apply.')
