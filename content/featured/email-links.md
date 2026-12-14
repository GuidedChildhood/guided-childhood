# Tracked links for Mailchimp emails

Justin, 11 December 2026: put the checker, the readiness check and the pilot into
the email campaigns, tracked. Use these links in any Mailchimp email. Change only
the last part (`utm_campaign`) to the email's name, lower case, no spaces, for
example `gdc-104-parents`. Every visit then shows on the PostHog "Campaign links"
dashboard under source `mailchimp`, and the checker and pilot also write it on the
request row (source_note) so a school enquiry can be traced to the email.

| Tool | Who it is for | Link |
|---|---|---|
| School online safety checklist | Schools (consented school list only) | https://schools.guidedchildhood.com/check?utm_source=mailchimp&utm_medium=email&utm_campaign=EMAIL-NAME&utm_content=checker |
| Free classroom pilot | Schools (consented school list only) | https://schools.guidedchildhood.com/pilot?utm_source=mailchimp&utm_medium=email&utm_campaign=EMAIL-NAME&utm_content=pilot |
| Child digital readiness check (stage check) | Parents | https://www.guidedchildhood.com/starter-pack?utm_source=mailchimp&utm_medium=email&utm_campaign=EMAIL-NAME&utm_content=readiness |
| Should my child have a phone (age pages) | Parents | https://www.guidedchildhood.com/should-my-child-have-a-phone?utm_source=mailchimp&utm_medium=email&utm_campaign=EMAIL-NAME&utm_content=phone |

Rules that still hold:
- School emails go to the consented waitlist only. Never the 4 December cold import.
- Claude never sends or schedules. Justin presses send.
- One main link per email; the others can sit in a PS.
- In Mailchimp, leave Settings, Tracking, "Google Analytics link tracking" OFF, or it
  overwrites these tags with its own.
