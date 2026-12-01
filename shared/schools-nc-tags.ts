// OUR LESSONS, TAGGED WITH THE DRAFT NATIONAL CURRICULUM'S OWN IDENTIFIERS
// (1 December 2026).
//
// Justin: "yes start the tagging now". The Department for Education published
// the draft 2028 national curriculum as data on 30 November 2026
// (https://github.com/oaknational/national-curriculum-dataset, release 0.1.0,
// Open Government Licence v3.0). Every requirement in it has an identifier.
// This file says which of our lessons teaches which requirement, so a school
// can check a claim line by line instead of taking "aligned" on trust.
//
// THE RULES, all held by scripts/check-nc-tags.mjs:
//   * every id exists in research/nc-dataset/descriptors.json (written by
//     scripts/nc-dataset/extract.py from the release);
//   * a TAUGHT tag names a lesson and a phrase, and the phrase is in that
//     lesson's slides (content/modules mirrors the live rows);
//   * the lesson's key stage is one the requirement is set for (a Year 4
//     lesson cannot claim a Key Stage 3 requirement);
//   * a GAP is a requirement in our lane we do not teach yet, said out loud.
//
// THE DATA IS A DRAFT. Its identifiers "may change before final publication".
// When a new release lands, rerun the extractor: the guard then names every
// tag whose identifier moved or was withdrawn. Nothing here goes on a page
// until the identifiers are final (plans/2026-12-01-curriculum-ids-plan.md).
//
// Tagged strictly: a lesson that only brushes a requirement is not tagged.

export const NC_RELEASE = '0.1.0'

export type NcTag =
  | { id: string; verdict: 'TAUGHT'; module: string; phrase: string }
  | { id: string; verdict: 'GAP'; note: string }

const T = (id: string, module: string, phrase: string): NcTag => ({ id, verdict: 'TAUGHT', module, phrase })
// Exported so it stays in use while no GAP is open; the next release may name one.
export const GAP = (id: string, note: string): NcTag => ({ id, verdict: 'GAP', note })

const D = 'contentdescriptor-'

export const NC_TAGS: NcTag[] = [
  // RSHE, Key Stages 1 and 2: wellbeing online, online safety, being safe.
  T(D + 'how-to-consider-the-impact-of-their-online-behaviour-on-050fc453', 'ks2-08-kind-safe-online', 'unkind online'),
  T(D + 'how-to-take-a-critical-approach-to-what-they-see-and-read-377dbc01', 'ks1-03-real-pretend-computer', 'looking clear is not proof'),
  T(D + 'how-to-understand-the-information-they-find-online-99220fd4', 'ks2-06-how-algorithms-work', 'never searched for'),
  T(D + 'that-abuse-bullying-and-harassment-can-take-place-online-2664473e', 'ks2-08-kind-safe-online', 'A teacher, a parent, a trusted adult'),
  T(D + 'where-and-how-to-report-concerns-and-get-support-with-68b067b2', 'ks2-08-kind-safe-online', 'bullying always gets reported to an adult'),
  T(D + 'the-different-types-of-bullying-including-online-bullying-889b5651', 'ks2-08-kind-safe-online', 'bystander'),
  T(D + 'why-social-media-some-apps-computer-games-and-online-gaming-888f26c2', 'ks2-26-why-thirteen', 'Why thirteen?'),
  T(D + 'that-there-is-a-minimum-age-for-joining-social-media-sites-79fa8ff5', 'ks2-26-why-thirteen', 'What the number 13 actually means'),
  T(D + 'the-benefits-of-limiting-time-spent-online-the-risks-of-3e935f62', 'ks2-04-screen-routines', 'who decides when screen time ends'),
  T(D + 'the-risks-relating-to-online-gaming-video-game-monetisation-51daf306', 'ks2-05-gaming-time-spend', 'loot box'),
  T(D + 'how-to-respond-safely-and-appropriately-to-adults-they-may-f6aa6e6c', 'ks1-33-who-is-on-the-other-side', 'somebody we do not know'),
  T(D + 'how-to-critically-evaluate-their-online-relationships-and-10e14759', 'ks1-33-who-is-on-the-other-side', 'people we have never met'),
  T(D + 'online-risks-including-that-any-material-provided-online-9c25f639', 'ks2-07-privacy-reputation', 'A photo of a screen'),
  T(D + 'the-importance-of-exercising-caution-about-sharing-any-5b2be737', 'ks2-07-privacy-reputation', 'Location leaks'),
  T(D + 'the-importance-of-exercising-caution-about-sharing-any-5b2be737', 'ks1-32-private-like-a-toothbrush', 'Private like a toothbrush'),

  // Computing, Key Stages 1 and 2.
  T(D + 'understand-that-information-produced-by-ai-technology-may-d0206bb4', 'ks1-03-real-pretend-computer', 'computer made'),
  T(D + 'identify-issues-that-may-arise-when-ai-technology-is-f11008df', 'ks2-23-when-a-machine-talks-like-a-friend', 'a machine with no feelings'),
  T(D + 'use-technology-safely-respectfully-and-responsibly-44f3689b', 'ks2-08-kind-safe-online', 'Being kind and safe with others online'),
  T(D + 'make-choices-about-when-and-when-not-to-use-digital-032e3811', 'ks2-04-screen-routines', 'who decides when screen time ends'),

  // RSHE, Key Stages 3 and 4.
  T(D + 'about-the-benefits-of-limiting-time-spent-online-the-risks-e0ec2d3b', 'ks3-10-mood-and-screens', 'instead of scrolling the stranger'),
  T(D + 'how-advertising-and-information-is-targeted-at-them-and-how-e3d258ce', 'ks3-12-misinfo-deepfakes', 'Misinformation, deepfakes and AI content'),
  T(D + 'how-advertising-and-information-is-targeted-at-them-and-how-e3d258ce', 'ks4-15-manipulation-persuasion', 'the most targeted demographic on earth'),
  T(D + 'how-to-identify-harmful-behaviours-online-including-fa0e3b0b', 'ks3-27-when-it-turns-on-you', 'reports with more confidence'),
  T(D + 'the-risks-related-to-online-gambling-and-gambling-like-eec4fa08', 'ks4-28-the-money-and-the-odds', 'crates'),
  T(D + 'hat-gambling-can-lead-to-serious-mental-health-harms-b4f4ae2b', 'ks4-28-the-money-and-the-odds', 'identical odds do very different amounts of harm'),
  T(D + 'the-serious-risks-of-viewing-online-content-that-promotes-41017ebf', 'ks4-29-did-not-go-looking', 'self harm content'),
  T(D + 'that-sexual-harassment-includes-unsolicited-sexual-language-82cbb464', 'ks4-16-consent-images-law', 'what the law actually says'),
  T(D + 'the-concepts-and-laws-relating-to-harms-which-are-31a39335', 'ks4-17-sextortion', 'Exploitation is somebody getting something out of you'),
  T(D + 'how-to-determine-whether-other-children-adults-or-sources-c0b769b5', 'ks3-12-misinfo-deepfakes', 'looking is no longer a test'),

  // Computing, Key Stage 3.
  T(D + 'assess-the-trustworthiness-accuracy-and-potential-bias-of-32b4e5fc', 'ks3-12-misinfo-deepfakes', 'voices can now be made by a computer'),
  T(D + 'locate-digital-artefacts-including-ai-generated-artefacts-6b815a61', 'ks3-34-who-owns-what-you-make', 'nobody owns AI images'),

  // Citizenship, Key Stages 3 and 4.
  T(D + 'critically-read-and-evaluate-news-and-information-about-e0762f0d', 'ks3-12-misinfo-deepfakes', 'What do other places say'),
  T(D + 'data-rights-privacy-the-law-and-age-verification-including-54c71b76', 'ks3-11-social-workarounds', 'age check'),
  T(D + 'critically-evaluate-how-media-news-and-other-forms-of-3580b7d3', 'ks4-18-radicalisation-misogyny', 'The system that picks your next clip'),

  // Wave 1 (migration 422, 1 December 2026): one new slide each.
  T(D + 'understand-how-and-why-ai-technology-might-present-false-709af10a', 'ks2-23-when-a-machine-talks-like-a-friend', 'Sure is not the same as right'),
  T(D + 'understand-how-generative-ai-creates-content-by-making-907701a5', 'ks3-24-is-it-doing-my-thinking', 'It predicts the next likely word'),
  T(D + 'the-importance-of-sufficient-good-quality-sleep-for-good-24b6e964', 'ks3-10-mood-and-screens', 'the phone charges outside the bedroom'),
  T(D + 'that-they-have-rights-in-relation-to-sharing-personal-data-cecc7d31', 'ks2-07-privacy-reputation', 'Your information, your say'),

  // Wave 3 (migration 425, 1 December 2026; renumbered from 423, which the quest bonus holds).
  T(D + 'different-forms-of-media-and-sources-of-news-and-how-these-9069d51f', 'ks1-03-real-pretend-computer', 'Where does news come from?'),

  // Wave 2 (migration 424, 1 December 2026): the new KS2 lesson on news and sources.
  T(D + 'what-misinformation-and-disinformation-are-and-how-to-check-74a89983', 'ks2-35-who-made-this-and-why', 'Fact, opinion or false'),
  T(D + 'how-digital-artefacts-can-be-manipulated-to-mislead-and-the-d623030b', 'ks2-35-who-made-this-and-why', 'A picture can be changed to mislead'),

  // In our lane, not taught yet: none since wave 2 (1 December 2026). A new
  // release, or a requirement we find we only brush, comes back here as a GAP.
]
