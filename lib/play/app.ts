// THE GOOGLE PLAY APP IS CONSUMPTION ONLY (7 December 2026).
//
// The why, with the sources, is app-stores/play-billing.md. Short version:
// Play's Payments policy forbids an app leading a UK user to any payment
// method but Google's own, and links, buttons and web views all count. An app
// may be "consumption only": subscribers sign in and use what they bought
// elsewhere, and the app may say in plain text that the plan is managed on the
// website, with no link and no price.
//
// The Play package opens /dashboard?source=play. From that marker on:
//   - every page that sells (PLAY_PAY_PATHS) is replaced by one plain note;
//   - the two Stripe routes refuse;
//   - the public front door goes to the app instead of the sales page;
//   - links to the selling pages, and anything marked data-pay, are hidden by
//     one rule in globals.css, so the next upgrade button somebody adds is
//     hidden without them knowing this file exists.
//
// THE MARKER IS PER TAB, AND THAT IS DELIBERATE. A Play app of this kind runs
// inside Chrome and shares its cookies, so a plain cookie would follow the
// parent into Chrome itself and close the payment pages on the real website,
// which is the one place they are meant to pay. The marker therefore lives in
// sessionStorage, which belongs to the app's own tab, and the cookie is only
// its shadow so the server can see it: PLAY_BOOT sets the cookie in a tab
// that has the marker and clears it in a tab that has not.
//
// Nothing here changes what a family can use. Sign up, sign in, the free
// days, the whole child side and everything a paying family has all work as
// on the web.

export const PLAY_COOKIE = 'gc_play'
export const PLAY_PLAN_PATH = '/app-plan'

/** The only words the Play app says about paying. No price, no link. */
export const PLAY_PLAN_LINE = 'You can manage your plan on our website.'

/** Pages whose job is to sell. Inside the Play app they become the note. */
export const PLAY_PAY_PATHS = ['/dashboard/upgrade', '/pricing', '/join'] as const

/** Routes that open Stripe. Inside the Play app they refuse. */
export const PLAY_PAY_APIS = ['/api/stripe/checkout', '/api/stripe/portal'] as const

const under = (pathname: string, base: string) => pathname === base || pathname.startsWith(base + '/')

export const isPlayPayPath = (pathname: string) => PLAY_PAY_PATHS.some(p => under(pathname, p))
export const isPlayPayApi = (pathname: string) => PLAY_PAY_APIS.some(p => under(pathname, p))

export function isPlayRequest(searchParams: URLSearchParams, cookie: string | undefined): boolean {
  return searchParams.get('source') === 'play' || cookie === '1'
}

/** For a server component: is this request from the Play app? */
export function isPlayCookie(value: string | undefined): boolean {
  return value === '1'
}

/**
 * Runs before first paint on every page (app/layout.tsx). Keeps the marker in
 * the tab, mirrors it to the cookie, marks <html data-play> for the CSS rule,
 * and moves a selling page to the note if the server did not get there first.
 * In any other tab it clears a cookie the app left behind.
 */
export const PLAY_BOOT = `(function(){try{var k='${PLAY_COOKIE}',s=window.sessionStorage,d=document;if(new URLSearchParams(location.search).get('source')==='play')s.setItem(k,'1');if(s.getItem(k)==='1'){d.documentElement.setAttribute('data-play','1');d.cookie=k+'=1; path=/; SameSite=Lax';var p=location.pathname,pay=${JSON.stringify(PLAY_PAY_PATHS)};for(var i=0;i<pay.length;i++){if(p===pay[i]||p.indexOf(pay[i]+'/')===0){location.replace('${PLAY_PLAN_PATH}');break}}}else if(d.cookie.indexOf(k+'=1')>-1){d.cookie=k+'=; path=/; max-age=0; SameSite=Lax'}}catch(e){}})()`
