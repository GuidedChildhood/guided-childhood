# The card every screen sits in for the sixth cut: a white card with the ink
# outline and the hard offset shadow, on cream with the faint ink dot grid
# (the house frame, .claude/skills/talking-head-video/motion-standard.md).
from PIL import Image, ImageDraw
INK=(26,26,46); CREAM=(255,251,238)
W,H,R,O,S=780,900,52,4,14   # content size, corner radius, outline, shadow drop
m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rounded_rectangle((0,0,W-1,H-1),R,fill=255); m.save('cardkit/mask.png')
u=Image.new('RGBA',(W+20,H+20+S),(0,0,0,0)); d=ImageDraw.Draw(u)
d.rounded_rectangle((10,10+S,W+9,H+9+S),R,fill=INK+(255,)); d.rounded_rectangle((10,10,W+9,H+9),R,fill=(255,255,255,255)); u.save('cardkit/under.png')
o=Image.new('RGBA',(W+20,H+20+S),(0,0,0,0)); ImageDraw.Draw(o).rounded_rectangle((8,8,W+11,H+11),R+2,outline=INK+(255,),width=O); o.save('cardkit/outline.png')
b=Image.new('RGB',(1200,1200),CREAM); d=ImageDraw.Draw(b)
dot=tuple(int(c*0.93+i*0.07) for c,i in zip(CREAM,INK))
for y in range(20,1200,40):
    for x in range(20,1200,40): d.ellipse((x-2,y-2,x+2,y+2),fill=dot)
b.save('cardkit/bg.png')
