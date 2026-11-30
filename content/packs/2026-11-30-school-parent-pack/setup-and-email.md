# The school parent pack: set up and send (30 November 2026)

Review board task `send-the-school-parent-pack-schools`, due 5 December.
Why: a link from a school's own website is the strongest trust signal a young
site can get in search, and the families who click it arrive already
trusting us. Justin sends; nothing here is sent by Claude.

Who: the one confirmed pilot school in the invoice requests (signed up
10 November). The other rows are tests or a standalone lesson.

## Set up (five minutes, on your phone or laptop)

1. Sign in to guidedchildhood.com, open Admin, then Schools, then School links.
2. Add the school by name. It makes a short code and the school's own page,
   `/schools/parent-pack?pack=<code>`, with the newsletter piece, a QR code and
   a tracked short link (`/go/<code>`). Admin then counts sign ups from it.
3. Open the school's page once to check the name reads right.
4. Copy the page link into the email below.

## The email (to the head or PSHE lead you are already talking to)

Subject: Something to share with your parents

> Hi [name],
>
> Thank you again for piloting the lessons this term.
>
> I've made a page for [school] that you're welcome to share with parents.
> It has a short piece for the newsletter, a QR code for a poster or a
> slide, and free guides to the apps children ask for, like Roblox, TikTok
> and WhatsApp. Nothing needs a sign up.
>
> [link to the school's pack]
>
> If you have a parents' page on the school website, a link to it there
> would help families find it, and it helps us too.
>
> Any questions from parents, send them my way.
>
> Best wishes,
> Justin

## After it goes

- Mark the task done: `npm run review-board -- done send-the-school-parent-pack-schools`.
- Check Admin, School links, a week later for visits and sign ups from the link.
- Every new pilot school gets the same email in its first week.
