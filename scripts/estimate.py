#!/usr/bin/env python3
"""Perkiraan transcript.json dari naskah (tanpa VO), buat pratinjau adegan sebelum MP3 ada.
Angga ~7,2 suku kata/dtk, jeda <break> dihitung.   python scripts/estimate.py episodes/03-x
Ditimpa oleh transkrip asli begitu VO masuk."""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
ep = pathlib.Path(sys.argv[1])
src = (ep / 'naskah.md').read_text()
m = re.search(r'```\n(.*?)\n```', src, re.S); txt = m.group(1) if m else src
SAT=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas']
def tb(n):
    if n<12: return SAT[n]
    if n<20: return SAT[n-10]+' belas'
    if n<100: return SAT[n//10]+' puluh '+SAT[n%10]
    if n<200: return 'seratus '+tb(n-100)
    if n<1000: return SAT[n//100]+' ratus '+tb(n%100)
    if n<2000: return 'seribu '+tb(n-1000)
    return tb(n//1000)+' ribu '+tb(n%1000)
def syl(w):
    c=re.sub(r'[^A-Za-zèé0-9]','',w)
    if c.isdigit(): return max(1,len(re.findall(r'[aiueo]+',tb(int(c)))))
    return max(1,len(re.findall(r'[aiueoèéAIUEO]+',c)))
t, segs, cur = 0.0, [], []
for tok in re.split(r'(<break time="[0-9.]+s" />)', txt):
    b = re.match(r'<break time="([0-9.]+)s" />', tok)
    if b:
        if cur: segs.append({'s':cur[0][0],'e':cur[-1][1],'t':' '.join(w[2].strip() for w in cur),'w':cur}); cur=[]
        t += float(b.group(1)) + .15; continue
    for w in tok.split():
        d = syl(w)/7.2 + (.12 if re.search(r'[.,?!:]$', w) else 0)
        cur.append([round(t,3), round(t+d,3), ' '+w]); t += d
if cur: segs.append({'s':cur[0][0],'e':cur[-1][1],'t':'','w':cur})
(ep/'transcript.json').write_text(json.dumps(segs, ensure_ascii=False))
print(f'perkiraan durasi {t:.1f} dtk')
