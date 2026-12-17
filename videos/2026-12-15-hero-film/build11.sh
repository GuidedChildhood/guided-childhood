#!/bin/sh
# Eleventh cut (17 December 2026). Justin: the film opened on the OLD homepage
# in the hand ("Get Started" in the header, "ready before 16"). The homepage
# changed in PR 2055 and PR 2060, so:
# - screens/homepage-top.png is the homepage from main at 390 wide: the header
#   is the logo, the menu and Log in, the new line, the small print and the
#   drawn cover. screens/stage-check-q1.png is the stage check's first
#   question, whose promise line now says the same (app/(marketing)/starter-pack).
#   Same hand plate, same press, same camera move.
# - The intro starts at the line (START=1.0 in make-intro.mjs): the window on
#   the page already opens on the drawn cover, so the logo alone on cream was a
#   second of nothing. The line is now "ready for each step up to 16". Every
#   later shot starts a second earlier; HeroFilm.tsx's cues moved with it and
#   the page plays the film from 0.
# - The three panels no longer rise over half read text, which read as a
#   broken frame: the lines fade first, then the panels rise into a clear
#   field, the way the recap near the end does.
# Run make-intro.mjs (START=1.0 FRAMES=114), make-mini.mjs (dev server on
# 3111) and make-fin.mjs first.
#
# Tenth cut (16 December 2026). Justin: "perfect", and make the ending "more
# like a CTA, check your child's stage", with the 16, the apps floating round
# it, device settings now set up and a child taught what to look out for. So a
# new last shot (fin, drawn by make-fin.mjs) follows the small passport: the 16
# is underlined, four glass notifications drop in with the platforms' marks
# and a tick, then they settle above the homepage's own button (second pass,
# same day: the site's colours, the squiggle, the marks, at Justin's ask).
# Run make-mini.mjs (dev server on 3111), make-fin.mjs and make-intro.mjs first.
#
# Evening, 16 December: Justin, "we always zoom in, are there better types of
# cuts or zooms to add excitement". Every shot used to push in. Now the camera
# has seven moves (cam, below) and neighbouring shots never share one: a push,
# a pull back, a drift left or right, a tilt, and a snap in on a tapped stop.
# A tapped stop zooms through into the part it opens, and two chapter changes
# are a blurred whip. No shot changed length, so HeroFilm.tsx's cues stand.
# The poster is now a drawn cover (make-cover.mjs), not a frame of the film.
#
# Same evening: Justin prefers the adult hand, so the two presses that used
# the child's hand (the job tick and the lesson answer) use the adult clip, and
# the opening and the cover carry the 3D DiGi rather than the flat app icon.
# The signature line on the passport's 16 page is hidden in the recording.
#
# Later the same day, on Justin's notes: the three panels take the site's
# pastel stage colours; every close up is the phone itself, zoomed in, its
# rails running off the frame, with a slow push (it was a white card); and the
# thumb moves at the speed it was filmed, in and out, with no frozen hold.
#
# Ninth cut (16 December 2026). Justin: after the opening show the path, open
# each part from its stop on the path, show the lessons by class, and end on
# the small passport flicking open slowly, a page a stage, each friend stamped,
# with the years. The path is now the spine: a ring opens on a stop, and the
# part it leads to follows. The settings guide, the day's tick and two follow
# up shots are out to keep the length.
#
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
W=cut11/work; mkdir -p $W
X="-r 30 -c:v libx264 -crf 15 -pix_fmt yuv420p"

# cam: move seconds amount -> the last filters of a shot, a 1080 square out.
#   in push, out pull back, right / left drift, down / up tilt, punch snap in.
cam(){
 E="(1-cos(PI*min(t/$2,1)))/2"; A=$3; P=$(echo "1080*$A" | bc -l); H=$(echo "$P/2" | bc -l); S=$(echo "2*(540*(1+$A)+0.5)/1" | bc)
 case $1 in
  in)    echo "scale=w='2*trunc(540*(1+$A*$E))':h=-1:eval=frame:flags=bicubic,crop=1080:1080";;
  out)   echo "scale=w='2*trunc(540*(1+$A-$A*$E))':h=-1:eval=frame:flags=bicubic,crop=1080:1080";;
  punch) echo "scale=w='2*trunc(540*(1+$A*(1-pow(1-min(t/0.45,1),3))+0.025*t/$2))':h=-1:eval=frame:flags=bicubic,crop=1080:1080";;
  right) echo "scale=$S:$S:flags=bicubic,crop=1080:1080:'$P*$E':$H";;
  left)  echo "scale=$S:$S:flags=bicubic,crop=1080:1080:'$P-$P*$E':$H";;
  down)  echo "scale=$S:$S:flags=bicubic,crop=1080:1080:$H:'$P*$E'";;
  up)    echo "scale=$S:$S:flags=bicubic,crop=1080:1080:$H:'$P-$P*$E'";;
 esac
}
# press: out who x y w h before after handfrom handto slow hold seconds
# press: out hand X Y W H before after start end swap move dur
# The thumb comes in, presses and goes back at the speed it was filmed, with
# no frozen hold: the clip plays forwards from start to end, then the same
# stretch backwards, so the turn is seamless. (It used to be a short stretch
# slowed to half speed and frozen, which is what read as fake. Justin, 16
# December 2026: "make sure the hand movement looks real".) The screen swaps
# at `swap` seconds, when the thumb is down.
press(){
 ffmpeg -v error -y -loop 1 -t ${13} -i $7 -loop 1 -t ${13} -i $8 -ss $9 -t 0$(echo "${10} - $9" | bc -l) -i hands/$2.mp4 -filter_complex \
 "[0:v]fps=30,scale=$5:$6:force_original_aspect_ratio=increase,crop=$5:$6:(iw-$5)/2:0,setsar=1[a];\
  [1:v]fps=30,scale=$5:$6:force_original_aspect_ratio=increase,crop=$5:$6:(iw-$5)/2:0,setsar=1[b];\
  [a][b]xfade=transition=fade:duration=0.14:offset=${11}[r];\
  color=black:s=1920x1920:r=30[bg];[bg][r]overlay=$3:$4:shortest=1[u];\
  [2:v]fps=30,scale=1920:1920:flags=lanczos,split[f][f2];[f2]reverse[rv];\
  [f][rv]concat=n=2:v=1,tpad=stop_mode=clone:stop_duration=6,\
  chromakey=0x20F020:0.20:0.06,despill=green[p];\
  [u][p]overlay=shortest=1,$(cam ${12} ${13} 0.14),setsar=1[v]" \
 -map "[v]" -t ${13} $X $W/$1.mp4
}
hands(){
 ffmpeg -v error -y $7 -ss $9 -i hands/$2.mp4 -filter_complex \
 "[0:v]$8,fps=30,scale=$5:$6:force_original_aspect_ratio=increase,crop=$5:$6:(iw-$5)/2:0,setsar=1[r];\
  color=black:s=1920x1920:r=30[bg];[bg][r]overlay=$3:$4:shortest=1[u];\
  [1:v]fps=30,scale=1920:1920:flags=lanczos,chromakey=0x20F020:0.20:0.06,despill=green[p];\
  [u][p]overlay=shortest=1,$(cam ${11:-in} ${10} 0.14),setsar=1[v]" \
 -map "[v]" -t ${10} $X $W/$1.mp4
}
# card: out source prefilter(ends in a 1170x1350 crop) seconds move
# The card rises 70px into place on an ease out, the camera pushes in 4% on a
# cosine ease, and in the last 0.3s the card lifts away so the cut is in motion.
card(){
 T=$4
 ffmpeg -v error -y $2 -loop 1 -i cardkit/phone-frame.png -loop 1 -i cardkit/bg.png -filter_complex \
 "[0:v]$3,fps=30,scale=936:1080:flags=lanczos,setsar=1[c];[2:v]fps=30,crop=1080:1080:60:60[bg];\
  [bg][c]overlay=72:0:shortest=1[u];[u][1:v]overlay=0:0[f];\
  [f]$(cam ${5:-in} $T 0.09),setsar=1[v]" \
 -map "[v]" -t $T $X $W/$1.mp4
}

# THE OPENING: three lines land one after another, then the three panels rise over them.
ffmpeg -v error -y -loop 1 -i cardkit/bg.png -loop 1 -i cardkit/open-1.png -loop 1 -i cardkit/open-2.png -loop 1 -i cardkit/open-3.png \
 -loop 1 -i cardkit/recap-1.png -loop 1 -i cardkit/recap-2.png -loop 1 -i cardkit/recap-3.png -filter_complex \
 "[0:v]fps=30,crop=1080:1080:60:60[bg];\
  [1:v]format=rgba,fade=t=in:st=0.10:d=0.3:alpha=1,fade=t=out:st=1.95:d=0.3:alpha=1[l1];[2:v]format=rgba,fade=t=in:st=0.45:d=0.3:alpha=1,fade=t=out:st=2.0:d=0.3:alpha=1[l2];[3:v]format=rgba,fade=t=in:st=0.80:d=0.3:alpha=1,fade=t=out:st=2.05:d=0.3:alpha=1[l3];\
  [bg][l1]overlay=x=0:y='255+40*pow(1-clip((t-0.10)/0.45,0,1),3)'[a];\
  [a][l2]overlay=x=0:y='445+40*pow(1-clip((t-0.45)/0.45,0,1),3)'[b];\
  [b][l3]overlay=x=0:y='635+40*pow(1-clip((t-0.80)/0.45,0,1),3)'[c];\
  [c][4:v]overlay=x=0:y='1080*pow(1-clip((t-2.5)/0.5,0,1),3)'[d];\
  [d][5:v]overlay=x=360:y='1080*pow(1-clip((t-2.62)/0.5,0,1),3)'[e];\
  [e][6:v]overlay=x=720:y='1080*pow(1-clip((t-2.74)/0.5,0,1),3)',setsar=1[v]" \
 -map "[v]" -t 4.3 $X $W/o1.mp4
# node: out x y   A stop on the path is tapped: the path card sits still on
# that stop and a butter ring opens on it (cardkit/ring-*.png).
node(){
 Y0=$(echo "y=$3-675; if (y<0) y=0; if (y>3186) y=3186; y" | bc)
 ffmpeg -v error -y -loop 1 -i screens/today-path.png -itsoffset 0.3 -framerate 30 -i cardkit/ring-%02d.png -loop 1 -i cardkit/phone-frame.png -loop 1 -i cardkit/bg.png -filter_complex \
 "[0:v]crop=1170:1350:0:$Y0,fps=30[s];[s][1:v]overlay=x=$2-180:y=$3-$Y0-180:eof_action=pass,scale=936:1080:flags=lanczos,setsar=1[c];[3:v]fps=30,crop=1080:1080:60:60[bg];\
  [bg][c]overlay=72:0:shortest=1[u];[u][2:v]overlay=0:0,\
  $(cam punch 1.3 0.10),setsar=1[v]" \
 -map "[v]" -t 1.3 $X $W/$1.mp4
}

# THE PATH, the spine of the film: every part below is opened from a stop on it.
# The very first shot (Justin, 16 December 2026: "start with iPhone and hand
# with Guided Childhood home page then clicking get started"). The real
# homepage at phone width in the hand; the thumb presses its button, Find my
# child's stage, and the real first question of the stage check answers it.
# The opening before it (make-intro.mjs): the logo, what we do, the grid of apps.
ffmpeg -v error -y -framerate 30 -i intro/f%03d.png -t 3.8 $X $W/in.mp4

press o0 adult 545 70 830 1780 screens/homepage-top.png screens/stage-check-q1.png 0.30 1.60 0.72 in 3.3

card pA "-loop 1 -i screens/today-path.png" "crop=1170:1350:0:'20+2900*(1-cos(PI*clip((t-0.7)/2.0,0,1)))/2'" 3.3 out
# CHECK IN
node n1 399 816
card c1 "-i $R/followup.mp4" "trim=0:2.4,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1170:1350:0:1130" 2.8 right
press c2 adult 545 70 830 1780 screens/checkin-ask-before.png screens/checkin-ask-after.png 0.30 1.60 0.72 out 3.3
# FIX IT: ask DiGi, the words, quests and the time they earn
node n2 399 3516
press s1 adult 545 70 830 1780 screens/digi-before.png screens/digi-after.png 0.30 1.60 0.72 in 2.8
card s2 "-i $R/short-chat.mp4" "trim=3.4:7,setpts=PTS-STARTPTS,crop=1170:1350:0:40" 2.8 left
node n3 429 2190
card s4 "-loop 1 -i screens/script-say.png" "crop=1170:1350:0:810" 2.8 punch
node n4 750 2634
press s6 adult 545 70 830 1780 screens/jobs1-before.png screens/jobs1-after.png 0.30 1.60 0.72 out 2.8
press s9 adult 545 70 830 1780 screens/timer-before.png screens/timer-before.png 0.30 1.60 0.72 right 2.8
# OFF THE LIST
hands s11 adult 545 70 830 1780 "-i $R/checkin-great.mp4" "trim=0.6:3.8,setpts=PTS-STARTPTS,crop=1170:2532:0:468" 0 2.8
card s12 "-i $R/checkin-great.mp4" "trim=6.9:7.9,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,crop=1170:1350:0:1650" 2.3 out
# LEARN: the lessons by age and key stage, then a lesson's quick check
card L1 "-loop 1 -i screens/lessons-classes.png" "crop=1170:1350:0:'30+3870*(1-cos(PI*clip((t-1.0)/1.7,0,1)))/2'" 3.8 left
press s14 adult 545 70 830 1780 screens/lesson-q-before.png screens/lesson-q-after.png 0.30 1.60 0.72 in 2.8
# THE PASSPORT: its stop, then the page for every stage with its school year
node n5 585 3078
card pp "-loop 1 -i screens/passport-years.png" "crop=1170:1350:0:'280+440*(1-cos(PI*clip((t-0.8)/1.2,0,1)))/2'" 3.3 right
# The recap: three panels rise one after another, in the site's pastel stage colours.
ffmpeg -v error -y -loop 1 -i cardkit/bg.png -loop 1 -i cardkit/recap-1.png -loop 1 -i cardkit/recap-2.png -loop 1 -i cardkit/recap-3.png -filter_complex \
 "[0:v]fps=30,crop=1080:1080:60:60[bg];\
  [bg][1:v]overlay=x=0:y='1080*pow(1-clip(t/0.5,0,1),3)'[a];\
  [a][2:v]overlay=x=360:y='1080*pow(1-clip((t-0.12)/0.5,0,1),3)'[b];\
  [b][3:v]overlay=x=720:y='1080*pow(1-clip((t-0.24)/0.5,0,1),3)',setsar=1[v]" \
 -map "[v]" -t 3.3 $X $W/r1.mp4
# THE LAST SHOT: the small passport from the passport page (PassportMini, the
# real component, recorded frame by frame into mini/), slowed to 0.8 speed. It
# opens a page a stage, each friend stamped, and rests on sixteen, signed.
# A pop up rises under each page as it lands (make-pops.mjs): the stage's
# ages, its device and its three key points, in the homepage's own words.
POPS=""; PF=""; prev="[f0]"; k=1
for a in 2.0 3.3 4.6 5.9 7.2; do
 POPS="$POPS -loop 1 -i cardkit/pop-$k.png"
 PF="$PF[$((k+1)):v]format=rgba,fade=t=in:st=$a:d=0.18:alpha=1,fade=t=out:st=$(echo "$a+1.08" | bc):d=0.15:alpha=1[p$k];${prev}[p$k]overlay=x=0:y='770+34*pow(1-clip((t-$a)/0.3,0,1),3)':enable='between(t,$a,$(echo "$a+1.25" | bc))'[f$k];"
 prev="[f$k]"; k=$((k+1))
done
ffmpeg -v error -y -loop 1 -i cardkit/bg.png -framerate 30 -i mini/f%03d.png $POPS -filter_complex \
 "[0:v]fps=30,crop=1080:1080:60:60[bg];[1:v]setpts=1.25*PTS,fps=30,scale=1360:-1:flags=lanczos,format=rgba,fade=t=in:st=0:d=0.4:alpha=1,tpad=stop_mode=clone:stop_duration=3[m];\
  [bg][m]overlay=x=-412:y='20+40*pow(1-min(t/0.6,1),3)':shortest=1[f0];${PF}${prev}null[f];\
  [f]scale=w='2*trunc(540*(1+0.06*(1-cos(PI*min(t/9.5,1)))/2))':h=-1:eval=frame:flags=bicubic,crop=1080:1080,setsar=1[v]" \
 -map "[v]" -t 9.3 $X $W/pm.mp4

# The call to action (make-fin.mjs): already a finished 1080 square frame.
ffmpeg -v error -y -framerate 30 -i fin/f%03d.png -t 7.5 $X $W/fin.mp4

# The join. Every shot starts on a half second: its length is a multiple of
# 0.5 plus the overlap into the next. Inside a chapter the canvas travels up (0.3), a
# slide (0.3) where the chapter changes. HeroFilm.tsx follows these starts.
NAMES="in o0 o1 pA n1 c1 c2 n2 s1 s2 n3 s4 n4 s6 s9 s11 s12 L1 s14 n5 pp r1 pm fin"
DUR="3.8 3.3 4.3 3.3 1.3 2.8 3.3 1.3 2.8 2.8 1.3 2.8 1.3 2.8 2.8 2.8 2.3 3.8 2.8 1.3 3.3 3.3 9.3 7.5"
I=${INSIDE:-smoothup}
TR="smoothup fade smoothleft fade zoomin $I fade zoomin $I fade zoomin fade zoomin $I hblur $I hblur $I fade zoomin smoothleft smoothleft smoothleft"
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
ffmpeg -v error -y $IN -filter_complex "${FC}${prev}format=yuv420p[v]" -map "[v]" $X cut11/master.mp4

A="-i music/bed.mp3 -i music/bed.mp3 -i music/bed.mp3 -filter_complex [1:a][2:a]acrossfade=d=3[m];[m][3:a]acrossfade=d=3,afade=t=in:d=0.5,afade=t=out:st=66.9:d=2.5,volume=0.8[a]"
ffmpeg -v error -y -i cut11/master.mp4 $A -map 0:v -map "[a]" -shortest -vf scale=800:-2:flags=lanczos -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart $OUT/how-it-works.mp4
ffmpeg -v error -y -i cut11/master.mp4 $A -map 0:v -map "[a]" -shortest -vf scale=800:-2:flags=lanczos -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -c:a libopus -b:a 80k $OUT/how-it-works.webm
# The poster (how-it-works.jpg, the drawn cover) is kept exactly as it is.
