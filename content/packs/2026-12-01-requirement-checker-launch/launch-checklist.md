# Requirement checker: launch checklist

PR 1802. Nothing is live until every box in part 1 and part 2 is ticked.

## 1. Justin does these (about an hour in all)

- [ ] **ICO fee.** ico.org.uk, "Pay the data protection fee", for Guided Digital Childhood Ltd. About £52 a year, 15 minutes. (Also on the Command Centre as "ICO registration".)
- [ ] **Mailchimp tracking off.** In every campaign and journey that sends to the schools audience: Settings, untick "Track opens" and "Track clicks". The privacy notice says we do not track opens or clicks, so this has to be true before launch.
- [ ] **Resend tracking off.** Resend, Domains, guidedchildhood.com: open and click tracking both off.
- [ ] **Read the register.** `requirements-register.md` in the schools-ofsted folder. Then tell Claude which of the five held rows to show: PHONE-04 (tougher phones wording, announced), U16-01 (the ban, spring 2027), U16-03 (further restrictions), CWSA-04 (the information sharing duty), PARENT-02 (screen time guidance for 5 to 16s). Recommendation: show U16-01, because heads will look for the ban and its wording is safe ("announced, not yet in force, expected spring 2027"); keep the other four hidden until they firm up.
- [ ] **Read the copy aloud once.** The /check page, one school page, and the three automatic emails (`outreach-email.md` lists them).
- [ ] **Pilot page.** It says five places, four left. You decided two local schools this spring. Say which is true and Claude will make the page match.

## 2. Claude does these when you say "go"

- [ ] Apply migration 421 to the database (Supabase connector, or you paste it into the SQL editor).
- [ ] Load the 697 schools and the register: `npm run checker:import-ofsted -- --apply` and `npm run checker:import-register -- --apply --reviewed-on=<the day you read it>`. The second one is what makes "Reviewed by Justin Phillips on" appear on every line.
- [ ] Re-check the migration number is still free, merge PR 1802, and confirm both Vercel projects deployed.

## 3. Check it works yourself (ten minutes, on your phone)

| # | Do this | You should see |
|---|---|---|
| 1 | Open schools.guidedchildhood.com/check | The search box. Under it: "Starting with state funded schools in North Somerset, Bristol, ..." |
| 2 | Search **Backwell**, then **BS48** | Backwell School and Backwell Junior; then twelve BS48 schools. Name, area, postcode start. No grades anywhere |
| 3 | Search **LS1 4** | "No school with a postcode starting LS1 4 yet" and a one line form to hear when the area is in |
| 4 | Open a primary you know | No deepfakes or chatbot lines (those are secondary). At the bottom: "5 lines do not apply to a primary school" |
| 5 | Open a secondary you know | The deepfakes, chatbots and sextortion lines are there |
| 6 | Check the Ofsted panel against ofsted.gov.uk for five schools: one with a report card, one inspected under the old framework, one academy | Report card: every area in Ofsted's words, the same as Ofsted's page. Old framework: the date, the type and the link, never a grade. The academy may say "This inspection was of the school before it became an academy" |
| 7 | Tick three lines, reload the page | The ticks stay. Open the same page in another browser: no ticks (they never leave the phone) |
| 8 | Press **Print the checklist** on a laptop | An A4 checklist with pen boxes beside each line, about 11 pages |
| 9 | Email form, your own address, box **unticked** | Within 15 minutes: one email with the PDF attached. Nothing else |
| 10 | Email form again, a second address of yours, box **ticked** | The PDF email, then a confirm email. Click confirm: "Confirmed. Thank you." Before the click nothing else comes |
| 11 | Next morning, 07:00 | Your daily note listing both requests |
| 12 | On a laptop, open a school page, right click, View page source, search "noindex" | It is there. And schools.guidedchildhood.com/sitemap.xml lists /check but no school pages |

If anything in 9 to 11 does not arrive: in Supabase, table `schools.checker_requests`, the row's `error` column says why.

## 4. Then tell people

1. **Outreach email** (`outreach-email.md`): personal, ten a week, Tuesday to Thursday. Start with heads you or your network already know.
2. **LinkedIn launch post** (`linkedin-launch-post.md`): in Week 1 or 2 of the campaign plan, 5 to 15 January. Recount 38 and 41 if a held row has gone public.
3. **Reactive post** when the ban regulations are laid: what it means for a school, checked against the source, link to /check.
4. **Your rooms:** the Good News Post story, the Thrive Digital Alliance groups, the hive talk, the North Somerset heads' groups (PHANS and SHINS).

Never: name a school or show a school's page, say "downgraded", say "March" or call the ban law, or pay for ads before 50 schools have used it.

## 5. What to watch, every Friday

Checklists emailed, ticked boxes confirmed, pilot requests from the checker (their link carries `src=checker`), and anyone from outside the five areas waiting for your reply.
