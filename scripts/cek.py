#!/usr/bin/env python3
"""Cek episode dengan mata SEBELUM render penuh: selaraskan VO -> ketukan -> subtitle -> build -> lembar frame.

  python scripts/cek.py episodes/47-x [--vo vo.mp3] [detik ...]

Tanpa VO (belum ada vo.mp3) waktu dikira-kira dari naskah (estimate.py). Tanpa daftar detik, satu frame
diambil di tiap ketukan. Hasil: <ep>/out/cek/sheet.jpg. Baris "PERIKSA" = frasa beats.txt tidak persis
dengan naskah, betulkan dulu.
"""
import argparse, json, pathlib, re, shutil, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent; py = sys.executable
ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--vo'); ap.add_argument('t', nargs='*', type=float)
a = ap.parse_args(); ep = pathlib.Path(a.ep).resolve()
run = lambda *c, **k: subprocess.run([str(x) for x in c], check=True, cwd=ROOT, **k)
if a.vo: shutil.copy(a.vo, ep / 'vo.mp3')
if (ep / 'vo.mp3').exists():
    src = (ep / 'naskah.md').read_text(encoding='utf-8'); m = re.search(r'```\n(.*?)\n```', src, re.S)
    (ep / 'naskah.txt').write_text(m.group(1) if m else src, encoding='utf-8')
    dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(ep / 'vo.mp3')],
                         capture_output=True, text=True, check=True).stdout.strip()
    run(py, 'scripts/align.py', ep / 'naskah.txt', ep / 'vo.mp3', dur, ep / 'transcript.json')
elif not (ep / 'transcript.json').exists():
    run(py, 'scripts/estimate.py', ep)
run(py, 'scripts/beats.py', ep); run(py, 'scripts/subs.py', ep / 'transcript.json', ep / 'subs.json')
run(py, 'scripts/build.py', ep, '--novo')
T = a.t
if not T:
    b = json.loads((ep / 'beats.json').read_text()); v = sorted(b.values())
    T = [0.15] + [x + min(y - x, 3.2) * .72 for x, y in zip(v, v[1:])] + [b['slogan'] + 2.2]
out = ep / 'out' / 'cek'; shutil.rmtree(out, ignore_errors=True)
run('node', 'scripts/snap.mjs', ep / 'out' / 'index_novo.html', out, *[f'{x:.2f}' for x in T])
run(py, 'scripts/sheet.py', out)
