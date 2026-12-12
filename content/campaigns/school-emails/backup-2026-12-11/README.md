# School emails before the 11 December 2026 link edits

The HTML and plain text of every school email as it was before the free online
safety checklist and pilot links were added and the dead French lesson link was
removed (see plans/decisions.md, 12 December 2026). INDEX.txt maps each
Mailchimp id to its title.

To put one back, pause its flow if it sits in a running Automation flow, then
PUT /campaigns/<id>/content with {"html": <the .html file>}, then turn the flow
back on. Mailchimp regenerates the plain text from the HTML.

These are templates with merge tags. They hold no recipient data.
