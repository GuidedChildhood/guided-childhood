"""TikTok batch 1: one 15 second vertical per film. python3 build.py
Hook on screen from the first frame, DiGi saying the film's one big thing with
its captions, then three seconds at the stage check. Nothing here posts anything."""
import json, subprocess, pathlib
H = pathlib.Path(__file__).resolve().parent; C = H.parent; W = H / 'work'
for f in json.loads((H / 'films.json').read_text()):
    d = C / f['dir']; V0 = float((d / 'work/vwindow.txt').read_text().split()[0])
    caps = json.loads((d / 'work/captions.json').read_text())
    s0 = caps[1]['s'] - 0.15                       # skip "Today we learn one big thing"
    use = [(i, c) for i, c in enumerate(caps) if i >= 1 and c['e'] - s0 <= 14]
    while use[-1][1]['t'].rstrip()[-1] not in '.?!':   # end on a full sentence
        use.pop()
    dur = round(use[-1][1]['e'] - s0 + 0.5, 2)
    # The caption times run early, so the half second tail above can catch the
    # start of DiGi's next line ("Look at..."). "end" in films.json is the cut,
    # set inside the pause after the last full sentence (ffmpeg silencedetect).
    dur, fade = f.get('end', dur), f.get('fade', 0.3)
    src = next(d.glob('*-youtube-16x9.mp4'))
    ins, filt, k = [], '[1:v]scale=900:506[f];[0:v][f]overlay=90:640[b0]', 0
    for j, (i, c) in enumerate(use):
        ins += ['-i', str(d / f'work/cap-{i:02d}.png')]
        a, b = round(c['s'] - s0, 2), round(min(c['e'] - s0, dur), 2)
        filt += f";[b{j}][{j+2}:v]overlay=90:1196:enable='between(t,{a},{b})'[b{j+1}]"; k = j + 1
    body = W / f"{f['slug']}-body.mp4"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-t', str(dur), '-i', str(W / f"frame-{f['slug']}.png"),
        '-ss', str(V0 + s0), '-t', str(dur), '-i', str(src), *ins, '-filter_complex',
        filt + f";[1:a]asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.1,afade=t=out:st={round(dur-fade,2)}:d={fade}[a]",
        '-map', f'[b{k}]', '-map', '[a]', '-t', str(dur), '-r', '30', '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', str(body)], check=True)
    out = H / f"tiktok-{f['slug']}-9x16.mp4"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(body), '-loop', '1', '-t', '3', '-i', str(C / '1.3-release-test/work/end-9x16.png'),
        '-f', 'lavfi', '-t', '3', '-i', 'anullsrc=r=48000:cl=stereo', '-filter_complex',
        '[1:v]scale=1080:1920,fps=30,format=yuv420p[e];[0:v][0:a][e][2:a]concat=n=2:v=1:a=1[v][a]',
        '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k',
        '-movflags', '+faststart', str(out)], check=True)
    print(out.name, round(dur + 3, 1), 's,', len(use), 'captions')
