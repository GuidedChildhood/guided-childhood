# Cuts the weekly opening and sign off out of a full song take. Every join sits on the beat.
# B is 135.0 beats a minute, A is 136.1. Run from anywhere: python3 cut-takes.py
import subprocess, pathlib
H = pathlib.Path(__file__).parent
X = 0.02   # each join overlaps by this much, so the beat is kept
# The opening lifts out "Learn a little ... screen time ends" and borrows the song's own last line, which ends cleanly.
CUTS = {
    'B-opening': [(3.92, 7.52), (11.07, 14.64), (43.07, 47.10)],
    'B-signoff': [(39.50, 47.30)],
    # After "Ready at sixteen" a voice echoes "teen" at 35.1 s. The clean clap before it is played twice more over the top.
    'B-full': [(0.40, 35.085 + X), (34.64, 35.085 + X), (34.64, 35.085 + X), (35.975, 48.20)],
    'A-opening': [(3.61, 7.17), (10.68, 14.22), (44.19, 47.55)],
    'A-signoff': [(40.62, 47.70)],
    'A-full': [(0.10, 48.40)],
}
for name, parts in CUTS.items():
    f = ''.join(f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS[p{i}];' for i, (a, b) in enumerate(parts))
    c = '[p0]'
    for i in range(1, len(parts)):
        f += f'{c}[p{i}]acrossfade=d=0.02:c1=tri:c2=tri[q{i}];'; c = f'[q{i}]'
    f += f'{c}afade=t=in:d=0.015,areverse,afade=t=in:d=0.35,areverse,loudnorm=I=-16:TP=-1.5:LRA=7,aresample=48000[a]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(H / f'takes/R2{name[0]}.mp3'), '-filter_complex', f, '-map', '[a]',
                    '-c:a', 'aac', '-b:a', '192k', str(H / f'round2-{name}.m4a')], check=True)
