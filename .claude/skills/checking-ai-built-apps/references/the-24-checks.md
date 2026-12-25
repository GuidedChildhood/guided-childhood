# The 24 checks

## Contents
- Data: 1 to 6
- Money: 7 to 10
- Breakages: 11 to 15
- Customers: 16 to 20
- Ownership and law: 21 to 24

Test with made-up accounts and data only.

## Data

| # | Check | How to test | Fail when |
| --- | --- | --- | --- |
| 1 | Customer data needs a login | Signed out, open each data page and call each data address the app itself uses | Any private record comes back |
| 2 | Customers can't see each other | Make accounts A and B. As B, open links and records that belong to A. Try to edit them too | B can read or change anything of A's |
| 3 | Admin is locked | Open admin pages signed out, then as an ordinary account. Check the server refuses, not just that the menu is hidden | Either gets in, or the data loads behind a hidden page |
| 4 | Secret keys stay secret | Scan the code, its history and the files sent to the browser | A private key is visible. A public or publishable key is meant to be there |
| 5 | Uploads are private | Upload as A. Open the file link signed out and as B | A private file opens |
| 6 | Accounts behave | Reset a password, sign out, then press back. Try ten wrong passwords | Reset leaks who has an account, sign-out doesn't end access, or guesses are unlimited |

## Money

| # | Check | How to test | Fail when |
| --- | --- | --- | --- |
| 7 | Payment is confirmed by the provider | In test mode, open the thank-you page without paying. Check the payment message is verified | The app unlocks without a real payment |
| 8 | Failed cards are handled | Use the provider's test card that declines, new and on renewal | No message, or access carries on with nobody told |
| 9 | Cancelling and refunds work | Cancel and refund in test mode | It can't be found, access is wrong, or charging continues |
| 10 | Running costs are capped | Look for a limit per person and a monthly cap on AI, texts and email | One person could run up a bill |

## Breakages

| # | Check | How to test | Fail when |
| --- | --- | --- | --- |
| 11 | Backups restore | Ask when one was last restored. Restore one to a spare copy if allowed | No backup. An untested one is an advisory |
| 12 | The owner hears about errors | Cause a harmless error in the test copy | Nobody is told |
| 13 | Timed jobs run | Compare each job's last run with its schedule | One has stopped without anyone noticing |
| 14 | Emails arrive | Send each type to Gmail and Outlook test addresses | Missing or in junk |
| 15 | A bad release can be undone | Ask them to show it. Check testing is separate from live | No way back, or tests touch real customers |

## Customers

| # | Check | How to test | Fail when |
| --- | --- | --- | --- |
| 16 | Sign-up can be finished | On a phone, new email, no help | You get stuck. More than one screen before any value is an advisory |
| 17 | The first win comes quickly | Time from opening it to something useful | A new customer can't tell what to do first |
| 18 | Errors help | Empty boxes, wrong formats, no signal | Raw code, blank screens or lost work |
| 19 | It works for everyone | Small phone, larger text, keyboard only, contrast check | A main job can't be done |
| 20 | It is quick enough | Main pages on a phone over mobile data | A main page is unusable. Slow is an advisory |

## Ownership and law

| # | Check | How to test | Fail when |
| --- | --- | --- | --- |
| 21 | The owner owns it | List who holds the domain, code, hosting, database, payments and email | Someone else could switch it off |
| 22 | Privacy is true | Compare the notice with what is really collected and sent. Delete a test account and look for leftovers | No notice, or deleting doesn't delete |
| 23 | Marketing and cookies ask first | Open it fresh and watch what loads before agreeing | Tracking or marketing starts without a yes |
| 24 | Building blocks are up to date | `npm audit --omit=dev`, or the same for their language | A serious known hole that the app really uses |

Law points are plain guidance, not legal advice. Say so in the report.
