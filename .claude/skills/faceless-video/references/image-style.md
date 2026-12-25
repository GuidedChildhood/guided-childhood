# Image style — Guided Childhood hand-drawn marker ("Style B", locked 2026-07-10)

The paste-ready style for Stage 3, matched to Justin's own reference illustration (the "Old Path" felt-tip look). Append POSITIVE to every scene prompt; pass NEGATIVE as the negative prompt. Anchor every image to the character reference so the same child appears in every scene.

## CHARACTER + STYLE ANCHOR (do this every image)
Pass the reference image into every generation so the child and the hand stay identical:
- Model: `nano_banana_pro`
- `medias: [{ "value": "e48c8d07-9c3d-4afd-85c0-4162a07fcdb9", "role": "image" }]`  (Justin's uploaded reference; role auto-coerces to "image")
- `aspect_ratio: "16:9"`, resolution 1k to test, 2k for finals.
This is what keeps the character consistent shot to shot — proven in the 1.1 tests.

## POSITIVE (append to every scene prompt)
```
Match the reference image's art style exactly: rough hand-drawn felt-tip MARKER illustration,
loose sketchy uneven black ink outlines, visible marker scribble and cross-hatch shading fill,
restrained palette of black, blue and red with the occasional orange accent, plain white paper
background, editorial hand-drawn cartoon look, expressive and simple, storybook simplicity,
centred composition. Keep the SAME child character as the reference (messy black hair, blue
hoodie); age the child to suit the lesson.
```

## NEGATIVE (pass as the negative prompt)
```
photorealistic, photograph, 3D render, smooth polished vector, digital painting, gradients,
drop shadows, ambient occlusion, depth of field, rainbow / pastel kids palette, busy background,
watermark, text, letters, signature, extra limbs, blurry
```

## Rules
- **Palette discipline:** black + blue + red (+ rare orange) on white. Do NOT let it drift to a bright rainbow/preschool palette (that was the rejected "Style A").
- **One subject, white paper background, lots of space.**
- **No text baked into images** — generators mangle letters. Caption text (the big key line) and **DiGi character animation** are dropped in at the edit/stitch step, layered over or between the doodle scenes.
- **Age the child** to the lesson's stage (a ~5-year-old for Foundation; older for later stages) while keeping the same character identity from the reference.

## To refresh the style from a new reference
Screenshot ~5 frames, ask Claude for a positive + negative style block (prompt at the bottom of the old notes), and replace the two blocks above. Keep the anchor workflow the same.
