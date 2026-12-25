---
name: faceless-video
description: Turn a topic or finished script into a narrated YouTube video with simple doodle pictures, on Justin's Mac. Use when he says make a faceless video, build a video about something, or turn this script into a video. Writes the script, waits for him to record the voice, times it, makes one picture per scene and joins it all up. For the script alone use youtube-script.
---

# Faceless Video — topic → finished animated MP4

A four-stage pipeline that recreates the "Zen"-style faceless YouTube video: a written script, Justin's own voiceover, one simple doodle image per beat, stitched into a video. Everything runs locally or through already-connected tools; the only paid step is image generation (~2 Higgsfield credits/image).

**Why record a real voice:** AI-generated voiceovers can get a YouTube channel flagged or demonetised. Justin records the narration himself. That's the one manual step; the skill pauses and waits for it.

## Before you start — tools & paths
All of these are already installed in Justin's environment. Run `scripts/setup_check.sh` if unsure.
- `yt-dlp` at `~/Library/Python/3.9/bin` (add to PATH) — only needed if analysing a new reference channel.
- `whisper` (openai-whisper) — Python import, runs locally, free.
- `ffmpeg` at `~/.local/bin/ffmpeg` — free stitching.
- **Higgsfield MCP** (connected) — image generation. Load its tools via ToolSearch: `select:mcp__0706aa33-5a34-4e57-a890-33148e31b7d6__generate_image,mcp__0706aa33-5a34-4e57-a890-33148e31b7d6__show_generations`.
- Shell prefix for the scripts: `export PATH="$PATH:$HOME/Library/Python/3.9/bin:$HOME/.local/bin"`.

## Project folder (one per video)
Everything for a video lives in its own folder inside Justin's connected animation folder:
```
/Users/justinphillips/Youtube Video Anaimation/<topic-slug>/
├── script.md          (Stage 1)
├── voiceover.m4a      (Justin records — Stage 2)
├── transcript.json    (Stage 2, from transcribe.py)
├── images/
│   ├── scene-001.png  (Stage 3, one per scene)
│   └── ...
└── final.mp4          (Stage 4)
```
Create the folder at the start. `<topic-slug>` is the topic in kebab-case (e.g. `why-we-dream`).

---

## STAGE 1 — Script
Get a finished narration script into `script.md`.
- **From a topic:** use the **[youtube-script](../youtube-script/SKILL.md)** skill's Hidden History format (hook → stakes → promise → 3 acts → reframe → kicker), researching real evidence. Match the reference channel's style; clean narration only.
- **From an existing script** (e.g. a curriculum lesson doc, or a pasted script): use it as-is; skip the writing.
- Save it as `script.md` in the project folder and show it to Justin. **Wait for his OK before continuing** — no point recording a script he wants to change.

## STAGE 2 — Record + transcribe
1. Tell Justin: *record the script in your own voice* (Mac Voice Memos), then drop the file into the project folder (any name; .m4a/.mp3/.wav). Then say "recorded".
2. When he confirms, transcribe with timestamps:
   ```bash
   export PATH="$PATH:$HOME/Library/Python/3.9/bin:$HOME/.local/bin"
   python3 "<skill>/scripts/transcribe.py" "<project>/<his_recording>.m4a" "<project>/transcript.json"
   ```
   This writes `transcript.json` with per-phrase `segments` and merged `scenes` (one image per scene). Tune scene length with `MIN_SCENE_SECONDS` (default 6) — lower = more images = more credits.

## STAGE 3 — Generate one image per scene (Higgsfield)
Load the Higgsfield tools (see paths above), read `references/image-style.md`, then for **each scene** in `transcript.json`:
1. Write a short image prompt describing that scene's ONE visual idea (e.g. "a lone child sitting by a campfire under stars"), then **append the POSITIVE style block** from `references/image-style.md` and pass the **NEGATIVE block** as the negative prompt. This keeps every image on-style.
2. Call `generate_image` (2K for finals; 1K/low to test the look first).
3. Save the result into `images/` named `scene-001.png`, `scene-002.png`, … **matching the scene index exactly** (Stage 4 pairs them by number). If the tool returns a URL, download it: `curl -sL "<url>" -o "<project>/images/scene-NNN.png"`.
- Generate scenes **in parallel via subagents** when there are many, to save wall-clock — but each must save to the correct `scene-NNN` filename.
- Keep any recurring character identical across prompts (see the style ref). Don't bake on-screen text into images — add captions in the edit.

## STAGE 4 — Stitch into the final video (ffmpeg)
```bash
export PATH="$PATH:$HOME/Library/Python/3.9/bin:$HOME/.local/bin"
python3 "<skill>/scripts/build_video.py" "<project>"
```
`build_video.py` reads `transcript.json`, holds each `scene-NNN` image for its scene's duration, layers the voiceover, and writes `final.mp4` (1920×1080, images centred on white to match the flat style). It auto-detects the audio file in the folder. It warns if any `scene-NNN` image is missing — fill the gap and re-run.

---

## The end-to-end flow when Justin runs `/faceless-video <topic>`
1. Make the project folder in the connected animation folder.
2. **Stage 1** → write/collect `script.md`, show it, wait for OK.
3. **Stage 2** → ask him to record + drop the audio; on "recorded", run `transcribe.py`.
4. **Stage 3** → generate `images/scene-NNN.png` for every scene, on-style.
5. **Stage 4** → run `build_video.py`, hand back `final.mp4`.
Report the folder path and the final video at the end.

## Notes & gotchas
- **Credits:** ~2 credits/image; an 8-min video ≈ 40–60 scenes. Test the style on one image first.
- **Missing images:** Stage 4 tells you which scene numbers are missing; regenerate just those.
- **Reusing for curriculum lessons:** feed a lesson's video script into Stage 1 (skip writing). The DiGi/child voice is Justin's recording; the `[ON SCREEN]` beats already suggest the images. Same Stages 2–4.
- **New reference channel:** to copy a different style, screenshot ~5 frames and re-derive the style blocks (instructions at the bottom of `references/image-style.md`); to re-extract a script format, use the `youtube-script` skill's yt-dlp teardown.
