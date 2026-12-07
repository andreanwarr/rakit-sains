/* Helper browser headless bersama. PW=path playwright (opsional), CHROME=path chrome (opsional). */
const { chromium } = await import(process.env.PW || 'playwright');
export async function openEpisode(html) {
  const opts = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
  const browser = await chromium.launch(opts);
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.error('PAGEERROR', e.message));
  const url = html.startsWith('file:') ? html : 'file://' + (await import('node:path')).resolve(html);
  await page.goto(url + '?clean=1');
  await page.waitForFunction('window.OPENER&&window.OPENER.ready');
  return { browser, page };
}
