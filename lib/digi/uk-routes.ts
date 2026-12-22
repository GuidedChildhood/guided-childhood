// The UK reporting routes DiGi names on a bad night. One list, used by the
// "Something happened" playbooks (lib/digi/incident.ts), the image gate's
// fixed words (lib/digi/image-input.ts) and the screenshot check.
//
// EVERY ENTRY WAS CHECKED AGAINST ITS OWN OFFICIAL SOURCE ON 28 NOVEMBER 2026,
// and `checkedAt` says where. Four sites (Childline, NSPCC, Internet Matters,
// police.uk) refuse automated fetches, so those were confirmed through their
// own indexed pages and cross references on other official sites (CEOP's
// report form, gov.uk, the IWF), and are marked `confirmedIndirectly`. Open
// those four in a browser once a term.
//
// NOT HERE, ON PURPOSE: Papyrus HOPELINE247. The charity closed and went into
// administration on 7 September 2026 and the line no longer operates
// (papyrus-uk.org redirects to the administrators). A crisis route that rings
// out is worse than none.
//
// Pure data, no imports, so the tests run anywhere (lib/digi/incident.test.ts).

export interface UkRoute {
  key: string
  name: string
  /** What a parent sees: a short URL or a number, exactly as it should be typed. */
  label: string
  href: string
  forWho: string
  does: string
  /** A few words on when to use it, for the one line list on a bad night. */
  use: string
  hours?: string
  checkedAt: string
  confirmedIndirectly?: true
}

export const UK_ROUTES = {
  emergency: {
    key: 'emergency', use: 'a child in danger now', name: 'Police, emergency', label: '999', href: 'tel:999',
    forWho: 'Anyone', does: 'A child is in danger right now, or someone is planning to meet them.', hours: 'Any hour',
    checkedAt: 'nationalcrimeagency.gov.uk sextortion page: "Call 101 or 999 if there is an immediate risk of harm"',
  },
  nhs111: {
    key: 'nhs111', use: 'urgent mental health help', name: 'NHS 111, mental health option', label: '111', href: 'tel:111',
    forWho: 'Anyone', does: 'Urgent mental health help for you or your child. Call 111 and choose the mental health option. If a life is at risk, call 999.',
    checkedAt: 'nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health, read 22 December 2026 ("call 111 and select the mental health option"; it gives no hours, so none are given here)',
  },
  police: {
    key: 'police', use: 'threats or blackmail, not an emergency', name: 'Police, non emergency', label: '101', href: 'tel:101',
    forWho: 'Anyone', does: 'Report a crime that is not an emergency, such as threats or blackmail that have stopped.', hours: 'Any hour',
    checkedAt: 'nationalcrimeagency.gov.uk sextortion page', confirmedIndirectly: true,
  },
  ceop: {
    key: 'ceop', use: 'report the person', name: 'CEOP Safety Centre', label: 'ceop.police.uk', href: 'https://www.ceop.police.uk/safety-centre/',
    forWho: 'A child, a parent or a professional', does: 'Report online sexual abuse or grooming to the National Crime Agency: someone asking for nudes, threatening after images were shared, or pressing a child to meet or livestream. Not for bullying or hacked accounts.',
    checkedAt: 'ceop.police.uk/ceop-reporting (the form offers child, parent and professional)',
  },
  reportRemove: {
    key: 'reportRemove', use: 'your child gets the image taken down', name: 'Report Remove', label: 'childline.org.uk/remove', href: 'https://www.childline.org.uk/remove',
    forWho: 'A young person under 18, about an image of themselves', does: 'Run by Childline and the Internet Watch Foundation. The young person reports the image themselves, with a Childline counsellor there for them, and the IWF works to get it taken down. They may be asked to prove their age.',
    checkedAt: 'iwf.org.uk/our-technology/report-remove ("The child must upload their images themselves but will be supported by a Childline counsellor")',
  },
  iwf: {
    key: 'iwf', use: 'report a web address, anonymously', name: 'Internet Watch Foundation', label: 'iwf.org.uk/report', href: 'https://www.iwf.org.uk/report',
    forWho: 'Anyone, anonymously', does: 'Report a sexual image or video of a child seen online. Only the web address is needed, never a copy of the image.',
    checkedAt: 'iwf.org.uk/en/uk-report',
  },
  childline: {
    key: 'childline', use: 'for your child, any hour', name: 'Childline', label: '0800 1111', href: 'tel:08001111',
    forWho: 'Children and young people', does: 'Free and confidential, by phone or online chat at childline.org.uk. It does not show on the phone bill.', hours: 'Any hour, every day',
    checkedAt: 'CEOP report form ("0800 1111, free, 24 hours") and gov.uk UKCIS guidance', confirmedIndirectly: true,
  },
  nspcc: {
    key: 'nspcc', use: 'advice for you, weekdays 10am to 4pm', name: 'NSPCC Helpline', label: '0808 800 5000', href: 'tel:08088005000',
    forWho: 'Adults worried about a child', does: 'Advice for a worried parent. Can pass concerns to the police or children\'s services. Email help@nspcc.org.uk.', hours: 'Phone Monday to Friday, 10am to 4pm',
    checkedAt: 'CEOP report form and IWF parents page give the number; hours from nspcc.org.uk/about-us/our-services/nspcc-helpline', confirmedIndirectly: true,
  },
  reportHarmful: {
    key: 'reportHarmful', use: 'if the app has not acted in 48 hours', name: 'Report Harmful Content', label: 'reportharmfulcontent.com', href: 'https://reportharmfulcontent.com',
    forWho: 'Anyone', does: 'When an app has not acted on bullying, harassment, threats or impersonation 48 hours after you reported it there. Not for sexual images of children (that is the IWF).',
    checkedAt: 'reportharmfulcontent.com/report',
  },
  samaritans: {
    key: 'samaritans', use: 'for either of you, any hour', name: 'Samaritans', label: '116 123', href: 'tel:116123',
    forWho: 'Anyone', does: 'Someone to talk to, for you or your child, if it is all too much.', hours: 'Any hour, every day',
    checkedAt: 'samaritans.org/how-we-can-help/contact-samaritan',
  },
  shout: {
    key: 'shout', use: 'support by text, any hour', name: 'Shout', label: 'text SHOUT to 85258', href: 'sms:85258?body=SHOUT',
    forWho: 'Anyone in the UK', does: 'Crisis support by text, for a young person who would rather type than talk.', hours: 'Any hour, every day',
    checkedAt: 'giveusashout.org/get-help',
  },
  imGrooming: {
    key: 'imGrooming', use: 'a guide for you, later', name: 'Internet Matters: online grooming', label: 'internetmatters.org', href: 'https://www.internetmatters.org/issues/online-grooming/',
    forWho: 'Parents', does: 'A plain guide to how grooming works and what to do.',
    checkedAt: 'internetmatters.org/issues/online-grooming (archived copy, July 2026)', confirmedIndirectly: true,
  },
  imSextortion: {
    key: 'imSextortion', use: 'a guide for you, later', name: 'Internet Matters: what is sextortion', label: 'internetmatters.org', href: 'https://www.internetmatters.org/resources/what-is-sextortion/',
    forWho: 'Parents', does: 'What sextortion is and how to support a child through it.',
    checkedAt: 'internetmatters.org/resources/what-is-sextortion (search index and archive)', confirmedIndirectly: true,
  },
  imBullying: {
    key: 'imBullying', use: 'a guide for you, later', name: 'Internet Matters: cyberbullying', label: 'internetmatters.org', href: 'https://www.internetmatters.org/issues/cyberbullying/',
    forWho: 'Parents', does: 'What to do about bullying online, including talking to the school.',
    checkedAt: 'internetmatters.org/issues/cyberbullying (archived copy, October 2026)', confirmedIndirectly: true,
  },
  imContent: {
    key: 'imContent', use: 'a guide for you, later', name: 'Internet Matters: inappropriate content', label: 'internetmatters.org', href: 'https://www.internetmatters.org/issues/inappropriate-content/',
    forWho: 'Parents', does: 'Helping a child after they have seen something upsetting or explicit.',
    checkedAt: 'internetmatters.org/issues/inappropriate-content (archived copy, September 2026)', confirmedIndirectly: true,
  },
} satisfies Record<string, UkRoute>

export type RouteKey = keyof typeof UK_ROUTES

/** One route as one short markdown line: name, the link or number, when. */
export function routeLine(key: RouteKey): string {
  const r: UkRoute = UK_ROUTES[key]
  return `${r.name}: [${r.label}](${r.href}), ${r.use}`
}
