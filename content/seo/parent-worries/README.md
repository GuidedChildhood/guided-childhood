# Parent worries report

The weekly top worries of UK parents about phones, games, apps and screen time,
and the demo film each one could become (Justin, 14 December 2026).

- **Data:** one JSON file a week here, `<date>.json`, written by the Monday
  search session from the question miner's report
  (`.claude/agents/seo-question-miner.md`, plans/seo/README.md).
- **Report:** "What UK parents worry about most" on claude.ai,
  https://claude.ai/artifact/UU8kcCb3VB3Nq4zCoJe4EG (a Data artifact). To
  refresh it, flatten the week's JSON into `worries.json` (rank, worry, theme,
  threads, trend, example, url, our_answer, proof_path, film, status) and
  `sources.json`, upload both as assets and point the two datasets at them,
  with a new `updated.at`.
- **Films:** a worry becomes a demo film only when a real product surface
  answers it (`proof_path`). Status is Filmed, Film candidate or No proof path.
  The top Film candidate goes to the product-shorts skill.
- **Coverage:** from this session only Mumsnet can be read. Reddit, Netmums,
  The Student Room and BabyCentre refuse automated reads, and Facebook groups
  are private. The report says so on its face. Reddit's official API would
  fix the biggest gap; it needs an app registered by Justin.
