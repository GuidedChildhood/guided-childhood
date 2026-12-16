#!/bin/sh
# The advert cut of the hero film (16 December 2026). Justin: "once done can we
# also add this to the muse type advert engine so it is added to social media
# as an advert". Same shots as the tenth cut (build10.sh must have run, so
# cut10/work holds them), fewer of them, in a vertical frame with the
# homepage's captions baked in above the film, closing on the stage check hook
# word for word (ad-studio). Nothing here posts, loads or spends.
#   DIR=fin-ad BG='#FFFBEE' SUB='Three questions, no sign up.' node make-fin.mjs
#   node make-ad-captions.mjs && sh build-ad.sh
set -e
W=cut10/work; A=cut10/ad; mkdir -p $A
OUT=../../content/packs/2026-12-16-hero-film-ad/films; mkdir -p $OUT
X="-r 30 -c:v libx264 -crf 15 -pix_fmt yuv420p"
ffmpeg -v error -y -framerate 30 -i fin-ad/f%03d.png -t 7.5 $X $A/fin.mp4

# Starts: o0 0, o1 3, pA 7, c1 10, s1 12.5, s4 15, s6 17.5, s11 20, L1 22.5, pm 26, fin 35. Ends 42.5.
FILES="$W/o0.mp4 $W/o1.mp4 $W/pA.mp4 $W/c1.mp4 $W/s1.mp4 $W/s4.mp4 $W/s6.mp4 $W/s11.mp4 $W/L1.mp4 $W/pm.mp4 $A/fin.mp4"
DUR="3.3 4.3 3.3 2.8 2.8 2.8 2.8 2.8 3.8 9.3 7.5"
D=0.3
IN=""; for f in $FILES; do IN="$IN -i $f"; done
set -- $DUR; N=$#
FC=""; i=1; off=0; prev="[0:v]"
for d in "$@"; do
 [ $i -eq $N ] && break
 off=$(echo "$off + $d - $D" | bc)
 tr=smoothleft; [ $i -le 2 ] && tr=fade
 FC="$FC${prev}[$i:v]xfade=transition=$tr:duration=$D:offset=$off[x$i];"; prev="[x$i]"; i=$((i+1))
done
ffmpeg -v error -y $IN -filter_complex "${FC}${prev}format=yuv420p[v]" -map "[v]" $X $A/square.mp4

# The vertical frame: cream, the caption above (clear of the top 220 the apps
# cover), the film in the middle, the bottom 320 left empty for their buttons.
T="0 3 5.5 7 10 12.5 15 17.5 20 22.5 26 27.1 28.4 29.7 31 32.3 33.6 35.9 40.1 42.5"
CI=""; k=0; while [ $k -lt 19 ]; do CI="$CI -loop 1 -t 42.5 -i adcap/c$(printf %02d $k).png"; k=$((k+1)); done
G="[0:v][1:v]overlay=0:540[b0];"; k=0
while [ $k -lt 19 ]; do
 a=$(echo $T | cut -d' ' -f$((k+1))); z=$(echo $T | cut -d' ' -f$((k+2)))
 fd=0.2; [ $k -eq 0 ] && fd=0.01
 G="$G[$((k+2)):v]format=rgba,fade=t=in:st=$a:d=$fd:alpha=1[c$k];[b$k][c$k]overlay=0:215:enable='between(t,$a,$z)'[b$((k+1))];"
 k=$((k+1))
done
ffmpeg -v error -y -f lavfi -i color=c=0xFFFBEE:s=1080x1920:r=30:d=42.5 -i $A/square.mp4 $CI \
 -i music/bed.mp3 -i music/bed.mp3 \
 -filter_complex "${G}[b19]format=yuv420p[v];[21:a][22:a]acrossfade=d=3,afade=t=in:d=0.5,afade=t=out:st=40:d=2.4,volume=0.8[a]" \
 -map "[v]" -map "[a]" -t 42.5 -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart $OUT/hero-film-ad.mp4
ffmpeg -v error -y -ss 0.9 -i $OUT/hero-film-ad.mp4 -frames:v 1 -q:v 3 $OUT/hero-film-ad-cover.jpg
