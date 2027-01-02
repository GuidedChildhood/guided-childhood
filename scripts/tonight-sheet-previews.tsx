// The picture of page one that each guide and /free/tonight-sheets shows,
// drawn from the real document so it can never be out of date with it.
// Needs pdftoppm (poppler) and the database, because the words to say live in
// the scripts table. Run after any change to lib/problem-sheets or a script:
//   npx tsx --tsconfig tsconfig.json scripts/tonight-sheet-previews.tsx
import { execFileSync } from 'child_process'
import { mkdtempSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import path from 'path'
import { scriptFor } from '../lib/content/guide-script'
import { problemSheet, sheetGuide, SHEET_SLUGS } from '../lib/problem-sheets/sheets'
import { renderProblemSheet } from '../lib/problem-sheets/document'

async function main() {
  const dir = mkdtempSync(path.join(tmpdir(), 'tonight-'))
  for (const slug of SHEET_SLUGS) {
    const sheet = problemSheet(slug, await scriptFor(sheetGuide(slug)!.script!.id))
    if (!sheet) throw new Error(`${slug}: no sheet. Is the database reachable?`)
    const pdf = path.join(dir, `${slug}.pdf`)
    writeFileSync(pdf, await renderProblemSheet(sheet))
    execFileSync('pdftoppm', ['-png', '-r', '90', '-f', '1', '-l', '1', '-singlefile', pdf, path.join('public/printables/free', `tonight-${slug}`)])
  }
}
main()
