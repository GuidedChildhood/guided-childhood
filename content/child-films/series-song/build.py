"""The series song: the sung opening and sign off every Stage 1 lesson film shares.

  node passport.mjs     draws the passport page and the star stamp (work/)
  python3 build.py      draws the sung words, writes work/open.mp4 and work/close.mp4

Then ../animation-pilot-1.4/build/build.py song joins them to a film. Song:
round two, take B, cut by cut-takes.py. The words sit at the top so they never
cover the passport.
"""
import json, pathlib, subprocess, sys
H = pathlib.Path(__file__).resolve().parent
W = H / 'work'; W.mkdir(exist_ok=True)
CUT, SIGN = 11.2, 7.8           # length of the opening and the sign off
P1, P2 = 3.6, 7.13             # the opening's picture cuts, on the beat
ENC = ['-r', '30', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-video_track_timescale', '15360']
# (start, end, words), in seconds from the start of each part
OPEN = [(0.02, 1.86, 'Here comes DiGi! Here comes DiGi!'), (1.86, P1, 'Here come the Planet Friends!'),
        (P1, P2, 'Stamp by stamp and stage by stage,'), (P2, 10.9, 'Ready, steady, DiGi!')]
CLOSE = [(0.02, 2.0, 'Screens away, go out and play,'), (2.0, 3.84, 'Tell us what you learned today!'), (3.84, 7.4, 'Ready, steady, DiGi!')]
STAMP = 0.78          # when the stamp starts to fall, in shot 2. It lands on the second "stamp"
SX, SY = 1121, 872    # where it lands
FIT = 'fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1'

def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)

def words():
    (W / 'words.json').write_text(json.dumps([c[2] for c in OPEN + CLOSE]))
    subprocess.run(['node', str(H / 'words.mjs')], check=True)

def part(video, caps, first, length, song, out, db=0):
    """Lays the sung words over the picture and the song under it."""
    ins, f, last = ['-i', video], '', '0:v'
    for i, (a, b, _) in enumerate(caps):
        ins += ['-loop', '1', '-t', f'{length}', '-i', W / f'w{first + i}.png']
        f += (f'[{i + 1}:v]format=rgba,fade=t=in:st={a}:d=0.12:alpha=1,fade=t=out:st={b - 0.1}:d=0.1:alpha=1[w{i}];'
              f'[{last}][w{i}]overlay=eof_action=pass[v{i}];')
        last = f'v{i}'
    n = len(caps) + 1
    f += f'[{last}]trim=duration={length},format=yuv420p[v];'
    f += f'[{n}:a]volume={db}dB,aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={length},atrim=0:{length}[a]'
    ff(*ins, '-i', H / song, '-filter_complex', f, '-map', '[v]', '-map', '[a]', '-t', length, *ENC, '-c:a', 'aac', '-b:a', '192k', out)

def opening():
    # Kling lets DiGi drift from gold to mustard in this shot. Only his colour,
    # only in the middle of the frame, is lifted back; the others are untouched.
    r, g, b = 'r(X,Y)', 'g(X,Y)', 'b(X,Y)'
    k = (f"clip(({r}-{g}-10)/25,0,1)*clip((110-{b})/45,0,1)*clip(({g}-85)/30,0,1)"
         "*clip((X-640)/30,0,1)*(1-clip((770-X)/20,0,1)*clip((Y-600)/20,0,1))*clip((1290-X)/30,0,1)*clip((T-0.25)/1.35,0,1)")
    ff('-i', H / 'shots/s1.mp4', '-vf', f"trim=start=0.15,setpts=PTS-STARTPTS,{FIT},trim=duration={P1},format=gbrp,"
       f"geq=r='min(255,{r}*(1+0.08*{k}))':g='min(255,{g}*(1+0.18*{k}))':b='min(255,{b}*(1+0.2*{k}))',format=yuv420p", '-an', *ENC, W / 'o1.mp4')
    d = round(P2 - P1, 3)
    s = f'if(lt(t,{STAMP}),1.7,max(1,1.7-0.7*pow((t-{STAMP})/0.2,2)))'   # falls, then stays
    ff('-i', H / 'shots/s2.mp4', '-loop', '1', '-t', d, '-i', W / 'page.png', '-loop', '1', '-t', d, '-i', W / 'stamp.png', '-filter_complex',
       f"[0:v]{FIT}[b];[1:v]fps=30,format=rgba[p];[2:v]fps=30,format=rgba,fade=t=in:st={STAMP}:d=0.1:alpha=1,scale=w='1920*{s}':h='1080*{s}':eval=frame[s];"
       f"[b][p]overlay[c];[c][s]overlay=x='{SX}-{SX}*w/1920':y='{SY}-{SY}*h/1080':eval=frame,trim=duration={d},"
       # a slow push towards the passport, so a small child's eye goes there
       f"scale=3840:-1,zoompan=z='1+0.09*on/{int(d * 30)}':x='(iw-iw/zoom)*0.5':y='(ih-ih/zoom)*0.9':d=1:s=1920x1080:fps=30[v]",
       '-map', '[v]', '-an', *ENC, W / 'o2.mp4')
    # DiGi's own line: a push in on him from the wave, so his name is sung over his face
    d = CUT - P2
    ff('-i', H / 'shots/s3.mp4', '-vf', f"{FIT},scale=3840:-1,zoompan=z='1.28+0.17*on/{int(d * 30)}':x='(iw-iw/zoom)*0.5':y='(ih-ih/zoom)*0.36':d=1:s=1920x1080:fps=30,trim=duration={d}", '-an', *ENC, W / 'o3.mp4')
    (W / 'o.txt').write_text(''.join(f"file '{W}/o{i}.mp4'\n" for i in (1, 2, 3)))
    ff('-f', 'concat', '-safe', '0', '-i', W / 'o.txt', '-c', 'copy', W / 'o.mp4')
    part(W / 'o.mp4', OPEN, 0, CUT, 'round2-B-opening.m4a', W / 'open.mp4')

def closing():
    # The wave is five seconds and the sign off is longer, so the wave plays
    # forwards and then back. A wave looks the same both ways.
    z = "scale=3840:-1,zoompan=z='1.22':x='(iw-iw/zoom)*0.5':y='(ih-ih/zoom)*0.36':d=1:s=1920x1080:fps=30"
    ff('-i', H / 'shots/s3.mp4', '-filter_complex', f"[0:v]{FIT},{z},trim=duration=5,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1,trim=duration={SIGN}[v]",
       '-map', '[v]', '-an', *ENC, W / 'c.mp4')
    part(W / 'c.mp4', CLOSE, len(OPEN), SIGN, 'round2-B-signoff.m4a', W / 'close.mp4', db=-1.3)

if __name__ == '__main__':
    words(); opening(); closing()
    for p in ('open', 'close'):
        print(p, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(W / f'{p}.mp4')], capture_output=True, text=True).stdout.strip())
