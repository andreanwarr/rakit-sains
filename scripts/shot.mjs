/* Screenshot satu halaman statis 1080x1920 (dipakai thumbnail.py). node scripts/shot.mjs <html> <out.png> */
import path from 'node:path';
const { chromium } = await import(process.env.PW || 'playwright');
const [html, out] = process.argv.slice(2);
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + path.resolve(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: out }); await b.close(); console.log(out);
