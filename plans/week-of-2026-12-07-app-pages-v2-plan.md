# App pages v2: built from parents' questions, with a better look

Justin, 7 December 2026: "should we review and add more Mumsnet and Reddit and
AI common questions regarding this to build better pages, can we also make the
pages super UX style so they look great".

## Why

The Roblox and Fortnite age pages lost most of their Google impressions from
28 November while the hubs rose. PR 1913 gives each age page what the app does
at that age. The next step is to answer the questions parents actually type,
in the order they ask them, on a page that reads well on a phone.

## Steps

1. **Questions** (seo-question-miner, read only): the top questions per app
   and age from Mumsnet, Reddit and the AI and "people also ask" phrasing,
   mapped to a page section, plus the parents' own words for each worry.
2. **References** (Mobbin first, per CLAUDE.md): Good Inside, Finch, GoHenry
   and Greenlight answer and card screens. Translate into butter, ink and
   Nunito, never a copy.
3. **Template changes**, in AppSafetyPage.tsx and content.ts only:
   - the answer and the worry question on the first phone screen (done in
     the CTA PR, 7 December);
   - an at a glance card (age rating, minimum age, what changes at this age);
   - questions as H2s in parents' words, each answered from sourced facts;
   - worry options in the parents' own words from step 1;
   - FAQ rows from the mined questions, each with a proof path.
4. **Checks**: app-safety-test, ai-tells-site, seo-titles, design-tells,
   Playwright phone and desktop screenshots, every button tapped.

## Rules

Evidence or silence. No verdicts, always a pathway. No dashes. No invented
screens. Every answer has a source on the app's entry.

## Read back

21 December in Search Console: age page impressions for Roblox and Fortnite.
If they recover, extend age rules to TikTok, Instagram, YouTube and Snapchat.

## References pulled from Mobbin, 7 December

- Flo, "Common questions answered": the questions sit together in one card as
  rows that open, with "Answered by" a named expert above each answer. Ours:
  "Checked against" plus the source, in the same spot.
  https://mobbin.com/screens/d85ff12c-19f5-4638-b197-f0df8e53c506
- Klook, "Quick snapshot": a single card at the top with three short headed
  paragraphs, and the FAQ rows that open sit under it.
  https://mobbin.com/screens/823b9985-c9d3-42e9-8852-ac30f2853ebd
- Copilot summary: three bold lead phrases, each followed by one sentence.
  This fits the at a glance card.
  https://mobbin.com/screens/8f98a7e7-e9a9-4033-89e4-08f98e9481e1
- Duolingo ABC FAQ: big, friendly question rows with plenty of space, and one
  row open at a time.
  https://mobbin.com/screens/5b77130d-629e-4580-8ff6-1fde2aa85a76

## What the question sweep found, 7 December (Mumsnet; Reddit gave nothing)

Thread counts are a floor. Build order:

1. **The age answer in the first two lines**, lifted from the age rule ("At 8
   Roblox puts them on Roblox Kids with chat off"). Today the top answer reads
   the same at every age.
2. **Age rules for Snapchat, TikTok, YouTube, WhatsApp, Instagram and
   Minecraft**, each from the minimum age source already in apps.ts.
3. **Worry options in parents' words.** Gaming: "Strangers talking to them",
   "Spending without me knowing", "All their friends have it". Messaging: "The
   class group chat", "Things I can't see". Social: "A second account I don't
   know about".
4. **FAQ rows for the missed questions**, facts already sourced only: Roblox
   age check and chat (2 threads), friends only and private servers (3),
   Minecraft servers and strangers (8), YouTube Kids against YouTube (4),
   blocking channels (3), WhatsApp class group chat (9), Discord at 12 to 15 (4).
5. **"All their friends have it"** line under the age rule, linking the
   matching script.

Most asked, by app: Roblox chat at 8 or 9 (9 threads), Fortnite at 7 to 9 (9),
Snapchat at 11 or 12 (9), WhatsApp class groups (9), Minecraft servers (8),
TikTok at 9 to 11 (6).

Skip: school phone bans, "is it addictive" claims, lawsuit coverage. No proof
path, and no outcome stated for a child.

## Part 1, building 7 December (Justin: "merge and go on the page rebuild")

One pull request, the page template and its words only. No migration.

- The top answer leads with what the app does at this age, where an age rule
  exists.
- Age rules for Snapchat, TikTok, Instagram, YouTube, WhatsApp, Minecraft and
  Discord, from facts already sourced in apps.ts.
- Worry options in parents' words.
- FAQ rows for the missed questions, and the FAQ as one card of rows that open.
- A look pass on the whole page against the Mobbin references above.

Not in part 1: new facts in apps.ts (anything the entries cannot answer is
listed for sourcing), the hub page, the snippets (PR 1911 has those open).

## Needs sourcing before it can go on a page (part 1 left these out)

- TikTok: whether a parent can see what their child watches. The entry covers
  setting and locking, nothing on viewing.
- Roblox: private servers and limiting who a child plays with (chat is covered).
  What the chat rule was before the age check.
- Fortnite: voice chat control. In the entry but flagged as not read at Epic's
  own page, so the FAQ row waits.
- Minecraft: PEGI 7 in the age rule (the pegi.info link is not an accepted
  source on the entry).
- Discord: the UK teen by default statement, flagged in the entry.
- YouTube: "YouTube Kids up to 12" sits only on the YouTube Kids entry.
- WhatsApp: the minimum age answer repeats "the UK minimum age is 13" (the note
  on the entry). Tidy when the entry is next edited.
- "All their friends have it" as a worry button: no matching script yet.

## Part 2, 7 December: the app pages hand a parent to DiGi's walk

Justin: another session is building DiGi to talk a parent through the settings,
"maybe we can incorporate that system on pages".

The walk already exists (Set it up with me, `/dashboard/devices/setup/<app>`)
for Roblox, TikTok, Snapchat and YouTube, built from the same setup steps the
app page shows. So:

- A "Set it up with DiGi" card under the setup steps on those four apps, hub
  and every age page. Nothing on the other apps.
- The button goes through the starter pack with `?next=`, the door the
  agreement and child app pages use, so a new parent makes an account and
  lands in the walk with the age already filled in (`walkHref`).
- The card says only what the walk does today, the photo check included (PR
  1915 merged 7 December).

Not here, the other session's lane: walks for more apps (Instagram, WhatsApp,
Minecraft, Discord, Fortnite), and anything inside the walk itself.

## Part 3, 7 December: the tick box list asks DiGi to walk you through it

Justin, on the "What to set" list of empty boxes: link it to "ask DiGi to walk
you through it", take them to sign in, tell them the three free asks, and do
the same on every page where we recommend settings.

- Walks for the rest of the apps merged the same day (PR 1925), so 45 of the
  46 apps have one. YouTube Kids has none of its own (its steps sit inside
  YouTube's walk), so its page shows no door for now.
- One shared piece, `components/setup-with-me/DigiWalk.tsx`, in two sizes: the
  short one under the tick box list ("Ask DiGi to walk you through it"), the
  full card under the setup steps.
- Also on the device pages under /parental-controls (iPhone, iPad, Android,
  Switch, Xbox, PlayStation, home broadband), which had no door into the walk.
- What is free is read from platform_config when the page is built (four days,
  three DiGi questions a day on 7 December), never typed into the page.
- Every door goes through the starter pack with `?next=`, so a new parent
  makes an account and lands in the walk, and a signed in parent goes straight
  through.

- Justin, same day: "can you use animations of actually doing it on the app".
  Each door now plays a ten second silent clip of the real walk for that app
  or device (a step ticked, the next checked with a photo, DiGi saying it looks
  right), recorded from /dev/setup-walk with the made up family by
  `npm run walk-clips`. 51 clips in public/walk-clips, about 200 KB each,
  fetched only when the clip is on screen, a still for reduced motion. Run the
  script again when a walk's steps change.

Mobbin references: the setup lists in Shopify ("Get ready to sell"), Instagram
("Set up your professional account") and Discord ("Finish setting up your
server"). Tasks as rows, one action into the guided version. One action under
the list rather than one per row, because our rows are guidance for the age
and the walk's steps are the maker's menus.
https://mobbin.com/screens/32ac5921-43be-435c-88cc-9e29bd8eb23e
https://mobbin.com/screens/bc1d3462-f896-4cbb-b916-9b143091b1ed
https://mobbin.com/screens/5f205b0d-a1b0-45b2-9a27-1d81445f66a3

Not here: the long guides under /guides (no step list to walk), and a door from
the YouTube Kids page (the DiGi session's lane to say which walk it opens).
