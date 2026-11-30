# DiGi reads photos (feature G)

**Status:** PR 1746. Not live until Justin merges it. Do not post until it is merged and deployed.

## What it does, in a parent's words

"I can send DiGi a photo or a screenshot, and it reads it with what it already knows about my child. It doesn't keep the photo."

## The one problem it solves

A parent finds something on their child's tablet and cannot describe it well enough to ask about it. Now they send the picture.

## The real screens

| Screen | Route | Shot (content/marketing-briefs/digi-safety/shots/) | Scene |
| --- | --- | --- | --- |
| The photo waiting to send, with "DiGi reads this for one answer and does not keep it" | `/dashboard/digi`, camera button in the message box | `photo-read-1-before-mobile.png`, `-desktop.png` | `photo-read` |
| DiGi's answer under the photo | same | `photo-read-2-after-*.png`, `photo-read-3-more-*.png` | `photo-read` |

The made up screenshot is `lib/digi/eval-fixtures/group-chat-plans.png`: four children arranging the park. Every name in it is invented.

## Proof path for every claim

| Claim you may make | Where it is true |
| --- | --- |
| You can send DiGi a photo or a screenshot | `app/(dashboard)/dashboard/digi/DigiChat.tsx`, `pickPhoto` and `shrinkPhoto`; `app/api/digi/route.ts` reads `image` |
| DiGi does not keep the photo | `lib/digi/image-input.ts`, `PHOTO_HISTORY_NOTE`: the thread saves one line, never the image |
| The photo's location data is stripped before it leaves the phone | `shrinkPhoto` redraws it on a canvas, which drops EXIF data |
| DiGi reads it with what it knows about your child | the photo joins the same family context as every message (`route.ts`, `userContentWithImage`) |
| A sexual image of a child is never looked at | `parentSignalsSexualImage` and `classifyImage` run before any analysis; tests in `lib/digi/image-input.test.ts` |

## What must never be claimed

- That DiGi "scans", "monitors" or "checks your child's phone". The parent chooses one photo. Nothing reads a device.
- That photos are never sent anywhere. They go to the AI model for that one answer and are not stored by us. Say "not kept", never "never leaves your phone".
- That DiGi is a reporting service, or that we contact anyone. The parent makes any report.
- Any accuracy figure. No numbers exist.
- The image gate as a selling point with an example image. Never show or describe a gated image in marketing, even blurred.

## Rules for anything made from this brief

- Every piece ends at the stage check: *What stage is your child? Three questions, no sign up.* Every button and link goes to `/starter-pack`.
- Show the real screen from the shots folder, or record a new one from the dev page with made up data. Never draw an invented screen, never a synthetic parent, never a real child's chat.
- No dashes in any copy. Justin's voice for his posts, the family voice for the family account. Run founder-voice-review before anything leaves.
- DiGi never says yes or no, so no piece may say it does ("DiGi tells you if it's safe" is wrong on two counts).
- Who has it: members, and families in the four day trial with DiGi's daily limit (lib/config/trial.ts). Never say "free" about DiGi.
- To re-record any screen: `npm run dev`, then `npm run digi-safety-shots -- <scene>` (scripts/digi-safety-shots.mjs). The page is `/dev/digi-photo`, the real chat with made up family Alma, Stage 3. The script answers with a fixed made up reply, so nothing calls a model.
