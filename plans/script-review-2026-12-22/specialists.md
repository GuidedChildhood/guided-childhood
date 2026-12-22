# Specialist reports, 22 December 2026

Licences and links were read by an agent and not all rechecked. Nothing has been listened to or watched.

## Card design

DESIGN REVIEW: HOW A SCRIPT LOOKS (22 Dec 2026)

VERDICT
Your suspicion holds for the deck, not for the whole app. The deck is the weakest script screen, and it is the one filmed. The reader page and the "What is happening?" moment card already set the words big.

VERIFIED (I ran the app at 390 by 844)
- Deck, `app/(dashboard)/dashboard/scripts/[id]/deck/DeckViewer.tsx`: every sentence gets the same cream box, ink edge, 17.16px, weight 700. The label "Say this" is 28px, so the label outranks the words.
- The first spoken word starts 394 to 471px down, about half the screen. "1 of 4" and "Step 1 of 4" both show.
- The Next bar starts at 764px. In 14 of the 24 deck fixtures, the last Say line sits partly or wholly behind or below it on opening. In the Snapchat script, the best line, "Who would text you?", starts at 955px. The film hid this by recording a 1300px tall page.
- Reader, `components/scripts/ScriptReader.tsx`: 22 to 26px, no boxes, but all sentences weigh the same.
- Moment card, `components/scripts/ScriptMoments.tsx`: about 21px, weight 900, whole speech in one block.
- `components/cards/MomentCard.tsx` lines 336 to 346 repeats the equal boxes (code only, not screenshotted).
- Live scripts table: 343 scripts, median 3 sentences, 79 with four or more. The first sentence is 70 characters or fewer in 241. There is no key line column. (Approximate sentence split.)
- Gold labels (#c99a28) on white are about 2.6 to 1, below the 4.5 to 1 AA minimum for small text.

REFERENCES (viewed on Mobbin)
- How We Feel: one quote fills the card, actions outside it. https://mobbin.com/screens/2349de27-1c8a-403f-861a-1ba9a970f6a1
- stoic: full height card, one line. https://mobbin.com/screens/cdd58612-7318-4561-b9f9-bf467b5486a1
- Tolan: small label, big line, one round button. https://mobbin.com/screens/ef79967c-af70-4576-8f8c-30d00e6f388a
- Calm: line plus one Continue. https://mobbin.com/screens/64c4a0bc-3157-442e-8d4b-7eb5f080c277
- Apple Journal: one prompt per solid colour card. https://mobbin.com/screens/ee1fc40e-bde5-4e27-87ac-b1f8d9dd7ed8
These show a common pattern, not evidence that it performs better. I found no Good Inside script screen.

THE 5 CHANGES, IN ORDER

1. One hero line per script.
- Add nullable `key_line` to `scripts` (435 is the highest migration locally; check open PRs). It must be an exact substring of `say_this`, 70 characters or fewer, chosen by a person.
- In `lib/scripts/chunks.ts`, add `heroParts(text, keyLine)` returning `{when, before, hero, after}`. With no key line, use the first sentence. Add tests to `chunks.test.ts`.
- Select the field in `scripts/[id]/page.tsx`, `deck/page.tsx` and `scripts/page.tsx`.
- Example: hero "Who would text you?"

2. Rebuild the Say card in `DeckViewer.tsx` (`ScriptCardFace`, `CardBody`).
- Card: `var(--butter)`, `2.5px solid var(--ink)`, radius 28, `var(--lift-deep)`, padding 28px 24px, min height 400, content centred vertically, left aligned.
- Replace the blue band with one label, "Say this", IBM Plex Mono 12px, ink.
- Hero: Nunito 900, `clamp(32px, 9vw, 38px)`, line height 1.1, letter spacing -0.02em, ink, `textWrap: balance`. No box.
- Butter is reserved for the button in this file's comment, so make Next ink with cream text on this card only. Justin should approve that; the fallback is a white card with a butter highlight behind the hero.

3. Turn the other sentences into quiet support.
- Remove every box. Show `before` and `after` in spoken order around the hero: Nunito 600, 18px, line height 1.4, ink, 12px gaps.
- With four or more sentences, show the hero alone, then a 44px "See all the words" control. It must stop propagation, because tapping the card moves on.
- Apply the same split in `ScriptReader.tsx` (hero `clamp(30px, 8.4vw, 36px)`, rest 19px), `ScriptMoments.tsx` and `MomentCard.tsx`.

4. Get the words into the top third.
- In the deck header, put Back and the progress dots on one 44px row. Set the title at 15px, weight 800. Clamp the situation to one line, not italic. Delete "Step 1 of 4" and the tip.
- Target: hero starts by 220px and ends above 764px for every script. Check all 24 fixtures at 390 by 844.
- Change gold label text to `var(--ink-soft)` and keep gold for the marker bar.

5. Give each card its own look, and one reveal worth filming.
- Say: butter. Not this: white, one line, 22px, `var(--danger)`, no box. Why: cream, lead sentence at 24px. Tonight: `var(--tint-sage)`, numbered steps.
- On opening, GSAP reveals the hero by line: 12px rise, 0.45s, 0.08s stagger, then support at 0.3s. Respect reduced motion.
- Cut the 1.7 second flip, hold and slide to one 0.35s slide. Keep the Done face for the last card.
- Film at 390 by 844, not a tall page, so the hero fills the frame.

INFERRED, NOT TESTED
- That a bigger single line improves recall, use or signups. Test it with `script_completions` and signups before claiming anything.
- That butter beats white for the Say card. Mock both.

COPY FLAG FOR THE WORDS REVIEWER
The Snapchat script (9600) says "the answer for now is no", which reads as a flat deny under our house rule. A bigger hero makes such lines more visible.

EVIDENCE
Images are in /home/user/guided-childhood/plans/script-review-2026-12-22/tmp/ : design-sheet.png (deck, deck, reader page, moment card side by side), design-deck-snap.png, design-deck-9671.png, design-premium.png, design-reader.png, design-moments.png, design-moment-card.png, design-d04.png.
I started a dev server for this and stopped it. No tracked file is changed, and database access was SELECT only.

## Film shape

SHORT FILM DIRECTION, 22 December 2026

VERDICT: Neither film shows the problem being solved. Do not post them as cut. Rebuild around one visible action: the phone starts in the wrong place and ends in the right one.

WHAT COMPARABLE APPS DO
Web pages were read as extracted text. I watched none of the ads.

Reported figures (third party, observational)
- Cal AI: a Virlo scan of 26 creator posts.
  - "Make a meal" posts had a median of 334K views; reviews had 6.1K.
  - The top video (4.97M, 31 s) opens mid task in a kitchen. The app first appears at 0:11.
  - None of the four biggest meal videos names the app in its hook.
  - https://virlo.ai/resources/cal-ai-marketing-strategy
- Ad libraries (Meta data via AdManage). Long runs suggest an ad is working; they do not prove conversion.
  - Opal: 2,194 ads, 93% video. https://admanage.ai/ad-library/opal-1-screen-time-app
  - Good Inside: 183 ads. "Stop the daily power struggles and build connection instead" ran 71 days. https://admanage.ai/ad-library/good-inside
  - Greenlight: 1,768 ads, 67 with creators. https://admanage.ai/ad-library/greenlight

Creative described (libraries last refreshed about 7 months ago)
- Opal: two hands, two phones, one with Opal. Also a still of a dinner table with two phones face down in a basket. https://runneth.com/library/brands/opal-1-screen-time-app
- Finch: real sinks and floors being cleaned, cut with the app. https://runneth.com/library/finch

Marketing claims, not evidence
- Opal's "94% of customers save 2 hours a day".
- Cal AI's cofounder credits a three beat "magic moment": scan, result, double take. https://www.revenuecat.com/blog/growth/jake-castillo-cal-ai-sub-club-podcast-2026

I found no public conversion rates for any of the five.

OUR TWO FILMS (frames, cut files and live scripts checked)
Film 01
- It ends on the problem. The phone is still under a lamp, apparently by a bed, at 24 s. The kitchen never appears.
- One lamp shot fills the first 12.7 s, and nothing moves after about 5 s.
- No box, wrapping or Christmas object, though the hook is Christmas.
- The card says "October", which jars in Christmas week.

Film 02
- No Snapchat moment, no plan being missed, no friend getting through. The "after" is an empty park.
- The hands and window could belong to any phone advert.
- The card shows "the answer for now is no", close to our no flat deny rule.

Both
- The cards hold about 76 and 70 words for 8.0 and 8.8 s. Our own reading rule (plans/short-form-recovery/16, R11) needs about 31 and 29 s.
- "Guided Childhood gives you the words" is a product line mid film, against R14.
- The still end card runs 3.4 s; our limit is 2 s (R09).
- Same music file, same layout, no natural sound.

THREE STRUCTURES
Words are exact lines from live scripts. Crop the card to the lines shown, large. Adult hands only. Sound: real clicks and clatter first, music under.

A. WHERE IT SLEEPS, 18 s (script 216)
0 to 2: Hand lifts a new phone from its box, wrapping paper around. Text: "New phone. Where does it sleep?"
2 to 5: Dark bedroom. Phone lights up on the pillow, buzzes, lights again.
5 to 9.5: Real card: "At night, phones charge in the kitchen. Mine too."
9.5 to 13: Kitchen. Two hands plug in two phones, side by side. Click, click.
13 to 16: Same bedside table, now a book and a glass of water. Lamp off.
16 to 18: Morning, hand picks the phone up beside the toast. Text: "What stage is your child? Three questions, no sign up."

B. FACE DOWN, 17 s (script 1305)
0 to 2: Overhead. Plates steaming, a phone glowing beside each. Text: "Tea's ready. Nobody looks up."
2 to 4: Thumb scrolling, fork untouched. Buzz.
4 to 8.5: Real card: "Phone face down please. You can check it after dinner."
8.5 to 11: Parent's own phone goes into a basket first. Others follow. Clatter.
11 to 14: Card line: "I want to hear about your day."
14 to 17: Same overhead. No phones, bread passed, plates half empty. Stage line over the live shot.

C. WHO WOULD TEXT YOU? 21 s (script 9600)
0 to 2.5: School bag dropped in a hallway. Text: "They all made plans on Snapchat."
2.5 to 5: One coat on the hook, trainers unused by the door.
5 to 9: Real card: "You are not making that up".
9 to 12: Card line: "Who would text you?"
12 to 15.5: Hand writes a friend's name and number on paper by the parent's phone (invented, number unreadable).
15.5 to 18.5: That phone rings on the worktop.
18.5 to 21: Trainers gone, door closing. Stage line.
Caption must say plainly: Snapchat is 13 and up.

Film A first. Its before and after use one matched shot, and Justin can film it at home tonight.

INFERRED, NOT PROVEN
- Matched before and after shots should hold better than text on stock. Virlo's sample points that way, but it is small and about food.
- C's ending shows an invitation arriving. Keep it as a picture; never caption it as a result.
- Test A against current film 01 on three second hold and tagged stage checks.

## Music

MODERN MUSIC FOR 20 TO 25 SECOND FILMS, 22 December 2026

BOTTOM LINE
- Nothing has been heard: I read pages and played or downloaded nothing. The 2 second hook, the 12 second lift, tempo and absence of vocals are all UNVERIFIED. Someone must listen before choosing.
- Best single source for one mix across Instagram, TikTok and YouTube: Pixabay. Its terms grant a worldwide right to use content "for commercial or non-commercial purposes", with no credit needed. They do not name adverts; I infer adverts are covered by "commercial".
- Listen first to 1, 2 and 3.
- We already use Pixabay beds (videos/2026-10-09-digi-shorts/BRIEF.md). The hero film bed is a generated instrumental (videos/2026-12-15-hero-film/README.md). I don't know which bed Justin called dated.

PIXABAY CANDIDATES
All show "Free for use under the Pixabay Content License". None showed an "AI generated" label or a tempo. A missing label does not prove a person made it. CID = page says "Content ID Registered".

1. In The Sun, QuibSunMusic. 2:38, 1 Oct 2026. Tropical house. No CID label. Lowest visible claim risk.
https://pixabay.com/music/house-quibsun-in-the-sun-611959/
2. Just Fly, Rockot. 3:08, 9 Dec 2026. Warm, uplifting organic house, guitar. No CID label.
https://pixabay.com/music/soft-house-just-fly-warm-organic-house-amp-travel-music-647184/
3. LoFi House, CozyVibes. 1:25, 26 Feb 2026. Bright, laid back. CID.
https://pixabay.com/music/lofi-lofi-house-490322/
4. Friday Night Deep House Instrumental, senhoromar. 2:25, 6 Jan 2026. Deep house. No CID label.
https://pixabay.com/music/soft-house-friday-night-deep-house-instrumental-460696/
5. Instrumental Future Garage, YuraSoop. 3:42, 23 Oct 2025. Tagged stylish, advertising. No CID label. Possible fit for a tense opening.
https://pixabay.com/music/electronic-instrumental-future-garage-424179/
6. Chill Beat, GR0ZA. 2:14, 13 Dec 2026. Laid back beats. CID.
https://pixabay.com/music/beats-chill-chill-beat-649009/
7. You're Like A Flower, BerryDeep. 2:20, 8 May 2026. Lofi house. CID.
https://pixabay.com/music/soft-house-youx27re-like-a-flower-522172/
8. Fashion Instrumental, Sub_Clair. 2:31, 22 Nov 2026. Stylish electronic, may feel cool rather than warm. CID.
https://pixabay.com/music/soft-house-fashion-instrumental-638462/
9. LoFi Chill (Short Version), BoDleasons. 0:26, so nearly cut to length, but from 2023. Listing mentions vocal chops. CID.
https://pixabay.com/music/beats-lofi-chill-short-version-159460/

TIKTOK ONLY
10. Classic deep house, Yorm. 2:33. Number 2 on the UK 7 day Commercial Music Library list, read today through our connected account. Add it inside TikTok; needs our account.
https://sf16-ies-music-sg.tiktokcdn.com/obj/tos-alisg-ve-2774/oQeXcgQnjBKspfr8DEv5ICQUtBmvbdPgWZo9rl (preview audio)

REJECTED: labelled "AI generated" on Pixabay: Velvet Dunes, Organic House (Aurec), Summer Chill, Gold on the Water, Melodic House Groovy, Positive Pop, City Pop, Do You Remember. I skipped whistle, clap and ukulele indie pop as likely to repeat the dated feel (my judgement).

ACCOUNT AND CLAIM RISK
- Pixabay's FAQ says registered tracks "may trigger claims" even when used legally. A claim is not a strike, but may affect monetisation, visibility or regional availability. It offers a licence certificate for registered tracks; for others, keep the download link, file name and licence summary. https://pixabay.com/service/faq/
- A missing CID label is not a clean bill. Secondhand: some contributors do not flag, and the certificate needs a login. I did not confirm whether downloading needs an account.
- Pixabay does not warrant that rights are cleared, and you must stop using a track if a claim arises. https://pixabay.com/service/terms/

OTHER LIBRARIES
- Meta Sound Collection: commercial use allowed, but only on Meta products. Fine for Instagram and Facebook, not TikTok or YouTube. https://www.facebook.com/sound/collection/terms/
- TikTok Commercial Music Library: businesses must use it, not the general library, for ads and organic posts. https://ads.tiktok.com/help/article/commercial-music-library GEMA says those videos may only be shared on TikTok. TikTok's own full terms would not load.
- YouTube Audio Library: not claimed through Content ID, but YouTube disclaims problems off its platform. https://support.google.com/youtube/answer/3376882
- Mixkit: its summary page says online ads and social marketing are allowed, no credit. https://mixkit.co/llm-info/ The full music licence would not open; read it before use. Its warm list leans to folk and film score.
- Uppbeat: pages refused me. Search extracts say the free plan excludes paid ads, and conflict on whether Pro or Business is needed. Not recommended until read.
- Epidemic Sound (paid): ad campaigns covered on Pro or Enterprise. https://www.epidemicsound.com/pricing/

LAWFUL ROUTE TO A TRENDING SOUND
1. TikTok: choose from the Commercial Music Library, inside TikTok.
2. Instagram: choose from Meta Sound Collection, especially for anything to be boosted.
3. A chart song: written permission from both the song's publisher and the recording's owner, naming paid social, platforms, countries and dates (general licensing knowledge, not checked today).
A personal account does not get round this; the rule follows the commercial purpose.

SUGGESTED NEXT STEP (inference)
Export each film twice: one with a Pixabay bed for all platforms, one with voice and taps only so a licensed sound can be added in the app. videos/2026-11-19-iphone-films/render.mjs already makes a "taps-only" file. Start the track at its hook, and edit the lift to land on the solution shot at about 12 seconds instead of hunting for a track that does it naturally.

## Footage

FOOTAGE REPORT, 22 Dec 2026

LIMITS
- I read page text only and watched nothing. "Hands only" means the page describes only hands. Every clip needs a human look before use.
- My error: I made one automated request to mixkit.co/license/, against your brief. It returned a general page with no usable terms. No clip pages, nothing downloaded, not repeated.
- The shared web search budget ran out part way through.

BEST ROUTE
Founder creates a free Pexels account and requests an API key (issued instantly). Store it as a secret, never in chat. Search with orientation=portrait, pick by eye, fetch only the chosen clips.

LICENCES (verified unless marked)
- Pexels, pexels.com/license: free, marketing use allowed, no attribution. No reselling unaltered copies, no implied endorsement, identifiable people not shown in a bad light. Terms ban scraping and bulk or systematic copying. Whether releases are needed is our responsibility (pexels.com/terms-of-service).
- Pexels API, pexels.com/api/documentation: 200 requests an hour, 20,000 a month. Asks for a prominent Pexels link, and credit to creators when possible. My inference: a credits page would cover this; check with Pexels.
- Pixabay, pixabay.com/service/license-summary and /api/docs: free, no attribution, but no recognisable logos or brands in commercial use. 100 requests a minute, cache 24 hours, "systematic mass downloads are not allowed". No orientation filter for video.
- Coverr, coverr.co/license and /developers: free for ads. Site downloads need no credit; posts using free API clips need "Videos by Coverr (coverr.co)". Free key 50 requests an hour, orientation filter, no bulk downloading. Library mixes real and AI clips, so check labels.
- Dareful, dareful.com: CC BY 4.0, credit needed. The 11 of 242 clips I saw were scenery and city views.
- Wikimedia Commons: licence varies by file, and images of people may need the subject's consent. Its 12 hand videos are mostly anatomy; none fit.
- Internet Archive, help.archive.org/help/rights: gives no guarantee of copyright status; many items non-commercial. Main terms page did not load. Avoid.
- Videvo: licence page redirects to Freepik, which returned 403. Unverified, skip.

SHOT LIST (17, each page opened)
Pexels licence unless marked. V = vertical, L = landscape. Prefix pexels.com/video/
Hands or object only, per page:
1. Plugging phone in on a nightstand, L 4K: connecting-smartphone-to-charger-at-night-35999376/
2. Nightstand, phone charging, book, hand, L 4K: nightstand-scene-with-phone-charging-and-hand-interaction-36017452/
3. Hand switching lamp ON, L 4K (reverse it for "off"): hand-switching-on-a-modern-table-lamp-35999374/
4. Hand using TV remote, L 4K: close-up-of-hand-using-remote-control-35999382/
5. Remote lying on a table, L 4K: a-remote-control-is-shown-on-a-table-17770569/
6. Hand flipping hourglass, V: a-person-flipping-an-hourglass-7657792/
7. Hands arranging board game pieces, V 4K: hands-grabbing-board-game-pieces-6332849/
8. Hands sorting puzzle pieces, V 4K: hands-with-puzzle-pieces-6813383/
9. Hands building toy bricks, V 4K (title says a man): man-assembling-lego-toys-6666449/
10. Hand writing sticky note, L HD: a-person-writing-on-a-sticky-note-5569196/
11. Girl's hand moving game piece, L, Coverr licence, no AI label shown: https://coverr.co/videos/a-girl-moves-a-piece-in-a-board-game-she-is-playing-vvcxvegzoh
12. Parent and child holding hands, L HD: close-up-view-of-a-parent-and-child-holding-each-other-s-hands-8576686/
Faces possible, check first:
13. Child walking hand in hand with adult, V 4K: girl-holding-the-hand-of-a-person-while-walking-7981533/
14. Scrabble tiles placed, V 4K: a-person-placing-scrabble-tiles-on-a-game-board-8758283/
15. Children with wooden blocks, V 4K: children-playing-with-building-blocks-8088345/
16. Boy kicking a ball, V HD: boy-kicking-a-ball-8414615/
17. Boy cycling through a puddle, L HD: boy-rides-a-bike-through-a-puddle-3815194/

CAUTIONS
- Clips 1 and 2 show the phone at the BEDSIDE, the opposite of our advice. Use them only as "before", or crop out the bed.
- Visible brands (bricks, Scrabble) are an inferred trademark risk. Prefer 7 and 8.
- Landscape 4K should crop to vertical; HD will look soft (inference).

GAPS
I found no clip of a kitchen timer being turned, a phone going into a basket or drawer, a remote being put down, a fridge note, or a phone charging outside a bedroom. These are our core "solved" moments, so film them.

FOUNDER'S 8 SHOTS
Phone upright, window light, hands only, 6 to 8 seconds each, no brands or personal details in view.
1. Two phones, parent's first, plugged in on the kitchen worktop.
2. Child's hand turns a wind up timer; hold until it rings.
3. Phone drops into a basket and a hand slides the basket away.
4. Child's hand presses off on the remote and sets it down.
5. Hands write "Phones sleep here" and put it on the fridge.
6. Bedside lamp clicks off beside a book, no phone in sight.
7. Overhead: phones leave the table, a board game lands in the same space.
8. Hallway floor: small trainers and big shoes go on, door opens, ball rolls out.
