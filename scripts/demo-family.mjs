// The demo family: prints the SQL that writes (or takes back) one made up
// three week story in ONE account, so the real pages have something true to
// their own code to show. The rules and the reasons are in
// lib/demo/demo-family.ts. This prints only; it never connects to a database.
// The SQL is run by hand, in the Supabase SQL editor or by a session Justin
// has said yes to.
//
//   npm run demo-family -- seed   --user <uuid> --child <uuid> --stage <1 to 5>
//   npm run demo-family -- remove --user <uuid> --child <uuid>
import { demoSeedSql, demoRemoveSql } from '../lib/demo/demo-family.ts'

const [mode, ...rest] = process.argv.slice(2)
const arg = name => { const i = rest.indexOf(`--${name}`); return i >= 0 ? rest[i + 1] : undefined }
const userId = arg('user')
const childId = arg('child')

try {
  if (mode === 'seed') {
    process.stdout.write(demoSeedSql({ userId, childId, stageNum: Number(arg('stage')), now: new Date() }))
  } else if (mode === 'remove') {
    process.stdout.write(demoRemoveSql({ userId, childId }))
  } else {
    throw new Error('say seed or remove')
  }
} catch (e) {
  console.error(`demo-family: ${e.message}`)
  console.error('usage: npm run demo-family -- seed --user <uuid> --child <uuid> --stage <1 to 5>')
  console.error('       npm run demo-family -- remove --user <uuid> --child <uuid>')
  process.exit(1)
}
