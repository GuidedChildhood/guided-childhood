# Series song, round two: new words

Justin, 15 December 2026: the words need to be better. He asked for DiGi and
the Planet Friends by name, learning to use screens, every stage from 4 to 16,
safe online, balanced with real play and talk, earning a stage, ready for
school, and a properly catchy rhyming tune.

Nothing is generated. He picks the words first, then agrees the cost.

## What the research says, and what we did with it

| Finding | Where from | In the song |
| --- | --- | --- |
| Tunes that stick are faster, with an easy overall shape and one unusual jump | Jakubowski and others, 2016, pop songs and adults, so a guide and not proof for children | 132 beats a minute, up from 120. One leap, on "DiGi!" |
| Young children sing best in a small range, few notes, few words, lots of repeating | Music and the Child, a teaching textbook | Five or six notes. One hook line that comes back every time |
| Echo and call and answer get children singing on their own | The same textbook | The friends answer DiGi's lines |
| Actions help with beat and remembering words | The same textbook | Claps after the hook, fingers up for the counting |
| Words must be easy for a young mouth to say | Bob the Builder's songwriter, in an interview | Short words. No "screens as we", which speech to text misheard in the last takes |
| Short phrases repeated across episodes become something families use at home | PBS, on Daniel Tiger | "Ready, steady, DiGi!" opens and closes every film |

## Version A: Ready, steady, DiGi (recommended)

**Opening**

> Here comes DiGi! *(Here comes DiGi!)*
> Here come the Planet Friends!
> Learn a little, play a little,
> Talk when the screen time ends!
> Stamp by stamp and stage by stage,
> Ready, steady, DiGi! *(clap clap)*

**Sign off**

> Screens away, go out and play,
> Tell us what you learned today!
> Ready, steady, DiGi! *(clap clap)*

## Version B: The counting song

**Opening**

> Here comes DiGi! Here come the Planet Friends!
> Four, five, six and seven,
> Eight, nine, ten, eleven,
> Twelve, thirteen, fourteen, fifteen,
> Ready at sixteen! *(clap clap)*

**Sign off**

> One more stamp, hip hip hooray!
> Screens away, go out and play!

## Version C: closest to Justin's own words

**Opening**

> Here comes DiGi! Here come the Planet Friends!
> Time to learn to use our screens,
> From age four to big sixteen!
> Play for real and talk it through,
> There's a stamp in here for you!

**Sign off**

> Stamp it, stamp it, one more done,
> Off you go and have some fun!

## The full song, about 50 seconds

Version A is the chorus and Version B is the middle, so the full song holds
both. It can be its own sing along film. The weekly opening and sign off are
cut from it, so the tune is always the same one.

> **Chorus**
> Here comes DiGi! *(Here comes DiGi!)*
> Here come the Planet Friends!
> Learn a little, play a little,
> Talk when the screen time ends!
> Stamp by stamp and stage by stage,
> Ready, steady, DiGi! *(clap clap)*
>
> **Verse**
> If a screen says boo to you,
> Here is what you need to do:
> Turn it over, go and tell!
> Turn it over, go and tell!
>
> **Counting**
> Four, five, six and seven,
> Eight, nine, ten, eleven,
> Twelve, thirteen, fourteen, fifteen,
> Ready at sixteen!
>
> **Verse**
> Build a den and kick a ball,
> Ready for school, big and small!
>
> **Sign off**
> Screens away, go out and play,
> Tell us what you learned today!
> Ready, steady, DiGi! *(clap clap)*

## Choices worth knowing

- "Earn a stage" became "stamp by stamp and stage by stage". A finished film
  counts towards the Stage 1 passport. It does not earn a whole stage by itself.
- "Safe online" is sung as what to do, "turn it over, go and tell". A song
  cannot promise that a child will be safe.
- "Ready for school" is in the full song only. The opening has no room for it.
- The pictures already made suit any of the three: friends arrive, passport and
  stamp, everyone waves. They cover about ten seconds, so the opening has to
  sing in ten seconds or less. Not tested until there is a take.

## Cost, quoted 15 December 2026

| What | Credits |
| --- | --- |
| Four takes of the full song, 50 seconds each | 29.08 |
| Four takes of the opening and sign off only, 18 seconds each | 10.48 |

## Made, 15 December 2026: four takes of the full song, 29.08 credits

ElevenLabs Music v2.5, 50 seconds. Checked by speech to text, not by ear.

| Take | Job | Words |
| --- | --- | --- |
| **R2B, recommended** | 54e1a4e8-e3a9-49ca-9517-0f3acef1187a | Every line there. DiGi's name right in the short cuts. A voice echoed the end of "sixteen", which sounded like "team". Covered in the full song by its own clap, so it is now three claps |
| R2A, second | e2650712-9528-45cc-9f93-8f4f9b90ab00 | Every line there. Name heard as "DG", "screens away" as "screams away", two small stutters |
| R2C, out | 347f19a0-1663-478a-af11-e256c0d15501 | "Stamp by stamp" sung as something else, several repeats |
| R2D, out | b5b04e49-f259-49f3-8b24-c89999ebb38a | "Learn a little, play a little" is missing |

Every take has a few seconds of music before the singing, and the chorus runs
13 seconds. So `cut-takes.py` makes a weekly opening without "Learn a little,
play a little, talk when the screen time ends", with its joins on the beat:
B opening 11.2 s, B sign off 7.8 s, full song 47.8 s. The pictures cover about
ten seconds and five seconds, so both need slowing slightly to fit.
