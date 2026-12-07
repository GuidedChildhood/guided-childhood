# Planet Friends AI: strategy and recommendation

7 December 2026. Written from Justin's brief, sections 1 to 6, as founding
CTO, children's product designer, safeguarding lead, manufacturing adviser
and commercial strategist. The evidence sits in the six files beside this
one; every figure here comes from them and keeps its tag:
**PUBLISHED** (on the maker's or vendor's own page), **QUOTED** (a price
visible in public, such as a marketplace tier), **ESTIMATE** (our arithmetic,
shown in the source file), **REPORTED** (a company or press figure we have
not seen in a filing). Nothing has been sent, ordered or changed in the
production apps.

| File | What it holds |
|---|---|
| `00-ecosystem-reuse.md` | What we already have and what a toy can reuse, with paths |
| `01-ai-companion-toys.md` | Curio, Miko, FoloToy, BubblePal, Bondu, Moxie and others; the failures; parent demand; UK, EU and US regulation |
| `02-adjacent-markets.md` | Yoto, Tonies, Jellycat, Squishmallows, routine products, crowdfunding |
| `03-plush-manufacturers.md` | 22 suppliers, the cost ladder from 50 to 10,000, the ranked six |
| `04-supplier-enquiry-emails.md` | Six enquiry emails. **Drafts, not sent** |
| `05-ai-voice-hardware.md` | Modules, Xiaozhi, routes A to D compared, running costs, certification |
| `06-verification.md` | The hostile check of the claims this document leans on |

---

## 1. The answer in one page

**Build Planet Friends as screen free character toys with a closed, human
checked voice library. Do not build a toy a child chats with.**

The AI goes where it already lives in our product: on the parent's side and
in the studio. DiGi helps write and personalise the content, a person
checks every line, the parent approves it, and only then does it reach the
plush. The child hears Pebble and Bloop; the child never talks to a model.
That keeps our own rule, the one our CI guard enforces, exactly as it is.

**Why not a talking AI toy.** Five things point the same way, and any one of
them would be enough to pause:

1. **Our own customers' experts have said no.** Haidt and Rausch, Dr Becky
   Kennedy (whose Good Inside our perfect customer reads), Fairplay with more
   than 150 experts, and the UK Children's Commissioner have all come out
   against AI companions or chatbots for children (`01`, section 5.3).
2. **Conversational AI toys keep failing watchdog tests.** FoloToy's Kumma and
   Miko 3 (PIRG 2025); 27 percent of outputs from Grem, Bondu and Miko 3 rated
   inappropriate (Common Sense Media, January 2026); and in PIRG's second year
   of testing (20 November 2026) some toys could still be coaxed into unsafe
   answers, after which Amazon, Walmart and Macy's pulled two of them (`01`,
   section 1; `06`).
3. **The two largest US states now ban the product as most firms build it.**
   California SB 867 and New York S9408-A (`01`, section 6.3). New York's
   definition of a companion reads like a list of what not to build.
4. **Children's voices leak and cloud toys die.** Bondu and Miko exposures in
   2026 after CloudPets and VTech; Moxie shut down twice, and children cried on
   camera (`01`, section 4).
5. **The proven screen free businesses have no microphone.** Tonies made
   €630.3m in 2025, most of it from figurines rather than boxes; Yoto's turnover
   was £135.9m in 2025 by its Companies House filing; Yoto, Lunii and Storypod
   play parent chosen content offline (`02`, section 1; `06`).

**What we would build instead, in three steps, each one gated on the last:**

| Step | Product | Price (UK) | When | Gate to move on |
|---|---|---|---|---|
| 1 | **Plain plush**, Pebble and Bloop, 22 to 25 cm, embroidered, earned in the app and sold in the shop | £28 (already seeded) | Pre orders from February 2027 | 200 pre orders in 21 days across our list |
| 2 | **Bloop Routines plush**: a removable audio pod plays Bloop's morning, teeth, tidy, school bag and bedtime routines loaded from the parent app; parent approved jobs trigger Bloop's celebration. No microphone switched on | £69 target, test £59 to £79 | Prototypes from January; launch autumn 2027 at the earliest | 150 paid deposits, plus 10 families using it daily beyond two weeks |
| 3 | **Pebble Discovery**: the same pod with question of the day, stories, Spanish, maths and "how does a computer guess?" packs; optionally a press to talk paw that matches a child's answer to a fixed set (no language model) | Same pod, content packs | Only after a separate decision by Justin, a DPIA and a pilot | Independent hostile test passed |

Open conversation with a model is **not on the roadmap** for ages 4 to 10.

**The hard truth before any of it.** THE-STORY records that no family has
paid yet and no day has been finished in the app since 28 September. A
hardware line costs real money and real founder time (section 7). As your CTO
I would not start step 2 until the app has paying families, because a toy
that plays routines from the app is only as alive as the app is. Step 1 is
cheap, tests demand for the characters, and feeds the app rather than
competing with it.

---

## 2. Challenges to the brief

Each one is a point where the evidence or the repo disagrees with an
assumption, with the better option.

1. **There is no Boop.** The cast is Pebble (4 to 7, explore, kindness,
   feelings, real or pretend), Bloop (8 to 10, routines, gaming, privacy),
   Orbit, Nova and Cosmo (`digi-squad/README.md`). Pebble is the natural fit
   for learning and discovery. **Needed from Justin: confirm Pebble, or say if
   Boop is a new character.**
2. **Bloop's stage is 8 to 10, but routines like teeth and getting dressed
   peak at 4 to 7.** Either sell the plush as 4 to 10 and let the register
   adapt to the child's age (the cast already scales amplitude by stage in
   `shared/friend-register.ts`), or move routines to Pebble for the youngest.
   Recommendation: keep Bloop on routines, sell both plush as 4 to 10, and
   let the parent app choose the register from the child's date of birth.
3. **"Introduce children to AI before their first phone" is right; letting
   a six year old chat with one is not how to do it.** Better: Pebble teaches
   *about* AI in short audio episodes (how a voice assistant guesses, why it
   gets things wrong, when to check with a grown up), and the parent and child
   use DiGi *together* on the parent's phone to make a story, which the parent
   approves and sends to the plush. That is AI literacy the way our product
   already works: parent and child together, ten minutes a day.
4. **The brief wants us to own nine things: models, safeguarding, knowledge,
   voices, parent accounts, children's data, billing, firmware and
   behaviour.** Only one route keeps all nine: our own firmware on an ESP32
   board against our own backend (route C, section 5). White label modules
   keep almost none.
5. **"Premium" and "first batch of 100" do not fit together.** At 100 a
   character the plain plush lands at about £33 a unit (ESTIMATE, `03`), above
   the £28 price. It only earns a normal margin from about 1,000 a character.
   A pre order campaign, where the maker carries the stock, is the way to be
   premium at a small volume.
6. **Additional characters: not yet.** Orbit, Nova and Cosmo cover 11 and
   over, which is past the plush age for most children. Two characters double
   every one off cost already (sampling, testing, the audio library).
   Recommendation: none until Pebble and Bloop sell through a first run.
7. **The RHYTHM framework does not exist in writing.** Nothing by that name
   is in the repo or this Drive account; TRUST exists as four elements in
   `digi/07-trust-framework.md`. **Needed from Justin: where RHYTHM lives, or
   whether it should be written before the routines design.** It sounds like
   the natural spine for Bloop.
8. **The brief was cut off at "D. Fully outsourced".** This plan covers
   sections 1 to 6 as written. Anything in the missing sections (pricing,
   go to market, the schools angle, funding) is filled from evidence here but
   was not specified by Justin.

---

## 3. What we reuse rather than rebuild

From `00-ecosystem-reuse.md`. Most of what a routines toy needs already runs
on our servers:

- **Routines and rewards.** Routine packs (`lib/quests/routines.ts`), jobs,
  parent approval that lands the stars and fires the celebration
  (`app/api/quests/approve/route.ts`), the weekly star bank, protected windows
  and quiet hours 19:00 to 07:00 (`lib/push/quiet-hours.ts`). A Bloop that
  says "tell your grown up you are done" and plays the celebration when they
  approve fits this unchanged.
- **The Planet Friends' own rules.** `lib/planet/logic.ts` already models
  the Friends running on starlight, resting in sunshine and going to sleep at
  night, flagged off. A plush that "sleeps" at bedtime and "wakes" with the
  routine is the physical twin of the digital planet.
- **Earning the toy.** Friend unlocks are already streak based (Pebble at 2
  days, Bloop at 10). The plush can be the real world reward the app already
  promises, and the shop has `plush_pebble` seeded at £28, inactive.
- **Voices and character canon.** Pebble's voice is chosen (Kaia on
  ElevenLabs). The behaviour bible (`digi-squad/README.md`) already bans the
  things AI toys get wrong: never solve it for the child, no jokes during
  distress, the distancing technique.
- **Safe words for worried moments.** Six reviewed situations (scam, photo,
  stranger, mean, upset, download) and the child to parent cards
  (migration 163) become fixed audio: "That is one for a grown up. Let's go and
  find yours."
- **Content.** 17 lessons for EYFS to KS2, the Spanish spine of about 450 KS2
  words, the Guided Planet monthly paper, 47 printables.
- **Billing, email and erasure.** Stripe, Resend, the erasure cascade.

**What must be built:** a device identity per child (a `child_devices`
table; the child link allows one per child), an audio library for routines
and lessons, a sync channel to the pod that respects quiet hours, a pairing
and settings page in the parent app, and Bloop's voice (still "to be set").

---

## 4. The product, designed

### 4.1 The plush

From the real art (`public/digi-squad/friends/pebble.png`, `bloop.png`):
round bean bodies, stubby arms and feet, a leaf sprout, big brown eyes, blushed
cheeks, no hard parts. That shape is unusually good for a plush: low pile
minky, embroidered eyes and mouth, an embroidered or felt blush, a soft
stuffed sprout. 22 to 25 cm.

- **Plain version:** tested so it can carry a 0 plus grade if the maker
  certifies it, otherwise 3 plus.
- **Audio version:** a zipped, lined pouch in the base takes a removable
  pod. The plush washes with the pod out. Expect 3 plus only. Write
  "surface wash, machine wash with pod removed" into the specification and
  test it, because two makers say not to machine wash their standard toys
  (`03`, Risks).

### 4.2 The pod (route C, mode 1 at launch)

- ESP32 S3 module on our own board, a 1,500 mAh cell, USB C, a speaker, an
  NFC reader for character and pack cards, one paw button (play, next, done).
- Plays a library stored on the pod; syncs new packs over Wi Fi from our
  servers when the parent allows. Works with no internet, and **a written
  promise that it keeps working if we close**.
- Bloop: a routine starts on the paw or at a time the parent sets (never in
  quiet hours); each step is spoken; "done" sends an ask to the parent's
  phone; the parent's yes plays Bloop's celebration and lands the stars
  through the existing approval route.
- Microphones: **decision for Justin**. The hardware review leans towards
  fitting them with a physical switch, off by default and disclosed on the
  box, so step 3 needs no second board and no second round of testing. The
  simpler privacy story is to leave them off. Either is defensible; the box
  must say which.

### 4.3 Safeguarding by construction

From `01`, sections 8.2 and 8.3:

- No generative output ever reaches the child. A closed library, human checked.
- Not a companion under the New York or California definitions: no memory of
  the child across sessions, no unprompted questions about feelings, no
  sustained personal dialogue, no "I miss you", "don't go" or secrets. A
  banned phrase list in the content pipeline, checked by a guard script like
  our dash rule.
- Short sessions that end by sending the child to a person.
- No stored audio, no voiceprints, no emotion detection, no camera, no
  location.
- A physical pairing button and a unique credential per pod (also a PSTI
  requirement), signed firmware updates, a kill switch.
- Before launch: an independent hostile test using the PIRG scenarios, a
  penetration test of the parent app and backend, and a DPIA.

---

## 5. Hardware: the four routes compared

From `05`, section 4. Scores are 1 poor to 5 best.

| | A. Phone app + Bluetooth speaker | B. White label AI module | C. Our ESP32 S3 board + our backend | D. Fully outsourced ODM |
|---|---|---|---|---|
| Can it use our backend | Yes | **No**: tied to Tuya, Doubao, DeepSeek or "ChatGPT" in the supplier's cloud | Yes | Only if the contract hands over firmware and update keys |
| Unit electronics | Speaker price not found | US$22.50 to 60 PUBLISHED | About £10 to £18 at 1,000 ESTIMATE | Not published |
| Development | 2 to 4 engineer weeks ESTIMATE | 1 to 3 weeks ESTIMATE | 15 to 23 engineer weeks plus £8k to £25k board and factory set up ESTIMATE | US$10k to 14k+ NRE PUBLISHED |
| Time to first sale | 6 to 10 weeks | 3 to 4 months | 6 to 9 months | 4 to 6 months |
| Keeps all nine controls | Mostly | No | **Yes** | No by default |
| Screen free | **No**: needs the phone | Yes | Yes | Yes |
| Weighted score (control, safeguarding, data and fit counted twice) | 52 of 70 | 31 | **55** | 35 |

**Recommendation: route C.** Fork Xiaozhi (MIT licence, about 34,000 stars),
which runs on many ESP32 boards, but change ten things before a child goes near
it: our bootstrap URL, our gateway, signed updates, unique device
credentials, no default cloud, and the rest listed in `05`, section 3.6. Its
default server sends audio to xiaozhi.me and its own community server warns
against production use, so we keep the firmware and write the server.

**A certified module does not certify the toy.** Under the Radio Equipment
Regulations the maker of the finished toy is the manufacturer. Budget about
£11,000 to £55,000 for UK testing of the finished pod and plush: radio, EMC,
electrical safety of toys (EN 62115), EN 71, battery (IEC 62133-2, UN38.3),
the PSTI security rules, and EN 18031 if we sell into the EU (ESTIMATE, `05`
section 7).

**If AI ever talks on the device.** Anthropic has no realtime voice API, so a
voice loop chains speech to text, Claude and ElevenLabs. Open conversation
would cost about $3 to $9 a child a month on the cheapest Claude model;
matching answers to a fixed set costs pennies (ESTIMATE, `05` section 4.3).
The money is not the reason to say no. The evidence in section 1 is.

---

## 6. Manufacturing

From `03`. Twenty two suppliers checked across the UK, Europe and Asia; no
European maker was found that makes in Europe, every one we found makes in
China.

**Ranked shortlist**

| Rank | Supplier | Why | Fits |
|---|---|---|---|
| 1 | Maua Gang (UK managed, China made) | Lowest minimum found, 50; sample £180 to £300, testing £180 to £250 a design, delivered duty paid (PUBLISHED) | The pilot |
| 2 | Plush Toys Factory, Dongguan | Minimum 100 and the most complete published price list, which the cost ladder is built on | 100 to 1,000 |
| 3 | Plushies4u, China | Minimum 100 to 200, will sign an NDA, claims BSCI, Sedex, UKCA (certificates not shown) | 100 to 1,000 |
| 4 | Picture to Puppet, Edinburgh | Assigns design rights in writing and supplies a factory ready pattern; handmade from £80 a toy | The master sample and the IP |
| 5 | Plushie Ltd ("Plushie UK"), UK managed | Minimum 1,000, £5.50 to £6.50 all in (PUBLISHED); client owns copyright; recent ethical audits required | Scale |
| 6 | Magic Kingdom, Newport | The only UK maker stating sound module experience; plain from 500, sound from 5,000; NDA standard | Later, the audio plush at scale |

**Cost ladder, plain plush, one character, gift boxed, landed in the UK
before VAT** (ESTIMATE from published prices, plus or minus 25 percent):

| Units | 50 | 100 | 250 | 500 | 1,000 | 5,000 | 10,000 |
|---|---|---|---|---|---|---|---|
| Per unit | £48.78 | £33.09 | £20.63 | £11.78 | £9.11 | £6.13 | £5.04 |
| Total | £2,439 | £3,309 | £5,156 | £5,889 | £9,109 | £30,635 | £50,393 |

Duty is 4 percent from China and 0 percent from Vietnam under the UK Vietnam
trade agreement; import VAT 20 percent, reclaimable (`03`, Cost ladder).
Against the £28 price (£23.33 after VAT) the plush loses money at 100, about
breaks even at 250 and earns a normal margin from 1,000.

**The audio plush, roughly** (ESTIMATE, combining `03` and `05`): at 1,000
units, plush £9 plus electronics £10 to £18 plus pod and box about £2, before
spreading £11k to £55k of testing and £8k to £25k of board set up, which adds
£19 to £80 a unit at 1,000 but only £4 to £16 at 5,000. So £69 works at
5,000 and is thin or negative at 1,000 unless testing comes in at the low end.
That is why the deposit gate in section 1 matters.

**Recommended route for step 1:** Picture to Puppet for a handmade master
sample and a pattern we own outright, then either a Makeship style campaign
(no stock risk, though UK families would pay import duty and VAT on delivery)
or Maua Gang at 50 to 100 a character for a founder edition. Get a UK lab
quote for EN 71 parts 1 to 3 before committing.

**Enquiry emails** to the six are drafted in `04`, unsent, with no dashes.
They need Justin's read through, addresses confirmed, and a turnaround sheet
attached. **That sheet does not exist yet:** we have front views of Pebble and
Bloop only (`public/digi-squad/friends/`), so side and back views must be
drawn from the approved art first. Picture to Puppet has only a contact form.

---

## 7. The money

| Item | Step 1 (plain plush) | Step 2 (audio plush) | Tag |
|---|---|---|---|
| Master sample and pattern | £300 to £800 a character | | ESTIMATE |
| First run | £0 via campaign, or about £3,300 for 100 a character, £10,300 for 250 each of two | About £25,000 to £35,000 for 1,000 | ESTIMATE |
| EN 71 testing | £180 to £600 a design | Included below | PUBLISHED and ESTIMATE |
| Board, factory set up | | £8,000 to £25,000 | ESTIMATE |
| Certification of the finished toy | | £11,000 to £55,000 | ESTIMATE |
| Engineering | Shop and campaign page, a few days | 15 to 23 engineer weeks: firmware, gateway, pairing, updates | ESTIMATE |
| 20 lab prototypes | | About US$1,400 on Espressif kits | PUBLISHED price, ESTIMATE total |
| **Indicative cash before revenue** | **£0 to £11,000** | **£45,000 to £115,000 plus engineering time** | ESTIMATE |

On price: £69 sits near the Yoto Mini (£64.99 on Yoto's UK store, 7 December
2026) and well below the Yoto Player 4th Gen (£119.99) and Toniebox 2
(£104.99), so a parent judges it as a toy, not a speaker (`02`, `06`).

Content stays inside the existing £7.99 to £12.99 subscription. A second
subscription invites the "greedy" reviews Hatch gets (`02`). Extra characters
and seasonal packs can be one off purchases, as Tonies figurines are.

**How it pays.** Tonies' model is the guide: content earns about three times
what the boxes earn and carries a 62.8 percent gross margin while paying
licence fees we would not pay (`02`). The honest weakness: Tonies sell Bluey;
the Planet Friends are known only inside our app. The plush sells to our own
families first, and will not bring in strangers the way a famous character
does. That makes it a retention and delight product, and a reason to finish
a day in the app, before it is a growth channel.

---

## 8. Regulation, briefly

UK launch (`01` section 6.1, `05` section 6.1):

- Toys (Safety) Regulations 2011, UKCA or CE, EN 71 parts 1 to 3; EN 62115 for
  the electrical toy.
- Radio Equipment Regulations 2017 for the pod; EN 18031 cyber security on the
  EU route.
- PSTI Act 2022: no default passwords, a vulnerability disclosure policy, a
  stated support period.
- UK GDPR and the ICO Children's code, including standard 14 on connected toys:
  no collection in listening mode, a light when recording. A DPIA before any
  microphone mode.
- **Our own privacy policy** says children have no accounts and "there is
  nowhere to type", and says nothing about voice. Mode 1 needs only a device
  line added; any microphone mode needs a rewrite. Separately, the policy does
  not yet say that the homework hint card sends a child's text or photo to
  Anthropic. That is a gap today, toy or no toy.

Later markets: the EU Toy Safety Regulation and AI Act limits on emotion
recognition; US COPPA and the California and New York companion toy laws. A
closed library toy falls outside the companion definitions by design; take US
legal advice before export.

---

## 9. Decisions only Justin can make

1. **Talking toy or not.** This plan recommends no open conversation, and a
   closed, human checked voice library instead. Agree, or say otherwise.
2. **Boop.** Pebble, or a new character?
3. **RHYTHM.** Where it lives, or whether to write it first.
4. **Microphones in the first pod.** Fitted with a physical switch, off by
   default, or left out.
5. **Hardware timing.** Start step 2 only after paying families, as
   recommended, or run it in parallel.
6. **Permission to contact suppliers.** Send the six enquiry emails (after
   your read through) and order a master sample from Picture to Puppet or
   Maua Gang. Nothing goes without your yes.
7. **The demand test.** A pre order or deposit page for the plain plush to our
   list. That is a product change to the live shop, so it needs its own go.

## 10. Next steps, if Justin agrees

1. Ask our own parent list two questions: would you pre order a £28 Pebble or
   Bloop, and how would you feel about a plush that plays Bloop's routines
   with no microphone. (Smartphone Free Childhood has no public position on AI
   toys, so we cannot lean on theirs; `06`.)
2. Commission a master sample and owned pattern; get two factory quotes and a
   UK lab quote from the drafted emails.
3. Run the plain plush pre order (step 1). Gate: 200 in 21 days.
4. In parallel and cheaply: 20 lab prototypes of the pod on Espressif kits,
   mode 1, tested by our own family and friends only (handing prototypes to
   outside families may count as supply under product safety law; take advice).
5. Decide step 2 against the gate and the app's paying families.

---

*Research, not a commitment. Every figure keeps its tag. Where a source could
not be loaded, the source file says so.*
