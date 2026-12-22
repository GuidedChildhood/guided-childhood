#!/usr/bin/env python3
# The real footage films (22 December 2026). Justin: "this can not look AI, so
# make human". Nothing here is generated: filmed clips of hands and rooms
# (Mixkit Stock Video Free License, no faces) and the live script card,
# recorded by tools/record2.mjs. One line on screen at a time, hard cuts, no
# pills and no word by word reveals.
#   python3 cuts/make-real.py   writes cuts/real-*.json
# The clips are not in this public repo (their terms bar passing them on raw).
# The pack README lists each one and how to cut it into assets/rec/film-real-*.
import json
CSS = ''.join([
 '.film{white-space:pre-line;text-wrap:balance;isolation:isolate}.film.ink{color:#1A1A2E;text-shadow:none;font-size:78px}',
 '.film.shade::before{content:"";position:absolute;z-index:-1;left:-80px;width:1080px;top:-220px;bottom:-300px;background:linear-gradient(rgba(20,18,14,0),rgba(20,18,14,.62) 30%,rgba(20,18,14,.62) 65%,rgba(20,18,14,0))}',
 '.film{font-weight:800;font-size:104px;line-height:1.06;letter-spacing:-.025em;color:#fff;text-shadow:0 2px 24px rgba(0,0,0,.45),0 1px 3px rgba(0,0,0,.35)}',
 '.filmcite{font-weight:700;font-size:40px;line-height:1.3;color:#fff;text-shadow:0 1px 14px rgba(0,0,0,.7)}',
 '.filmurl{font-weight:800;font-size:44px;color:#fff;text-shadow:0 1px 14px rgba(0,0,0,.6)}'])
FIT = 1080 / 390
FULL = [{'t': 0, 'S': 1080 / 390, 'fx': 195, 'fy': 1920 / (1080 / 390) / 2}]
def say(text, y, **k): return {'kind': k.pop('kind', 'film'), 'text': text, 'x': 80, 'w': 920, 'y': y, 'align': 'left', 'instant': True, **k}
def clip(i, src, dur, ov, ms=0): return {'id': i, 'src': f'rec/film-real-{src}.mp4', 'srcH': 1920 / (1080 / 390), 'dur': dur, 'mediaStart': ms, 'cam': FULL, 'fadeIn': 0, 'fadeOut': 0.001, 'overlays': ov}
def deck(src, dur, cam, hl): return {'id': 'deck', 'src': f'rec/film-{src}-tall.mp4', 'srcH': 1300, 'clipH': 1300, 'dur': dur, 'mediaStart': 1, 'cam': cam, 'fadeIn': 0, 'fadeOut': 0.001, 'overlays': [], 'inScreen': hl}
def hl(at, x, y, w): return {'cls': 'hl', 'x': x, 'y': y, 'w': w, 'h': 25, 't0': at}
def end(y, code, look=''): return [say('What stage is your child?', y, kind='film' + look), say('Three questions, no sign up.', y + 250, kind='filmurl'), say(f'guidedchildhood.com/v/{code}', y + 320, kind='filmurl')]
WORDS = 'Guided Childhood gives you the words.'
films = {
 'real-where-it-sleeps': [
  clip('hook', 'lamp1', 3.4, [say('They’re getting a phone for Christmas.', 790, kind='film shade')]),
  clip('ask', 'lamp2', 2.3, [say('Where does it sleep?', 790, kind='film shade')]),
  clip('cost', 'lamp2', 4.6, [say('A phone in the bedroom is linked to less sleep.', 790, kind='film shade'), say('Carter, 2016. 125,198 children.', 1150, kind='filmcite')], 2.3),
  clip('words', 'lamp2', 2.4, [say(WORDS, 790, kind='film shade')], 6.9),
  deck('d02', 8.0, [{'t': 0, 'S': FIT, 'fx': 195, 'fy': 640}, {'t': 1.2, 'S': FIT, 'fx': 195, 'fy': 790, 'dur': 0.7}],
       [hl(2.2, 58, 740, 270), hl(2.5, 58, 765, 178), hl(5.0, 58, 1010, 262), hl(5.3, 58, 1035, 60)]),
  clip('end', 'lamp2', 3.4, end(790, 'where-it-sleeps', ' shade'), 7.7)],
 'real-left-out': [
  clip('hook', 'window', 3.4, [say('Everyone is on Snapchat.\nThey are not.', 300, kind='film ink')], 3.6),
  clip('yes', 'text', 2.9, [say('Say yes?\nThe app is\n13 and up.', 330, kind='film shade')]),
  clip('no', 'text', 3.1, [say('Say no?\nThe plans happen\nwithout them.', 330, kind='film shade')], 2.9),
  clip('words', 'park', 2.4, [say(WORDS, 420)], 3.6),
  deck('d04', 8.8, [{'t': 0, 'S': FIT, 'fx': 195, 'fy': 690}],
       [hl(0.8, 58, 486, 238), hl(3.2, 58, 855, 268), hl(3.5, 58, 880, 268), hl(3.8, 58, 905, 64), hl(6.6, 58, 970, 186)]),
  clip('end', 'park', 3.4, end(420, 'left-out'), 3.1)]}
for name, shots in films.items():
    json.dump({'name': name, 'css': CSS, 'music': {'file': 'music-leberch.mp3', 'vol': 0.5, 'fadeIn': 0.3, 'fadeOutTail': 1.6}, 'shots': shots}, open(f'cuts/{name}.json', 'w'), indent=1)
    print(name, sum(s['dur'] for s in shots))
