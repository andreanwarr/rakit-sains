/* Potret detik kunci untuk dicek mata (bukan render penuh).
   node scripts/snap.mjs episodes/01-whoosh/out/index_novo.html out/snaps 3.5 20 47.2 */
import fs from 'node:fs';
import { openEpisode } from './browser.mjs';
const [html, out, ...times] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const { browser, page } = await openEpisode(html);
for (const ts of times) {
  await page.evaluate(t => window.OPENER.seek(+t), ts);
  await page.waitForTimeout(60);
  await page.screenshot({ path: `${out}/t${(+ts).toFixed(2).padStart(6, '0')}.png` });
}
await browser.close();
