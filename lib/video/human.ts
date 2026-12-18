// WHO COUNTS AS A STAGE CHECK START (review board, 18 December 2026).
//
// The board read 1810 starts in a week against about 7 finished checks, 2
// saves and no new child. Two holes let machines in:
//
// 1. Every guide and age page carries plain links such as
//    /starter-pack?age=9&worry=x (lib/seo/stage-start.ts), and the app pages do
//    the same (lib/app-safety/handoff.ts). That handoff skips question one, so
//    the page opened on question two, and the start fired on page load with no
//    tap at all. Any crawler that renders the page was a start. The stage check
//    now waits for a real tap on question two before it counts a visit that
//    arrived that way (app/(marketing)/starter-pack/page.tsx).
// 2. The started route counted any request with no started cookie, and a
//    client that keeps no cookies was counted on every call. The route now
//    drops requests whose user agent says it is a machine.
//
// Pure, so the route and the test share it. Nothing about the visitor is
// stored: the user agent is read, tested and thrown away.

/** Crawlers, previewers, headless browsers and scripted clients. */
const MACHINE_UA = /bot[\/;)+-]|robot|crawl|spider|slurp|scrap|headless|lighthouse|pagespeed|chrome-lighthouse|preview|prerender|facebookexternalhit|meta-externalagent|embedly|bingpreview|petalsearch|yandex|baiduspider|gptbot|chatgpt|oai-searchbot|perplexity|claude|anthropic|ccbot|bytespider|amazonbot|applebot|duckassist|python|curl|wget|httpclient|okhttp|axios|node-fetch|undici|go-http|java\/|libwww|phantomjs|puppeteer|playwright|selenium|vercel-screenshot|uptime|pingdom|monitor/i

/**
 * True when a request should not count as a parent starting the check: no
 * user agent at all, or one that names a machine. A real browser always sends
 * one, so an empty header is a script.
 */
export function looksLikeMachine(userAgent: string | null | undefined): boolean {
  const ua = (userAgent ?? '').trim()
  if (!ua) return true
  return MACHINE_UA.test(ua)
}
