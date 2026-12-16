#!/bin/sh
# Eighth cut (16 December 2026). Justin on the seventh: "I love the check in,
# fix it, learn", the first screen needs to grip, and the check in screen sat
# off centre in the phone. So the film now opens on the fight in the parent's
# own words, answered by the three panels, and closes on the same three; and
# the check in screens are recut from the recording with a vertical scroll
# only, so they sit square in the phone.
#
# Seventh cut (16 December 2026). Justin asked for Apple's own demo films as the
# reference. Three of Apple's how to films were studied frame by frame (README,
# "Seventh cut"). Taken from them, as structure only: the canvas travels in one
# direction between beats instead of dissolving, and the film closes on a three
# panel recap in three short lines before the last hold. Everything else is the
# sixth cut.
#
# Sixth cut (16 December 2026). Justin: "use all editing techniques to make it
# look super finished, as if Apple created it". Same story as the fifth cut,
# finished to the house motion standard: every screen that is not in a hand is
# a white card on cream that lands, drifts and leaves on eased curves; cuts sit
# on a half second grid; chapters change with a slide, shots inside a chapter
# with a short dissolve; the Passport holds at the end.
#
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
W=cut8/work; mkdir -p $W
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
# card: out source prefilter(ends in a 1170x1350 crop) seconds
# The card rises 70px into place on an ease out, the camera pushes in 4% on a
# cosine ease, and in the last 0.3s the card lifts away so the cut is in motion.
card(){
 T=$4
 ffmpeg -v error -y $2 -loop 1 -i cardkit/mask.png -loop 1 -i cardkit/under.png -loop 1 -i cardkit/outline.png -loop 1 -i cardkit/bg.png -filter_complex \
 "[0:v]$3,fps=30,scale=780:900:flags=lanczos,format=rgba[c];[1:v]format=gray[m];[c][m]alphamerge[cm];\
  [2:v][cm]overlay=10:10:shortest=1[u];[u][3:v]overlay=0:0,fade=t=in:st=0:d=0.28:alpha=1,fade=t=out:st=$(echo "$T - 0.3" | bc):d=0.3:alpha=1[cardv];\
  [4:v]fps=30,crop=1080:1080:60:60[bg];\
  [bg][cardv]overlay=x=140:y='78+70*pow(1-min(t/0.5,1),3)-90*pow(max(t-($T-0.3),0)/0.3,2)':shortest=1[f];\
  [f]scale=w='2*trunc(540*(1+0.04*(1-cos(PI*min(t/$T,1)))/2))':h=-1:eval=frame:flags=bicubic,crop=1080:1080,setsar=1[v]" \
 -map "[v]" -t $T $X $W/$1.mp4
}

# THE OPENING: three lines land one after another, then the three panels rise over them.
ffmpeg -v error -y -loop 1 -i cardkit/bg.png -loop 1 -i cardkit/open-1.png -loop 1 -i cardkit/open-2.png -loop 1 -i cardkit/open-3.png \
 -loop 1 -i cardkit/recap-1.png -loop 1 -i cardkit/recap-2.png -loop 1 -i cardkit/recap-3.png -filter_complex \
 "[0:v]fps=30,crop=1080:1080:60:60[bg];\
  [1:v]format=rgba,fade=t=in:st=0.10:d=0.3:alpha=1[l1];[2:v]format=rgba,fade=t=in:st=0.45:d=0.3:alpha=1[l2];[3:v]format=rgba,fade=t=in:st=0.80:d=0.3:alpha=1[l3];\
  [bg][l1]overlay=x=0:y='255+40*pow(1-clip((t-0.10)/0.45,0,1),3)'[a];\
  [a][l2]overlay=x=0:y='445+40*pow(1-clip((t-0.45)/0.45,0,1),3)'[b];\
  [b][l3]overlay=x=0:y='635+40*pow(1-clip((t-0.80)/0.45,0,1),3)'[c];\
  [c][4:v]overlay=x=0:y='1080*pow(1-clip((t-2.5)/0.5,0,1),3)'[d];\
  [d][5:v]overlay=x=360:y='1080*pow(1-clip((t-2.62)/0.5,0,1),3)'[e];\
  [e][6:v]overlay=x=720:y='1080*pow(1-clip((t-2.74)/0.5,0,1),3)',setsar=1[v]" \
 -map "[v]" -t 4.3 $X $W/o1.mp4
# THE CHECK IN THAT REMEMBERS
card c1 "-i $R/followup.mp4" "trim=0:2.4,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1170:1350:0:1130" 2.8
press c2 adult 545 70 830 1780 screens/checkin-ask-before.png screens/checkin-ask-after.png 0.55 0.96 1.9 0.45 3.3
# KEEP FINDING SOLUTIONS
press s1 adult 545 70 830 1780 screens/digi-before.png screens/digi-after.png 0.55 0.96 1.9 0.45 2.8
card s2 "-i $R/short-chat.mp4" "trim=3.4:7,setpts=PTS-STARTPTS,crop=1170:1350:0:40" 2.8
card s4 "-loop 1 -i screens/script-say.png" "crop=1170:1350:0:810" 2.8
card s5 "-loop 1 -i screens/settings-parental-controls-iphone.png" "crop=1170:1350:0:'2350+1500*(1-cos(PI*clip((t-0.6)/1.6,0,1)))/2'" 2.8
press s6 child 565 66 790 1790 screens/jobs1-before.png screens/jobs1-after.png 1.70 2.80 1.0 0.5 2.8
card s7 "-loop 1 -i screens/jobs1-after.png" "crop=1170:1350:0:1182" 2.3
press s9 adult 545 70 830 1780 screens/timer-before.png screens/timer-before.png 0.55 1.50 1.0 0.45 2.8
card s10 "-i $R/timer-running.mp4" "trim=0:3,setpts=PTS-STARTPTS,crop=1170:1350:0:0" 2.3
# OFF THE LIST
hands s11 adult 545 70 830 1780 "-i $R/checkin-great.mp4" "trim=0.6:3.8,setpts=PTS-STARTPTS,crop=1170:2532:0:468" 0 2.8
card s12 "-i $R/checkin-great.mp4" "trim=6.9:7.9,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1170:1350:0:1650" 2.3
# EVERY DAY
card p1 "-loop 1 -i screens/today-path.png" "crop=1170:1350:0:'20+2900*(1-cos(PI*clip((t-0.7)/2.0,0,1)))/2'" 3.3
card p2 "-loop 1 -i screens/day-tick.png" "crop=1170:1350:0:610" 2.3
# THE LEARNING, and the hold on the Passport
card s13 "-loop 1 -i screens/lesson-title.png" "crop=1170:1350:0:'258+872*(1-cos(PI*clip((t-0.5)/1.1,0,1)))/2'" 2.8
press s14 child 565 66 790 1790 screens/lesson-q-before.png screens/lesson-q-after.png 1.70 2.80 1.0 0.5 2.8
# The recap: three panels rise one after another, ink, white, butter.
ffmpeg -v error -y -loop 1 -i cardkit/bg.png -loop 1 -i cardkit/recap-1.png -loop 1 -i cardkit/recap-2.png -loop 1 -i cardkit/recap-3.png -filter_complex \
 "[0:v]fps=30,crop=1080:1080:60:60[bg];\
  [bg][1:v]overlay=x=0:y='1080*pow(1-clip(t/0.5,0,1),3)'[a];\
  [a][2:v]overlay=x=360:y='1080*pow(1-clip((t-0.12)/0.5,0,1),3)'[b];\
  [b][3:v]overlay=x=720:y='1080*pow(1-clip((t-0.24)/0.5,0,1),3)',setsar=1[v]" \
 -map "[v]" -t 3.3 $X $W/r1.mp4
ffmpeg -v error -y -loop 1 -i screens/passport-stamped.png -loop 1 -i cardkit/mask.png -loop 1 -i cardkit/under.png -loop 1 -i cardkit/outline.png -loop 1 -i cardkit/bg.png -filter_complex \
 "[0:v]crop=1170:1350:0:'640+1930*(1-cos(PI*clip((t-1.3)/1.0,0,1)))/2',fps=30,scale=780:900:flags=lanczos,format=rgba[c];[1:v]format=gray[m];[c][m]alphamerge[cm];\
  [2:v][cm]overlay=10:10:shortest=1[u];[u][3:v]overlay=0:0,fade=t=in:st=0:d=0.28:alpha=1[cardv];[4:v]fps=30,crop=1080:1080:60:60[bg];\
  [bg][cardv]overlay=x=140:y='78+70*pow(1-min(t/0.5,1),3)':shortest=1[f];\
  [f]scale=w='2*trunc(540*(1+0.05*(1-cos(PI*min(t/3.2,1)))/2))':h=-1:eval=frame:flags=bicubic,crop=1080:1080,setsar=1[v]" \
 -map "[v]" -t 4.5 $X $W/s15.mp4

# The join. Every shot starts on a half second: its length is a multiple of
# 0.5 plus the overlap into the next. Inside a chapter the canvas travels up (0.3), a
# slide (0.3) where the chapter changes. HeroFilm.tsx follows these starts.
NAMES="o1 c1 c2 s1 s2 s4 s5 s6 s7 s9 s10 s11 s12 p1 p2 s13 s14 r1 s15"
DUR="4.3 2.8 3.3 2.8 2.8 2.8 2.8 2.8 2.3 2.8 2.3 2.8 2.3 3.3 2.3 2.8 2.8 3.3 4.5"
I=${INSIDE:-smoothup}
TR="smoothleft $I smoothleft $I $I $I $I $I $I $I smoothleft $I smoothleft $I smoothleft $I $I smoothleft"
D=0.3
IN=""; for n in $NAMES; do IN="$IN -i $W/$n.mp4"; done
set -- $DUR; N=$#
FC=""; i=1; off=0; prev="[0:v]"
for d in "$@"; do
 [ $i -eq $N ] && break
 off=$(echo "$off + $d - $D" | bc)
 tr=$(echo $TR | cut -d' ' -f$i)
 echo "shot $((i+1)) starts $off ($tr)"
 FC="$FC${prev}[$i:v]xfade=transition=$tr:duration=$D:offset=$off[x$i];"; prev="[x$i]"; i=$((i+1))
done
ffmpeg -v error -y $IN -filter_complex "${FC}${prev}format=yuv420p[v]" -map "[v]" $X cut8/master.mp4

A="-i music/bed.mp3 -i music/bed.mp3 -filter_complex [1:a][2:a]acrossfade=d=3,afade=t=in:d=0.5,afade=t=out:st=48.0:d=2.4,volume=0.8[a]"
ffmpeg -v error -y -i cut8/master.mp4 $A -map 0:v -map "[a]" -shortest -vf scale=800:-2:flags=lanczos -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart $OUT/how-it-works.mp4
ffmpeg -v error -y -i cut8/master.mp4 $A -map 0:v -map "[a]" -shortest -vf scale=800:-2:flags=lanczos -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -c:a libopus -b:a 80k $OUT/how-it-works.webm
ffmpeg -v error -y -ss 15.4 -i cut8/master.mp4 -frames:v 1 -vf scale=900:-2 -q:v 3 $OUT/how-it-works.jpg
