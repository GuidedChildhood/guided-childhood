# The upgrade page keeps the free days

Board task `upgrade-page-keeps-free-days`. A parent with free days left who pays
from /dashboard/upgrade was charged at once. Nothing on the page said so.

1. `freeDaysOwed` (lib/access.ts): whole days still owed, or 0 once they are over.
   The page prints from it and checkout sends Stripe the same number. The form
   never decides. `trialDaysToGrant` stays as it is for the two sign up doors.
2. Above the buttons: the first payment date, or "taken today" once days are over.
3. The webhook copies Stripe's own trial end to the account, so Settings, Home and
   the reminder email name the day the card is really charged.
4. Yearly can now have free days, so those three stop calling it £7.99 a month.
5. The reminder goes in the last two days, whatever the length of the free days.
6. Checkout refuses an account that already pays, so one founder is one place.

Unchanged: the free day limits stay until the first payment (Justin, 14 August
2026). No migration. Touches payments, so it waits for Justin before any merge.
