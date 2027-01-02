// The five pictures of page one that the offer box and /free show, one a stage,
// drawn from the real document so a picture can never be out of date with it.
// Needs pdftoppm (poppler). Run after any change to lib/phone-plan/document.tsx:
//   npx tsx --tsconfig tsconfig.json scripts/phone-plan-previews.tsx
import { execFileSync } from 'child_process'
import { mkdtempSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import path from 'path'
import { phonePlanFor } from '../lib/phone-plan/content'
import { renderPhonePlan } from '../lib/phone-plan/document'

async function main() {
  const dir = mkdtempSync(path.join(tmpdir(), 'phone-plan-'))
  for (const id of [1, 2, 3, 4, 5] as const) {
    const pdf = path.join(dir, `${id}.pdf`)
    writeFileSync(pdf, await renderPhonePlan(phonePlanFor(id, null)))
    execFileSync('pdftoppm', ['-png', '-r', '90', '-f', '1', '-l', '1', '-singlefile', pdf, path.join('public/printables/free', `phone-plan-stage-${id}`)])
    // Page two once, for the sheet behind: the words are the same shape on all five.
    if (id === 3) execFileSync('pdftoppm', ['-png', '-r', '90', '-f', '2', '-l', '2', '-singlefile', pdf, path.join('public/printables/free', 'phone-plan-words')])
  }
}
main()
