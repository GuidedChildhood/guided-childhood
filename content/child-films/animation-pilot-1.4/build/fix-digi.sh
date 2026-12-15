# fix-digi.sh BUILD OUT : two repairs to DiGi. First c5-goodbye. The model melted the star from 0.8 s to 3.9 s.
# DiGi from c5a is laid over it, backwards then forwards so it joins the shot before, eased 30 px left
# to meet the original star, and handed back to the original over four frames at 3.95 s.
B=$1; O=$2
ffmpeg -v error -y -i $B/shots/c5-goodbye-raw.mp4 -i $B/shots/c5a.mp4 -filter_complex "[1:v]trim=2.6:5.0,setpts=PTS-STARTPTS,split[f][g];[g]reverse[r];[r][f]concat=n=2:v=1,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=0.6,format=yuva444p,crop=560:660:1168:110,geq=lum='p(X,Y)':cb='p(X,Y)':cr='p(X,Y)':a='255*clip(min(min((X-if(lt(Y,395),0,40))/10,(W-1-X)/20),min(Y/20,(640-Y)/10)),0,1)*(1-clip((X-416)/4,0,1)*clip((Y-425)/12,0,1)*gt(T,3.0))*(1-clip((T-3.91)/0.16,0,1))'[p];[0:v][p]overlay=x='1168-30*clip((t-3.0)/0.9,0,1)':y=110:eval=frame:shortest=1,format=yuv420p" -c:v libx264 -crf 12 -preset medium -an $O

# DiGi's hello (a1a): for its first 0.8 s the star folds into a blob, so the shot starts after it.
if [ -f $B/shots/a1a.mp4 ] && [ ! -f $B/shots/a1a-raw.mp4 ]; then
  cp $B/shots/a1a.mp4 $B/shots/a1a-raw.mp4
  ffmpeg -v error -y -ss 0.80 -i $B/shots/a1a-raw.mp4 -c:v libx264 -crf 12 -preset medium -an $B/shots/a1a.mp4
fi
