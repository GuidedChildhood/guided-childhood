# A research short: a Planet Friend opens, the research card, DiGi, then the
# real app steps from an existing film cut, then the stage check
# (19 December 2026, plans/2026-12-19-planet-friends-research-shorts-plan.md).
#   python3 cuts/make-friend.py            writes cuts/yt-roblox-strangers.json
# The friend clip is a Muse Video 2.0 take checked against the character guide.
# It fills the frame: 720 by 1280 laid 390 wide on the screen layer and framed
# at 1080 / 390, so nothing of the engine changes. Its sound is laid on after
# the render by tools/mix-friend.py, because the engine plays video muted.
import copy, json
FILMS = {
    'yt-roblox-strangers': dict(
        base='three-a', clip='friends/bloop-take1.mp4', credit='Bloop, from our lessons. Animated with AI.',
        band='A stranger messaged her.', pill="A stranger messaged Ava on Roblox. She's 9.",
        # the friend's words, word for word, split where the take pauses (seconds into the clip)
        said=[(0.0, 2.3, "I'm *Bloop*."),
              (2.3, 4.0, 'I help with gaming, routines and keeping personal things *private*.'),
              (6.3, 3.7, 'In my lessons, children practise deciding what *not* to share.')],
        url='guidedchildhood.com/v/yt-roblox-strangers'),
}
S, FH = 1080 / 390, 390 * 1280 / 720  # the scale that fills the frame, and the clip's height on the screen layer
for name, f in FILMS.items():
    B = json.load(open(f"cuts/{f['base']}.json")); by = {s['id']: s for s in B['shots']}
    shots = [dict(id='hook', dur=3.2, overlays=[
        dict(kind='band', text=f['band'], y=300, t0=0),
        dict(kind='pill', text=f['pill'], y=560, t0=0.4, typed=0.14),
        dict(kind='eyebrow', text='An example family. Real app screens, example replies.', y=1300, t0=1.9)],
        sfx=[dict(name='sfx-tap', at=0.3, vol=0.15)])]
    for i, (m, d, text) in enumerate(f['said']):
        shots.append(dict(id=f'friend{i + 1}', dur=d, src=f['clip'], mediaStart=m, srcH=round(FH), clipH=round(FH), fadeIn=0.2 if i == 0 else 0,
                          cam=[dict(t=0, S=S, fx=195, fy=FH / 2, px=540, py=960)],
                          overlays=[dict(kind='label', text=f['credit'], y=250, t0=0, instant=i > 0),
                                    dict(kind='caption', text=text, y=1395, t0=1.3 if i == 0 else 0.1, bare=True)]))
    sci = copy.deepcopy(by['science']); sci['dur'] = 6.0; shots.append(sci)
    shots.append(dict(id='digi', dur=4.9, fadeIn=0.3, overlays=[
        dict(kind='band', text='Then DiGi gives you the plan.', y=330, t0=0.2),
        dict(kind='digi', x=390, y=560, size=300, t0=0),
        dict(kind='caption', text='Built on reviewed *research*.', y=1395, t0=1.0)],
        sfx=[dict(name='sfx-land', at=0.2, vol=0.3)]))
    for k in ('reply1', 'reply2', 'deck', 'followup', 'great', 'held'):
        sh = copy.deepcopy(by[k])
        if k == 'deck': sh['dur'] = 5.6
        if k == 'held': sh['dur'] = 3.0
        shots.append(sh)
    end = copy.deepcopy(by['end']); end['dur'] = 6.4
    next(o for o in end['overlays'] if o['kind'] == 'end')['url'] = f['url']; shots.append(end)
    st, t = {}, 0
    for s in shots: st[s['id']] = t; t += s['dur']
    lane = [[0, 0], [0.8, 0.2], [st['friend1'], 0.2], [st['friend1'] + 0.6, 0.05], [st['science'] - 0.3, 0.05], [st['science'] + 0.3, 0.16],
            [st['end'], 0.16], [st['end'] + 0.5, 0.24], [t - 2.2, 0.24], [t, 0]]
    cut = dict(name=name, music=dict(file=B['music']['file'], mediaStart=B['music'].get('mediaStart', 0), lane=lane), rail=B['rail'], shots=shots)
    json.dump(cut, open(f'cuts/{name}.json', 'w'), indent=1); print(name, round(t, 1), 'seconds', {k: round(v, 1) for k, v in st.items()})
