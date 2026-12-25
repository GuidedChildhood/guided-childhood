#!/usr/bin/env python3
"""
Post-production helper: burn one big bold caption per scene onto the video.

Usage:
    python3 add_captions.py <project_dir> [input.mp4] [output.mp4]

Reads:
    <project>/transcript.json   (scene start/end timings)
    <project>/captions.json     (optional: {"1": "KEY LINE", "2": "...", ...})
                                 falls back to an uppercased snippet of each scene's text.
Writes:
    <project>/final_captioned.mp4  (default output)

Captions sit bottom-centre in a soft white box, timed to each scene. Fonts and caption
text files are staged in /tmp (no spaces) to keep ffmpeg's filtergraph happy even when
the project path contains spaces.

Env:
    FFMPEG_BIN, CAPTION_FONT (ttf path), FONTSIZE (default 54)
"""
import sys, json, os, subprocess, shutil, re

def ffmpeg_bin():
    for c in [os.environ.get("FFMPEG_BIN"), os.path.expanduser("~/.local/bin/ffmpeg"), shutil.which("ffmpeg")]:
        if c and os.path.exists(os.path.expanduser(c)):
            return os.path.expanduser(c)
    print("ffmpeg not found"); sys.exit(1)

def find_font():
    for f in [os.environ.get("CAPTION_FONT"),
              "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
              "/System/Library/Fonts/Supplemental/Arial.ttf",
              "/System/Library/Fonts/Helvetica.ttc"]:
        if f and os.path.exists(f):
            return f
    return None

def wrap(text, width=28):
    words, lines, cur = text.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 > width:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur: lines.append(cur)
    return "\n".join(lines)

def main():
    proj = os.path.abspath(sys.argv[1])
    inp = sys.argv[2] if len(sys.argv) > 2 else os.path.join(proj, "final.mp4")
    out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(proj, "final_captioned.mp4")
    FF = ffmpeg_bin()
    font = find_font()
    if not font:
        print("No caption font found; set CAPTION_FONT"); sys.exit(1)
    fontsize = int(os.environ.get("FONTSIZE", "54"))

    data = json.load(open(os.path.join(proj, "transcript.json")))
    scenes = data.get("scenes") or data["segments"]
    caps = {}
    cj = os.path.join(proj, "captions.json")
    if os.path.exists(cj):
        caps = {int(k): v for k, v in json.load(open(cj)).items()}

    # stage font in a space-free path
    tmp_font = "/tmp/fv_capfont.ttf"
    shutil.copy(font, tmp_font)

    filters = []
    for i, sc in enumerate(scenes, 1):
        text = caps.get(i) or wrap(re.sub(r"[.!?,]+$", "", sc["text"].strip()).upper())
        tf = f"/tmp/fv_cap_{i:03d}.txt"
        with open(tf, "w") as fh:
            fh.write(text)
        s, e = float(sc["start"]), float(sc["end"])
        filters.append(
            f"drawtext=fontfile={tmp_font}:textfile={tf}:fontcolor=black:fontsize={fontsize}"
            f":box=1:boxcolor=white@0.78:boxborderw=26:line_spacing=12"
            f":x=(w-text_w)/2:y=h-text_h-70:enable='between(t,{s},{e})'"
        )
    vf = ",".join(filters)

    cmd = [FF, "-y", "-i", inp, "-vf", vf, "-c:a", "copy", out]
    print(f"Captioning {len(scenes)} scenes -> {out}")
    subprocess.run(cmd, check=True)
    print("WROTE", out)

if __name__ == "__main__":
    main()
