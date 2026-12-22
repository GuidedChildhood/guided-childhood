# The promise button

22 December 2026. Justin: "Yes to all", to the idea in
`content/packs/2026-12-22-search-films/solutions.md`, then "Yes" the same day to
the words below and to the migration (442). Being built.

## The problem

A child who has seen something bad keeps quiet, because telling might cost them
the phone. The Children's Commissioner says fear of losing the phone is one
reason children do not go to their family first (script 9654 cites it). Every
app gives the parent a way to look in. This gives the child a way to come out.

## What we already have

- **Ask before you tap** (`app/k/[token]/check`, migration 412). Six fixed
  worries, reviewed answers, "You are not in trouble", then **Tell my grown up**,
  which pushes to the parent and keeps the key and the time only, for 30 days.
- **Script 9654**, the no confiscation promise, for the parent to say out loud.
- **The family deal**, which holds other promises.

So the alert, the child's screen and the help lines are done. Three things are
missing:

1. The child cannot see that their parent has promised anything.
2. Every worry has to be named first. Some children cannot name it.
3. The parent's phone shows an alert, not what to say and what not to do.

## The safeguarding check, 22 December 2026

A second reviewer, a Claude agent told to be sceptical, read the first version
of this plan against UK guidance and the code. **Verdict: safe with changes.**
No clinician, charity or public body has reviewed it, and we will not say one
has. Everything below already includes the changes.

| What was wrong | Why | Now |
|---|---|---|
| "Telling me never costs you the phone" | It isn't always true. Police may take a device: [UKCIS](https://www.gov.uk/government/publications/sharing-nudes-and-semi-nudes-advice-for-education-settings-working-with-children-and-young-people/sharing-nudes-and-semi-nudes-advice-for-education-settings-working-with-children-and-young-people). Parents are asked to be honest about when a phone would go: [Children's Commissioner](https://assets.childrenscommissioner.gov.uk/wpuploads/2025/12/cc-what-i-wish-parent-guide.pdf) | A promise a parent can keep, with its limits said |
| "Look together before you decide" | Parents must not intentionally view a nude of a child without good and clear reason (UKCIS) | Ask before you look |
| Safety came third for the parent | The alert could be about self harm | Safety comes straight after "go to them now" |
| "Your grown up knows" | We only know the message was saved | We say only what we know. **Live today, so fixed first, on its own** |
| Naming whose phone it goes to | It goes to every parent device signed in to the account | "Everyone signed in to [name]'s account" |
| Taking the phone in a blackmail case | The child has to upload to Report Remove themselves: [IWF](https://iwf.org.uk/resources/sextortion/parents-and-carers/) | The words say keep it and delete nothing |

## What we build

1. **The parent makes the promise first, and can take it back.** Until then the
   child sees no promise. Taken back, it leaves the child's screen at once.
2. **A seventh tile: "I need to show you something".** No reason asked.
3. **The parent's first screen**, six short lines, in the order below.
4. **An honest status.** Saved, not opened yet, or opened. Never "help is
   coming". It stays on the parent's Home until opened, and we push again.

No AI, no typing, no photo upload. It never opens the screenshot check.

## The words, approved by Justin on 22 December 2026

**The promise, made by the parent:** "I will not take your phone away for
telling me. If the police need it, or we have to pause an app to keep you safe,
I will tell you why. I may need to ask someone for help. I will tell you that
too." Shown as "[Name] made this promise on [date]".

**The child, before the tap:** "This tells everyone signed in to [name]'s
account that you want to show them something. If someone there is hurting or
scaring you, do not press this. Call Childline free on 0800 1111, or tell a
teacher. In danger now? Call 999."

**From 11 up, on the same screen:** "Is someone threatening you? This is not
your fault. Do not pay. Stop replying. Do not delete anything." Do not pay,
stop contact and delete nothing follow the [NCA](https://www.nationalcrimeagency.gov.uk/news/nca-issues-urgent-warning-about-sextortion).

**Sent:** "Your message is saved. We do not know yet if anyone has seen it. Go
and find them if you can."

**Not opened:** "Nobody has opened it yet. That does not mean they do not care.
You do not have to wait. Tell another grown up you trust, or call Childline now
on 0800 1111."

**Opened:** "[Name]'s account has opened it. If nobody comes soon, tell another
grown up or call Childline."

**The parent, in this order:**

1. "Go to them now. Stay calm."
2. "Say: thank you for telling me. You did the right thing."
3. "Ask: are you safe? Are you hurt? Life at risk, call 999. Urgent mental
   health help, call 111."
4. "You promised not to take the phone for telling you. Keep it."
5. "Ask what it is before you look. If it is a naked picture of a child, do not
   look at it, copy it, save it or send it."
6. "Do not delete anything yet. Do not pay anyone."

Lines 2, 5 and 6 were changed on 22 December with Justin's yes ("Make all three
changes"), after reading what official pages say:

- **Line 2** was "You are not in trouble". A parent says it before they know
  what happened, so it may not be one they can keep. [UKCIS](https://www.gov.uk/government/publications/sharing-nudes-and-semi-nudes-advice-for-education-settings-working-with-children-and-young-people/sharing-nudes-and-semi-nudes-advice-for-education-settings-working-with-children-and-young-people)
  says reassure them "they have done the right thing by speaking to an adult".
- **Line 5** gains "save it": the [UKCIS overview](https://www.gov.uk/government/publications/sharing-nudes-and-semi-nudes-advice-for-education-settings-working-with-children-and-young-people/sharing-nudes-and-semi-nudes-how-to-respond-to-an-incident-overview)
  says never "copy, print, share, store or save".
- **Line 6** gains "yet": the [IWF](https://www.iwf.org.uk/resources/sextortion/parents-and-carers/)
  says do not delete, and UKCIS has parents help a child delete later what the
  child posted.

## By age

| Age | What they get |
|---|---|
| 4 to 7 | No status and no phone promise. "I will not be cross with you for telling me. Go and find them now." |
| 8 to 10 | The tile, the promise, a simple status |
| 11 to 15 | All of it, with the blackmail words showing without a tap |
| 16 and up | All of it, if they want it |

## Data, and why it needs a migration

The alerts table only accepts six keys, so `show` is refused today. The
migration adds that key, and one small table: who promised, for which child,
when, and when it was taken back. **Justin said yes on 22 December.**

Rows are cleared only when the same family sends another alert, so "gone after
30 days" is not reliably true now. The build adds a daily clear out.

NHS 111 (mental health option) goes into `lib/digi/uk-routes.ts`:
[NHS](https://www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/).

## Built, 22 December 2026

- Words: `lib/kid/show-grown-up.ts`. Child: `components/kid/KidShowGrownUp.tsx`.
  Parent: `/dashboard/show/[id]`. Promise: Settings, and the share tab where
  the app is handed over. Job: `app/api/cron/show-alerts`, every five minutes.
- Decided in the build: phone told again at 10 minutes, 1 hour and 12 hours.
  "Nobody has opened it yet" shows after 5 minutes. Line 4 shows only if that
  promise stands. A promise made to a five year old never becomes the phone one:
  the parent is asked again. Tapping an alert does not count as opening it, the
  page being on screen does.
- NHS 111: the page says to choose the mental health option. It gives no hours,
  so we give none.

## Not checked

- These pages refused to open: the ICO's standard on parental controls,
  Childline on confidentiality and Report Remove, and NSPCC on what to say when a
  child tells you. A person should read them before this goes live.
- No source was found on separated parents, or on "not opened" wording.
- Nobody has tried the words with a child.

## How we know it works

Of families offered the promise, how many make it, and how many alerts are
opened within an hour. Counts only. We never claim it makes a child tell.
