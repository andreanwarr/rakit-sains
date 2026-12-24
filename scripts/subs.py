#!/usr/bin/env python3
"""transcript.json -> subs.json (potongan frasa pendek untuk subtitle karaoke).

  python scripts/subs.py episodes/02-xxx/transcript.json episodes/02-xxx/subs.json

Aturan: potong di tanda baca; klausa > 24 huruf dibagi rata; kata tunggal yatim digabung;
"Masalah pertama, X." jadi satu potongan "Masalah pertama: X"; ejaan dari brand/ejaan.json.
Hasilnya boleh diedit tangan (format: [mulai, selesai, [[waktu_kata, "kata"], ...]]).
"""
import json, math, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FIX = {k: v for k, v in json.load(open(ROOT / 'brand' / 'ejaan.json')).items() if not k.startswith('_')}
MAXC = 24

src, dst = sys.argv[1], sys.argv[2]
W = [[w[0], w[1], w[2].strip()] for s in json.load(open(src)) for w in s['w']]
words = []
for w in W:
    if words and (w[2].startswith('-') or w[2].startswith('.000')):          # sambung-sambung, 25.000
        words[-1][1] = w[1]; words[-1][2] += w[2]; continue
    if words and words[-1][2] == 'di' and re.match(r'(sambung|kunci|setel|las|bangun|bikin|tarik|pasang|ganti)', w[2]):
        words[-1][1] = w[1]; words[-1][2] = 'di' + w[2]; continue           # di kunci -> dikunci
    words.append(w)
for w in words:
    core = re.sub(r'[.,?!]$', '', w[2]); p = w[2][len(core):]
    w[2] = FIX.get(core, core) + p

clauses, cur = [], []
for w in words:
    cur.append(w)
    if w[2][-1] in '.,?!':
        clauses.append(cur); cur = []
if cur: clauses.append(cur)

chunks = []
for c in clauses:
    L = len(' '.join(x[2] for x in c)); n = max(1, math.ceil(L / MAXC))
    if n == 1: chunks.append(c); continue
    target, acc, part = L / n, 0, []
    for w in c:
        part.append(w); acc += len(w[2]) + 1
        if acc >= target and len(part) >= 2 and w is not c[-1]:
            chunks.append(part); part, acc = [], 0
    if part:
        if len(part) == 1 and chunks:
            if len(chunks[-1]) >= 3 and len(' '.join(x[2] for x in chunks[-1] + part)) > 28:
                part = [chunks[-1].pop()] + part; chunks.append(part)
            else: chunks[-1] += part
        else: chunks.append(part)

merged = []
for c in chunks:
    first = merged[-1] if merged else None
    if first and first[0][2] == 'Masalah' and len(first) <= 2 and len(c) <= 2 and len(' '.join(x[2] for x in first + c)) <= 32:
        first[1][2] = re.sub(r'[,.]$', '', first[1][2]) + ':'
        first += c; continue
    merged.append(c)

out = []
for i, c in enumerate(merged):
    a = c[0][0]; b = c[-1][1] + 0.35
    if i + 1 < len(merged): b = min(b, merged[i + 1][0][0])
    out.append([round(a, 2), round(b, 2), [[round(x[0], 2), re.sub(r'[.,!]$', '', x[2])] for x in c]])
open(dst, 'w').write(json.dumps(out, ensure_ascii=False).replace('::', ':'))  # 'pertama:' + ':' dari naskah
for r in out: print(f'{r[0]:7.2f}  ' + ' '.join(w[1] for w in r[2]))
