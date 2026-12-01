# App safety week LinkedIn, GDC 081 to 083, v2 (30 November 2026)

v1 (approved by Justin 23 November) is unchanged in
`content/packs/2026-11-24-app-safety-week/posts.md`, with its images. v2 makes
three kinds of change and nothing else:

1. **A fact that went stale.** v1 said twenty apps. The guide now carries 46
   (`lib/app-safety/apps.ts`, 46 entries; the guide page prints `APPS.length`,
   after PRs 1751 and 1752 added twenty six). Every "twenty" is now 46.
2. **The authentic founder writing standard (26 November), written after v1.**
   L1's "The question I kept coming back to..." is an invented reflection
   (check 6) and is cut. v1 ended all three posts on a repost ask and a
   closing question (check 5); v2 keeps the repost ask on L3 only and the
   closing question on L1 and L3. L2 ends on its real ask.
3. Nothing else. Hooks, the founder scene (L1, GREEN, logged), first comments,
   links and images are as approved.

**v2 APPROVED by Justin, 1 December 2026** ("approve 081 082 083 v2"). It replaces v1. v1 must not
go out as it stands, because its app count is now wrong. If Justin does not
take v2, the fallback is v1 with only "twenty" changed to 46.

Numbers claimed 30 November in PR 1779: **081** L1, **082** L3, **083** L2.
Automatic publishing: **false** (it was wrongly written as on in the 23
November handoff). Scheduling: ChatGPT may book each once it is editorially
cleared and approved, at the times below.

| GDC | Day | Post | Image |
|---|---|---|---|
| 081 | Mon 14 Dec 08:00 | L1 TikTok's terms have three ages in them | `images/L1-tiktok-fact-box.png` (v1 folder) |
| 082 | Wed 16 Dec 08:00 | L3 The school parent pack | `images/L3-parent-pack.png` (v1 folder) |
| 083 | Fri 18 Dec 08:00 | L2 A check with no score at the end | `images/L2-check-result.png` (v1 folder) |

---

## GDC 081 · L1 · Monday 14 December · TikTok's terms have three ages in them

### Post

TikTok's own UK terms have three ages in them: 13, 16 and 18.

Most parents only ever see the first one.

In under two weeks a lot of new phones and tablets come out of wrapping paper. One of the first things a child asks for is the app their friends already have.

The App Store says 13+. It reads like a single line. Over it, or under it.

The terms draw three. 13 for an account. 16 for direct messages, which are switched off before then. 18 for going LIVE and for virtual items.

None of those is a readiness line. They are the company's rules for what an account can do. A store rating describes the content. Neither one has met your child.

Setting up the controls on our own children's apps was harder than I expected, after years of reading the research.

So we built the page I wanted back then. One for each of the 46 apps children ask for most, and one for each age from 6 to 15. The company's own minimum age, with a link to where we read it. The store ratings. The settings to switch on first, step by step, from the company's own help pages.

Where we could not confirm something at its source, the page says so instead of guessing. I would rather a parent read "see its terms" than a number we made up.

Each page ends with a free check. Three questions, no sign up, nothing saved, and no score.

The TikTok page is in the first comment.

Which app did your child ask for first, and how old were they?

### First comment

The TikTok page, with the terms, the ratings, the settings and the sources: https://www.guidedchildhood.com/is-tiktok-safe?utm_source=linkedin&utm_medium=social&utm_campaign=app-safety-week&utm_content=li-three-ages

---

## GDC 082 · L3 · Wednesday 16 December · The school parent pack

### Post

One box, one school name, and a parent guide to 46 apps.

That is the whole set up. I wanted it that small.

Teachers get asked about apps they never chose and have no reason to know inside out. Who can add a child to a WhatsApp group. Whether Roblox chat is on. What a 10 year old should do with TikTok.

So the parent pack does the knowing. A school types its name and the page comes back made for them.

A short piece for the newsletter, ready to copy. A QR code for a poster or a slide at parents' evening. Links to the free guides, starting with Roblox, YouTube, TikTok, WhatsApp, Snapchat and Minecraft.

Nothing to sign up for, for the school or for the families. Visits from the school's own link are counted for that school.

A parent can make one too, for their child's school, and send it to the class rep.

Every app page says where each fact came from and the date it was last checked against the company's own pages. When an app changes, we change the page. The school's link stays the same.

I would rather a school sent home something a parent can do this week than one more warning about screens.

The pack is in the first comment.

If you know a head, a DSL or a class rep, a repost might reach them before the holidays.

If you work in a school, what is the app question parents ask you most?

### First comment

The free parent pack for schools. Type your school's name and the page, the text and the QR code are made for you: https://www.guidedchildhood.com/schools/parent-pack?utm_source=linkedin&utm_medium=social&utm_campaign=app-safety-week&utm_content=li-parent-pack

---

## GDC 083 · L2 · Friday 18 December · A check with no score at the end

### Post

Our free app check asks three questions and gives no score.

That was deliberate, and it is written into the code.

Every quiz online ends in a number. Seven out of ten. Mostly ready. It feels like an answer.

Think about where it comes from, though. Three taps from a parent on a phone, added up into one figure. If someone asked me how I got it, I could not defend it. So it does not exist.

A verdict was out too. Ready or not ready is a yes or a no in a nicer font, and we never give one of those.

What the check gives instead is TRUST. Five letters, each with a place to start and one next step, worded from what the parent told it and from that app's own facts.

Timing. The right age, and the right time of day.

Relationships. Would they come to you if something went wrong?

Upstream design. The features built to pull them in, turned down before they start.

Sleep. Nights protected, and the device sleeping outside the bedroom.

Transparency. You both know what is on it, and the rules are agreed out loud.

When two letters are both a place to start, Relationships goes first. That order is a belief and I hold it firmly. A child who will tell you when something goes wrong has a protection no setting can switch on.

It sits at the bottom of every app page. 46 apps, ages 6 to 15, and nothing you tap is saved.

The guide is in the first comment.

If you build anything for parents, I would love you to steal the no score rule.

### First comment

The app guide. Pick the app, and the check is at the bottom of its page: https://www.guidedchildhood.com/app-safety-guide?utm_source=linkedin&utm_medium=social&utm_campaign=app-safety-week&utm_content=li-no-score

---

## Proof paths

As v1 (`posts.md`), plus: 46 apps, `lib/app-safety/apps.ts` (46 top level
entries, checked 30 November) and `app/(marketing)/app-safety-guide/page.tsx`
line 53. Ages 6 to 15: `AGES` in `lib/app-safety/types.ts`. TikTok 13, 16, 18:
the tiktok entry's `minAge.note`. Parent pack six apps: `FEATURED` in
`app/(marketing)/schools/parent-pack/page.tsx`. No score: header of
`lib/app-safety/trust.ts`; Relationships first: `PRIORITY`.

## Voice reviews

```
VOICE REVIEW, 30 November 2026, Claude Code
Voice: Justin
Guard: PASS on 081, 082 and 083 (npm run ai-tells)
Meter: 081 mean 11.4, spread 51; 082 mean 11.5, spread 43; 083 mean 9.3, spread 69 (his 12.8, 79)
Changed: twenty apps to 46 apps (all three); 081 invented reflection cut and repost ask cut; 083 repost ask and hypothetical question cut
Scenes: 081, setting up the controls on our own children's apps, GREEN, already logged
Ten checks: 1 to 10 PASS (openings, endings and house tics: none against the last posts)
Read aloud: PASS
Verdict: CHANGES MADE; v2 approved by Justin 1 December
```
