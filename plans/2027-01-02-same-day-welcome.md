# The welcome email, on the day they join

Justin said yes on 2 January 2027 to fixing the same day welcome.

**What was wrong.** Setup has asked for the welcome since September. The route
wrote its "sent" row with the parent's own sign in, the database refuses that,
and the code read the refusal as "already sent". No welcome ever went from it.
Every one came from the 08:00 run.

**What else turned up.** Since late December a parent who types their email is
sent the words for their worry as they do it. Sending the welcome seconds later
would be two emails with the same words in one minute. Google and Apple sign ups
skip that step and hear nothing until morning.

**The fix.**
1. Write the row with the service role, for the signed in parent only.
2. Only a unique clash counts as already sent. Anything else is logged.
3. A failed send gives the row back, so the 08:00 run sends it.
4. If the words email went in the last day, leave the welcome to the 08:00 run.
5. The same words, names and trial timing as the 08:00 copy.

**Done means.** The next Google or Apple sign up has a welcome row within a
minute of joining. No parent has two emails from us in their first hour.
No migration.
