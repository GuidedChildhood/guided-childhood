# Using Oak's open GitHub projects (1 December 2026)

Justin found Oak's public repositories and asked how to use them, with a
plan, and whether now or later. All are MIT code; Oak's lesson content is
Open Government Licence v3.0 (credit "A [subject] lesson by Oak National
Academy licensed under OGL", link the OGL, never imply endorsement, never
Oak's logo).

| Repo | What it is | Use for us | When |
|---|---|---|---|
| national-curriculum-dataset | The draft 2028 national curriculum as data | Already in use: our lessons are tagged to its identifiers (shared/schools-nc-tags.ts) | Now, done |
| oak-open-curriculum-ecosystem | API, SDK and an MCP app over Oak's lessons | 1. Research: plug the MCP into our Claude sessions so a lesson build can check Oak's matching lesson in seconds (we pull by script today). 2. Later: the teacher side of DiGi could suggest "Oak also has a free lesson on this", credited | 1 now (small). 2 later, after the schools pilot shows teachers want it |
| oak-curriculum-ontology | Oak's lessons mapped to the 2014 curriculum | Reference only: our Oak API pull already covers what we need, and 2014 is being replaced | Not needed |
| oak-ai-lesson-assistant (Aila) | Oak's AI lesson planner, open code | Read their moderation and safety checks before we let DiGi draft anything for teachers | Later, when DiGi for teachers is planned |
| Oak-Web-Application | Oak's own website | None | Never |

## Why the split

Now: only what costs little and speeds up the build we are already doing
(the gaps waves). Later: anything that puts another provider's lessons in
front of our teachers, because that is a product decision (does it help a
school buy us or replace us?) that the pilot schools should answer first.

## Step for "now"

Add the Oak MCP from oak-open-curriculum-ecosystem to the session settings
for curriculum work, using the existing Oak API key (saved as a network
secret). Needs Justin's yes, because it adds a tool to every session.
