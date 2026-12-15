# Parent email: the privacy policy change of 8 December 2026

Draft for Justin. NOT SENT. The policy change is PR 1939 (merged 8 December).
The policy's Changes section promises an email for anything significant, and
a child's own words reaching an AI company is that.

Who gets it: every parent with an account. Sent as a service email, not
marketing, so it goes to those who have unsubscribed from lifecycle emails
too (a change to how their child's data is handled is a service message
under PECR). There is no broadcast route in lib/email today; Justin decides
whether this goes out through Resend by hand, a one off script, or Mailchimp.

Every claim below is checked against `app/api/kid/homework-help/route.ts`,
`lib/homework/help.ts`, `app/api/kid/ask-box/route.ts` and `lib/kid/ask-box.ts`.

---

**Subject:** What your child's app sends to an AI

**Preview text:** Two places, what goes, and what we keep.

Hi {first name},

On 8 December I updated our privacy policy, and this is a change you should hear about from me, not find on a page.

Your child never chats with an AI in Guided Childhood. There is no conversation and nowhere to reply to one. But there are two places in their app where something they give us goes to Anthropic, the company whose model powers DiGi. The old policy did not say so, and it should have.

**Homework hints, from age 10.** If your child is stuck, they can type the question or take a photo of it. That goes to the model with their own go at it, and one card comes back with a hint. Never the answer. We do not send their name, and we do not keep the question, the photo or their go at it. You can see how many hints they had and the subject, like Maths. Under 10, the button asks you instead.

**Tell me what is happening, only if you switched it on.** If their worry is not one of the six tiles, they can type it in a sentence. The model reads it and picks which of the six it is, and your child sees the answer we wrote and checked in advance. Never words from the AI. What they typed is not kept anywhere.

Anthropic does not train its models on any of it.

One small thing worth doing: if a worksheet has your child's name on it, fold it over before the photo.

Tell me what is happening stays off unless you turn it on in settings. Homework hints have no off switch yet. If you would like one, reply and tell me, and it moves up the list.

The full policy is at guidedchildhood.com/privacy, and any question at all, just reply.

Justin

---

## For Justin before it goes

1. **The off switch line.** It is true today: a child of 10 or over gets hints with no parent switch. The line invites replies asking for one. Keep it, or build the switch first and say "you can turn it off in settings".
2. **Retention.** The email says only that Anthropic does not train on it, which is safe. The policy also says Anthropic may hold a request briefly for safety checks; the email leaves that to the policy link.
3. **How it is sent.** See the note at the top.
