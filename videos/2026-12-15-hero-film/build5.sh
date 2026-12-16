#!/bin/sh
# Fifth cut of the homepage hero film (16 December 2026). Justin: open on a
# quick walk through of the check in that remembers, keep finding solutions
# until the worry drops off the list, show the daily path, and end on how
# children learn social media. Built on the fourth cut's real presses:
# In the earlier cuts a thumb drifted over the screen. Here every thumb shot is
# a press: the hand clip is cut to the moment the thumb lands, held, then run
# backwards so it lifts away, and the real screen is placed so the button the
# app really has sits under the thumb. The screen changes to what the app
# really shows after that press, at the moment of the press.
#
# Thumb landing points were measured from the clips (fraction of the screen):
#   adult: (0.63, 0.49) at 0.96s, (0.53, 0.57) at 1.50s.  child: (0.59, 0.54) at 2.8s.
# Also new: the settings guide (the real /parental-controls/iphone page).
# Run from this folder.
set -e
R=../2026-10-09-digi-shorts/assets/rec
OUT=../../public/hero-film
W=cut5/work; mkdir -p $W
X="-r 30 -c:v libx264 -crf 15 -pix_fmt yuv420p"

# press: out who x y w h before after handfrom handto slow hold seconds
press(){
 P=0$(echo "(${10} - $9) * ${11} + 0.10" | bc -l)
 ffmpeg -v error -y -loop 1 -t ${13} -i $7 -loop 1 -t ${13} -i $8 -ss $9 -t 0$(echo "${10} - $9" | bc -l) -i hands/$2.mp4 -filter_complex \
 "[0:v]fps=30,scale=$5:$6:force_original_aspect_ratio=increase,crop=$5:$6:(iw-$5)/2:0,setsar=1[a];\
  [1:v]fps=30,scale=$5:$6:force_original_aspect_ratio=increase,crop=$5:$6:(iw-$5)/2:0,setsar=1[b];\
  [a][b]xfade=transition=fade:duration=0.18:offset=$P[r];\
  color=black:s=1920x1920:r=30[bg];[bg][r]overlay=$3:$4:shortest=1[u];\
  [2:v]setpts=${11}*PTS,fps=30,scale=1920:1920:flags=lanczos,split[f][f2];[f2]reverse[rv];\
  [f]tpad=stop_mode=clone:stop_duration=${12}[fh];[fh][rv]concat=n=2:v=1,tpad=stop_mode=clone:stop_duration=6,\
  chromakey=0x20F020:0.20:0.06,despill=green[p];\
  [u][p]overlay=shortest=1,scale=w='2*trunc(540*(1+0.14*t/${13}))':h=-1:eval=frame:flags=bicubic,crop=1080:1080,setsar=1[v]" \
 -map "[v]" -t ${13} $X $W/$1.mp4
}
# hands: out who x y w h source prefilter handstart seconds  (a thumb scrolling)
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

# THE CHECK IN THAT REMEMBERS: it asks about the thing DiGi suggested last
# time, the parent presses Getting there, and it stays on the list.
tight c1 "-i $R/followup.mp4" "trim=0:2.4,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1170:1170:0:1180" 3.2
press c2 adult 545 70 830 1780 screens/checkin-ask-before.png screens/checkin-ask-after.png 0.55 0.96 1.9 0.45 3.0
# KEEP FINDING SOLUTIONS: DiGi, the words, the settings, the jobs, the timer
press s1 adult 545 70 830 1780 screens/digi-before.png screens/digi-after.png 0.55 0.96 1.9 0.45 2.6
tight s2 "-i $R/short-chat.mp4" "trim=3.4:7,setpts=PTS-STARTPTS,crop=1170:1170:0:40" 2.6
tight s4 "-loop 1 -i screens/script-say.png" "crop=1170:1170:0:900" 2.6
ffmpeg -v error -y -loop 1 -i screens/settings-parental-controls-iphone.png -filter_complex \
 "[0:v]fps=30,crop=1170:1170:0:'2350+1500*(1-cos(PI*clip((t-0.5)/2.0,0,1)))/2',scale=1080:1080:flags=lanczos,setsar=1[v]" \
 -map "[v]" -t 2.8 $X $W/s5.mp4
press s6 child 565 66 790 1790 screens/jobs1-before.png screens/jobs1-after.png 1.70 2.80 1.0 0.5 3.0
tight s7 "-loop 1 -i screens/jobs1-after.png" "crop=1170:1170:0:1362" 1.8
press s9 adult 545 70 830 1780 screens/timer-before.png screens/timer-before.png 0.55 1.50 1.0 0.45 2.6
tight s10 "-i $R/timer-running.mp4" "trim=0:3,setpts=PTS-STARTPTS,crop=1170:1170:0:0" 1.8
# OFF THE LIST: Going great, and the worry comes off
hands s11 adult 545 70 830 1780 "-i $R/checkin-great.mp4" "trim=0.6:3.8,setpts=PTS-STARTPTS,crop=1170:2532:0:468" 0 2.8
tight s12 "-i $R/checkin-great.mp4" "trim=6.9:7.9,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1065:1065:52:1935" 2.2
# EVERY DAY: the real path on Home (/ref-today-path?name=Ava), top to bottom,
# then the day's tick (/ref-day-tick?name=Ava).
ffmpeg -v error -y -loop 1 -i screens/today-path.png -filter_complex \
 "[0:v]fps=30,crop=1170:1170:0:'20+2900*(1-cos(PI*clip((t-0.7)/2.5,0,1)))/2',scale=1080:1080:flags=lanczos,setsar=1[v]" \
 -map "[v]" -t 3.6 $X $W/p1.mp4
tight p2 "-loop 1 -i screens/day-tick.png" "crop=1170:1170:0:700" 2.2
# THE LEARNING: a real Builder lesson with its curriculum chips, the child
# answers its check, then the Passport stamped to 16.
ffmpeg -v error -y -loop 1 -i screens/lesson-title.png -filter_complex \
 "[0:v]fps=30,crop=1170:1170:0:'258+872*(1-cos(PI*clip((t-0.45)/1.1,0,1)))/2',scale=1080:1080:flags=lanczos,setsar=1[v]" \
 -map "[v]" -t 2.6 $X $W/s13.mp4
press s14 child 565 66 790 1790 screens/lesson-q-before.png screens/lesson-q-after.png 1.70 2.80 1.0 0.5 2.8
ffmpeg -v error -y -loop 1 -i screens/passport-stamped.png -filter_complex \
 "[0:v]fps=30,crop=1170:1170:0:'640+2000*(1-cos(PI*clip((t-1.2)/0.9,0,1)))/2',scale=1080:1080:flags=lanczos,setsar=1[v]" \
 -map "[v]" -t 3.6 $X $W/s15.mp4

# Join with short dissolves. The caption times in HeroFilm.tsx follow these.
D=0.25
NAMES="c1 c2 s1 s2 s4 s5 s6 s7 s9 s10 s11 s12 p1 p2 s13 s14 s15"
set -- 3.2 3.0 2.6 2.6 2.6 2.8 3.0 1.8 2.6 1.8 2.8 2.2 3.6 2.2 2.6 2.8 3.6
N=$#
IN=""; for n in $NAMES; do IN="$IN -i $W/$n.mp4"; done
FC=""; i=1; off=0; prev="[0:v]"
for d in "$@"; do
 [ $i -eq $N ] && break
 off=$(echo "$off + $d - $D" | bc)
 echo "shot $((i+1)) starts $off"
 FC="$FC${prev}[$i:v]xfade=transition=fade:duration=$D:offset=$off[x$i];"; prev="[x$i]"; i=$((i+1))
done
ffmpeg -v error -y $IN -filter_complex "${FC}${prev}format=yuv420p[v]" -map "[v]" $X cut5/master.mp4

# The bed is 30 seconds and the film is about 42, so two copies are crossfaded.
A="-i music/bed.mp3 -i music/bed.mp3 -filter_complex [1:a][2:a]acrossfade=d=3,afade=t=in:d=0.4,afade=t=out:st=40.0:d=1.9,volume=0.8[a]"
ffmpeg -v error -y -i cut5/master.mp4 $A -map 0:v -map "[a]" -shortest -vf scale=800:-2:flags=lanczos -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart $OUT/how-it-works.mp4
ffmpeg -v error -y -i cut5/master.mp4 $A -map 0:v -map "[a]" -shortest -vf scale=800:-2:flags=lanczos -c:v libvpx-vp9 -crf 40 -b:v 0 -row-mt 1 -c:a libopus -b:a 80k $OUT/how-it-works.webm
ffmpeg -v error -y -ss 11.6 -i cut5/master.mp4 -frames:v 1 -vf scale=900:-2 -q:v 3 $OUT/how-it-works.jpg
