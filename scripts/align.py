"""naskah.md + vo.mp3 -> transcript.json, tanpa model ASR.
Jeda dari ffmpeg silencedetect, lalu kata-kata naskah dibagikan ke potongan bicara lewat DP (durasi ~ jumlah huruf)."""
import json, re, subprocess, sys
src, audio, dst = sys.argv[1:4]
txt = open(src).read().split('```')[1]
NUM = [tuple(x.split('|')) for x in open(sys.argv[4]).read().split('\n') if '|' in x] if len(sys.argv)>4 else []
words = []  # (display, spoken_len, line_idx)
lines = []
for line in txt.strip().splitlines():
    line = re.sub(r'<break[^>]*>', '', line).strip()
    if not line: continue
    s = line
    for sp, dg in NUM: s = s.replace(sp, '§' + dg + '§' + str(len(sp)))
    for w in s.split():
        m = re.match(r'§(.+?)§(\d+)(.*)', w)
        words.append((m.group(1) + m.group(3), int(m.group(2)), len(lines)) if m else (w, len(w), len(lines)))
    lines.append(line)
err = subprocess.run(['ffmpeg', '-hide_banner', '-i', audio, '-af', 'silencedetect=noise=-35dB:d=0.18', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', err).group(3)) + 60 * int(re.search(r'Duration: (\d+):(\d+)', err).group(2))
sil = list(zip(st, en))
if sil and sil[-1][1] >= dur - .05: end = sil.pop()[0]
else: end = dur
start = 0.0
if sil and sil[0][0] < .05: start = sil.pop(0)[1]
chunks = []; a = start
for s, e in sil: chunks.append((a, s)); a = e
chunks.append((a, end))
N, M = len(words), len(chunks)
W = [n + 1.5 for _, n, _ in words]  # bobot kata (huruf + sedikit)
pre = [0]
for w in W: pre.append(pre[-1] + w)
rate = sum(e - s for s, e in chunks) / pre[-1]
def punct(i): return words[i][0][-1] in '.?!:' and 2 or (words[i][0][-1] == ',' and 1 or 0)
INF = 1e18
f = [[INF] * (N + 1) for _ in range(M + 1)]; bk = [[0] * (N + 1) for _ in range(M + 1)]
f[0][0] = 0
for j in range(1, M + 1):
    d = chunks[j - 1][1] - chunks[j - 1][0]
    for i in range(1, N + 1):
        p_end = punct(i - 1)
        pen_end = 0 if p_end == 2 else (.15 if p_end == 1 else 3.0)
        if i == N: pen_end = 0
        inner = 0
        for k in range(i - 1, -1, -1):
            if k < i - 1:
                q = punct(k); inner += 1.5 if q == 2 else (.08 if q == 1 else 0)
            if f[j - 1][k] >= INF: continue
            pred = (pre[i] - pre[k]) * rate
            c = f[j - 1][k] + (d - pred) ** 2 / max(pred, .3) + pen_end + inner
            if c < f[j][i]: f[j][i] = c; bk[j][i] = k
            if inner > 20: break
bounds = []; i = N
for j in range(M, 0, -1): k = bk[j][i]; bounds.append((k, i)); i = k
bounds.reverse()
times = [None] * N
for (k, i), (cs, ce) in zip(bounds, chunks):
    tot = pre[i] - pre[k]; t = cs
    for x in range(k, i):
        d = (ce - cs) * W[x] / tot; times[x] = (round(t, 3), round(t + d, 3)); t += d
out = []
for li, line in enumerate(lines):
    ws = [[*times[x], ' ' + words[x][0]] for x in range(N) if words[x][2] == li]
    out.append({'s': ws[0][0], 'e': ws[-1][1], 't': ' ' + line, 'w': ws})
json.dump(out, open(dst, 'w'), ensure_ascii=False)
for (k, i), (cs, ce) in zip(bounds, chunks):
    print(f'{cs:6.2f}-{ce:6.2f}  {" ".join(w[0] for w in words[k:i])}')
print('rate', round(rate, 4), 'cost', round(f[M][N], 2))
