"""Builds the animated 1.4 pilot (When screens make you sad) from:

  shots/   the Kling 3.0 pro shots (FULL beats)
  pics/    the new start pictures, plus the 1.4 and 1.5 pictures reused
  audio/   every line: DiGi in Isla, Pebble in Kaia (lines.json, voice-ledger.tsv)

  python3 build.py overlays   writes work/overlays.json (every word set on screen)
  node overlays.mjs           draws them as transparent PNGs in the house fonts
  python3 build.py film       renders ../films/1.4-animated-pilot.mp4

The script is ../script.md. Every beat is animated (shot-list.json, jobs.tsv);
only the two pause cards are stills. No music, ever: the only sound is
the two voices. Every word a viewer reads is set in HTML (Nunito, IBM Plex
Mono), never inside a generated picture. Nothing here uploads anything.
"""
import json, runpy, sys, subprocess, pathlib, re, html, math

HERE = pathlib.Path(__file__).parent
W = HERE / 'work'; W.mkdir(exist_ok=True)
T_DIR = W / 't'
OV = W / 'ov'
OUT = HERE.parent / 'films'; OUT.mkdir(exist_ok=True)
SONG = HERE.parents[1] / 'series-song'
OLD = HERE.parents[1] / 'parent-reaction-series/1.4-feeling/build/pics'
TEST = HERE.parents[1] / 'animation-test-2026-11-18/work'
LINES = json.loads((HERE / 'lines.json').read_text())
FPS = 30
SONG_TRIM = 1.2
CREAM = '0xF9F8F6'

def run(a):
    if a[0] == 'ffmpeg':
        a = ['ffmpeg', '-nostdin'] + a[1:]
    subprocess.run(a, check=True, stdin=subprocess.DEVNULL, timeout=900)

def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)],
                                capture_output=True, text=True).stdout)

def pic(name):
    for d in (HERE / 'pics', OLD):
        if (d / f'{name}.png').exists():
            return d / f'{name}.png'
    raise FileNotFoundError(name)

def text_of(i):
    return LINES[i][2].replace('Didgee', 'DiGi')

# ── Lines: tightened, then levelled so DiGi and Pebble sit at one loudness ──
def line(i):
    out = W / f'l{i:02d}.wav'
    if not out.exists():
        run(['ffmpeg', '-v', 'error', '-y', '-i', str(T_DIR / f'{i:02d}.wav'), '-af',
             'loudnorm=I=-18:TP=-2:LRA=11,aresample=48000,aformat=channel_layouts=stereo', str(out)])
    return out

LEN = {}
def ldur(i):
    if i not in LEN:
        LEN[i] = dur(T_DIR / f'{i:02d}.wav')
    return LEN[i]

class Beat:
    """A clock for one beat. say() places a line (or two said together) and
    moves the clock on; wait() leaves a gap. Pictures and words are pinned to
    the times say() returns."""
    def __init__(self, name):
        self.name, self.t, self.audio, self.vis, self.ov, self.caps = name, 0.0, [], [], [], []
    def wait(self, s):
        self.t += s
        return self.t
    def say(self, idx, gap=0.35, cap=True, gain=0.0, captext=None):
        ids = idx if isinstance(idx, list) else [idx]
        t0 = self.t
        d = max(ldur(i) for i in ids)
        for i in ids:
            self.audio.append((t0, i, gain))
        if cap:
            self.caps.append((t0, t0 + d, captext or text_of(ids[0])))
        self.t = t0 + d + gap
        return t0, t0 + d
    def show(self, t0, t1, src):
        self.vis.append((t0, t1, src))
    def word(self, key, t0, t1):
        self.ov.append((key, t0, t1))

# ── Captions: whole sentences, merged while they fit, timed by length ───────
def chunks(text, limit=48):
    parts = [p.strip() for p in re.findall(r'[^.?!:]+[.?!:]?', text) if p.strip()]
    out = []
    for p in parts:
        if out and len(out[-1]) + 1 + len(p) <= limit:
            out[-1] += ' ' + p
        else:
            out.append(p)
    return out

def cap_spans(t0, t1, text):
    cs = chunks(text)
    tot = sum(len(c) for c in cs)
    spans, t = [], t0
    for c in cs:
        d = (t1 - t0) * len(c) / tot
        spans.append((t, t + d, c))
        t += d
    return spans

def cap_key(text):
    return 'cap_' + re.sub(r'[^a-z0-9]+', '_', text.lower()).strip('_')[:60]

# ── The film, beat by beat (script.md) ─────────────────────────────────────
# 14 December 2026: every beat is animated. Each line plays over its own Kling
# shot (shot-list.json), cut on the line, so the picture moves wherever a word
# is said. Only the two pause cards are stills, on purpose: the child is meant
# to look away from the screen there.
def film_beats():
    B = []
    still = lambda name, z0=1.0, z1=1.06, fx=None, fx_arg=None, focal=0.5: ('still', name, z0, z1, fx, fx_arg, focal)
    vid = lambda f, offset=0.0, z0=1.0, z1=1.0, stop=None: ('video', str(f), offset, z0, z1, stop)
    V = lambda name, offset=0.0, stop=None: vid(TEST / 's1.mp4' if name == 's1' else HERE / f'shots/{name}.mp4', offset, 1.0, 1.0, stop)

    # A1 The upside down painting. a1c is the spin: the painting turns the right way up at about 2.6 s.
    b = Beat('a1'); b.wait(0.6)
    b.say(0, gap=0.5)
    s1, _ = b.say(1, gap=2.0)
    _, e = b.say(2, gap=0.15)
    spin = e - 1.6
    b.wait(0.5); b.say(47, gap=0.4); b.say(3, gap=0.8)
    b.show(0, s1, V('a1a')); b.show(s1, spin, V('a1b')); b.show(spin, b.t, V('a1c'))
    B.append(b)

    # A2 The big breath
    b = Beat('a2'); b.wait(0.3)
    b.say(4, gap=1.6)
    s1, _ = b.say(5, gap=0.8)
    b.show(0, s1, V('a2a')); b.show(s1, b.t, V('a2b'))
    B.append(b)

    # A3 Remember when (product only)
    b = Beat('a3'); b.wait(0.3); b.say(6, gap=0.7)
    b.show(0, b.t / 2, V('a3a')); b.show(b.t / 2, b.t, V('a3b', 1.0))
    B.append(b)

    # A4 The special word, with faces. Each face is its own shot, cut on the word.
    b = Beat('a4'); b.wait(0.3)
    t0, _ = b.say(7, gap=0.5)
    b.word('w_feeling', t0 + 0.4, b.t)
    b.show(0, b.t, V('a4a'))
    s1, _ = b.say(8, gap=0.4)
    b.show(s1, b.t, V('a3b'))
    f0, f1 = b.say(9, gap=0.5)
    cuts = [(0.0, 'a4a', 2.2), (1.45, 'a4b', 1.6), (2.30, 'a4c', 1.4), (3.90, 'a4d', 0.4), (6.36, 'a4d', 3.9)]
    for k, (ct, name, off) in enumerate(cuts):
        end = f0 + cuts[k + 1][0] if k + 1 < len(cuts) else b.t
        b.show(f0 + ct, end, V(name, off))
    s0 = b.t
    b.say(10, gap=0.8)
    b.show(s0, b.t, ('vgrid', [('a4a', 2.0), ('a4b', 2.0), ('a4c', 1.4), ('a4d', 0.6)]))
    B.append(b)

    # A5 One more song (the tablet from behind), then DiGi floats off to the kitchen
    b = Beat('a5'); b.wait(0.3)
    b.say(11, gap=0.5)
    s1, _ = b.say(12, gap=1.6)
    b.show(0, s1, V('a5a')); b.show(s1, b.t, V('a5b'))
    B.append(b)

    # A6 The uh oh feeling (quiet). The bounce stops before DiGi notices; then
    # one shot per body sign, cut on its word, and the feeling is a helper.
    b = Beat('a6'); b.wait(2.4)
    b.say(13, gap=0.6)
    s1, _ = b.say(14, gap=0.6)
    s2, _ = b.say(15, gap=0.8)
    s3, _ = b.say(16, gap=0.8)
    s4, _ = b.say(17, gap=0.6)
    s5, _ = b.say(53, gap=0.9)
    b.show(0, s1, V('a6-uh-oh'))
    b.show(s1, s2, V('a6b'))
    b.show(s2, s2 + 3.7, V('a4b')); b.show(s2 + 3.7, s3, V('a6b-alt', 1.0))
    b.show(s3, s3 + 1.65, V('a6c')); b.show(s3 + 1.65, s3 + 2.55, V('a6d', 1.5)); b.show(s3 + 2.55, s4, V('a6e', 0.5))
    b.show(s4, s5, V('a6f')); b.show(s5, b.t, V('a6f-alt'))
    B.append(b)

    # A7 Not sure? Still tell. Then Pause 1 (a still: the child looks away here)
    b = Beat('a7'); b.wait(0.3)
    b.say(18, gap=0.7)
    # a7b kept the tummy glow while the line says the tummy says nothing, so a7a (the glow fades) carries it alone.
    b.show(0, b.t, V('a7a'))
    s0 = b.t; b.say(19, gap=0.6)
    b.show(s0, b.t, V('a7c'))
    s0 = b.t; _, e = b.say(20, gap=0.2, cap=False)
    b.word('card1', e - 1.2, e + 5.0)
    b.t = e + 5.0
    b.show(s0, b.t, ('blur', 'a6-last'))
    B.append(b)

    # B1 Help Pebble: turn it over (the test's shot 1). The child shouts first.
    b = Beat('b1'); b.wait(0.5)
    b.say(21, gap=0.5)
    s1, _ = b.say(22, gap=0.5)
    s2, _ = b.say(23, gap=0.0)
    flip = b.t
    b.wait(2.0); b.say(24, gap=1.6)
    b.show(0, s1, V('b1a')); b.show(s1, s2, V('b1b')); b.show(s2, flip, V('b1a', 1.0))
    b.show(flip, flip + 5.0, V('s1')); b.show(flip + 5.0, b.t, V('b1c'))
    b.word('w_turn', flip + 2.6, b.t)
    B.append(b)

    # B2 Go and tell
    b = Beat('b2'); b.wait(0.3)
    b.say(25, gap=0.4); b.say(26, gap=0.0)
    go = b.t
    b.wait(5.2)
    b.show(0, go, V('b2a'))
    b.show(go, b.t, V('b2-go-and-tell'))
    b.word('w_go', go + 0.3, b.t)
    B.append(b)

    # B3 The telling (quiet, the centre of the film). The November hug lost
    # DiGi's star shape, so it plays to 2.6 s and the talk, the hug and the pat
    # are each their own shot.
    b = Beat('b3')
    b.show(0, 5.0, V('b3a-kitchen'))
    b.wait(4.6)
    b.say(48, gap=0.4)
    s1, _ = b.say(27, gap=0.5)
    s2, e2 = b.say(28, gap=0.5)
    hug = e2 - 4.0
    b.wait(0.6)
    s3, _ = b.say(29, gap=0.6)
    s4, _ = b.say(54, gap=1.0)
    b.show(5.0, s1, V('b3b-hug', 0.0, 2.6))
    b.show(s1, s2 + 3.0, V('b3d')); b.show(s2 + 3.0, hug, V('b3e'))
    b.show(hug, s3 + 1.0, V('b3c')); b.show(s3 + 1.0, s4, V('b3d', 1.5)); b.show(s4, b.t, V('b3e', 0.5))
    B.append(b)

    # B4 Just say it, tell the first time, more than one grown up
    b = Beat('b4'); b.wait(0.3)
    t0, e = b.say(30, gap=0.5)
    b.word('w_words', t0 + 2.0, e + 0.4)
    s1, _ = b.say(55, gap=0.5)
    s2, _ = b.say(31, gap=0.8)
    b.show(0, s1, V('b4a')); b.show(s1, s2, V('b4b')); b.show(s2, s2 + 4.6, V('b4c')); b.show(s2 + 4.6, b.t, V('b4a', 2.0))
    B.append(b)

    # B5 Pause 2 (the grown up says it; a still on purpose)
    b = Beat('b5'); b.wait(0.3)
    _, e = b.say(32, gap=0.2, cap=False)
    b.word('card2', e - 1.0, e + 7.0)
    b.t = e + 7.0
    b.show(0, b.t, ('blur', 'r12'))
    B.append(b)

    # C1 The feeling can get smaller: Pebble blows the cloud out of the window
    b = Beat('c1'); b.wait(0.3)
    b.say(33, gap=0.5)
    s1, e = b.say(34, gap=0.2)
    b.wait(1.6)
    s2, _ = b.say(3, gap=0.9)
    b.show(0, s1, V('c1a')); b.show(s1, s2, V('c1b')); b.show(s2, b.t, V('c1c', 1.5))
    B.append(b)

    # C2 The chant, three times, bigger each time, then the twirl
    b = Beat('c2'); b.wait(0.3)
    b.say(35, gap=0.6)
    chant = 'Turn it over. Go and tell!'
    cs = []
    for k, (d, p, lead, g) in enumerate([(36, 49, None, 0.0), (38, 50, 37, 2.0), (40, 51, 39, 4.0)]):
        c0 = b.t
        if lead is not None:
            b.say(lead, gap=0.3)
        t0, e = b.say([d, p], gap=0.6, gain=g, captext=chant)
        b.word(f'w_chant{k + 1}', t0, e + 0.4)
        cs.append(c0)
    wob = b.t
    b.say(41, gap=0.8)
    b.show(0, cs[0], V('c2a')); b.show(cs[0], cs[1], V('c2b')); b.show(cs[1], cs[2], V('c2c')); b.show(cs[2], wob, V('c2d'))
    b.show(wob, b.t, V('c2e'))
    B.append(b)

    # C3 The High Five game (the miss, then the real one lands on 1.5's picture)
    b = Beat('c3'); b.wait(0.3)
    b.say(42, gap=0.4)
    s1, _ = b.say(43, gap=0.0)
    go = b.t
    b.show(0, s1 / 2, V('c3a')); b.show(s1 / 2, s1, V('c3b')); b.show(s1, go, V('c2a'))
    b.show(go, go + 4.3, V('c3-high-five'))
    b.show(go + 4.3, go + 7.0, V('c3c'))
    b.t = go + 7.0
    B.append(b)

    # C4 Show your grown up (quick cuts of the three moves, each one moving)
    b = Beat('c4'); b.wait(0.3)
    t0, _ = b.say(44, gap=0.8)
    marks = [(0.0, V('c4a')), (2.29, V('a6b', 1.0)), (5.30, V('s1', 1.0)), (6.64, V('b2-go-and-tell', 1.0))]
    for k, (ct, src) in enumerate(marks):
        end = t0 + marks[k + 1][0] if k + 1 < len(marks) else b.t
        b.show(0 if k == 0 else t0 + ct, end, src)
    b.word('w_notice', t0 + 2.29, t0 + 5.30)
    b.word('w_turn', t0 + 5.30, t0 + 6.64)
    b.word('w_go', t0 + 6.64, b.t)
    B.append(b)

    # C5 Goodbye, the joke comes home
    b = Beat('c5'); b.wait(0.4)
    b.say(45, gap=0.2)
    v0 = b.t
    b.wait(1.5); b.say(52, gap=0.0)
    b.t = v0 + 5.2
    b.say(46, gap=1.6)
    b.show(0, v0, V('c5a'))
    b.show(v0, b.t, V('c5-goodbye'))
    B.append(b)
    return B

# ── Overlays: what overlays.mjs draws ──────────────────────────────────────
WORDS = {
    'w_feeling': ('pill', 'FEELING'),
    'w_turn': ('pill', 'Turn it over'),
    'w_go': ('pill', 'Go and tell!'),
    'w_notice': ('pill', 'Notice the uh oh feeling'),
    'w_words': ('pill', '“I got the uh oh feeling”'),
    'w_chant1': ('chant', 'Turn it over. Go and tell!', 1.0),
    'w_chant2': ('chant', 'Turn it over. Go and tell!', 1.15),
    'w_chant3': ('chant', 'Turn it over. Go and tell!', 1.32),
    'card1': ('card', 'Pause here', 'Where do YOU feel a wobbly feeling? Point to it.'),
    'card2': ('card', 'Pause here. Grown up, you say it', 'If a screen ever gives you the uh oh feeling, you can always come to me. You will never be in trouble.'),
    # The public cut only. It speaks to the grown up, never the child: a made
    # for kids film on YouTube has no end screen and no cards, so the one way
    # on is a line the grown up reads. YouTube marks children's films down for
    # selling, so the card leads with the thing to do tonight and the stage
    # check is the small line under it.
    'card_end': ('card', 'For your grown up', 'Tonight, play the High Five Game.', 'What stage is your child at?  guidedchildhood.com/starter-pack'),
}

def overlay_specs(beats):
    e = html.escape
    specs = {}
    for k, v in WORDS.items():
        if v[0] == 'pill':
            h = f'<div class="pill" style="left:50%;top:70px;transform:translateX(-50%);font-size:84px">{e(v[1])}</div>'
        elif v[0] == 'chant':
            h = f'<div class="pill" style="left:50%;top:70px;transform:translateX(-50%) scale({v[2]});transform-origin:top center;font-size:76px">{e(v[1])}</div>'
        else:
            h = (f'<div class="card" style="left:260px;top:250px;width:1400px;height:500px;padding:70px 90px;display:flex;flex-direction:column;justify-content:center">'
                 f'<div class="eye" style="font-size:30px">{e(v[1])}</div>'
                 f'<div class="h" style="font-size:{72 if len(v[2]) < 60 else 60}px;margin-top:26px">{e(v[2])}</div>'
                 + (f'<div class="eye" style="font-size:38px;margin-top:34px;letter-spacing:.04em;text-transform:none;color:#1A1A2E">{e(v[3])}</div>' if len(v) > 3 else '')
                 + '</div>')
        specs[k] = h
    for b in beats:
        for (t0, t1, text) in b.caps:
            for (_, _, c) in cap_spans(t0, t1, text):
                specs[cap_key(c)] = (f'<div style="position:absolute;left:0;right:0;bottom:56px;display:flex;justify-content:center">'
                                     f'<div class="cap">{e(c)}</div></div>')
    return [{'file': f'{k}.png', 'html': h, 'W': 1920, 'H': 1080} for k, h in specs.items()]

# ── Rendering ───────────────────────────────────────────────────────────────
# One timescale for every part, so the concat joins cleanly (a still and a Kling
# shot with different timescales hung the overlay pass at the join).
ENC = ['-r', str(FPS), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-video_track_timescale', '15360']

def derived_stills():
    """Frames taken from the shots, used as stills (a6-last and the like)."""
    want = {'a6-last': ('shots/a6-uh-oh.mp4', -0.05), 's1-last': (TEST / 's1.mp4', -0.05), 'b2-mid': ('shots/b2-go-and-tell.mp4', 2.0), 'c5-last': ('shots/c5-goodbye.mp4', -0.05)}
    for name, (src, t) in want.items():
        out = HERE / 'pics' / f'{name}.png'
        if out.exists():
            continue
        seek = ['-sseof', str(t)] if t < 0 else ['-ss', str(t)]
        run(['ffmpeg', '-v', 'error', '-y', *seek, '-i', str(HERE / src) if isinstance(src, str) else str(src),
             '-frames:v', '1', '-update', '1', str(out)])

def zexpr(z0, z1, n):
    return f'{z0:.5f}+({z1 - z0:.5f})*on/{n}'

def render_span(path, T, src):
    n = max(int(round(T * FPS)), 1)
    kind = src[0]
    if kind == 'still':
        _, name, z0, z1, fx, arg, focal = src
        p = pic(name)
        pre = f"crop='min(iw,ih*16/9)':'min(ih,iw*9/16)':'(iw-out_w)*{focal}':'(ih-out_h)/2',scale=3840:2160"
        inputs = ['-loop', '1', '-framerate', str(FPS), '-t', f'{T:.3f}', '-i', str(p)]
        z = zexpr(z0, z1, n)
        post = ''
        if fx == 'breathe':     # in for about 1.6 s, out for about 1.6 s
            z = f'1.05+0.035*sin(2*PI*on/{FPS}/3.2)'
        elif fx == 'bob':
            post = f",crop=1920:1040:0:'20+18*sin(2*PI*t/0.9)',scale=1920:1080"
        elif fx == 'pulse':
            z = f'{zexpr(z0, z1, n)}+0.012*abs(sin(2*PI*on/{FPS}/0.55))'
        elif fx == 'wobble':
            post = ",rotate='0.05*sin(2*PI*t*2.2)*exp(-1.3*t)':fillcolor=0xF9F8F6,scale=2010:-1,crop=1920:1080"
        elif fx == 'pop':
            z = f'1+0.12*exp(-on/{FPS}/0.12)'
        if fx == 'flip':
            # The upside down painting turns the right way round at `arg`.
            # The paper on u01 sits at x 1138 to 1657, y 401 to 1009 (2752 wide).
            x0, y0, x1, y1 = 1138, 401, 1657, 1009
            pw, ph = x1 - x0, y1 - y0
            ang = f"if(lt(t,{arg:.3f}),0,if(lt(t,{arg + 0.7:.3f}),PI*(1-cos(PI*(t-{arg:.3f})/0.7))/2,PI))"
            filt = (f'[0:v]fps={FPS},split[a][b];[b]crop={pw}:{ph}:{x0}:{y0},format=rgba,'
                    f"rotate='{ang}':ow='hypot(iw,ih)':oh=ow:c=black@0[p];"
                    f'[a]format=yuv444p,drawbox=x={x0}:y={y0}:w={pw}:h={ph}:color=0xFBFAF7:t=fill[bg];'
                    f"[bg][p]overlay=x={x0 + pw / 2}-w/2:y={y0 + ph / 2}-h/2:eval=frame,{pre},"
                    f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps={FPS},trim=duration={T:.3f},setpts=PTS-STARTPTS,format=yuv420p[v]")
        elif fx == 'cloud':
            cl = OV / 'cloud.png'
            inputs += ['-loop', '1', '-framerate', str(FPS), '-t', f'{T:.3f}', '-i', str(cl)]
            s = f"if(lt(t,{arg:.3f}),1,max(0.08,1-(t-{arg:.3f})/1.4))"
            filt = (f"[0:v]{pre},zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps={FPS},trim=duration={T:.3f},setpts=PTS-STARTPTS[bg];"
                    f"[1:v]format=rgba,scale=w='520*{s}':h=-1:eval=frame,fade=t=out:st={arg + 1.0:.3f}:d=0.5:alpha=1[c];"
                    f"[bg][c]overlay=x='1040+max(0,t-{arg:.3f})*260-w/2':y='300-if(gt(t,{arg:.3f}),(t-{arg:.3f})*90,0)-h/2':eval=frame:shortest=1,format=yuv420p[v]")
        else:
            filt = (f"[0:v]{pre},zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps={FPS},"
                    f"trim=duration={T:.3f},setpts=PTS-STARTPTS{post},format=yuv420p[v]")
    elif kind == 'video':
        _, f, offset, z0, z1, stop = src
        D = stop or dur(f)
        # A span longer than the shot first slows it (at most 1.3x, which still
        # reads as natural motion), then holds the last frame for the rest.
        sp = min(1.3, max(1.0, T / max(D - offset, 0.1)))
        D, offset = D * sp, offset * sp
        tail = max(T + offset - D, 0) + 0.2
        inputs = ['-i', f]
        zz = ''
        if abs(z1 - z0) > 1e-4 or abs(z0 - 1) > 1e-4:
            zz = (f",scale=2880:1620,zoompan=z='{zexpr(z0, z1, n)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps={FPS}")
        filt = (f'[0:v]setpts=PTS*{sp:.4f},fps={FPS},scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,'
                f'trim=duration={D:.3f},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={tail:.3f},trim=start={offset:.3f}:duration={T:.3f},setpts=PTS-STARTPTS{zz},format=yuv420p[v]')
    elif kind == 'grid':
        names = src[1]
        inputs = []
        for nm in names:
            inputs += ['-loop', '1', '-framerate', str(FPS), '-t', f'{T:.3f}', '-i', str(pic(nm))]
        filt = ''.join(f"[{k}:v]crop='min(iw,ih*16/9)':'min(ih,iw*9/16)',scale=930:523,pad=950:540:10:8:color={CREAM}[g{k}];" for k in range(4))
        filt += (f'[g0][g1]hstack[r0];[g2][g3]hstack[r1];[r0][r1]vstack,pad=1920:1080:10:0:color={CREAM},'
                 f"scale=3840:2160,zoompan=z='{zexpr(1.0, 1.04, n)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps={FPS},"
                 f'trim=duration={T:.3f},setpts=PTS-STARTPTS,format=yuv420p[v]')
    elif kind == 'vgrid':
        # Four shots side by side, each from its own offset (All feelings are okay).
        inputs = []
        for nm, off in src[1]:
            inputs += ['-ss', f'{off:.3f}', '-i', str(HERE / f'shots/{nm}.mp4')]
        filt = ''.join(f"[{k}:v]setpts=PTS*1.3,fps={FPS},tpad=stop_mode=clone:stop_duration={T:.3f},scale=930:523,pad=950:540:10:8:color={CREAM},trim=duration={T:.3f},setpts=PTS-STARTPTS[g{k}];" for k in range(4))
        filt += (f'[g0][g1]hstack[r0];[g2][g3]hstack[r1];[r0][r1]vstack,pad=1920:1080:10:0:color={CREAM},'
                 f'trim=duration={T:.3f},setpts=PTS-STARTPTS,format=yuv420p[v]')
    elif kind == 'blur':
        inputs = ['-loop', '1', '-framerate', str(FPS), '-t', f'{T:.3f}', '-i', str(pic(src[1]))]
        filt = (f"[0:v]crop='min(iw,ih*16/9)':'min(ih,iw*9/16)',scale=1920:1080,gblur=sigma=18,eq=brightness=0.04:saturation=0.8,"
                f'trim=duration={T:.3f},setpts=PTS-STARTPTS,format=yuv420p[v]')
    run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', filt, '-map', '[v]', '-t', f'{T:.3f}', *ENC, str(path)])

def render_beat(b):
    vis = sorted(b.vis)
    # Spans are contiguous and cover the beat; the last one stretches to b.t.
    spans = []
    for k, (t0, t1, src) in enumerate(vis):
        t1 = b.t if k == len(vis) - 1 else vis[k + 1][0]
        spans.append((t0, t1, src))
    parts = []
    for k, (t0, t1, src) in enumerate(spans):
        p = W / f'{b.name}_v{k}.mp4'
        render_span(p, t1 - t0, src)
        parts.append(p)
    lst = W / f'{b.name}_list.txt'
    lst.write_text(''.join(f"file '{p}'\n" for p in parts))
    base = W / f'{b.name}_base.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', str(base)])
    # Words and captions on top.
    ovs = list(b.ov)
    for (t0, t1, text) in b.caps:
        for (a, z, c) in cap_spans(t0, t1, text):
            ovs.append((cap_key(c), a, z))
    inputs = ['-i', str(base)]
    filt, last = '', '0:v'
    for k, (key, a, z) in enumerate(ovs):
        inputs += ['-i', str(OV / f'{key}.png')]
        fade = f',fade=t=in:st={a:.3f}:d=0.18:alpha=1' if key.startswith(('w_', 'card')) else ''
        filt += f'[{k + 1}:v]format=rgba,loop=-1:1:0,setpts=N/{FPS}/TB{fade}[o{k}];'
        filt += f"[{last}][o{k}]overlay=0:0:enable='between(t,{a:.3f},{z:.3f})':shortest=1[x{k}];"
        last = f'x{k}'
    # Audio: every line at its time, mixed (two voices only where they chant).
    # Rendered on its own first: in one graph with the overlays, the padded
    # audio starved the muxer and B2 hung at its join.
    ain = []
    afilt = ''
    for k, (t, i, g) in enumerate(b.audio):
        ain += ['-i', str(line(i))]
        afilt += f'[{k}:a]volume={g}dB,adelay={int(t * 1000)}:all=1[a{k}];'
    afilt += ''.join(f'[a{k}]' for k in range(len(b.audio)))
    afilt += f'amix=inputs={len(b.audio)}:normalize=0:duration=longest,apad=whole_dur={b.t:.3f},atrim=0:{b.t:.3f}[a]'
    wav = W / f'{b.name}.wav'
    if b.audio:
        run(['ffmpeg', '-v', 'error', '-y', *ain, '-filter_complex', afilt, '-map', '[a]', '-ar', '48000', '-ac', '2', str(wav)])
    else:  # the end card: no voice, and no music, so true silence
        run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', f'{b.t:.3f}', '-i', 'anullsrc=r=48000:cl=stereo', str(wav)])
    inputs += ['-i', str(wav)]
    vf = filt + f'[{last}]trim=duration={b.t:.3f},format=yuv420p[v]'
    out = W / f'{b.name}.mp4'
    run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', vf, '-map', '[v]', '-map', f'{len(ovs) + 1}:a',
         '-t', f'{b.t:.3f}', *ENC, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', str(out)])
    return out

def end_beat():
    b = Beat('end')
    b.t = 7.0
    b.word('card_end', 0.4, b.t)
    b.show(0, b.t, ('blur', 'c5-last'))
    return b

def song_film():
    """The public cut with the series song round it: sung opening, the lesson,
    sung sign off, then the grown up's card. Run ../../series-song/build.py and
    `public` first; this only joins what they made."""
    end = end_beat(); end.name = 'endsong'
    end.vis = []; end.show(0, end.t, ('blur', 'song-last'))
    beats = [W / f'{b.name}.mp4' for b in film_beats() if b.name != 'a3']
    # The goodbye holds its last picture for the grown up's card. The sign off
    # comes in there instead, so that hold is cut.
    last = W / 'c5_song.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-i', str(beats[-1]), '-t', f'{dur(beats[-1]) - SONG_TRIM:.3f}', *ENC,
         '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', str(last)])
    beats[-1] = last
    parts = [SONG / 'work/open.mp4', *beats, SONG / 'work/close.mp4', render_beat(end)]
    lst = W / 'song_list.txt'; lst.write_text(''.join(f"file '{p}'\n" for p in parts))
    raw = W / 'song_raw.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', str(raw)])
    final = OUT / 'when-screens-make-you-sad-song-youtube-16x9.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-c:v', 'libx264', '-crf', '24', '-preset', 'slow',
         '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000',
         '-c:a', 'aac', '-b:a', '192k', str(final)])
    print('film', final, f'{dur(final):.2f}s')

def film(only=None, public=False):
    derived_stills()
    beats = film_beats()
    if public:
        # The YouTube cut stands alone: A3 ("Last time, we sent a kind
        # message") points at a film that is not up yet, so it goes, and the
        # film ends on the stage check card for the grown up.
        beats = [b for b in beats if b.name != 'a3'] + [end_beat()]
    outs = []
    for b in beats:
        if only and b.name not in only:
            outs.append(W / f'{b.name}.mp4'); continue
        print('beat', b.name, f'{b.t:.1f}s', flush=True)
        outs.append(render_beat(b))
    lst = W / 'film_list.txt'
    lst.write_text(''.join(f"file '{p}'\n" for p in outs))
    raw = W / 'film_raw.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', str(raw)])
    final = OUT / ('when-screens-make-you-sad-youtube-16x9.mp4' if public else '1.4-animated-pilot.mp4')
    # crf 24 with faststart: about 43 MB, light enough to watch on a phone.
    run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-c:v', 'libx264', '-crf', '24', '-preset', 'slow',
         '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000',
         '-c:a', 'aac', '-b:a', '192k', str(final)])
    print('film', final, f'{dur(final):.1f}s')

if __name__ == '__main__':
    if sys.argv[1] == 'overlays':
        specs = overlay_specs(film_beats())
        (W / 'overlays.json').write_text(json.dumps(specs))
        print(len(specs), 'overlays')
    elif sys.argv[1] == 'film':
        film(set(sys.argv[2:]) or None)
    elif sys.argv[1] == 'public':
        film({'end'} | set(sys.argv[2:]), public=True)
    elif sys.argv[1] == 'song':
        song_film()
    elif sys.argv[1] in ('srt', 'songsrt'):
        # Subtitles for the public cut, from the same words and times as the
        # captions on screen, so "DiGi" is spelt right (a transcript says Digi).
        beats = [b for b in film_beats() if b.name != 'a3']
        t, n, out = 0.0, 0, []
        song = runpy.run_path(str(SONG / 'build.py')) if sys.argv[1] == 'songsrt' else None
        stamp = lambda x: '%02d:%02d:%02d,%03d' % (x // 3600, x % 3600 // 60, x % 60, round(x % 1 * 1000) % 1000)
        if song:
            for (a0, z0, c) in song['OPEN']:
                n += 1; out.append(f'{n}\n{stamp(a0)} --> {stamp(z0)}\n{c}\n')
            t = song['CUT']
        for b in beats:
            if song: print(f'{b.name} starts {int(t // 60)}:{int(t % 60):02d}')
            for (t0, t1, text) in sorted(b.caps):
                for (a0, z0, c) in cap_spans(t0, t1, text):
                    n += 1
                    out.append(f'{n}\n{stamp(t + a0)} --> {stamp(t + z0)}\n{c}\n')
            t += b.t
        if song:
            t -= SONG_TRIM
            for (a0, z0, c) in song['CLOSE']:
                n += 1; out.append(f'{n}\n{stamp(t + a0)} --> {stamp(t + z0)}\n{c}\n')
        (OUT / f"when-screens-make-you-sad{'-song' if song else ''}.en-GB.srt").write_text('\n'.join(out))
        print(n, 'subtitle lines')
    elif sys.argv[1] == 'times':
        tot = 0
        for b in film_beats():
            print(f'{b.name:4} {b.t:6.1f}s'); tot += b.t
        print(f'total {tot:.1f}s')
