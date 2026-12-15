# Homepage hero film (15 December 2026)

A 19 second silent loop for the homepage hero: one worry, start to sorted, in
four steps. Ask DiGi what is hard, get the words to say, your child sees the
timer, check in until it is sorted.

- Screens: recordings of the real product with the example family (Ava, 9),
  from the walkthrough engine, `../2026-10-09-digi-shorts/assets/rec`.
- Hands: two generated plates in `plates/`, an adult's and a child's, no face.
  Justin chose generated hands on 15 December 2026. The caption strip says
  "An example family. Real app screens." on every frame.
- The timer beat stops before the end card, which carries a line the shorts
  checklist keeps off film.
- Build: `sh build.sh` writes the mp4, webm and still to `public/hero-film`.
- Shown by `components/marketing/HeroFilm.tsx`. A visitor who asks for less
  motion gets the still.

This is a hero loop, so it has no end card, music or tracker rail. A film for
social still goes through the full product-shorts checklist.
