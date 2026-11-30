# "Is this message OK?" (feature A)

**Status:** PR 1748, on top of 1746. Not live until Justin merges both.

## What it does, in a parent's words

"I send DiGi a screenshot of a message, a friend request or a game chat. It tells me what it can see, which warning signs are there, what to do tonight, and the exact words to say to my child. Two days later it checks in on me."

## The one problem it solves

The 9pm moment of finding a message and not knowing if it is nothing or something, and not knowing what to say without scaring the child off telling you again.

## The real screens

| Screen | Route | Shot | Scene |
| --- | --- | --- | --- |
| The "Is this message OK?" card on DiGi's first screen | `/dashboard/digi` | `check-game-chat-1-before-mobile.png` (card above the photo) | `check-game-chat` |
| The answer: What I can see, Warning signs, What to do, What to say | same | `check-game-chat-2-after-*.png`, `check-game-chat-3-more-*.png` | `check-game-chat` |

The made up chat is `lib/digi/eval-fixtures/game-chat-move-to-snap.png`: a stranger offering gems, asking for secrecy and Snapchat. Other made up screenshots you may record with: `dm-photo-pressure.png`, `scam-free-robux.png`, `friend-request-stranger.png`, `group-chat-plans.png` (the calm case). Do NOT use `dm-sextortion-threat.png` in marketing; it is for testing.

The answer in the shots is written by us to match the shape, not a live model reply. Say "an example answer" if a caption describes it.

## Proof path for every claim

| Claim | Where it is true |
| --- | --- |
| It names the warning signs it sees | `lib/digi/screenshot-check.ts`, `WARNING_SIGNS` (twelve, from CEOP, NCA and IWF guidance) and `CHECK_SHAPE` |
| It gives a next step that fits, not a verdict | `CHECK_SHAPE`, the three rung ladder: talk tonight, act tonight, report now |
| It gives you the words to say | `CHECK_SHAPE`, **What to say** |
| It checks in two days later | the prompt asks for `schedule_followup` with days 2, and `route.ts` books `followupForCheck` if it did not |
| It knows your child | the family context (age, apps, agreement) rides with the screenshot |
| The screenshot is not kept | as feature G |

## What must never be claimed

- That DiGi "detects grooming" or "catches predators". It names patterns; it never gives a verdict.
- That it tells you whether a message is safe. It gives a next step.
- That it works on images that show a child's body. It refuses to look at those, by design.
- Any detection rate, accuracy or "AI trained on" claim.
- That it replaces CEOP or the police.

## Rules for anything made from this brief

- Every piece ends at the stage check: *What stage is your child? Three questions, no sign up.* Every button and link goes to `/starter-pack`.
- Show the real screen from the shots folder, or record a new one from the dev page with made up data. Never draw an invented screen, never a synthetic parent, never a real child's chat.
- No dashes in any copy. Justin's voice for his posts, the family voice for the family account. Run founder-voice-review before anything leaves.
- DiGi never says yes or no, so no piece may say it does ("DiGi tells you if it's safe" is wrong on two counts).
- Who has it: members, and families in the four day trial with DiGi's daily limit (lib/config/trial.ts). Never say "free" about DiGi.
- To re-record any screen: `npm run dev`, then `npm run digi-safety-shots -- <scene>` (scripts/digi-safety-shots.mjs). The page is `/dev/digi-photo`, the real chat with made up family Alma, Stage 3. The script answers with a fixed made up reply, so nothing calls a model.
