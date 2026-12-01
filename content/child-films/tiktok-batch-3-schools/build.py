"""School lesson teasers: one vertical short per lesson clip. python3 build.py
(after node cards.mjs). The clips are the real ones that play in the school
lessons today, from schools/public/clips. Each runs whole, with its own sound
and no added music, under a hook, then three seconds at the stage check.
Two clips are left out on purpose because they show generated children's
faces (DiGi opening the algorithms lesson and the misinformation lesson), and
the half time check in is left out because it is not a teaser.
Nothing here posts anything."""
import json, subprocess, pathlib
H = pathlib.Path(__file__).resolve().parent; R = H.parents[2]; W = H / 'work'
for f in json.loads((H / 'films.json').read_text()):
    src = R / 'schools/public/clips' / f['clip']
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(src)],
                               capture_output=True, text=True, check=True).stdout)
    dur = round(dur - 0.06, 2)
    out = H / f"tiktok-school-{f['slug']}-9x16.mp4"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-t', str(dur), '-i', str(W / f"frame-{f['slug']}.png"),
        '-t', str(dur), '-i', str(src),
        '-loop', '1', '-t', '3', '-i', str(H.parent / 'tiktok-batch-2/end-9x16.png'), '-f', 'lavfi', '-t', '3', '-i', 'anullsrc=r=48000:cl=stereo',
        '-filter_complex', '[1:v]scale=900:506[f];[0:v][f]overlay=90:640,fps=30,format=yuv420p[bv];[2:v]scale=1080:1920,fps=30,format=yuv420p[e]'
        f";[1:a]asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=out:st={round(dur-0.15,2)}:d=0.15[a]"
        ';[bv][a][e][3:a]concat=n=2:v=1:a=1[v][o]',
        '-map', '[v]', '-map', '[o]', '-r', '30', '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', str(out)], check=True)
    print(out.name, round(dur + 3, 1), 's')
