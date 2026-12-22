# The answer first Shorts (22 December 2026): Justin asked whether the YouTube
# films were original, human and hooked. All eleven opened the same way, an
# empty frame, then a friend introducing itself, and the answer came at 24
# seconds. Our viewers leave at 1 to 5. So these three open on a full first
# frame, reach the words to say by 5 seconds, use only the real app (no AI
# character, no AI voice), and each is built in a different order.
#   python3 cuts/make-answer.py     writes cuts/yt-<film>-v2.json
# Music is one licensed track (Pixabay, leberch) from a different passage each time.
import json
SLATE = 'An example family. Real app screens, example replies.'
cap = lambda text, t0=0.4, **k: dict(kind='caption', text=text, y=1395, t0=t0, **k)
def last(src, text, hold, veil=True, **k):  # tonight's step, then the stage check over the same frame, no cut between
    return dict(id='tonight', dur=hold + 3.4, src=src, ground='white', fadeIn=0.15, overlays=([dict(kind='veil', h=300, t0=0)] if veil else []) + [cap(text, t1=hold),
        dict(kind='caption', text='What stage is your child? *guidedchildhood.com*', y=1365, t0=hold, pace=0.05)], sfx=[dict(name='sfx-land', at=hold, vol=0.25)], **k)
line = lambda x, y, w, t0: dict(cls='underline', x=x, y=y, w=w, h=3, t0=t0, t1=99)
deck = lambda src, dur, fy, lines, text, S=3.0, py=760: dict(id='say', dur=dur, src=src, srcH=1000, mediaStart=2.0, fadeIn=0.15,
    cam=[dict(t=0, S=S, fx=195, fy=fy, py=py)], inScreen=lines, overlays=[dict(kind='veil', h=300, t0=0), cap(text, 1.2)], sfx=[dict(name='sfx-whoosh', at=0, vol=0.16)])
FILMS = {
  # opens on the line most of us would say, crossed out by the app itself
  'yt-group-chat-v2': dict(start=60, shots=[
    dict(id='hook', dur=5.8, src='stills/groupchat-not-this.png', srcH=1000, cropTop=246, clipH=537, fadeIn=0, cam=[dict(t=0, S=2.9, fx=195, fy=146, py=900)],
         overlays=[dict(kind='band', text='Taken out of the Year 6 group chat?', y=300, t0=0, instant=True), dict(kind='eyebrow', text=SLATE, y=1440, t0=0, instant=True)]),
    deck('rec/three-b-deck.mp4', 6.8, 560, [line(47, 454, 262, 1.4), line(47, 485, 258, 1.9)], 'Tell him it was meant to hurt, and it *did*.'),
    dict(id='record', dur=4.2, src='rec/three-b-chat.mp4', mediaStart=12.6, ground='white', fadeIn=0.15, cam=[dict(t=0, S=2.8, fx=195, fy=175, py=760)], overlays=[dict(kind='veil', h=300, t0=0), cap('Then screenshot it, with the *date*.')]),
    last('stills/groupchat-tonight.png', 'And mute it for *tonight*.', 4.4, veil=True, cam=[dict(t=0, S=2.8, fx=195, fy=225, py=800)])]),
  # opens on what she said to you
  'yt-bedroom-phone-v2': dict(start=105, shots=[
    dict(id='hook', dur=4.8, fadeIn=0, overlays=[dict(kind='band', text='"You don\'t trust me."', y=430, t0=0, instant=True),
         dict(kind='pill', text="She's 14 and wants her phone in her room at night.", y=690, t0=0, typed=0.12, typedFrom=2, instant=True), dict(kind='eyebrow', text=SLATE, y=1440, t0=0, instant=True)], sfx=[dict(name='sfx-tap', at=0.2, vol=0.15)]),
    deck('rec/three-c-deck.mp4', 6.8, 560, [line(47, 547, 252, 1.4)], 'The reason is *sleep*.'),
    dict(id='trial', dur=4.2, src='rec/three-c-chat.mp4', mediaStart=12.6, ground='white', fadeIn=0.15, cam=[dict(t=0, S=2.8, fx=195, fy=225, py=760)], overlays=[dict(kind='veil', h=300, t0=0), cap('Try it for two *weeks*.')]),
    last('stills/bedroom-tonight.png', 'Your phone sleeps there *too*.', 4.6, veil=True, cam=[dict(t=0, S=2.8, fx=195, fy=300, py=800)])]),
  # opens on the parent's own words, then goes to the deal, then the words
  'yt-robux-v2': dict(start=150, shots=[
    dict(id='hook', dur=3.8, fadeIn=0, overlays=[dict(kind='band', text='Robux. Every single day.', y=430, t0=0, instant=True),
         dict(kind='pill', text="I don't want to be the one who always says no.", y=640, t0=0, typed=0.12, typedFrom=4, instant=True), dict(kind='eyebrow', text=SLATE, y=1440, t0=0, instant=True)], sfx=[dict(name='sfx-tap', at=0.2, vol=0.15)]),
    dict(id='deal', dur=6.6, src='stills/robux-reply-full.png', srcH=1500, cropTop=465, clipH=725, ground='white', fadeIn=0.15, cam=[dict(t=0, S=2.75, fx=200, fy=130, py=760)], overlays=[cap('One amount. One *day*.')]),
    deck('rec/script-deck-9651.mp4', 6.8, 600, [line(158, 631, 180, 1.4), line(47, 662, 194, 1.8)], "When it's gone, it's *gone*."),
    last('stills/robux-reply-full.png', 'Ask what she would buy *first*.', 4.6, veil=False, srcH=1500, cropTop=955, clipH=1118, cam=[dict(t=0, S=2.75, fx=200, fy=78, py=800)])]),
}
for name, f in FILMS.items():
    T = sum(s['dur'] for s in f['shots']); L = T - 3.4
    for s in f['shots']:
        for u in s.get('inScreen', []): u['t1'] = min(u['t1'], s['dur'])
    cut = dict(name=name, music=dict(file='music-leberch.mp3', mediaStart=f['start'], lane=[[0, 0.18], [L, 0.18], [L + 0.5, 0.26], [T - 1.2, 0.26], [T, 0]]), shots=f['shots'])
    json.dump(cut, open(f'cuts/{name}.json', 'w'), indent=1); print(name, round(T, 1), 'seconds')
