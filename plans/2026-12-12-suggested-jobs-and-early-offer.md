# 12 December 2026: suggested jobs in Quests, and the free week back moves earlier

Justin: "quests could still be more clever and simple offering which ones to
use and add and why. Yes recommendation on emails is good."

## 1. Worth adding for (Quests)

- `lib/quests/job-suggestions.ts`: pure `suggestJobs({ ageBand, titles })`
  picks up to three of the age's ranked jobs the child does not have.
- Skips a job whose topic the child already covers (Brush teeth hides
  Teeth brushed, no reminders), and never offers two on the same topic.
- Leads with what the week lacks, in this order: outside play, a routine,
  a screen habit, kindness, school, home. The gap is named first, then one
  line of the age reason.
- A card in the jobs list, under the photo and above the add row, shown once
  the child has jobs. One tap Add, the same path as every other add.
- Test: `npm run job-suggestions-test` (5 cases).

## 2. The free week back leads the first win back email

- Sign ups whose trial lapsed waited about five weeks for the free week (it
  sat in win back 2 and 3). The last three sign ups all lapsed with no offer.
- `winBackEmail` takes `comebackUrl`; when the family has not used the week,
  the email leads with it ("Give me a free week") and the question second.
- One grant per family is unchanged (`lib/comeback.ts`), so later emails drop
  the offer once it is used.
