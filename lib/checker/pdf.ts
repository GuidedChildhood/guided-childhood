import { PDFDocument, StandardFonts, rgb, type PDFPage, type PDFFont } from 'pdf-lib'
import {
  schoolTokens, buildChecklist, schoolKindWords, statusChip, dateLine, longDate, londonToday,
  CHECKER_DISCLAIMER, OGL_LINE, type Requirement,
} from '@gc/shared/schools-checker'
import { BRAND_DOMAIN } from '@gc/shared/brand'
import type { CheckerSchool } from './data'

// THE REQUIREMENT CHECKLIST AS A PDF (Phase 1, 1 December 2026).
//
// Built from the same shared rules as the page (shared/schools-checker.ts), so
// the PDF and /check/<urn> list the same lines for the same school with the
// same status words. Vector text only, styled like the lead magnet PDF
// (app/api/magnet/[slug]/pdf). Checklist only: the Ofsted panel stays on the
// page, because the PDF is forwarded and a school's inspection outcome is not
// ours to send around.
//
// Helvetica's WinAnsi set has no curly quotes or ticks, so text is folded to
// plain characters before it is drawn, or pdf-lib throws on the first one.

const A4 = { width: 595.28, height: 841.89 }
const M = 50
const INK = rgb(0.10, 0.10, 0.18)
const SOFT = rgb(0.32, 0.32, 0.42)
const MUTED = rgb(0.45, 0.45, 0.52)
const GOLD = rgb(0.93, 0.765, 0.373)
const GOLD_DARK = rgb(0.788, 0.604, 0.157)
const RULE = rgb(0.9, 0.9, 0.93)

export function pdfSafe(s: string): string {
  return s
    .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
    .replace(/\s*[\u2014\u2013]\s*/g, ', ').replace(/\u2026/g, '...').replace(/\u00A0/g, ' ')
    .replace(/[^\x20-\x7E£é]/g, '')
}

function wrap(text: string, font: PDFFont, size: number, max: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of pdfSafe(text).split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word
    if (font.widthOfTextAtSize(next, size) > max && line) { lines.push(line); line = word } else line = next
  }
  if (line) lines.push(line)
  return lines
}

export async function buildChecklistPdf(school: CheckerSchool, register: Requirement[], now = new Date()): Promise<Uint8Array> {
  const today = londonToday(now)
  const tokens = schoolTokens(school)
  const { groups } = buildChecklist(register, tokens)

  const pdf = await PDFDocument.create()
  pdf.setTitle(`${pdfSafe(school.name)}: online safety checklist`)
  pdf.setAuthor('Guided Childhood Schools')
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  const body = await pdf.embedFont(StandardFonts.Helvetica)
  const width = A4.width - M * 2

  let page: PDFPage = pdf.addPage([A4.width, A4.height])
  let y = A4.height - M
  const foot = (p: PDFPage) => {
    const line = pdfSafe(`${CHECKER_DISCLAIMER} ${OGL_LINE}`)
    p.drawText(line, { x: M, y: 30, size: 6.5, font: body, color: MUTED })
    p.drawText(`schools.${BRAND_DOMAIN}/check/${school.urn}`, { x: M, y: 20, size: 6.5, font: body, color: GOLD_DARK })
  }
  const room = (h: number) => {
    if (y - h < 56) { foot(page); page = pdf.addPage([A4.width, A4.height]); y = A4.height - M }
  }
  const text = (s: string, font: PDFFont, size: number, color = INK, gap = 1.35) => {
    for (const l of wrap(s, font, size, width)) { room(size * gap); page.drawText(l, { x: M, y: y - size, size, font, color }); y -= size * gap }
  }

  // Header
  page.drawRectangle({ x: M, y: y - 14, width: 14, height: 14, color: GOLD })
  page.drawText('GUIDED CHILDHOOD SCHOOLS  |  ONLINE SAFETY CHECKLIST', { x: M + 22, y: y - 11, size: 8, font: bold, color: GOLD_DARK })
  y -= 32
  text(school.name, bold, 20, INK, 1.25)
  y -= 2
  text(`URN ${school.urn}  |  ${school.la_name}  |  Lines for ${schoolKindWords(tokens)}  |  Made on ${longDate(today)}`, body, 9, SOFT)
  y -= 6
  text('Tick the box beside each line: in place, working on it, or not yet. Every line has its official source, so you can show where it says so.', body, 9.5, SOFT)
  y -= 10

  for (const g of groups) {
    room(48)
    page.drawRectangle({ x: M, y: y - 1, width, height: 1, color: RULE })
    y -= 12
    text(g.title, bold, 13.5, INK, 1.3)
    text(g.intro, body, 8.5, MUTED)
    y -= 6
    for (const { req, applies } of g.items) {
      const chip = statusChip(req, today).label
      const when = dateLine(req, today)
      const head = [chip, when, applies === 'context' ? 'For platforms or government, good to know' : ''].filter(Boolean).join('  |  ')
      const reqLines = wrap(req.requirement, bold, 10, width - 16)
      room(14 + reqLines.length * 13 + 40)
      if (applies !== 'context') page.drawRectangle({ x: M, y: y - 10, width: 9, height: 9, borderColor: INK, borderWidth: 0.8 })
      page.drawText(pdfSafe(head).toUpperCase(), { x: M + 16, y: y - 8, size: 7, font: bold, color: GOLD_DARK })
      y -= 15
      for (const l of reqLines) { page.drawText(l, { x: M + 16, y: y - 10, size: 10, font: bold, color: INK }); y -= 13 }
      const sub = (label: string, value: string | null) => {
        if (!value) return
        for (const l of wrap(`${label}: ${value}`, body, 8.5, width - 16)) {
          room(11); page.drawText(l, { x: M + 16, y: y - 8.5, size: 8.5, font: body, color: SOFT }); y -= 11
        }
      }
      sub('Have ready', req.evidence_to_show)
      sub('Ofsted looks at', req.ofsted_looks_at)
      sub('Source', `${req.source_title}, ${req.source_url}${req.last_checked ? ` (checked ${longDate(req.last_checked)})` : ''}`)
      y -= 9
    }
    y -= 4
  }

  room(40)
  y -= 6
  text('Spotted something wrong? Email hello@guidedchildhood.com and we will answer within two working days.', body, 8.5, SOFT)
  foot(page)
  return pdf.save()
}
