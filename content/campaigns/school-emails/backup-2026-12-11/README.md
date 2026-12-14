# School emails before the 11 December 2026 link edits

The HTML and plain text of every school email as it was before the free online
safety checklist and pilot links were added and the dead French lesson link was
removed (see plans/decisions.md, 12 December 2026). INDEX.txt maps each
Mailchimp id to its title.

The 24 emails in the Schools v3, v4 and v5 flows (S01 to S31) are each built
from their own code your own template ("Schools v3 01" and so on). Mailchimp
rebuilds the email from that template whenever the flow is turned back on, so
an edit made with PUT /campaigns/<id>/content is lost on resume (it happened on
12 December). Edit the template instead: PATCH /templates/<template_id> with
{"name": <its name>, "html": <the .html file>}. The running email picks it up
at once, with no pause. GET /campaigns/<id>?fields=settings.template_id gives
the template id.

The other emails (pilot emails, reminders, the invitation templates) are plain
HTML campaigns: PUT /campaigns/<id>/content with {"html": <the .html file>},
pausing the flow first if one sits in a running flow.

These are templates with merge tags. They hold no recipient data.
