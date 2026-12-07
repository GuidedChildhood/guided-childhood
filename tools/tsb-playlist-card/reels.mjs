// Silent Reels for The Social Billboard, built from a reels deck.
//
//   node tools/tsb-playlist-card/reels.mjs tools/tsb-playlist-card/decks/<deck>.json
//
// Each reel is three held scenes, 1080 x 1920, no sound:
//   1. the hook, black on white. The first line holds alone, then the
//      highlighted line arrives, so the eye reads one thing at a time.
//   2. one real screen of the product, slowly scrolling inside a frame.
//      A real screenshot, never an invented screen (launch plan rule).
//   3. the offer, identical on every reel, so the hook is the only variable.
//
// Words stay inside the Instagram safe zone: nothing in the top 270px or
// the bottom 440px, where the interface sits over the video.
//
// Not built yet: a "clip" field so Justin's own screen recording can
// replace the scrolling screenshot in scene two.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const deckPath = process.argv[2];
if (!deckPath) { console.error('usage: reels.mjs <deck.json>'); process.exit(1); }
const deck = JSON.parse(fs.readFileSync(deckPath, 'utf8'));
const out = path.join(here, 'out', deck.name);
const tmp = path.join(out, '_frames');
fs.mkdirSync(tmp, { recursive: true });

const FPS = 30;
const T = { first: 2.4, both: 3.6, screen: 5, offer: 3.5, fade: 0.35 };
const WIN = { x: 110, y: 640, w: 860, h: 820 }; // the screen window in scene two

const font = 'file://' + path.join(here, 'fonts/Montserrat-latin-variable.woff2');
const css = `
@font-face{font-family:'Montserrat';font-weight:100 900;src:url('${font}') format('woff2');}
*{margin:0;padding:0;box-sizing:border-box;}
body{width:1080px;height:1920px;background:#fff;color:#0A0A0A;font-family:'Montserrat',sans-serif;overflow:hidden;}
.word{position:absolute;top:290px;left:90px;font-weight:800;font-size:30px;letter-spacing:.02em;}
.hook{position:absolute;top:470px;left:90px;right:90px;font-weight:900;line-height:1.08;letter-spacing:-.02em;}
.hook span{display:block;}
.hook .hl{margin-top:36px;}
.hook .hl b{background:#FFCE1B;padding:0 14px;box-decoration-break:clone;-webkit-box-decoration-break:clone;font-weight:900;}
.hide{visibility:hidden;}
.cap{position:absolute;top:350px;left:90px;right:90px;font-weight:900;font-size:74px;line-height:1.08;letter-spacing:-.02em;}
.frame{position:absolute;left:${WIN.x - 8}px;top:${WIN.y - 8}px;width:${WIN.w + 16}px;height:${WIN.h + 16}px;border:8px solid #0A0A0A;background:#fff;}
.offer{position:absolute;top:520px;left:90px;right:90px;font-weight:900;font-size:112px;line-height:1.04;letter-spacing:-.025em;}
.pill{position:absolute;top:1010px;left:90px;background:#FFCE1B;border:6px solid #0A0A0A;border-radius:18px;box-shadow:0 10px 0 #0A0A0A;padding:30px 44px;font-weight:900;font-size:54px;}
.small{position:absolute;top:1200px;left:90px;font-weight:700;font-size:40px;color:#444;}
`;
const page = (body) => `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${body}</body>`;
const word = '<div class="word">THE SOCIAL BILLBOARD</div>';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 } });
const pg = await ctx.newPage();
// loaded from a file, not setContent: a blank page may not read the local font
const shot = async (html, file) => { const h = path.join(tmp, '_page.html'); fs.writeFileSync(h, html); await pg.goto('file://' + h); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path: file }); };

const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });

for (const r of deck.reels) {
  const f = (n) => path.join(tmp, `${r.name}-${n}`);
  const size = r.size || 104;
  const hook = (showHl) => page(`${word}<div class="hook" style="font-size:${size}px"><span>${r.line}</span><span class="hl${showHl ? '' : ' hide'}"><b>${r.highlight}</b></span></div>`);
  await shot(hook(false), f('1a.png'));
  await shot(hook(true), f('1b.png'));
  await shot(page(`${word}<div class="cap">${r.caption}</div><div class="frame"></div>`), f('2.png'));
  await shot(page(`${word}<div class="offer">Create your first playlist.</div><div class="pill">Free. No card.</div><div class="small">Link in bio</div>`), f('3.png'));
  // cover: the hook with both lines, for the Reel cover and the grid
  fs.copyFileSync(f('1b.png'), path.join(out, `${r.name}-cover.png`));

  // scene two: the real screen scaled to the window width, scrolled from y0 to y1
  const img = path.join(root, r.screen.image);
  const [y0, y1] = r.screen.scroll; // in pixels of the scaled screen
  const scene2 = f('2.mp4');
  ff(['-loop', '1', '-t', String(T.screen), '-i', f('2.png'), '-loop', '1', '-t', String(T.screen), '-i', img,
    '-filter_complex',
    `[1:v]scale=${WIN.w}:-2,crop=${WIN.w}:${WIN.h}:0:'${y0}+(${y1 - y0})*min(t/${T.screen - 0.6},1)'[s];[0:v][s]overlay=${WIN.x}:${WIN.y},fps=${FPS},format=yuv420p[v]`,
    '-map', '[v]', '-t', String(T.screen), '-r', String(FPS), scene2]);

  const still = (png, secs, file) => ff(['-loop', '1', '-t', String(secs), '-i', png, '-vf', `fps=${FPS},format=yuv420p`, '-r', String(FPS), file]);
  still(f('1a.png'), T.first, f('1a.mp4'));
  still(f('1b.png'), T.both, f('1b.mp4'));
  still(f('3.png'), T.offer, f('3.mp4'));

  // 1a cuts hard to 1b (the line arrives), then short fades into the screen and the offer
  const o1 = T.first + T.both - T.fade;
  const o2 = o1 + T.screen - T.fade;
  ff(['-i', f('1a.mp4'), '-i', f('1b.mp4'), '-i', scene2, '-i', f('3.mp4'), '-filter_complex',
    `[0:v][1:v]concat=n=2:v=1,settb=AVTB,fps=${FPS}[a];[2:v]settb=AVTB,fps=${FPS}[c];[3:v]settb=AVTB,fps=${FPS}[d];[a][c]xfade=transition=fade:duration=${T.fade}:offset=${o1}[b];[b][d]xfade=transition=fade:duration=${T.fade}:offset=${o2}[v]`,
    '-map', '[v]', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(out, `${r.name}.mp4`)]);
  console.log('built', `${r.name}.mp4`);
}
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log('out:', path.relative(root, out));
