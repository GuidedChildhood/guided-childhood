#!/usr/bin/env python3
"""
Stage 4 helper: stitch scene images + voiceover into the final MP4 with ffmpeg.

Usage:
    python3 build_video.py <project_dir> [audio_file]

Expects inside <project_dir>:
    transcript.json         (from transcribe.py; uses "scenes")
    images/scene-001.png    (one image per scene, zero-padded, .png or .jpg)
    <voiceover>.m4a/.mp3/.wav   (auto-detected if audio_file not given)

Produces:
    <project_dir>/final.mp4

Every image is first NORMALISED to 1920x1080 (fit on a white background) so mixed
generator output sizes can't cause a resolution change mid-stream (which shows up as
a green/garbage frame). Then each normalised image is held for its scene's duration
and the voiceover is layered on top. ffmpeg is free.

Env:
    FFMPEG_BIN   path to ffmpeg (default: ~/.local/bin/ffmpeg, then PATH 'ffmpeg')
    W, H         output size (default 1920x1080)
    FPS          output frame rate (default 30)
"""
import sys, json, os, subprocess, shutil

DEVNULL = subprocess.DEVNULL

def ffmpeg_bin():
    env = os.environ.get("FFMPEG_BIN")
    if env and os.path.exists(os.path.expanduser(env)):
        return os.path.expanduser(env)
    local = os.path.expanduser("~/.local/bin/ffmpeg")
    if os.path.exists(local):
        return local
    found = shutil.which("ffmpeg")
    if found:
        return found
    print("ffmpeg not found. Install a static build to ~/.local/bin/ffmpeg."); sys.exit(1)

def find_image(images_dir, i):
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        p = os.path.join(images_dir, f"scene-{i:03d}{ext}")
        if os.path.exists(p):
            return p
    return None

def find_audio(proj, given):
    if given and os.path.exists(given):
        return given
    for ext in (".m4a", ".mp3", ".wav", ".aac"):
        for f in sorted(os.listdir(proj)):
            if f.lower().endswith(ext):
                return os.path.join(proj, f)
    return None

def main():
    if len(sys.argv) < 2:
        print("usage: build_video.py <project_dir> [audio_file]"); sys.exit(1)
    proj = os.path.abspath(sys.argv[1])
    FF = ffmpeg_bin()
    W = os.environ.get("W", "1920"); H = os.environ.get("H", "1080")
    FPS = os.environ.get("FPS", "30")

    audio = find_audio(proj, sys.argv[2] if len(sys.argv) > 2 else None)
    data = json.load(open(os.path.join(proj, "transcript.json")))
    scenes = data.get("scenes") or data["segments"]
    images_dir = os.path.join(proj, "images")
    norm_dir = os.path.join(proj, ".normalized")
    os.makedirs(norm_dir, exist_ok=True)

    norm_vf = (f"scale={W}:{H}:force_original_aspect_ratio=decrease,"
               f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:white,setsar=1")

    # Per-scene clip encode + stream-copy concat. The image2/duration concat
    # demuxer can silently hold the previous frame and skip images entirely
    # (caught on the 1.1 v3 build via contact sheet); encoding each scene as
    # its own fixed-fps clip makes every image provably appear in its slot.
    segs_dir = os.path.join(proj, ".segs")
    os.makedirs(segs_dir, exist_ok=True)
    lines, missing = [], []
    for i, sc in enumerate(scenes, 1):
        img = find_image(images_dir, i)
        if not img:
            missing.append(i); continue
        norm = os.path.join(norm_dir, f"scene-{i:03d}.png")
        subprocess.run([FF, "-y", "-i", img, "-vf", norm_vf, "-frames:v", "1", norm],
                       check=True, stdout=DEVNULL, stderr=DEVNULL)
        dur = max(0.5, round(float(sc["end"]) - float(sc["start"]), 2))
        clip = os.path.join(segs_dir, f"scene-{i:03d}.mp4")
        subprocess.run([FF, "-y", "-loop", "1", "-i", norm, "-t", f"{dur}",
                        "-r", FPS, "-c:v", "libx264", "-preset", "veryfast",
                        "-crf", "21", "-pix_fmt", "yuv420p", clip],
                       check=True, stdout=DEVNULL, stderr=DEVNULL)
        lines.append(f"file '{clip}'")
    if missing:
        print("WARNING missing images for scenes:", missing)
    if not lines:
        print("No images found in", images_dir); sys.exit(1)

    concat_path = os.path.join(proj, "concat.txt")
    with open(concat_path, "w") as f:
        f.write("\n".join(lines) + "\n")

    out = os.path.join(proj, "final.mp4")
    cmd = [FF, "-y", "-f", "concat", "-safe", "0", "-i", concat_path]
    if audio:
        cmd += ["-i", audio]
    cmd += ["-c:v", "copy"]
    if audio:
        cmd += ["-c:a", "aac", "-b:a", "192k", "-shortest"]
    cmd += [out]

    print("Audio:", audio or "(none — silent video)")
    print("Scenes:", len(scenes), "| per-scene clips at", f"{W}x{H}@{FPS}", "| concat...")
    subprocess.run(cmd, check=True)
    print("WROTE", out)

if __name__ == "__main__":
    main()
