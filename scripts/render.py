#!/usr/bin/env python3
"""Render episode -> MP4 1080x1920 30 fps + VO + musik latar (frame-by-frame, bebas frame drop).

  python scripts/render.py episodes/01-whoosh [--jobs 4] [--fps 30] [--no-music]

Musik latar otomatis dipasang di bawah VO dan turun saat narasi bicara (scripts/music.py).
Atur lewat brand/music/music.json, atau episodes/<ep>/music.json untuk satu episode ({"on": false} = tanpa musik).

Hasil: episodes/<ep>/out/<nama-episode>.mp4. Butuh Node + playwright + ffmpeg.
"""
import argparse, math, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
from build import build
import music

ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--jobs', type=int, default=4); ap.add_argument('--fps', type=int, default=30)
ap.add_argument('--no-music', action='store_true', help='render tanpa musik latar')
a = ap.parse_args()
ep = pathlib.Path(a.ep).resolve(); out = ep / 'out'
html = build(ep, novo=True)
part = str(ROOT / 'scripts' / 'render-part.mjs')
dur = float(subprocess.run(['node', part, str(html), '--duration'], capture_output=True, text=True, check=True).stdout.strip())
n = math.ceil(dur * a.fps); step = math.ceil(n / a.jobs)
print(f'{dur:.2f} dtk = {n} frame, {a.jobs} proses')
procs, parts = [], []
for k in range(a.jobs):
    s, e = k * step, min(n, (k + 1) * step)
    if s >= e: break
    p = out / f'_part{k}.mp4'; parts.append(p)
    procs.append(subprocess.Popen(['node', part, str(html), str(p), str(s), str(e), str(a.fps)]))
for p in procs:
    if p.wait() != 0: sys.exit('render gagal')
lst = out / '_parts.txt'; lst.write_text(''.join(f"file '{p}'\n" for p in parts))
final = out / f'{ep.name}.mp4'
video = out / '_video.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', str(video)], check=True)
cfg = music.load_cfg(ep)
if a.no_music: cfg['on'] = False
stats = music.finalize(ep, video, ep / 'vo.mp3', final, cfg)
if stats: print('musik:', stats)
video.unlink()
for p in parts: p.unlink()
lst.unlink()
print('->', final)
