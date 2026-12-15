# Caption strips for the second cut: a mono label (problem, solution, system),
# the line, and the standing note that this is an example family on real screens.
import sys
from PIL import Image, ImageDraw, ImageFont
bold, mono, body, out = sys.argv[1:5]
ROWS = [
 ('1', 'THE PROBLEM', 'The same fight, every day'),
 ('2', 'THE SOLUTION', 'The words to say tonight'),
 ('3', 'THE SOLUTION', 'A timer your child can see'),
 ('4', 'THE SYSTEM', 'A check in until it is sorted'),
 ('5', 'THE SYSTEM', 'Lessons, one stage at a time'),
 ('6', 'THE SYSTEM', 'A Passport stamped to sixteen'),
]
INK, BUTTER, CREAM = (26, 26, 46), (240, 192, 80), (253, 250, 240)
S = 2
for n, label, line in ROWS:
    im = Image.new('RGB', (1080 * S, 170 * S), CREAM)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1080 * S, 4 * S], fill=INK)
    fm = ImageFont.truetype(mono, 24 * S)
    fb = ImageFont.truetype(bold, 50 * S)
    fs = ImageFont.truetype(body, 22 * S)
    w = d.textlength(label, font=fm)
    d.rounded_rectangle([40 * S, 22 * S, 40 * S + w + 36 * S, 62 * S], radius=20 * S, fill=BUTTER, outline=INK, width=3 * S)
    d.text((58 * S, 27 * S), label, font=fm, fill=INK)
    d.text((40 * S, 70 * S), line, font=fb, fill=INK)
    note = 'An example family. Real app screens.'
    d.text((1080 * S - 40 * S - d.textlength(note, font=fs), 30 * S), note, font=fs, fill=(90, 90, 110))
    im.resize((1080, 170), Image.LANCZOS).save(f'{out}/strip{n}.png')
