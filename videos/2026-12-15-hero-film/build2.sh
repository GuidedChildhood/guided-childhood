#!/bin/sh
# Second cut of the homepage hero film: problem, solution, system.
# Moving hands (hands/*.mp4, generated, a green screen on the phone) with the
# real recordings keyed in, each followed by a push in on the one part worth
# reading. Run from this folder. Needs ffmpeg. Strips come from make-strips.py.
set -e
R=../2026-10-09-digi-shorts/assets/rec
OUT=../../public/hero-film
W=cut2/work; mkdir -p $W
X="-r 30 -c:v libx264 -crf 15 -pix_fmt yuv420p"

# hands: out who x y w h source prefilter handstart seconds strip
# The recording sits under the plate a little oversized, and the green is keyed
# out of every frame, so a thumb crossing the screen stays in front of it.
hands(){
 ffmpeg -v error -y $7 -ss $9 -i hands/$2.mp4 -loop 1 -i cut2/strip${11}.png -filter_complex \
 "[0:v]$8,fps=30,scale=$5:$6:force_original_aspect_ratio=increase,crop=$5:$6:(iw-$5)/2:0,setsar=1[r];\
  color=black:s=1920x1920:r=30[bg];[bg][r]overlay=$3:$4:shortest=1[u];\
  [1:v]fps=30,scale=1920:1920:flags=lanczos,chromakey=0x20F020:0.20:0.06,despill=green[p];\
  [u][p]overlay=shortest=1,scale=w='2*trunc(540*(1+0.14*t/${10}))':h=-1:eval=frame:flags=bicubic,crop=1080:1080,setsar=1[s];\
  [s][2:v]vstack[v]" -map "[v]" -t ${10} $X $W/$1.mp4
}
# tight: out source prefilter(crop to a square) seconds strip
tight(){
 ffmpeg -v error -y $2 -loop 1 -i cut2/strip$5.png -filter_complex \
 "[0:v]$3,fps=30,scale=w='2*trunc(540*(1+0.06*t/$4))':h=-1:eval=frame:flags=lanczos,crop=1080:1080,setsar=1[s];[s][1:v]vstack[v]" \
 -map "[v]" -t $4 $X $W/$1.mp4
}

# 1 THE PROBLEM: the parent types it, then the camera goes to their words
hands s1 adult 545 70 830 1780 "-i $R/short-chat.mp4" "trim=1.0:3.3,setpts=PTS-STARTPTS" 0 2.2 1
tight s2 "-i $R/short-chat.mp4" "trim=3.4:7,setpts=PTS-STARTPTS,crop=1060:1060:80:90" 3.0 1
# 2 THE SOLUTION: the script card as it is in the app now (short lines), then
# the child's own timer
hands s3 adult 545 70 830 1780 "-loop 1 -i screens/script-say.png" "null" 2.7 1.8 2
tight s4 "-loop 1 -i screens/script-say.png" "crop=1170:1170:0:900" 3.2 2
hands s5 child 565 66 790 1790 "-i $R/timer-end-kf.mp4" "trim=0:9.4,setpts=(PTS-STARTPTS)/3.1" 0 2.9 3
# 3 THE SYSTEM: the check in being tapped, the row that says it is sorted,
# a lesson running, the Passport
hands s6 adult 545 70 830 1780 "-i $R/checkin-great.mp4" "trim=0.6:3.8,setpts=PTS-STARTPTS,crop=1170:2532:0:468" 0 3.0 4
tight s7 "-i $R/checkin-great.mp4" "trim=6.9:7.9,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1065:1065:52:1935" 2.4 4
ffmpeg -v error -y -i $R/lesson-remembers.mp4 -loop 1 -i cut2/strip5.png -filter_complex \
 "[0:v]trim=1.8:6.0,setpts=PTS-STARTPTS,fps=30,scale=1080:-2:flags=lanczos,pad=1080:1080:0:(oh-ih)/2:color=0xF6F7F5,setsar=1[s];[s][1:v]vstack[v]" \
 -map "[v]" -t 4.0 $X $W/s8.mp4
# The Passport is one real screen: the stamp that lands when a page is earned,
# then down to the cover with all five stage stamps on it.
ffmpeg -v error -y -loop 1 -i screens/passport-stamped.png -loop 1 -i cut2/strip6.png -filter_complex \
 "[0:v]fps=30,crop=1170:1170:0:'640+2000*(1-cos(PI*clip((t-1.6)/0.9,0,1)))/2',scale=1080:1080:flags=lanczos,setsar=1[s];[s][1:v]vstack[v]" \
 -map "[v]" -t 5.0 $X $W/s9.mp4

# Join with short dissolves.
D=0.25
set -- 2.2 3.0 1.8 3.2 2.9 3.0 2.4 4.0 5.0
IN=""; FC=""; i=0; off=0; prev="[0:v]"
for d in "$@"; do IN="$IN -i $W/s$((i+1)).mp4"; i=$((i+1)); done
i=1
for d in "$@"; do
 [ $i -eq 9 ] && break
 off=$(echo "$off + $d - $D" | bc)
 FC="$FC${prev}[$i:v]xfade=transition=fade:duration=$D:offset=$off[x$i];"; prev="[x$i]"; i=$((i+1))
done
ffmpeg -v error -y $IN -filter_complex "${FC}${prev}format=yuv420p[v]" -map "[v]" $X cut2/master.mp4

# Music (music/bed.mp3, generated, instrumental) sits under the whole film.
# The homepage plays it muted until the visitor taps the sound button.
A="-i music/bed.mp3 -af afade=t=in:d=0.4,afade=t=out:st=24:d=1.5,volume=0.8 -shortest"
ffmpeg -v error -y -i cut2/master.mp4 $A -map 0:v -map 1:a -vf scale=720:-2:flags=lanczos -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart $OUT/how-it-works.mp4
ffmpeg -v error -y -i cut2/master.mp4 $A -map 0:v -map 1:a -vf scale=720:-2:flags=lanczos -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -c:a libopus -b:a 80k $OUT/how-it-works.webm
ffmpeg -v error -y -ss 4 -i cut2/master.mp4 -frames:v 1 -vf scale=720:-2 -q:v 3 $OUT/how-it-works.jpg
rm -r $W
