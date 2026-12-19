# Lays the friend's own sound and the film voice over a rendered research short
# (19 December 2026). The engine plays video muted, so the friend's voice comes
# from the clip itself, at the second its first shot starts. The shared lines
# (assets/vo3) follow at their shots, each brought to one loudness, never
# starting before the one ahead has finished, and the music dips under both.
#   python3 tools/mix-friend.py yt-roblox-strangers <bed.mp4> <out.mp4>
import json, subprocess, sys
name, src, out = sys.argv[1:4]; vd = 'assets/vo3'
C = json.load(open(f'cuts/{name}.json')); st, t = {}, 0
for s in C['shots']: st[s['id']] = t; t += s['dur']
TOTAL = t
clip = 'assets/' + next(s['src'] for s in C['shots'] if s['id'] == 'friend1')
LINES = [('brain', st['digi'] + 0.4), ('steps', st['reply1'] + 0.3), ('words', st['deck'] + 1.0), ('later', st['followup'] + 0.2),
         ('sorted', st['great'] + 0.5), ('end', st['end'] - 0.4)]
dur = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
vol = lambda f: float([l for l in subprocess.run(['ffmpeg', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('\n') if 'mean_volume' in l][0].split(':')[1].split()[0])
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src, '-i', clip]
g = 10 ** ((-17.5 - vol(clip)) / 20)
f = f'[1:a]aresample=48000,volume={g:.3f},adelay={int(st["friend1"] * 1000)}:all=1[v0];'; end = 0
print(f'  friend: {st["friend1"]:.1f} to {st["friend1"] + dur(clip):.1f}')
for i, (ln, w) in enumerate(LINES):
    p = f'{vd}/{ln}.mp3'; d = dur(p); cmd += ['-i', p]
    start = max(w, end + 0.2); tempo = 1.0
    if i == len(LINES) - 1 and start + d > TOTAL - 0.25: tempo = d / (TOTAL - 0.25 - start)
    end = start + d / tempo
    gain = 10 ** ((-17.5 - vol(p)) / 20)
    f += f'[{i+2}:a]aresample=48000,atempo={tempo:.3f},volume={gain:.3f},adelay={int(start*1000)}:all=1[v{i+1}];'
    print(f'  {ln}: {start:.1f} to {end:.1f}' + (f' (x{tempo:.2f})' if tempo != 1 else ''))
N = len(LINES) + 1
f += ''.join(f'[v{i}]' for i in range(N)) + f'amix=inputs={N}:normalize=0,asplit=2[vo][sc];'
f += '[0:a][sc]sidechaincompress=threshold=0.02:ratio=8:attack=60:release=600[bed];[bed][vo]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5[a]'
cmd += ['-filter_complex', f, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', out]
subprocess.run(cmd, check=True)
