#!/usr/bin/env python3
"""Cari waktu ketukan dari transcript.json, supaya adegan bisa ditulis sebelum VO ada.

beats.txt (di folder episode), satu per baris:   kunci | frasa yang diucapkan
  python scripts/beats.py episodes/03-x      ->  beats.json  {"kunci": detik_kata_pertama, ..., "_end": akhir VO}
Frasa dicari berurutan (setelah ketukan sebelumnya), huruf kecil, tanpa tanda baca.
"""
import json, pathlib, re, sys
ep = pathlib.Path(sys.argv[1])
norm = lambda w: re.sub(r'[^a-z0-9èé]', '', w.lower())
words = [(w[0], norm(w[2])) for seg in json.loads((ep / 'transcript.json').read_text()) for w in seg['w']]
words = [w for w in words if w[1]]
out, pos, bad = {}, 0, []
for line in (ep / 'beats.txt').read_text().splitlines():
    if '|' not in line or line.strip().startswith('#'):
        continue
    k, ph = [x.strip() for x in line.split('|', 1)]
    ph = [norm(x) for x in ph.split() if norm(x)]
    hit = next((i for i in range(pos, len(words) - len(ph) + 1)
                if [w[1] for w in words[i:i + len(ph)]] == ph), None)
    if hit is None:  # longgar: cocokkan kata pertama saja
        hit = next((i for i in range(pos, len(words)) if words[i][1] == ph[0]), None)
        bad.append(k)
    if hit is None:
        sys.exit(f'ketukan "{k}" tidak ketemu')
    out[k] = round(words[hit][0], 3); pos = hit + 1
out['_end'] = round(json.loads((ep / 'transcript.json').read_text())[-1]['e'], 3)
(ep / 'beats.json').write_text(json.dumps(out, indent=1))
print(json.dumps(out))
if bad:
    print('PERIKSA (cocok longgar):', ', '.join(bad), file=sys.stderr)
