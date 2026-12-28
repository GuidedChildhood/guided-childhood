// THE QUESTIONS PARENTS TYPE ABOUT ONE APP, ANSWERED FROM ITS OWN FACTS.
//
// Justin, 28 November 2026: double down on the pages already bringing parents
// in from Google. PostHog, last 30 days: Fortnite, Snapchat, TikTok, YouTube,
// Among Us, Spotify, Roblox and Instagram pages lead. The general questions
// (what age, is it safe, what controls) are built for every app in content.ts;
// these are the specific ones a parent of that app's user searches next, such
// as "can my child message on TikTok" or "can I see my child's Snapchats".
//
// Evidence or silence. Every answer here restates a fact already sourced in
// lib/app-safety/apps.ts, and carries the same source URL, so a change to the
// fact there is a change to make here too. No answer says yes or no to the
// parent's real question (should they have it): each gives the rule and the
// setting, and leaves the decision with the family.
//
// 7 December 2026: rows added for the questions parents ask on Mumsnet that
// the pages missed (group chats in Year 6 and 7, servers, channels). Same rule. A question the entry could not answer was left out, and
// two were narrowed to what the entry does say: the Roblox friends row is
// about chat, because the entry has nothing on private servers, and the
// YouTube Kids comparison sits on both pages, each from its own entry.
//
// 28 December 2026: "can a 10 year old play Fortnite", "can a 12 year old have
// TikTok" and "can my parent allow all things in Among Us", the three question
// shapes Search Console showed most in the week to 25 December, with no click.

export type AppFaq = { q: string; a: string; sourceUrl: string }

export const APP_FAQS: Record<string, AppFaq[]> = {
  tiktok: [
    {
      q: 'Can a 12 year old have TikTok?',
      a: 'TikTok\'s own terms set the minimum age at 13, so at 12 a child is a year under it and TikTok does not offer them an account. The App Store rates it 13+ too. The year before is a good time to agree what happens at 13: Family Pairing linked from your phone, their real date of birth on the account, and direct messages off, which TikTok keeps off until 16.',
      sourceUrl: 'https://www.tiktok.com/legal/page/eea/terms-of-service/en',
    },
    {
      q: 'Can my child send direct messages on TikTok?',
      a: 'Not under 16. TikTok switches direct messages off for 13 to 15 year olds. From 16, other people can send messages and message requests unless the settings say otherwise, and Family Pairing lets you choose who can message a 16 or 17 year old.',
      sourceUrl: 'https://www.tiktok.com/support/faq_detail?id=7543604781667867142',
    },
    {
      q: 'Does TikTok have a screen time limit for teenagers?',
      a: 'Yes, a daily screen time limit is on by default at one hour for 13 to 17 year olds, across all their devices. Through Family Pairing you can change it and lock it, and add Schedule time away for hours when TikTok is unavailable.',
      sourceUrl: 'https://www.tiktok.com/support/faq_detail?id=7543604781667867142',
    },
    {
      q: 'Can my child go LIVE on TikTok?',
      a: 'TikTok\'s terms set 18 as the age for hosting TikTok LIVE and for virtual items. Teens can watch LIVE streams from other accounts, but TikTok does not let them host one.',
      sourceUrl: 'https://www.tiktok.com/safety/en/tools-and-guides/guardians-guide',
    },
    {
      q: 'Do TikTok notifications stop at night?',
      a: 'By default, push notifications are muted from 9pm to 8am for 13 to 15 year olds, and from 10pm to 8am for 16 and 17 year olds. You can add more quiet times through Family Pairing.',
      sourceUrl: 'https://www.tiktok.com/support/faq_detail?id=7543604781667867142',
    },
  ],
  snapchat: [
    {
      q: 'Can I see my child\'s Snapchat messages?',
      a: 'No. Family Centre shows your teen\'s friends, who they have been chatting with and how they spend their time on the app, but not the content of their messages.',
      sourceUrl: 'https://parents.snapchat.com/family-center?lang=en-GB',
    },
    {
      q: 'Do Snapchat messages really disappear?',
      a: 'Snaps are deleted once everyone has viewed them, and chats are deleted 24 hours after viewing by default, unless someone saves them. A saved message lasts.',
      sourceUrl: 'https://help.snapchat.com/hc/en-gb/articles/7012334940948-When-does-Snapchat-delete-Snaps-and-Chats',
    },
    {
      q: 'Can strangers see where my child is on the Snap Map?',
      a: 'Location sharing is off by default. If it is switched on, only the friends your child chooses can see where they are. Ghost Mode hides their location from everyone, for 3 hours, 24 hours or until it is turned off.',
      sourceUrl: 'https://parents.snapchat.com/safeguards-for-teens?lang=en-GB',
    },
    {
      q: 'Can I turn off My AI on my child\'s Snapchat?',
      a: 'Through Family Centre you can restrict My AI, which stops the chatbot replying to your teen\'s chats.',
      sourceUrl: 'https://values.snap.com/news/expanding-our-in-app-parental-tools-2024',
    },
  ],
  instagram: [
    {
      q: 'What is an Instagram Teen Account?',
      a: 'Everyone under 18 is placed in one automatically: a private account, the strictest messaging and sensitive content settings, Hidden Words, a reminder after 60 minutes, and Sleep mode from 10pm to 7am. Under 16s need a parent\'s permission to make those settings less strict.',
      sourceUrl: 'https://about.fb.com/news/2024/09/instagram-teen-accounts/',
    },
    {
      q: 'Can I see who my child messages on Instagram?',
      a: 'With supervision in Family Centre you can see who your teen has messaged in the past seven days, but not the messages themselves.',
      sourceUrl: 'https://about.fb.com/news/2024/09/instagram-teen-accounts/',
    },
    {
      q: 'Who can message my child on Instagram?',
      a: 'In a Teen Account, only people your child follows or is already connected to can message them.',
      sourceUrl: 'https://about.fb.com/news/2024/09/instagram-teen-accounts/',
    },
  ],
  youtube: [
    {
      q: 'Can a child under 13 use YouTube?',
      a: 'YouTube\'s terms set 13, but they also say children of any age may use YouTube and YouTube Kids if a parent enables it. Under 13 that means YouTube Kids, or a supervised child account a parent sets up from Family Centre in the YouTube app or from Family Link.',
      sourceUrl: 'https://support.google.com/youtube/answer/10314074?hl=en-GB',
    },
    {
      q: 'Can I limit YouTube Shorts?',
      a: 'A supervising parent can set a daily time limit on scrolling Shorts. YouTube\'s European announcement says setting it to zero turns the feed off entirely.',
      sourceUrl: 'https://blog.youtube/news-and-events/new-youtube-shorts-parental-controls-europe/',
    },
    {
      q: 'Can my child comment on YouTube?',
      a: 'On a standard or teen account, yes, and they can join live chat. A supervised child account cannot post comments or use live chat, and on the Older children setting it cannot read comments either.',
      sourceUrl: 'https://support.google.com/youtube/answer/10314940?hl=en-GB',
    },
    {
      q: 'What is the difference between YouTube Kids and YouTube?',
      a: 'Under 13, YouTube\'s terms give a parent two routes: YouTube Kids, or YouTube itself through a supervised child account. On a supervised account you pick the content setting, starting at Older children (generally 9 and over), and comments, uploads, live chat and purchases are switched off. Google describes supervised accounts as the way a child moves from YouTube Kids to YouTube with parental controls.',
      sourceUrl: 'https://support.google.com/youtubekids/answer/10495678?hl=en-GB',
    },
    {
      q: 'Can I block a channel on YouTube?',
      a: 'For a supervised child, a linked parent can block a channel from its own page. Open the channel while signed in as the parent, tap More, then Block channel for children.',
      sourceUrl: 'https://support.google.com/youtube/answer/13887963?hl=en-GB',
    },
  ],
  'youtube-kids': [
    {
      q: 'What is the difference between YouTube Kids and YouTube?',
      a: 'YouTube Kids is a separate app built for children up to 12, with videos picked for younger viewers and a content setting you choose: Preschool (4 and under), Younger (5 to 8) or Older (9 to 12). Google describes a supervised YouTube account as the way a child moves from YouTube Kids to YouTube with parental controls, and its content settings start at Older children, generally 9 and over. Google does not give one age to move on.',
      sourceUrl: 'https://support.google.com/youtubekids/answer/6130561?hl=en-GB',
    },
  ],
  roblox: [
    {
      q: 'Can strangers talk to my child on Roblox?',
      a: 'Chat needs an age check. Once a child has passed one, experience chat lets them talk with people of a similar age in the same game, and direct chat reaches people of a similar age who are not their friends. A linked parent account can turn each kind of chat on or off.',
      sourceUrl: 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview',
    },
    {
      q: 'Can I set a spending limit on Roblox?',
      a: 'Yes. Parental Controls include a monthly spending limit up to age 13, notifications for every purchase or only high spending, and daily and monthly caps on Robux your child sends to friends.',
      sourceUrl: 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview',
    },
    {
      q: 'Does Roblox have a screen time limit?',
      a: 'A linked parent can set a daily time limit in 15 minute steps and see a chart of the last seven days and the top games, up to age 13.',
      sourceUrl: 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview',
    },
    {
      q: 'Who can my child chat to on Roblox after the age check?',
      a: 'Chat on Roblox needs an age check. A child who has passed one can use experience chat with people of a similar age in the same game, and direct chat with people of a similar age who are not their friends. A trusted friend may unlock chat across age groups, depending on age and region, and under 13s need a parent\'s permission to add one.',
      sourceUrl: 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview',
    },
    {
      q: 'Can I limit my child\'s Roblox chat to friends only?',
      a: 'In Parental Controls, Communication lets you turn experience chat and direct chat off, and set Friends chat to all friends, trusted friends or no one. Those settings cover Roblox\'s own chat. Chat features a game\'s creator has added themselves sit outside them.',
      sourceUrl: 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview',
    },
  ],
  fortnite: [
    {
      q: 'Can a 9 or 10 year old play Fortnite?',
      a: 'Epic lets a child under 13 in the UK play on a Cabined Account, with some features held back until a parent consents. PEGI rates Battle Royale, the main mode, 12 for moderate violence, so at 9 or 10 a child is under that rating. If you start smaller, a content rating limit of PEGI 7 keeps LEGO Fortnite Odyssey open and locks islands above it. Watch a round of Battle Royale yourself before you decide what to open next.',
      sourceUrl: 'https://pegi.info/search-pegi?q=fortnite',
    },
    {
      q: 'What is a Fortnite Cabined Account?',
      a: 'If a player in the UK says they are under 13, Epic makes it a Cabined Account and asks for a parent\'s email. Until a parent consents they can still play, but some features are held back.',
      sourceUrl: 'https://dev.epicgames.com/documentation/en-us/fortnite/cabined-account',
    },
    {
      q: 'Why is Fortnite rated 12?',
      a: 'PEGI rates Fortnite Battle Royale 12 for moderate violence. The wider Fortnite platform carries islands made by other players, each with its own rating, up to PEGI 16 in the UK, so a content rating limit decides which ones your child can open.',
      sourceUrl: 'https://pegi.info/search-pegi?q=fortnite',
    },
    {
      q: 'Can I stop my child playing Fortnite islands rated above their age?',
      a: 'Yes. In Parental Controls, set the content rating limit, for example PEGI 7 or PEGI 12, and every island above it is locked. Your Parental Controls PIN unlocks one island at a time once you have looked at it.',
      sourceUrl: 'https://dev.epicgames.com/documentation/en-us/fortnite/iarc-overview-and-faqs-in-fortnite-creative',
    },
  ],
  minecraft: [
    {
      q: 'Can strangers talk to my child on Minecraft servers?',
      a: 'A child account starts with online multiplayer and chat off. Once multiplayer is allowed, players can join Realms and servers and chat with the people there, including players on other platforms when cross network play is allowed. Manage online communication sets who can chat with your child: Friends limits chat to their friends list, and Block hides chat.',
      sourceUrl: 'https://help.minecraft.net/hc/en-us/articles/35235782484237',
    },
    {
      q: 'What age can a child play Minecraft online?',
      a: 'Minecraft sets no minimum age of its own. In the UK a child under 13 must have a Microsoft child account managed by a parent, and that account starts with online multiplayer and chat off. Online play starts when you allow Join multiplayer games in their settings.',
      sourceUrl: 'https://www.minecraft.net/en-us/article/parents--guide-minecraft',
    },
  ],
  whatsapp: [
    {
      q: 'Is my child allowed WhatsApp in Year 6 or Year 7?',
      a: 'WhatsApp goes by age, and its UK minimum age is 13. For a child under 13, whatever their school year, the one route WhatsApp gives is a parent managed account, with contacts a parent approves. WhatsApp says these accounts are rolling out gradually and may not be available in your region.',
      sourceUrl: 'https://faq.whatsapp.com/899820539143195',
    },
    {
      q: 'Can I stop strangers adding my child to WhatsApp groups?',
      a: 'By default anyone, including people who are not in your child\'s contacts, can add them to a group without asking. In Settings, Privacy, Groups, choose My contacts, and only saved contacts can add them. Anyone else has to send an invite your child can refuse.',
      sourceUrl: 'https://faq.whatsapp.com/1131457590844955/?cms_platform=android',
    },
  ],
  discord: [
    {
      q: 'Is Discord allowed for a 12 year old?',
      a: 'Discord\'s terms set a minimum age of 13, which puts a 12 year old a year under Discord\'s own rule. There is no version of Discord for younger children.',
      sourceUrl: 'https://discord.com/terms',
    },
    {
      q: 'Can strangers message my child on Discord?',
      a: 'Members of a shared server can send your child direct messages and friend requests unless the settings are changed. Switching off Allow direct messages from server members, in Privacy and Safety, stops people in shared servers messaging them directly. Under Friend Requests you can untick Everyone, Friends of friends and Server members.',
      sourceUrl: 'https://discord.com/safety/360044153831-helping-your-teen-stay-safe-on-discord',
    },
  ],
  'among-us': [
    {
      q: 'What can a parent allow in Among Us?',
      a: 'Two things on a child account, in the Innersloth Parent Portal: Free Chat, where players type their own messages, and a custom name. You verify first, through an email from Kids Web Services, and you can change either choice at any time. Until then a child under 13 in the UK stays in Quick Chat, with fixed phrases and a random name.',
      sourceUrl: 'https://innersloth.zendesk.com/hc/en-us/articles/14016329973524-I-m-a-parent-guardian-What-is-the-process-and-flow-for-verifying-my-child-s-account',
    },
    {
      q: 'Can my child chat with strangers on Among Us?',
      a: 'A child account, under 13 in the UK, stays in Quick Chat mode, which uses fixed phrases only, until a parent verifies through Kids Web Services and allows Free Chat. Public lobbies do put players with people they do not know.',
      sourceUrl: 'https://innersloth.zendesk.com/hc/en-us/articles/6711536647060-How-do-I-turn-on-Free-Chat',
    },
    {
      q: 'Can my child play Among Us only with friends?',
      a: 'Yes. A host can share a lobby code, and friends join with Enter Code instead of a public lobby. Freeplay mode is the only way to play with nobody else at all.',
      sourceUrl: 'https://innersloth.zendesk.com/hc/en-us/articles/35117411022740-How-do-I-use-the-updated-Matchmaking-in-update-16-0-0',
    },
  ],
  spotify: [
    {
      q: 'Can I block explicit songs on Spotify?',
      a: 'The explicit content filter greys out and skips tracks tagged explicit. It is on automatically for managed accounts, but it depends on rights holders tagging tracks, so tags can be incomplete.',
      sourceUrl: 'https://support.spotify.com/uk/article/explicit-content/',
    },
    {
      q: 'What is a Spotify managed account?',
      a: 'An account for a listener of 13 and under, set up and controlled by a parent, on a free or Premium plan in the UK. It is private by default, with no purchases or Messages, and video and Canvas start off.',
      sourceUrl: 'https://www.spotify.com/uk/safetyandprivacy/parental-guide',
    },
    {
      q: 'Can people message my child on Spotify?',
      a: 'Spotify Messages is for users aged 16 and over. Managed accounts cannot use Messages, Jam or Blend, and cannot be searched for by others.',
      sourceUrl: 'https://www.spotify.com/uk/safetyandprivacy/parental-guide',
    },
  ],
  'brawl-stars': [
    {
      q: 'Why is Brawl Stars rated PEGI 16?',
      a: 'The UK Google Play listing shows PEGI 16 with In game purchases that include random items. PEGI says that from October 2026 digital games rated 3, 7 or 12 that sell paid random items, such as loot boxes, are being moved up to PEGI 16.',
      sourceUrl: 'https://pegi.info/news/pegi-updates-age-ratings-existing-games-paid-random-items',
    },
  ],
  'clash-royale': [
    {
      q: 'Why is Clash Royale rated PEGI 16?',
      a: 'The UK Google Play listing shows PEGI 16 with In game purchases that include random items. PEGI says that from October 2026 digital games rated 3, 7 or 12 that sell paid random items, such as loot boxes, are being moved up to PEGI 16.',
      sourceUrl: 'https://pegi.info/news/pegi-updates-age-ratings-existing-games-paid-random-items',
    },
  ],
  'ea-sports-fc': [
    {
      q: 'Why is EA SPORTS FC 27 rated 16 when FC 25 was rated 3?',
      a: 'PEGI changed its rules from June 2026: a newly rated game with paid random items gets PEGI 16 by default. PEGI says FC 27 received a 16 because it sells loot boxes, the Ultimate Team packs. FC 25 and FC 24 were rated before the change.',
      sourceUrl: 'https://pegi.info/news/pegi-expands-age-rating-criteria-interactive-risk-categories',
    },
    {
      q: 'Can I limit FC Points spending in EA SPORTS FC?',
      a: 'Yes. Turn on FC Playtime, then on the Ultimate Team main menu go to the Club tab, open the Playtime tile and set a Points Purchase Limit. EA teen accounts also start with a spending limit of zero that only a parent\'s Family account can change.',
      sourceUrl: 'https://help.ea.com/en/help/ea-sports-fc/fc-playtime-controls/',
    },
  ],
  'call-of-duty': [
    {
      q: 'Is Call of Duty voice chat recorded?',
      a: 'Yes. Activision says voice chat is monitored and recorded, using an AI system called ToxMod, to find bullying, harassment and other breaks of its Code of Conduct.',
      sourceUrl: 'https://support.activision.com/uk/en/articles/call-of-duty-voice-chat-moderation',
    },
  ],
}

export function appFaqs(slug: string): AppFaq[] {
  return APP_FAQS[slug] ?? []
}
