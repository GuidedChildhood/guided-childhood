# A research short: a Planet Friend opens, the research card, DiGi, then the
# real app steps from an existing film cut, then the stage check
# (19 December 2026, plans/2026-12-19-planet-friends-research-shorts-plan.md).
#   python3 cuts/make-friend.py            writes cuts/yt-<film>.json, one per film below
# The friend clip is a Muse Video 2.0 take checked against the character guide.
# It fills the frame: 720 by 1280 laid 390 wide on the screen layer and framed
# at 1080 / 390, so nothing of the engine changes. Its sound is laid on after
# the render by tools/mix-friend.py, because the engine plays video muted.
#
# Each film names the cut its app shots come from (base), the shots it keeps
# (app, with a new length where one is given), the research card, and the
# shared voice lines with the shot each one sits on (voice). The friend's
# words are word for word what the take says, split where the take pauses.
import copy, json
BLOOP = "I help with gaming, routines and keeping personal things *private*."
GUIDING = dict(eyebrow='The research', claim='Rules alone cut the good too. Guiding keeps it.', cite='Livingstone, 2017. 6,400 parents, children 6 to 14.')
ABC = dict(app=[('reply1', None), ('reply2', None), ('deck', 5.6), ('followup', None), ('great', None), ('held', 3.0)],
           voice=[('brain', 'digi', 0.4), ('steps', 'reply1', 0.3), ('words', 'deck', 1.0), ('later', 'followup', 0.2), ('sorted', 'great', 0.5), ('end', 'end', -0.4)])
FILMS = {
    'yt-roblox-strangers': dict(ABC, base='three-a', clip='bloop-take1', friend='Bloop', hook=dict(dur=3.2, band='A stranger messaged her.', pill="A stranger messaged Ava on Roblox. She's 9."),
        said=[(0.0, 2.3, "I'm *Bloop*."), (2.3, 4.0, BLOOP), (6.3, 3.7, 'In my lessons, children practise deciding what *not* to share.')], first=1.3),
    'yt-group-chat': dict(ABC, base='three-b', clip='orbit-take1', friend='Orbit', hook=dict(dur=4.4),
        said=[(0.0, 2.2, "I'm *Orbit*."), (2.2, 2.4, 'I like a question that needs *checking*.'),
              (4.6, 2.9, 'In my lessons, children practise naming what is *happening*,'), (7.5, 2.3, 'and saying the thing that *ends* it.')], first=0.6),
    'yt-bedroom-phone': dict(ABC, base='three-c', clip='nova-take1', friend='Nova', hook=dict(dur=4.4),
        said=[(0.0, 1.3, "I'm *Nova*."), (1.3, 4.0, 'I help you recognise pressure and think through difficult *choices* online.'),
              (5.3, 4.6, 'In my lessons, young people practise naming the *technique* being used on them.')], first=0.0),
    # 21 December 2026: the date is a plan until Parliament approves it (shared/social-media-law.ts), so the
    # base film's hook is reworded here and the card says planned; each gains 0.8s for its extra words.
    'yt-social-media-16': dict(base='ban-muse', fade=True, music='three-a', clip='bloop-age', friend='Bloop',
        hook=dict(dur=4.4, swap={'Social media waits until 16 now. What do I teach her first?': 'Social media waits until 16 from May 2027. What do I teach her first?',
                                 'UK rules from 26 May 2027': 'Planned UK rules from 26 May 2027'},
                  ys={'UK rules from 26 May 2027': 1200, 'An example family. Real app screens, example replies.': 1360}, typedFrom=8),
        said=[(0.0, 2.3, "I'm *Bloop*."), (2.3, 3.5, BLOOP), (5.8, 4.0, 'In my lessons, children practise saying what the number on an app is *protecting*.')], first=1.3,
        science=dict(eyebrow='The plan', claim='The government plans to raise the social media age to 16.', cite='Draft UK rules, 8 December 2026. Parliament still to approve.'), science_dur=6.6,
        app=[('answer', None), ('advice', None), ('tonight', None), ('checkin', None), ('lesson', None)],
        voice=[('brain', 'digi', 0.4), ('end', 'end', -0.4)]),
    'yt-switch-off': dict(base='short-switch-off', fade=True, clip='bloop-routine', friend='Bloop', hook=dict(dur=4.4),
        said=[(0.0, 2.4, "I'm *Bloop*."), (2.4, 4.0, BLOOP), (6.4, 3.6, 'In my lessons, children set one screen routine of their *own*.')], first=1.1,
        science=GUIDING,
        app=[('chat-reply', None), ('deck-say', None), ('timer-count', None), ('timer-pop', None), ('followup2', None), ('great', None), ('great-hold', 2.6)],
        voice=[('brain', 'digi', 0.4), ('steps', 'chat-reply', 0.3), ('words', 'deck-say', 1.0), ('later', 'followup2', 0.2), ('sorted', 'great', 0.5), ('end', 'end', -0.4)]),
    'yt-robux': dict(base='short-robux', fade=True, clip='bloop-spend', friend='Bloop', hook=dict(dur=4.4),
        said=[(0.0, 2.2, "I'm *Bloop*."), (2.2, 3.5, BLOOP), (5.7, 4.1, 'In my lessons, children practise spotting when a game is trying to get them to *spend*.')], first=1.2,
        science=GUIDING,
        app=[('chat-plan', None), ('chat-tonight', 4.5), ('deck-say', None), ('followup2', None), ('great', None), ('great-hold', 3.0)],
        voice=[('brain', 'digi', 0.4), ('steps', 'chat-plan', 0.3), ('words', 'deck-say', 1.0), ('later', 'followup2', 0.2), ('sorted', 'great', 0.5), ('end', 'end', -0.4)]),
}
S, FH = 1080 / 390, 390 * 1280 / 720  # the scale that fills the frame, and the clip's height on the screen layer
for name, f in FILMS.items():
    B = json.load(open(f"cuts/{f['base']}.json")); by = {s['id']: s for s in B['shots']}
    M = json.load(open(f"cuts/{f['music']}.json"))['music'] if f.get('music') else B['music']
    h = f['hook']
    if 'pill' in h:
        hook = dict(id='hook', dur=h['dur'], overlays=[
            dict(kind='band', text=h['band'], y=300, t0=0), dict(kind='pill', text=h['pill'], y=560, t0=0.4, typed=0.14),
            dict(kind='eyebrow', text='An example family. Real app screens, example replies.', y=1300, t0=1.9)], sfx=[dict(name='sfx-tap', at=0.3, vol=0.15)])
    else:  # the base film's own hook, the parent's words as already approved, held a little shorter
        hook = copy.deepcopy(by['hook']); hook['dur'] = h['dur']
        for o in hook['overlays']:
            if o['kind'] == 'eyebrow': o['t0'] = min(o['t0'], 1.9)
            if o.get('text') in h.get('ys', {}): o['y'] = h['ys'][o['text']]  # the five line question pushes what sits under it down
            if o.get('kind') == 'pill' and 'typedFrom' in h: o['typedFrom'] = h['typedFrom']  # the first frame is a whole thought
            o['text'] = h.get('swap', {}).get(o.get('text'), o.get('text'))
            if o.get('text') is None: o.pop('text')
    shots = [hook]; credit = f"{f['friend']}, from our lessons. Animated with AI."
    for i, (m, d, text) in enumerate(f['said']):
        shots.append(dict(id=f'friend{i + 1}', dur=d, src=f"friends/{f['clip']}.mp4", mediaStart=m, srcH=round(FH), clipH=round(FH), fadeIn=0.2 if i == 0 else 0,
                          cam=[dict(t=0, S=S, fx=195, fy=FH / 2, px=540, py=960)],
                          overlays=[dict(kind='label', text=credit, y=250, t0=0, instant=i > 0),
                                    dict(kind='caption', text=text, y=1395, t0=f['first'] if i == 0 else 0.1, bare=True)]))
    if 'science' in f: sci = dict(id='science', dur=5.4, fadeIn=0.3, overlays=[dict(kind='science', y=420, t0=0.1, **f['science'])])
    else: sci = copy.deepcopy(by['science'])
    sci['dur'] = f.get('science_dur', 6.0 if name == 'yt-roblox-strangers' else 5.4); shots.append(sci)
    shots.append(dict(id='digi', dur=4.9, fadeIn=0.3, overlays=[
        dict(kind='band', text='Then DiGi gives you the plan.', y=330, t0=0.2),
        dict(kind='digi', x=390, y=560, size=300, t0=0),
        dict(kind='caption', text='Built on reviewed *research*.', y=1395, t0=1.0)],
        sfx=[dict(name='sfx-land', at=0.2, vol=0.3)]))
    for j, (k, d) in enumerate(f['app']):
        sh = copy.deepcopy(by[k])
        if d: sh['dur'] = d
        if j == 0 and f.get('fade') and not sh.get('fadeIn'): sh['fadeIn'] = 0.2  # a soft way in from DiGi's beat
        shots.append(sh)
    end = copy.deepcopy(by['end']); end['dur'] = 6.4
    next(o for o in end['overlays'] if o['kind'] == 'end')['url'] = f'guidedchildhood.com/v/{name}'; shots.append(end)
    st, t = {}, 0
    for s in shots: st[s['id']] = t; t += s['dur']
    lane = [[0, 0], [0.8, 0.2], [st['friend1'], 0.2], [st['friend1'] + 0.6, 0.05], [st['science'] - 0.3, 0.05], [st['science'] + 0.3, 0.16],
            [st['end'], 0.16], [st['end'] + 0.5, 0.24], [t - 2.2, 0.24], [t, 0]]
    cut = dict(name=name, music=dict(file=M['file'], mediaStart=M.get('mediaStart', 0), lane=lane), shots=shots, voice=[list(v) for v in f['voice']])
    if B.get('rail'): cut['rail'] = B['rail']
    json.dump(cut, open(f'cuts/{name}.json', 'w'), indent=1); print(name, round(t, 1), 'seconds', {k: round(v, 1) for k, v in st.items()})
