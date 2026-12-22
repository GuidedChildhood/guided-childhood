# The answer first Shorts (22 December 2026). Justin asked whether the YouTube
# films were original, human and hooked: all eleven opened on an empty frame and
# a friend's introduction, and the answer came at 24 seconds to viewers who
# leave at 6. Then, on the first remake: "the colouring looks really AI, should
# we show the cost of getting this wrong ... and what the fix actually benefits".
# So: flat brand colour, no AI character or voice, and five beats: the moment,
# what it costs, what to say, what to do, what you get.
#   python3 cuts/make-answer.py     writes cuts/yt-<film>-v2.json
# Every cost and benefit is a line from the live guide it links (lib/content/guides.ts):
#   group chat    "it lands as blame", "next time they will keep it from you", dated screenshots for school
#   bedroom phone Carter and others 2016, and "so does yours"
#   Robux         "If the answer changes with your mood, asking again is always worth a try"
# Costs are said plainly, never as fear, and a benefit is never an outcome for a child.
# Music is one licensed track (Pixabay, leberch) from a different passage each time.
import json
GOLD, ESPRESSO, CREAM = '#EDC35F', '#2E2818', '#F9F8F6'  # shared/tokens.css
SLATE = 'Example family. Real app screens.'
slate = dict(kind='eyebrow', text=SLATE, y=1440, t0=0, instant=True, align='left', size=26)
veil = dict(kind='veil', h=300, t0=0)
cap = lambda text, t0=0.4, **k: dict(kind='caption', text=text, y=1385, t0=t0, **k)
line = lambda x, y, w, t0: dict(cls='underline', x=x, y=y, w=w, h=3, t0=t0, t1=99)
big = lambda text, y, **k: dict(kind='band', text=text, y=y, t0=0, align='left', instant=True, **k)
def card(id, dur, bg, eyebrow, claim, dark=False, cite='', y=400):
    return dict(id=id, dur=dur, bg=bg, dark=dark, fadeIn=0.12, overlays=[dict(kind='science', y=y, t0=0.05, eyebrow=eyebrow, claim=claim, cite=cite)], sfx=[dict(name='sfx-land', at=0.05, vol=0.22)])
def say(src, dur, fy, lines, text):
    return dict(id='say', dur=dur, src=src, srcH=1000, fadeIn=0.12, cam=[dict(t=0, S=2.75, fx=195, fy=fy, py=760)], inScreen=lines,
                overlays=[veil, cap(text, 0.9)], sfx=[dict(name='sfx-whoosh', at=0, vol=0.16)])
def gain(claim, bg, dark=False, hold=3.4):  # what you get, then the stage check on the same frame
    s = card('gain', hold + 3.0, bg, 'What you get', claim, dark)
    s['overlays'].append(dict(kind='caption', text='What stage is your child? *guidedchildhood.com*', y=1240, t0=hold, pace=0.05, bare=True)); return s
FILMS = {
  'yt-group-chat-v2': dict(start=60, shots=[
    dict(id='hook', dur=5.2, bg=CREAM, src='stills/groupchat-not-this.png', srcH=1000, cropTop=171, clipH=450, fadeIn=0, cam=[dict(t=0, S=2.76, fx=195, fy=138, py=1000)],
         overlays=[big('Taken out of the Year 6 group chat?', 300, size=104), slate]),
    card('cost', 5.0, ESPRESSO, 'What he hears', "That it's his fault. And next time, he may not tell you.", dark=True),
    say('stills/deck-9611-say.png', 6.2, 420, [line(59, 454, 253, 1.0), line(59, 478, 247, 1.5)], 'Tell him it was meant to hurt, and it *did*.'),
    dict(id='record', dur=4.2, src='stills/deck-9611-tonight.png', srcH=1000, fadeIn=0.12, cam=[dict(t=0, S=2.75, fx=195, fy=338, py=760)], overlays=[veil, cap('Then screenshot it, with the *date*.')]),
    gain("He's heard you're on his side. School gets dates.", GOLD)]),
  'yt-bedroom-phone-v2': dict(start=105, shots=[
    dict(id='hook', dur=4.4, bg=ESPRESSO, dark=True, fadeIn=0, overlays=[big('"You don\'t trust me."', 330, size=168),
         dict(kind='band', text="She's 14. She wants her phone in her room at night.", y=930, t0=0.5, align='left', size=72), slate], sfx=[dict(name='sfx-tap', at=0.5, vol=0.15)]),
    card('cost', 7.0, GOLD, 'What it costs', 'A phone at bedtime is linked to about double the odds of too little sleep.', cite='Carter and others, 2016. 20 studies, 125,198 children.'),
    say('stills/deck-417-say.png', 6.0, 420, [line(59, 593, 235, 1.0), line(59, 618, 48, 1.4)], 'So say it. The reason is *sleep*.'),
    dict(id='tonight', dur=4.4, src='stills/bedroom-tonight.png', ground='white', fadeIn=0.12, cam=[dict(t=0, S=2.8, fx=195, fy=300, py=800)], overlays=[veil, cap('Your phone goes there *too*.')]),
    gain('No phone by the bed at 1am. Hers or yours.', CREAM)]),
  'yt-robux-v2': dict(start=150, shots=[
    dict(id='hook', dur=3.4, bg=GOLD, fadeIn=0, overlays=[big('Robux. Every. Single. Day.', 330, size=190), dict(kind='band', text='And some days you give in.', y=1110, t0=0.6, align='left', size=72), slate], sfx=[dict(name='sfx-tap', at=0.6, vol=0.15)]),
    card('cost', 5.6, CREAM, 'What that teaches', 'If the answer changes with your mood, asking again is always worth a try.'),
    dict(id='deal', dur=5.6, src='stills/robux-reply-full.png', srcH=1500, cropTop=465, clipH=725, bg='#FFFFFF', fadeIn=0.12, cam=[dict(t=0, S=2.75, fx=200, fy=130, py=760)], overlays=[cap('One amount. One *day*.', bare=True)]),
    say('stills/deck-9651-say.png', 6.2, 690, [line(59, 738, 268, 1.0), line(59, 762, 90, 1.4)], "When it's gone, it's *gone*."),
    gain('She asks. You both already know the answer.', ESPRESSO, dark=True)]),
}
for name, f in FILMS.items():
    T = sum(s['dur'] for s in f['shots']); L = T - 3.0
    for s in f['shots']:
        for u in s.get('inScreen', []): u['t1'] = min(u['t1'], s['dur'])
    cut = dict(name=name, look='flat', music=dict(file='music-leberch.mp3', mediaStart=f['start'], lane=[[0, 0.18], [L, 0.18], [L + 0.5, 0.26], [T - 1.2, 0.26], [T, 0]]), shots=f['shots'])
    json.dump(cut, open(f'cuts/{name}.json', 'w'), indent=1); print(name, round(T, 1), 'seconds')
