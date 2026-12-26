# Film 1 of week 1: gaming rage

Made 26 December 2026 on Justin's yes to 105 credits. First cut, 31 seconds, not booked.

## Order

1. The door slams. Caption: "You made me lose!"
2. The dad with the controller. Caption: All he said was "time's up".
3. He breathes out. Caption: He's not being rude. He's mid match.
4. Real screens: the stopping point script (Say this), the parent's Yes to 30 minutes, the child's timer with "I'm done, hand it back".
5. The stage check card.

The child's line goes first and the hook line lands on the third clip, where the dad's face carries it.

## The three clips (Higgsfield, 35 credits each, five seconds, 9:16)

| Clip | Job | Made from |
| --- | --- | --- |
| Dad looks down, then to the door | e980f252-121b-4345-9076-0b4ad28b93dd | the dad's sheet as the reference picture |
| The door slams, nobody in shot | 31fd756e-36eb-4516-95da-6a56c807b35b | words only |
| Dad breathes out | 5f07186c-d569-48df-9c56-c7570e7ccd3b | the last frame of the first clip as the opening picture, which keeps the room and the jumper the same |

What worked: ask for a closed mouth and "he does not speak" in every prompt, name "the only person in the shot", and start the next clip from the last frame of the one before.

## Checked on the frames

No logo, no text, no child, no second person, no lip movement, same jumper in both dad clips. The controller has the shape of a well known one but shows no mark.

## Not checked

Nobody has watched it with sound. The music is our own track and the door slam is the clip's own sound, mixed to about 16 LUFS.

## Build

`overlays.js` draws the captions, the label and the end card (it takes the font file from the first trial's overlay script as its argument). The clips are joined with ffmpeg: acted clips scaled to 1080 by 1920 with the caption and the label on top, each screen on cream under its caption, then the end card.
