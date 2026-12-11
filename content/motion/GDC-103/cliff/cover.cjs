const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto('file://' + path.resolve(process.argv[2]) + '?o=land'); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => window.cover());
await p.screenshot({ path: process.argv[3], type: 'jpeg', quality: 92 }); await b.close(); })();
