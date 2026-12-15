# The series song

The sung opening (11.2 s) and sign off (7.8 s) that every Stage 1 lesson film
shares. Justin chose round two, song B, "Ready, steady, DiGi", on 15 December
2026. It replaces round one's version 2, which he had picked that morning.
The words, the research and the four takes: `lyrics-round-2.md`.

## Build

```
python3 cut-takes.py  the opening, sign off and full song out of take R2B
node passport.mjs     the passport page and the star stamp, in the app's sticker style
python3 build.py      the sung words, then work/open.mp4 and work/close.mp4
cd ../animation-pilot-1.4/build && python3 build.py song && python3 build.py songsrt
```

`pics/`, `shots/` and `work/` stay on the laptop. Every picture is remade from
the job ids below. No music goes under the teaching: only these two parts sing.

## Round one, not used now: ElevenLabs Music v2.5, four takes, 9.32 credits

| Take | Job | Cut at | |
| --- | --- | --- | --- |
| C, version 2 | 8fced423-1e17-47d1-8a0a-ee5178d6dc9d | 8.85 s | Picked first, then replaced |
| B, version 1 | 9d1d6286-76e0-4669-b0bc-2a914476bc12 | 8.31 s | |
| D, version 3 | 9c2a8932-3a69-4984-b618-60c4bf19134f | 8.24 s | |
| A | f691f039-6712-4800-b8d7-a999be63f484 | out | Line four is missing |

Speech to text still mishears two places in take C: "screens", which Justin
heard clearly, and "one more done", which it hears as "one more time".

## The pictures: 49.75 credits (64.5 agreed)

| Piece | Job | |
| --- | --- | --- |
| Still 1, the line up | 13951b8c-bcaa-4843-aff5-024f94a14060 | Nano Banana 2.1, 2k |
| Still 2, round the passport | 897208cc-fcbf-4928-b80b-5b4aae40cc10 | pages left blank on purpose |
| Still 3, the wave | a809b79e-0ec5-4b16-a327-8c55ad7d8635 | |
| Shot 1 | aeebfe80-44b6-44b1-aeaf-6379cf59f095 | Kling 3.0 pro, second go |
| Shot 2 | 31dce7c7-0455-4cb7-af5a-a61d58f842ae | Kling 3.0 pro, second go |
| Shot 3 | f13be072-9cb2-424b-b758-05af3ed598c8 | Kling 3.0 pro, first go |
| Shot 1, not used | 3ec791a0-9354-409c-8158-1d2a9f31e7be | Nova grew pointed teeth, DiGi flapped |
| Shot 2, not used | 92e9288a-4d66-44fd-9965-6a11f2feef9e | Nova grew pointed teeth |

The same three shots fit song B: friends arrive, the stamp lands on the second
"stamp", then a push in on the wave for "Ready, steady, DiGi". In the sign off
the wave plays forwards then back, because it is shorter than the song.

When cutting sung words, find where the S starts: "Screens" and "Stamp" both
begin a tenth of a second before the beat, and the first cut clipped them.

What made the second goes work, for every later shot with the Planet Friends:

- DiGi: "one solid piece of hard plastic, like a toy star; its five points are
  stiff and stay exactly where they are; it has no limbs".
- Nova: "its mouth is a thin closed curved line that never opens". Any laughing
  or talking in the prompt brings the teeth.
- Ask for small slow movements. "Skip and bounce" is what broke the first go.
- DiGi drifts from gold to mustard over five seconds. `build.py` lifts only his
  colour back.
