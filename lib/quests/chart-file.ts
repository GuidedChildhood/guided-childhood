// The star chart as a file, made inside the app.
//
// Justin, 2 December 2026, from his iPhone: "nothing happens, it did not
// print", and "the back button at top does not take you back either". Both
// came from the same place. An installed iPhone app has no print dialog, so
// Print handed the chart to Safari; Safari is another app, a web page cannot
// send anyone back from it, and the print it offered there did not reach his
// printer.
//
// So the chart no longer has to leave. The sheets already on the screen are
// turned into one A4 PDF here, and the phone's own share menu opens over the
// app with it: Print, Save to Files, AirDrop, Mail. Closing the menu leaves
// the parent exactly where they were, signed in.
//
// Both libraries load only when this runs, so nobody else pays for them.

const A4 = { w: 595.28, h: 841.89 }
const MARGIN = 18

/** True when this phone can hand a file to its share menu. */
export function canShareFiles(): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return false
  try {
    const probe = new File([new Uint8Array([37, 80, 68, 70])], 'probe.pdf', { type: 'application/pdf' })
    return typeof navigator.canShare === 'function' && navigator.canShare({ files: [probe] })
  } catch { return false }
}

/** Every sheet on the page, one to an A4 page, as a PDF file. */
export async function sheetsToPdf(nodes: HTMLElement[], fileName: string): Promise<File> {
  const [{ toPng }, { PDFDocument }] = await Promise.all([import('html-to-image'), import('pdf-lib')])
  const pdf = await PDFDocument.create()
  for (const node of nodes) {
    const opts = { pixelRatio: 3, backgroundColor: '#ffffff', style: { margin: '0', boxShadow: 'none', borderRadius: '0', border: 'none' } } // hex-ok: canvas fill, a custom property cannot reach a canvas
    // Three device pixels to one, so a phone width sheet still prints sharp on A4.
    // Safari draws pictures and fonts only on a second pass, so the first
    // result is thrown away.
    await toPng(node, opts).catch(() => null)
    const png = await toPng(node, opts)
    const image = await pdf.embedPng(png)
    const page = pdf.addPage([A4.w, A4.h])
    const scale = Math.min((A4.w - MARGIN * 2) / image.width, (A4.h - MARGIN * 2) / image.height)
    const w = image.width * scale
    const h = image.height * scale
    page.drawImage(image, { x: (A4.w - w) / 2, y: A4.h - MARGIN - h, width: w, height: h })
  }
  const bytes = await pdf.save()
  return new File([bytes as BlobPart], fileName, { type: 'application/pdf' })
}
