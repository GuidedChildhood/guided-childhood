"""TikTok batch 2: a second moment from each of the five films. python3 build.py
(after node cards.mjs). The hook sits on screen from the first frame, DiGi says
one whole thought with captions, then three seconds at the stage check.
"s" and "e" in films.json are seconds in the film's YouTube cut, each set inside
a pause (ffmpeg silencedetect), so a short never starts or stops mid sentence.
No music is added: DiGi is the sound. Nothing here posts anything."""
import json, subprocess, pathlib
H = pathlib.Path(__file__).resolve().parent; C = H.parent; W = H / 'work'
for f in json.loads((H / 'films.json').read_text()):
    d = C / f['dir']; s0 = f['s']; dur = round(f['e'] - f['s'], 2)
    caps = json.loads((W / f"caps-{f['slug']}.json").read_text())
    src = next(d.glob('*-youtube-16x9.mp4'))
    ins, filt, k = [], '[1:v]scale=900:506[f];[0:v][f]overlay=90:640[b0]', 0
    for j, c in enumerate(caps):
        ins += ['-i', str(W / f"cap-{f['slug']}-{j:02d}.png")]
        a, b = round(max(c['s'] - s0, 0), 2), round(min(c['e'] - s0, dur), 2)
        filt += f";[b{j}][{j+2}:v]overlay=90:1196:enable='between(t,{a},{b})'[b{j+1}]"; k = j + 1
    out = H / f"tiktok-{f['slug']}-9x16.mp4"
    n = len(caps) + 2
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-t', str(dur), '-i', str(W / f"frame-{f['slug']}.png"),
        '-ss', str(s0), '-t', str(dur), '-i', str(src), *ins,
        '-loop', '1', '-t', '3', '-i', str(H / 'end-9x16.png'), '-f', 'lavfi', '-t', '3', '-i', 'anullsrc=r=48000:cl=stereo',
        '-filter_complex', filt + f";[b{k}]fps=30,format=yuv420p[bv];[{n}:v]scale=1080:1920,fps=30,format=yuv420p[e]"
        f";[1:a]asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.1,afade=t=out:st={round(dur-0.25,2)}:d=0.25[a]"
        f";[bv][a][e][{n+1}:a]concat=n=2:v=1:a=1[v][o]",
        '-map', '[v]', '-map', '[o]', '-r', '30', '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', str(out)], check=True)
    print(out.name, round(dur + 3, 1), 's,', len(caps), 'captions')
