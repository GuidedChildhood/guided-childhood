#!/bin/zsh
# sheet.sh shots/NAME.mp4 -> work/NAME-sheet.png (10 frames) and a colour drift line
f=$1; n=${f:t:r}; mkdir -p work
ffmpeg -v error -y -i $f -vf "fps=2,scale=384:-1,tile=5x2" -frames:v 1 work/$n-sheet.png
ffmpeg -v error -i $f -vf "fps=5,signalstats,metadata=print:file=-" -f null - 2>/dev/null | awk -F= '/UAVG/{u[NR]=$2} /VAVG/{v[++k]=$2} END{min=999;max=0;for(i=1;i<=k;i++){if(v[i]<min)min=v[i];if(v[i]>max)max=v[i]}; printf "VAVG range %.1f to %.1f (spread %.1f)\n",min,max,max-min}'
