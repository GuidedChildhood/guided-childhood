# DiGi as an online safety adviser: plan (28 November 2026)

Justin, 28 November 2026: "make DiGi as good as any high powered AI tool, a
personal adviser for children's online safety, build all recommended, keep
building in the background."

Four features, four branches, four draft PRs, merged in order by Justin.

| Order | Feature | Branch | What it adds |
| --- | --- | --- | --- |
| 1 | G, a sharper model and image reading | claude/digi-g-model-and-images | eval cases and a model comparison command; a photo can ride with a DiGi message; the image gate (below) |
| 2 | A, "Is this OK?" from a screenshot | claude/digi-a-is-this-ok | screenshot mode with warning signs, next step, words, a follow up in two days |
| 3 | B, "Something happened" | claude/digi-b-something-happened | the bad night entry: ten minutes step by step, UK reporting routes, check ins |
| 4 | C, app check before they download | claude/digi-c-app-check | "my child wants Roblox": app guide facts, recent changes, a stepped pathway, one agreement line |

## The rules every one of them keeps

- Never allow or deny. An app check, a screenshot verdict and a bad night all
  end on a pathway, never "safe" or "unsafe", never yes or no.
- DIGI_MODEL stays config. The model comparison changes a default only when
  the numbers say so, and the numbers are recorded in the PR.
- Images are never stored. The photo goes to the model for that one answer,
  the conversation keeps a line saying a photo was shared, and nothing else.
- THE IMAGE GATE, in code and in the prompt: if a photo may be a nude or
  sexual image of a child, DiGi does not analyse or keep it. It tells the
  parent not to screenshot, save or send it to anyone, us included, because
  holding it is illegal even when trying to help, and points to Report Remove
  (Childline and the IWF) and CEOP. The gate runs before any analysis: the
  parent's own words first (no model call at all), then a narrow classifier
  that can only say "stop" or "carry on". Built in G, because images must not
  be accepted without it; A adds its eval cases.
- Every helpline and URL is checked against the official source before it
  goes in (B), and listed with its source in the PR.
- No dashes in copy, Justin's voice, mobile and desktop checked.

## Not in scope

- Storing images, ever. A future "keep this as evidence" would need Justin's
  explicit yes and a DPIA line, and for indecent images it can never exist.
- Contacting anyone on the family's behalf. DiGi points to the route; the
  parent makes the report.
