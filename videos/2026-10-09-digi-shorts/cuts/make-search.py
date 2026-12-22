# The search films (22 December 2026). Justin: "produce more videos to match best Google visits on web pages
# and come up with best ground breaking solutions to the list of common online issues including AI".
# One film per page topic Google shows most (Search Console, all days held): TikTok, Pinterest, Spotify,
# Roblox, Fortnite. Two for AI. Each gives one answer most advice leaves out, and each runs differently.
#   python3 cuts/make-search.py     writes cuts/yt-<film>.json
# Facts read at the company's own page on 22 December 2026 (content/packs/2026-12-22-search-films/films.md).
# Same rules as make-answer.py: flat colour, real screens, no AI character or voice, a cost said plainly,
# a benefit that is what the parent has done and never an outcome for the child.
import json
GOLD, ESPRESSO, CREAM = '#EDC35F', '#2E2818', '#F9F8F6'  # shared/tokens.css
def slate(t): return dict(kind='eyebrow', text=t, y=1440, t0=0, instant=True, align='left', size=26)
CHECKED, EXAMPLE = 'Settings checked December 2026', 'An example family. Real app screens.'
veil = dict(kind='veil', h=300, t0=0)
cap = lambda text, t0=0.5, **k: dict(kind='caption', text=text, y=1385, t0=t0, **k)
line = lambda x, y, w, t0: dict(cls='underline', x=x, y=y, w=w, h=3, t0=t0, t1=99)
big = lambda text, y, size, **k: dict(kind='band', text=text, y=y, t0=0, align='left', instant=True, size=size, **k)
sub = lambda text, y, t0=0.7: dict(kind='band', text=text, y=y, t0=t0, align='left', size=80)
def card(id, dur, bg, eyebrow, claim, dark=False, cite=''):
    return dict(id=id, dur=dur, bg=bg, dark=dark, fadeIn=0.12, overlays=[dict(kind='science', y=400, t0=0.05, eyebrow=eyebrow, claim=claim, cite=cite)], sfx=[dict(name='sfx-land', at=0.05, vol=0.22)])
def rows(id, dur, bg, title, rs, dark=False, extra=(), fade=0.12):
    return dict(id=id, dur=dur, bg=bg, dark=dark, fadeIn=fade, overlays=[dict(kind='rows', title=title, y=330, t0=0, rows=rs), *extra])
def screen(id, dur, src, fy, lines, text, h=1000, py=760, S=2.75):
    return dict(id=id, dur=dur, src=f'stills/{src}.png', srcH=h, fadeIn=0.12, cam=[dict(t=0, S=S, fx=195, fy=fy, py=py)], inScreen=lines, overlays=[veil, cap(text, 0.9)], sfx=[dict(name='sfx-whoosh', at=0, vol=0.16)])
def gain(claim, bg, dark=False, hold=3.4):
    s = card('gain', hold + 3.0, bg, 'What you get', claim, dark)
    s['overlays'].append(dict(kind='caption', text='What stage is your child? *guidedchildhood.com*', y=1240, t0=hold, pace=0.05, bare=True)); return s
def hook(dur, bg, text, y2, more, note, size=168, dark=False, sfx='sfx-tap'):
    return dict(id='hook', dur=dur, bg=bg, dark=dark, fadeIn=0, overlays=[big(text, 330, size), sub(more, y2), slate(note)], sfx=[dict(name=sfx, at=0.7 if sfx == 'sfx-tap' else 0.05, vol=0.18)])
FILMS = {
  'yt-roblox-chat': dict(start=20, shots=[
    hook(4.4, ESPRESSO, 'You turned Roblox chat off.', 960, "There's one that switch can't reach.", CHECKED, dark=True),
    rows('three', 7.8, CREAM, 'Roblox has three.', [dict(t='Experience chat', at=0.5, m='OFF', c='green'), dict(t='Direct chat', at=1.6, m='OFF', c='green'), dict(t="Chat a game's maker added", at=2.9, m='NOT COVERED', c='red', mAt=3.9)]),
    card('cost', 4.6, GOLD, 'What that costs you', "You think it's off. She thinks you know."),
    screen('say', 7.0, 'deck-204-say', 600, [line(60, 480, 230, 1.0), line(282, 774, 45, 3.6), line(60, 799, 96, 3.8)], 'So ask *who*.'),
    screen('tonight', 4.6, 'deck-204-tonight', 345, [], 'Her game. You, *playing*.'),
    gain("You've seen who's in there. And she showed you.", CREAM)]),
  'yt-fortnite-ten': dict(start=40, shots=[
    hook(4.4, GOLD, "He's 10. It's only Fortnite.", 1010, "But Fortnite isn't one game.", CHECKED, size=176),
    rows('ages', 7.4, CREAM, 'One app. Three ages.', [dict(t='LEGO Fortnite Odyssey', at=0.5, m='PEGI 7'), dict(t='Battle Royale', at=1.7, m='PEGI 12'), dict(t='Games other players made', at=2.9, m='UP TO 16', c='red')]),
    rows('lock', 5.0, CREAM, 'Set it to 12.', [dict(t='LEGO Fortnite Odyssey', m='OPEN', c='green', mAt=0.5), dict(t='Battle Royale', m='OPEN', c='green', mAt=0.9), dict(t='Anything rated 16', m='LOCKED', mAt=1.6)]),
    screen('steps', 5.2, 'steps-fortnite', 680, [line(62, 635, 292, 1.0), line(62, 666, 180, 1.4)], "It's in parental *controls*.", h=1400),
    card('cost', 5.0, ESPRESSO, 'What undoes it', "A made up birthday. Then Fortnite thinks he's older.", dark=True),
    gain('He can still ask. You look first, and your PIN opens just that one.', GOLD, hold=5.8)]),
  'yt-tiktok-feed': dict(start=80, shots=[
    hook(4.6, CREAM, 'One sad video. Watched twice.', 1110, 'Now TikTok thinks she wants more.', EXAMPLE, size=176),
    card('cost', 4.8, ESPRESSO, 'What she may think', 'That the feed knows something about her.', dark=True),
    screen('say', 5.6, 'deck-9604-say', 720, [line(123, 819, 148, 1.0), line(60, 844, 145, 1.4)], 'TikTok got you *wrong*.', py=800),
    rows('do', 9.0, GOLD, 'Do this together.', [dict(n='1', t='A sad one comes up? Not interested.', at=0.4), dict(n='2', t='Search two things she loves.', at=2.6), dict(n='3', t='Look again next week. Feeds can drift back.', at=4.6)]),
    gain("She knows how to steer it. And you've seen it.", CREAM)]),
  'yt-pinterest-age': dict(start=125, shots=[
    hook(4.0, GOLD, 'Pinterest is 13 and over.', 960, "There's a second rule.", CHECKED, size=176),
    card('rule', 5.6, CREAM, 'In its own terms', 'Until 18, she needs your permission.', cite='Pinterest terms, November 2026.'),
    card('cost', 6.4, ESPRESSO, 'Why it matters', 'It shows her more of whatever she looks at. On a bad week too.', dark=True),
    rows('code', 7.0, CREAM, 'Four digits. You choose them.', [dict(t='Who can message her', at=0.5, m='LOCKED'), dict(t='Who can comment', at=1.6, m='LOCKED'), dict(t='Going public', at=2.7, m='LOCKED')]),
    screen('steps', 5.0, 'steps-pinterest', 470, [line(62, 425, 260, 1.0), line(62, 456, 155, 1.4)], 'Set it on *her* account.', h=1400),
    gain('The private settings stay on. You do it once.', GOLD)]),
  'yt-spotify-nine': dict(start=165, shots=[
    hook(4.6, CREAM, "She's 9. She's on your Spotify.", 1110, 'So she gets your settings.', CHECKED, size=176),
    card('cost', 4.6, GOLD, 'On your account', "Explicit songs play unless you've switched them off."),
    rows('hers', 7.8, ESPRESSO, 'Give her a managed account.', [dict(t='Explicit filter', at=0.6, m='ON', c='green'), dict(t='Messages', at=1.6, m='NONE', c='green'), dict(t='Video', at=2.6, m='OFF', c='green'), dict(t='Price', at=3.8, m='FREE', c='gold')], dark=True),
    screen('steps', 5.2, 'steps-spotify', 300, [line(62, 300, 280, 1.0), line(62, 331, 290, 1.5)], 'In settings, on *your* phone.', h=1400),
    gain('Her own music. And your Wrapped is yours again.', CREAM)]),
  'yt-ai-homework-v2': dict(start=5, shots=[
    rows('hook', 5.6, GOLD, 'Homework by ChatGPT? Change one question.', [dict(t="What's the answer?", m='NOT THIS', c='red', mAt=1.0), dict(t='How would I work this out?', m='ASK THIS', c='green', mAt=2.2)], extra=[slate(EXAMPLE)], fade=0),
    card('cost', 8.0, ESPRESSO, 'What the answers cost', 'Given the answers, pupils did worse once the AI was gone.', dark=True, cite='Bastani and others, 2025. One trial. Later studies are mixed.'),
    screen('say', 5.8, 'deck-9652-say', 640, [line(236, 638, 91, 1.0), line(60, 662, 197, 1.3)], 'It explains. It *quizzes*.', py=800),
    card('test', 4.8, GOLD, 'Then the real test', 'Shut the laptop. Can she still do it?'),
    gain('You find out what she knows. Not what it knows.', CREAM)]),
  'yt-ai-voice': dict(start=None, shots=[
    hook(5.0, ESPRESSO, '"Mum? I need money. Now."', 1080, "It's her voice. It isn't her.", 'An example. Real app screen.', dark=True, sfx='sfx-notify'),
    card('how', 6.6, GOLD, 'How it works', 'Three seconds of sound can be enough to copy a voice.', cite='Starling Bank, 2024.'),
    screen('say', 6.0, 'deck-908-say', 530, [line(177, 589, 141, 1.0)], 'Agree a family *password*.'),
    rows('do', 7.8, CREAM, 'Pick it tonight.', [dict(n='1', t='Not a pet. Not a birthday.', at=0.5), dict(n='2', t='Say it. Never text it.', at=2.2), dict(n='3', t='Practise it once, for real.', at=4.0)]),
    gain('A frightening call. And one question to ask.', ESPRESSO, dark=True)]),
}
for name, f in FILMS.items():
    T = sum(s['dur'] for s in f['shots']); L = T - 3.0
    for s in f['shots']:
        for u in s.get('inScreen', []): u['t1'] = min(u['t1'], s['dur'])
    cut = dict(name=name, look='flat', shots=f['shots'])
    if f['start'] is not None: cut['music'] = dict(file='music-leberch.mp3', mediaStart=f['start'], lane=[[0, 0.18], [L, 0.18], [L + 0.5, 0.26], [T - 1.2, 0.26], [T, 0]])
    json.dump(cut, open(f'cuts/{name}.json', 'w'), indent=1); print(name, round(T, 1), 'seconds')
