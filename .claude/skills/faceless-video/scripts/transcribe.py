#!/usr/bin/env python3
"""
Stage 2 helper: transcribe a voiceover recording into timestamped segments.

Usage:
    python3 transcribe.py <audio_file> [output_json]

Env:
    WHISPER_MODEL       whisper model (default: base.en)
    MIN_SCENE_SECONDS   merge segments into scenes of at least this length (default: 6)

Output JSON:
    {
      "audio": "...", "duration": 512.3,
      "segments": [{"index":1,"start":0.0,"end":4.2,"text":"..."}, ...],
      "scenes":   [{"index":1,"start":0.0,"end":7.1,"text":"..."}, ...]   # one image per scene
    }
Runs whisper locally (free). No audio leaves the machine.
"""
import sys, json, os

def main():
    if len(sys.argv) < 2:
        print("usage: transcribe.py <audio_file> [output_json]"); sys.exit(1)
    audio = sys.argv[1]
    if not os.path.exists(audio):
        print("Audio not found:", audio); sys.exit(1)
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(audio)), "transcript.json")

    import whisper
    model = whisper.load_model(os.environ.get("WHISPER_MODEL", "base.en"))
    result = model.transcribe(audio, language="en", verbose=False)

    segs = [{"index": i + 1, "start": round(s["start"], 2), "end": round(s["end"], 2),
             "text": s["text"].strip()} for i, s in enumerate(result["segments"])]

    # Group phrase-level segments into scene beats (one generated image per scene).
    min_scene = float(os.environ.get("MIN_SCENE_SECONDS", "6"))
    scenes, cur = [], None
    for s in segs:
        if cur is None:
            cur = {"index": len(scenes) + 1, "start": s["start"], "end": s["end"], "text": s["text"]}
        else:
            cur["end"] = s["end"]
            cur["text"] += " " + s["text"]
        if cur["end"] - cur["start"] >= min_scene:
            scenes.append(cur); cur = None
    if cur:
        scenes.append(cur)

    data = {"audio": os.path.abspath(audio),
            "duration": round(segs[-1]["end"], 2) if segs else 0,
            "segments": segs, "scenes": scenes}
    with open(out, "w") as f:
        json.dump(data, f, indent=2)
    print(f"WROTE {out}  ({len(segs)} segments -> {len(scenes)} scenes, {data['duration']}s)")

if __name__ == "__main__":
    main()
