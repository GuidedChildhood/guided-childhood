---
name: reading-official-guidance
description: Turn official guidance such as KCSIE, RSHE, the national curriculum, Ofsted or ICO documents into a checked reference file, and find what changed. Use when Justin shares a government PDF, asks what the guidance says, asks whether we still match it, or a new version comes out. Quotes exactly, with page and paragraph.
---

# Reading official guidance

Schools rely on us to have this right. Every line we use traces to a page in a named version.

## The job

```
- [ ] Right document: official site, title, version, publication and start dates
- [ ] Original saved, with its link and the date fetched
- [ ] Text extracted, headings and paragraph numbers kept
- [ ] Ten random paragraphs checked against the PDF by eye
- [ ] Must, should and could kept exactly
- [ ] Changes from the last version listed
- [ ] Everything of ours it touches listed
```

1. **Find the current version on GOV.UK** or the body's own site. Check whether it is in force, a
   draft or out for consultation. Say which nation it covers. Most of ours is England only.
2. **Extract it.** Use the pdf-reading skill. Tables, footnotes and annexes are where text goes missing, so check those by looking.
3. **Write the reference file.** Top block: title, version, link, dates, nation, status. Then the text under its own
   headings with paragraph and page numbers. Our notes go in a separate section so nobody mistakes them for the source.
4. **Compare with the last version.** Added, removed, reworded, and must to should or the other way. A changed verb matters more than a changed paragraph.
5. **Trace what it touches** with `git grep` for the document name and the paragraph number. The usual places
   are `shared/schools-rshe-2026.ts`, `shared/schools-checker.ts`, `scripts/rshe/`, `schools/app/hub/`, the
   school emails and content packs.

## How RSHE is built here

`scripts/rshe/README.md` explains it. `requirements.json` is the source, `npm run rshe-generate` writes the generated files,
`npm run rshe-evidence` finds the slide that proves each claim and `npm run rshe-guard` blocks a claim with none.
Edit the source, never the generated file. `scripts/rshe/kcsie_anchors.py` holds the KCSIE references.

## Report

> **Document:** [title, version, status, link]
> **Changed:** [three lines at most]
> **We need to fix:** [file, what, how urgent]
> **Not affected:** [checked and fine]

## Never

- Quote from memory or from someone's summary, a news story included.
- Turn "should" into "must", or tell a school it is compliant.
- Publish a change to school facing words without Justin's yes.
