/* Render frame [a,b) ke MP4 tanpa audio (dipanggil oleh render.py).
   node scripts/render-part.mjs <html> <out.mp4> <a> <b> [fps]   |   node scripts/render-part.mjs <html> --duration */
import { spawn } from 'node:child_process';
import { openEpisode } from './browser.mjs';
const [html, out, a, b, fpsArg] = process.argv.slice(2);
const { browser, page } = await openEpisode(html);
if (out === '--duration') { console.log(await page.evaluate(() => window.OPENER.DURATION)); await browser.close(); process.exit(0); }
const FPS = +(fpsArg || 30);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let i = +a; i < +b; i++) {
  await page.evaluate(t => window.OPENER.seek(t), i / FPS);
  const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
}
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close();
console.log('selesai', a, b);
