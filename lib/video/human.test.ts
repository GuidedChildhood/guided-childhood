import { test } from 'node:test'
import assert from 'node:assert/strict'
import { looksLikeMachine, looksLikeFarm } from './human'

// The stage check start count is the Friday number. A machine counted as a
// parent made 1810 starts out of about 7 real ones (review board, 18 December
// 2026), so these hold the line both ways: parents in, machines out.

test('real phone and desktop browsers count', () => {
  const parents = [
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
    // A phone brand with bot in its name is still a parent.
    'Mozilla/5.0 (Linux; Android 13; CUBOT X70 Build/TP1A.220624.014) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15',
    // The Instagram and Facebook in app browsers are parents tapping a post.
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 360.0.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/490.0]',
  ]
  for (const ua of parents) assert.equal(looksLikeMachine(ua), false, ua)
})

test('crawlers, previewers, headless browsers and scripts do not count', () => {
  const machines = [
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0)',
    'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)',
    'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
    'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 Chrome-Lighthouse',
    'curl/8.5.0',
    'python-requests/2.32.3',
    'node-fetch/1.0',
    '',
  ]
  for (const ua of machines) assert.equal(looksLikeMachine(ua), true, ua)
  assert.equal(looksLikeMachine(null), true)
  assert.equal(looksLikeMachine(undefined), true)
})

test('the 1920 by 720 window with no referrer is not a start', () => {
  assert.equal(looksLikeFarm({ screenWidth: 1920, viewportHeight: 720, outsideReferrer: false }), true)
  assert.equal(looksLikeFarm({ screenWidth: 1920, viewportHeight: 720 }), true)
})

test('every other window, and anyone sent by a link, still counts', () => {
  // The same window, but Google or LinkedIn sent them: a parent.
  assert.equal(looksLikeFarm({ screenWidth: 1920, viewportHeight: 720, outsideReferrer: true }), false)
  // An ordinary full HD desktop, a laptop, a phone.
  assert.equal(looksLikeFarm({ screenWidth: 1920, viewportHeight: 953, outsideReferrer: false }), false)
  assert.equal(looksLikeFarm({ screenWidth: 1440, viewportHeight: 720, outsideReferrer: false }), false)
  assert.equal(looksLikeFarm({ screenWidth: 393, viewportHeight: 659, outsideReferrer: false }), false)
  // An older page that sends no shape, or a body that is not what we expect.
  assert.equal(looksLikeFarm(null), false)
  assert.equal(looksLikeFarm({}), false)
  assert.equal(looksLikeFarm({ screenWidth: '1920', viewportHeight: '720' }), false)
})
