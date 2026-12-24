/* node scripts/uishot.mjs <url|html> <out.png> [w] [h] [fullpage] */
import path from 'node:path';
const { chromium } = await import(process.env.PW || 'playwright');
const [u, out, w='1440', h='1000', full='1'] = process.argv.slice(2);
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('pageerror', e => console.log('PAGEERROR', e.message));
await p.goto(u.startsWith('http') ? u : 'file://' + path.resolve(u), { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
await p.screenshot({ path: out, fullPage: full === '1' }); await b.close(); console.log(out);
