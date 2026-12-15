#!/bin/sh
# Builds the homepage hero film. Needs ffmpeg. Run from this folder.
# Every screen is a recording from the walkthrough engine
# (../2026-10-09-digi-shorts/assets/rec). The plates are generated hands
# holding a phone with a green screen; the recording is laid under the plate
# and the green is keyed out, so the phone's own rounded corners frame it.
set -e
R=../2026-10-09-digi-shorts/assets/rec
OUT=../../public/hero-film
beat(){ # out plate x y w h strip source prefilter seconds
 ffmpeg -v error -y -i "$8" -loop 1 -i plates/$2.png -loop 1 -i $7 -filter_complex "[0:v]$9,fps=30,setsar=1[r];color=black:s=1024x1024:r=30[bg];[bg][r]overlay=$3:$4:shortest=1[u];[1:v]colorkey=0x02FB03:0.30:0.08[p];[u][p]overlay,scale=1080:1080:flags=lanczos[s];[s][2:v]vstack,format=yuv420p[v]" -map "[v]" -t ${10} -r 30 -c:v libx264 -crf 16 $1
}
FIT="scale=434:928:force_original_aspect_ratio=increase,crop=434:928:(iw-434)/2:0"
beat b1.mp4 adult 294 43 434 928 strip1.png $R/short-chat.mp4 "select='between(t,0,3.2)+between(t,12.6,16.1)',setpts=N/30/TB,$FIT" 6.6
beat b2.mp4 adult 294 43 434 928 strip2.png $R/script-deck.mp4 "trim=0.5:4.5,setpts=PTS-STARTPTS,$FIT" 4
# Stops before the timer's end card on purpose (its "Earn more stars" line).
beat b3.mp4 child 307 41 408 932 strip3.png $R/timer-end-kf.mp4 "trim=0:9.4,setpts=(PTS-STARTPTS)/2.35,scale=408:932:force_original_aspect_ratio=increase,crop=408:932" 4
beat b4.mp4 adult 294 43 434 928 strip4.png $R/checkin-great.mp4 "trim=0.5:6,setpts=PTS-STARTPTS,scale=-2:872,pad=434:928:(ow-iw)/2:0:color=0xF9F7F6" 5.4
ffmpeg -v error -y -i b1.mp4 -i b2.mp4 -i b3.mp4 -i b4.mp4 -filter_complex "[0][1]xfade=transition=fade:duration=0.35:offset=6.25[x1];[x1][2]xfade=transition=fade:duration=0.35:offset=9.9[x2];[x2][3]xfade=transition=fade:duration=0.35:offset=13.55,format=yuv420p[v]" -map "[v]" -an -c:v libx264 -crf 24 -preset slow master.mp4
ffmpeg -v error -y -i master.mp4 -vf scale=720:-2 -an -c:v libx264 -crf 25 -preset slow -movflags +faststart $OUT/how-it-works.mp4
ffmpeg -v error -y -i master.mp4 -vf scale=720:-2 -an -c:v libvpx-vp9 -crf 36 -b:v 0 $OUT/how-it-works.webm
ffmpeg -v error -y -ss 5.5 -i master.mp4 -vf scale=720:-2 -frames:v 1 -q:v 4 $OUT/how-it-works.jpg
rm -f b1.mp4 b2.mp4 b3.mp4 b4.mp4 master.mp4
