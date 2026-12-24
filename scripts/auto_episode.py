#!/usr/bin/env python3
"""MP3 VO -> episode siap upload, tanpa campur tangan.

  python scripts/auto_episode.py episodes/47-king-cobra-vs-sanca-batik vo.mp3 [--jobs 2]
  (nama file keluaran diambil dari "video" di upload.json, atau tulis sendiri setelah vo.mp3)

Syarat folder episode: naskah.md (naskah dalam code block), beats.txt, config.js/views/ui/scenes yang
memakai B.<kunci>. Langkah: salin VO -> transcript (deteksi diam) -> beats -> subtitle -> render ->
versi FB (≤ ~9,5 MB) -> teaser story 18 dtk -> cover. Hasil di episodes/<ep>/kirim/<nama> *.
"""
import argparse, json, pathlib, re, shutil, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('mp3'); ap.add_argument('nama', nargs='?')
ap.add_argument('--jobs', type=int, default=2)
a = ap.parse_args()
ep = pathlib.Path(a.ep).resolve(); py = sys.executable
if not (ep / 'beats.txt').exists() or 'B.' not in (ep / 'scenes.js').read_text():
    sys.exit('Adegan episode ini belum dibuat (belum ada beats.txt / scenes.js masih template). Video tidak dirender.')
run = lambda *c: subprocess.run([str(x) for x in c], check=True, cwd=ROOT)

if not a.nama:
    a.nama = json.loads((ep / 'upload.json').read_text(encoding='utf-8'))['video'][:-4]
if pathlib.Path(a.mp3).resolve() != ep / 'vo.mp3':
    shutil.copy(a.mp3, ep / 'vo.mp3')
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ep / 'vo.mp3'],
                           capture_output=True, text=True, check=True).stdout)
print(f'VO {dur:.2f} dtk')
src = (ep / 'naskah.md').read_text()
m = re.search(r'```\n(.*?)\n```', src, re.S)
(ep / 'naskah.txt').write_text(m.group(1) if m else src)
run(py, 'scripts/align.py', ep / 'naskah.txt', ep / 'vo.mp3', dur, ep / 'transcript.json')
run(py, 'scripts/beats.py', ep)
run(py, 'scripts/subs.py', ep / 'transcript.json', ep / 'subs.json')
run(py, 'scripts/render.py', ep, '--jobs', a.jobs)
mp4 = max((ep / 'out').glob('*.mp4'), key=lambda p: p.stat().st_mtime)
run(py, 'scripts/thumbnail.py', ep)

k = ep / 'kirim'; k.mkdir(exist_ok=True)
main = k / f'{a.nama}.mp4'; shutil.copy(mp4, main)
vdur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', main],
                            capture_output=True, text=True, check=True).stdout)
kbps = max(500, int(9.3 * 8192 / vdur) - 96)   # versi FB muat ±9,5 MB
run('ffmpeg', '-y', '-v', 'error', '-i', main, '-vf', 'scale=720:1280', '-c:v', 'libx264', '-preset', 'veryfast',
    '-b:v', f'{kbps}k', '-maxrate', f'{kbps}k', '-bufsize', f'{2*kbps}k', '-c:a', 'aac', '-b:a', '96k', k / f'{a.nama} FB.mp4')
run('ffmpeg', '-y', '-v', 'error', '-t', '18.2', '-i', main, '-vf', 'scale=720:1280', '-c:v', 'libx264', '-preset', 'veryfast',
    '-crf', '26', '-c:a', 'aac', '-b:a', '96k', '-af', 'afade=t=out:st=17.4:d=0.8', k / f'{a.nama} story.mp4')
shutil.copy(ep / 'out' / 'thumbnail.png', k / f'{a.nama} cover.png')
print(json.dumps({'durasi': round(vdur, 2), 'file': sorted(p.name for p in k.iterdir())}))
