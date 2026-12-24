"""Builds the school half page from half-page.md: an editable Word file and a PDF page (A5, half of A4).
Run: python3 build.py   then the PDF is printed from half-page.html by Chromium (build.cjs)."""
import re, html, base64, pathlib
from docx import Document
from docx.shared import Pt, Mm, RGBColor
from docx.enum.section import WD_ORIENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
here = pathlib.Path(__file__).parent
root = here.parents[2]
src = (here / 'half-page.md').read_text().strip()
src = re.sub(r'"(.+?)"', '“\\1”', src).replace("'", '’')
left, right = src.split('\n## ')
L = [p.strip() for p in left.split('\n\n') if p.strip()]
R = [p.strip() for p in ('## ' + right).split('\n\n') if p.strip()]
title, byline, lbody = L[0][2:], L[1], L[2:]
foot, rbody = R[-2:], R[:-2]
INK, SOFT, GOLD = '1A1A2E', '4A4A5E', 'F5C842'

d = Document()
s = d.sections[0]
s.orientation = WD_ORIENT.LANDSCAPE
s.page_width, s.page_height = Mm(210), Mm(148)
s.left_margin = s.right_margin = Mm(12); s.top_margin = Mm(9); s.bottom_margin = Mm(7)
st = d.styles['Normal']; st.font.name = 'Arial'; st.font.size = Pt(9); st.font.color.rgb = RGBColor.from_string(INK)
st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial')
def para(where, text, size=10.5, bold=False, after=6, color=INK, style=None):
    p = where.add_paragraph(style=style); p.paragraph_format.space_after = Pt(after); p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.line_spacing = 1.12
    for i, bit in enumerate(re.split(r'\*\*(.+?)\*\*', text)):
        if not bit: continue
        r = p.add_run(bit); r.font.size = Pt(size); r.font.name = 'Arial'; r.bold = bold or i % 2 == 1; r.font.color.rgb = RGBColor.from_string(color)
    return p
para(d, title, 22, True, 2, style='Heading 1')
para(d, byline, 9.5, after=8, color=SOFT)
t = d.add_table(rows=1, cols=2); t.autofit = False
for c, w in zip(t.rows[0].cells, (110, 76)): c.width = Mm(w)
def fill(cell, items):
    first = cell.paragraphs[0]
    for x in items:
        if x.startswith('## '): para(cell, x[3:], 12, True, 5, style='Heading 2')
        else: para(cell, x)
    first._element.getparent().remove(first._element)
fill(t.rows[0].cells[0], lbody); fill(t.rows[0].cells[1], rbody)
pr = t.rows[0].cells[1]._element.get_or_add_tcPr()
sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:fill'), 'FDF6DF'); pr.append(sh)
mar = OxmlElement('w:tcMar')
for side, w in (('top', 140), ('left', 200), ('bottom', 80), ('right', 180)):
    e = OxmlElement(f'w:{side}'); e.set(qn('w:w'), str(w)); e.set(qn('w:type'), 'dxa'); mar.append(e)
pr.append(mar)
grid = t._tbl.tblGrid.findall(qn('w:gridCol'))
for g, w in zip(grid, (110, 76)): g.set(qn('w:w'), str(int(w * 56.7)))
para(d, foot[0], 10, True, 1).paragraph_format.space_before = Pt(6)
para(d, foot[1], 9, after=0, color=SOFT)
d.core_properties.title = title; d.core_properties.author = 'Guided Childhood'; d.core_properties.comments = ''
d.save(here / 'first-phone-half-page.docx')

f = base64.b64encode((root / 'app/fonts/nunito-latin-wght-normal.woff2').read_bytes()).decode()
md = lambda x: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', html.escape(x, quote=False))
block = lambda xs: ''.join(f'<h2>{md(x[3:])}</h2>' if x.startswith('## ') else f'<p>{md(x)}</p>' for x in xs)
(here / 'half-page.html').write_text(f'''<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>{title}</title><style>
@font-face{{font-family:N;src:url(data:font/woff2;base64,{f});font-weight:200 1000}}
@page{{size:210mm 148mm;margin:0}}*{{box-sizing:border-box}}body{{margin:0;width:210mm;height:148mm;padding:9mm 12mm 7mm;background:#fff;color:#{INK};font:500 10.8pt/1.42 N;display:flex;flex-direction:column}}
h1{{font-weight:900;font-size:25pt;letter-spacing:-.02em;line-height:1.1;margin:0 0 1mm}}.by{{color:#{SOFT};font-size:9.6pt;margin:0 0 4mm}}
.g{{display:grid;grid-template-columns:1.45fr 1fr;gap:7mm;flex:1}}p{{margin:0 0 2.6mm}}b{{font-weight:800}}h2{{font-weight:800;font-size:13pt;margin:0 0 2mm;line-height:1.2}}
.r{{background:#FDF6DF;border-top:1.2mm solid #{GOLD};border-radius:3mm;padding:4.5mm 5mm;align-self:start}}.r p:last-child{{margin:0}}
.f{{border-top:.3mm solid #D9D6CC;padding-top:2.6mm;display:flex;justify-content:space-between;gap:6mm;font-size:9.4pt}}.f p{{margin:0}}.f p+p{{color:#{SOFT};white-space:nowrap}}.f p:first-child{{font-weight:800}}
</style><h1>{md(title)}</h1><p class="by">{md(byline)}</p><div class="g"><div>{block(lbody)}</div><div class="r">{block(rbody)}</div></div><div class="f"><p>{md(foot[0])}</p><p>{md(foot[1])}</p></div></html>''')
