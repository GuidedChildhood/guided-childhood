"""The series song: the sung opening and sign off every Stage 1 lesson film shares.

  node passport.mjs     draws the passport page and the star stamp (work/)
  python3 build.py      draws the sung words, writes work/open.mp4 and work/close.mp4

Then ../animation-pilot-1.4/build/build.py song joins them to a film. Song:
take C, cut at 8.85 s. The words sit at the top so they never cover the passport.
"""
import json, pathlib, subprocess, sys
H = pathlib.Path(__file__).resolve().parent
W = H / 'work'; W.mkdir(exist_ok=True)
CUT = 8.85
ENC = ['-r', '30', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-video_track_timescale', '15360']
# (start, end, words), in seconds from the start of each part
OPEN = [(0.45, 2.8, 'Here comes DiGi, here come the friends!'), (2.8, 5.0, 'A little thing to learn before the story ends.'),
        (5.0, 7.0, 'Stamp your passport, off we go,'), (7.0, 8.75, 'Ready for the screens as we grow!')]
CLOSE = [(0.05, 2.05, 'Stamp your passport, one more done!'), (2.05, 4.5, 'See you next time, everyone!')]
STAMP = 0.75          # when the stamp starts to fall, in shot 2
SX, SY = 1121, 872    # where it lands
FIT = 'fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1'

def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)

def words():
    (W / 'words.json').write_text(json.dumps([c[2] for c in OPEN + CLOSE]))
    subprocess.run(['node', str(H / 'words.mjs')], check=True)

def part(video, caps, first, length, start, fades, out, level=-16):
    """Lays the sung words over the picture and the song under it."""
    ins, f, last = ['-i', video], '', '0:v'
    for i, (a, b, _) in enumerate(caps):
        ins += ['-loop', '1', '-t', f'{length}', '-i', W / f'w{first + i}.png']
        f += (f'[{i + 1}:v]format=rgba,fade=t=in:st={a}:d=0.12:alpha=1,fade=t=out:st={b - 0.1}:d=0.1:alpha=1[w{i}];'
              f'[{last}][w{i}]overlay=eof_action=pass[v{i}];')
        last = f'v{i}'
    n = len(caps) + 1
    f += f'[{last}]trim=duration={length},format=yuv420p[v];'
    f += (f'[{n}:a]atrim={start}:{start + length},asetpts=PTS-STARTPTS,{fades},highpass=f=40,'
          f'loudnorm=I={level}:TP=-1.5:LRA=7,aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={length},atrim=0:{length}[a]')
    ff(*ins, '-i', H / 'takes/C.mp3', '-filter_complex', f, '-map', '[v]', '-map', '[a]', '-t', length, *ENC, '-c:a', 'aac', '-b:a', '192k', out)

def opening():
    # Kling lets DiGi drift from gold to mustard in this shot. Only his colour,
    # only in the middle of the frame, is lifted back; the others are untouched.
    r, g, b = 'r(X,Y)', 'g(X,Y)', 'b(X,Y)'
    k = (f"clip(({r}-{g}-10)/25,0,1)*clip((110-{b})/45,0,1)*clip(({g}-85)/30,0,1)"
         "*clip((X-640)/30,0,1)*(1-clip((770-X)/20,0,1)*clip((Y-600)/20,0,1))*clip((1290-X)/30,0,1)*clip((T-0.3)/1.6,0,1)")
    ff('-i', H / 'shots/s1.mp4', '-vf', f"trim=start=0.15,setpts=1.19*(PTS-STARTPTS),{FIT},trim=duration=5,format=gbrp,"
       f"geq=r='min(255,{r}*(1+0.08*{k}))':g='min(255,{g}*(1+0.18*{k}))':b='min(255,{b}*(1+0.2*{k}))',format=yuv420p", '-an', *ENC, W / 'o1.mp4')
    d = CUT - 5
    s = f'if(lt(t,{STAMP}),1.7,max(1,1.7-0.7*pow((t-{STAMP})/0.2,2)))'   # falls, then stays
    ff('-i', H / 'shots/s2.mp4', '-loop', '1', '-t', d, '-i', W / 'page.png', '-loop', '1', '-t', d, '-i', W / 'stamp.png', '-filter_complex',
       f"[0:v]{FIT}[b];[1:v]fps=30,format=rgba[p];[2:v]fps=30,format=rgba,fade=t=in:st={STAMP}:d=0.1:alpha=1,scale=w='1920*{s}':h='1080*{s}':eval=frame[s];"
       f"[b][p]overlay[c];[c][s]overlay=x='{SX}-{SX}*w/1920':y='{SY}-{SY}*h/1080':eval=frame,trim=duration={d},"
       # a slow push towards the passport, so a small child's eye goes there
       f"scale=3840:-1,zoompan=z='1+0.09*on/{int(d * 30)}':x='(iw-iw/zoom)*0.5':y='(ih-ih/zoom)*0.9':d=1:s=1920x1080:fps=30[v]",
       '-map', '[v]', '-an', *ENC, W / 'o2.mp4')
    (W / 'o.txt').write_text(f"file '{W}/o1.mp4'\nfile '{W}/o2.mp4'\n")
    ff('-f', 'concat', '-safe', '0', '-i', W / 'o.txt', '-c', 'copy', W / 'o.mp4')
    part(W / 'o.mp4', OPEN, 0, CUT, 0, f'afade=t=out:st={CUT - 0.12}:d=0.12', W / 'open.mp4')

def closing():
    ff('-i', H / 'shots/s3.mp4', '-vf', f"{FIT},scale=3840:-1,zoompan=z='1.22':x='(iw-iw/zoom)*0.5':y='(ih-ih/zoom)*0.36':d=1:s=1920x1080:fps=30,trim=duration=5", '-an', *ENC, W / 'c.mp4')
    part(W / 'c.mp4', CLOSE, len(OPEN), 5.0, CUT, 'afade=t=in:d=0.02,afade=t=out:st=4.6:d=0.4', W / 'close.mp4', level=-17.5)

if __name__ == '__main__':
    words(); opening(); closing()
    for p in ('open', 'close'):
        print(p, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(W / f'{p}.mp4')], capture_output=True, text=True).stdout.strip())
