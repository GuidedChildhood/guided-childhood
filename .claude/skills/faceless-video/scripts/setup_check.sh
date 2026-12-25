#!/usr/bin/env bash
# Verify the faceless-video pipeline tools are installed. Prints install hints if not.
export PATH="$PATH:$HOME/Library/Python/3.9/bin:$HOME/.local/bin"

echo "== faceless-video setup check =="

if command -v yt-dlp >/dev/null 2>&1; then echo "yt-dlp:   ok ($(command -v yt-dlp))"
else echo "yt-dlp:   MISSING  ->  pip3 install yt-dlp"; fi

if python3 -c "import whisper" >/dev/null 2>&1; then echo "whisper:  ok"
else echo "whisper:  MISSING  ->  pip3 install openai-whisper"; fi

FF="$HOME/.local/bin/ffmpeg"
if [ -x "$FF" ] || command -v ffmpeg >/dev/null 2>&1; then echo "ffmpeg:   ok"
else echo "ffmpeg:   MISSING  ->  download static build to ~/.local/bin/ffmpeg (curl -sL https://evermeet.cx/ffmpeg/getrelease/zip -o ff.zip && unzip ff.zip)"; fi

echo "python3:  $(python3 --version 2>&1)"
echo "Higgsfield MCP: check /mcp shows the generate_image tool is connected"
