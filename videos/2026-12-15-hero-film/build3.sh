#!/bin/sh
# Third cut of the homepage hero film (15 December 2026). Square, no caption
# strip: the homepage draws the captions itself, in step with the film, so they
# stay sharp at any size. Adds the child's side Justin asked for: jobs ticked
# off, the time that earns, the timer started. Run from this folder.
set -e
R=../2026-10-09-digi-shorts/assets/rec
OUT=../../public/hero-film
W=cut3/work; mkdir -p $W
X="-r 30 -c:v libx264 -crf 15 -pix_fmt yuv420p"

# hands: out who x y w h source prefilter handstart seconds
hands(){
 ffmpeg -v error -y $7 -ss $9 -i hands/$2.mp4 -filter_complex \
 "[0:v]$8,fps=30,scale=$5:$6:force_original_aspect_ratio=increase,crop=$5:$6:(iw-$5)/2:0,setsar=1[r];\
  color=black:s=1920x1920:r=30[bg];[bg][r]overlay=$3:$4:shortest=1[u];\
  [1:v]fps=30,scale=1920:1920:flags=lanczos,chromakey=0x20F020:0.20:0.06,despill=green[p];\
  [u][p]overlay=shortest=1,scale=w='2*trunc(540*(1+0.14*t/${10}))':h=-1:eval=frame:flags=bicubic,crop=1080:1080,setsar=1[v]" \
 -map "[v]" -t ${10} $X $W/$1.mp4
}
# tight: out source prefilter(crop to a square) seconds
tight(){
 ffmpeg -v error -y $2 -filter_complex \
 "[0:v]$3,fps=30,scale=w='2*trunc(540*(1+0.06*t/$4))':h=-1:eval=frame:flags=lanczos,crop=1080:1080,setsar=1[v]" \
 -map "[v]" -t $4 $X $W/$1.mp4
}

# THE PROBLEM
hands s1 adult 545 70 830 1780 "-i $R/short-chat.mp4" "trim=1.0:3.3,setpts=PTS-STARTPTS" 0 2.2
tight s2 "-i $R/short-chat.mp4" "trim=3.4:7,setpts=PTS-STARTPTS,crop=1170:1170:0:40" 2.6
# THE SOLUTION: the words, then the child's side
hands s3 adult 545 70 830 1780 "-loop 1 -i screens/script-say.png" "null" 2.7 1.8
tight s4 "-loop 1 -i screens/script-say.png" "crop=1170:1170:0:900" 2.8
hands s5 child 565 66 790 1790 "-loop 1 -i screens/jobs-before.png" "null" 0 2.0
# Two jobs ticked: the list, then the same screen after the ticks.
ffmpeg -v error -y -loop 1 -t 1.4 -i screens/jobs-before.png -loop 1 -t 2.0 -i screens/jobs-ticked.png -filter_complex \
 "[0:v]crop=1170:1170:0:560,fps=30,scale=1080:1080,setsar=1[a];[1:v]crop=1170:1170:0:1362,fps=30,scale=1080:1080,setsar=1[b];\
  [a][b]xfade=transition=fade:duration=0.4:offset=1.0,scale=w='2*trunc(540*(1+0.05*t/3))':h=-1:eval=frame:flags=lanczos,crop=1080:1080[v]" \
 -map "[v]" -t 3.0 $X $W/s6.mp4
tight s7 "-loop 1 -i screens/kid-home.png" "crop=1170:1170:0:0" 2.4
tight s8 "-i $R/timer-running.mp4" "trim=0:3,setpts=PTS-STARTPTS,crop=1170:1170:0:0" 2.6
# THE SYSTEM
hands s9 adult 545 70 830 1780 "-i $R/checkin-great.mp4" "trim=0.6:3.8,setpts=PTS-STARTPTS,crop=1170:2532:0:468" 0 2.8
tight s10 "-i $R/checkin-great.mp4" "trim=6.9:7.9,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1065:1065:52:1935" 2.2
ffmpeg -v error -y -i $R/lesson-remembers.mp4 -filter_complex \
 "[0:v]trim=1.8:5.2,setpts=PTS-STARTPTS,fps=30,scale=1080:-2:flags=lanczos,pad=1080:1080:0:(oh-ih)/2:color=0xF6F7F5,setsar=1[v]" \
 -map "[v]" -t 3.2 $X $W/s11.mp4
ffmpeg -v error -y -loop 1 -i screens/passport-stamped.png -filter_complex \
 "[0:v]fps=30,crop=1170:1170:0:'640+2000*(1-cos(PI*clip((t-1.4)/0.9,0,1)))/2',scale=1080:1080:flags=lanczos,setsar=1[v]" \
 -map "[v]" -t 4.6 $X $W/s12.mp4

# Join with short dissolves. The caption times in HeroFilm.tsx follow these.
D=0.25
set -- 2.2 2.6 1.8 2.8 2.0 3.0 2.4 2.6 2.8 2.2 3.2 4.6
N=$#
IN=""; FC=""; i=0; off=0; prev="[0:v]"
for d in "$@"; do IN="$IN -i $W/s$((i+1)).mp4"; i=$((i+1)); done
i=1
for d in "$@"; do
 [ $i -eq $N ] && break
 off=$(echo "$off + $d - $D" | bc)
 FC="$FC${prev}[$i:v]xfade=transition=fade:duration=$D:offset=$off[x$i];"; prev="[x$i]"; i=$((i+1))
done
ffmpeg -v error -y $IN -filter_complex "${FC}${prev}format=yuv420p[v]" -map "[v]" $X cut3/master.mp4

A="-i music/bed.mp3 -af afade=t=in:d=0.4,afade=t=out:st=27.8:d=1.6,volume=0.8 -shortest"
ffmpeg -v error -y -i cut3/master.mp4 $A -map 0:v -map 1:a -vf scale=800:-2:flags=lanczos -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart $OUT/how-it-works.mp4
ffmpeg -v error -y -i cut3/master.mp4 $A -map 0:v -map 1:a -vf scale=800:-2:flags=lanczos -c:v libvpx-vp9 -crf 40 -b:v 0 -row-mt 1 -c:a libopus -b:a 80k $OUT/how-it-works.webm
ffmpeg -v error -y -ss 6.6 -i cut3/master.mp4 -frames:v 1 -vf scale=900:-2 -q:v 3 $OUT/how-it-works.jpg
rm -r $W
