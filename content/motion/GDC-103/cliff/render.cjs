const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const [,, html, orient, url, outMp4, stillsAt] = process.argv;
(async () => {
  const W = orient === 'port' ? 1080 : 1920, H = orient === 'port' ? 1920 : 1080;
  const dir = fs.mkdtempSync('/tmp/claude-0/s/902826200610/scratchpad/m/f-');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + path.resolve(html) + `?o=${orient}&url=${encodeURIComponent(url)}`);
  await p.evaluate(() => document.fonts.ready);
  const fps = 30, dur = 13;
  if (stillsAt) { for (const s of stillsAt.split(',')) { await p.evaluate(t => window.render(t), +s); await p.screenshot({ path: `${outMp4}-${s}.png` }); } await b.close(); return; }
  for (let i = 0; i < fps * dur; i++) { await p.evaluate(t => window.render(t), i / fps); await p.screenshot({ path: `${dir}/f${String(i).padStart(4,'0')}.jpg`, type: 'jpeg', quality: 92 }); }
  await b.close();
  execFileSync('ffmpeg', ['-y','-loglevel','error','-framerate',String(fps),'-i',`${dir}/f%04d.jpg`,'-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-movflags','+faststart',outMp4]);
  fs.rmSync(dir, { recursive: true });
  console.log('OK', outMp4);
})();
