#!/usr/bin/env python3
"""Cocokkan kata naskah ke VO tanpa model transkrip: deteksi diam (ffmpeg) + DP per suku kata.

  python scripts/align.py naskah.txt vo.mp3 <durasi_dtk> transcript.json
"""
import json,re,sys,subprocess
txt=open(sys.argv[1]).read()
txt=re.sub(r'<break[^>]*/>',' ',txt)
SAT=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas']
def terbilang(n):
    if n<12: return SAT[n]
    if n<20: return SAT[n-10]+' belas'
    if n<100: return SAT[n//10]+' puluh '+SAT[n%10]
    if n<200: return 'seratus '+terbilang(n-100)
    if n<1000: return SAT[n//100]+' ratus '+terbilang(n%100)
    if n<2000: return 'seribu '+terbilang(n-1000)
    if n<10**6: return terbilang(n//1000)+' ribu '+terbilang(n%1000)
    return 'banyak'
words=txt.split()
def syl(w):
    c=re.sub(r'[^A-Za-zèé0-9]','',w)
    if c.isdigit(): return max(1,len(re.findall(r'[aiueo]+',terbilang(int(c)))))
    if c.isupper() and len(c)>1 and not re.search(r'[AIUEO]',c): return len(c)
    return max(1,len(re.findall(r'[aiueoèéAIUEO]+',c)))
S=[syl(w) for w in words]
out=subprocess.run(['ffmpeg','-hide_banner','-i',sys.argv[2],'-af','silencedetect=noise=-30dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',out)]
dur=float(sys.argv[3])
segs=[];cur=0.0
for a,b in zip(st,en):
    if a>cur+0.05: segs.append((cur,a))
    cur=b
if cur<dur-0.1: segs.append((cur,dur))
M=len(segs);N=len(words)
punct=[1 if re.search(r'[.,?!:]$|\.\.\.$',w) else 0 for w in words]
pre=[0];kal=[0]
for w in words:kal.append(kal[-1]+(1 if re.search(r'[.?!]$',w) else 0))
for s in S:pre.append(pre[-1]+s)
best=None
for rate in [x/100 for x in range(380,720,10)]:
    INF=1e18;D=[[INF]*(N+1) for _ in range(M+1)];P=[[0]*(N+1) for _ in range(M+1)];D[0][0]=0
    for k in range(1,M+1):
        d=segs[k-1][1]-segs[k-1][0]
        for j in range(1,N+1):
            bp=0 if punct[j-1] or j==N else 3.0*min(1,d/.4)   # potongan super pendek boleh putus di tengah kalimat
            for i in range(max(0,j-25),j):
                if D[k-1][i]>=INF:continue
                e=(pre[j]-pre[i])/rate-d
                c=D[k-1][i]+e*e/max(d,.3)+bp+.6*(kal[j-1]-kal[i])   # titik/tanya di tengah potongan = kurang wajar
                if c<D[k][j]:D[k][j]=c;P[k][j]=i
    if best is None or D[M][N]<best[0]:best=(D[M][N],rate,[r[:] for r in P])
cost,rate,P=best
bounds=[];j=N
for k in range(M,0,-1):
    i=P[k][j];bounds.append((i,j));j=i
bounds.reverse()
res=[];
for (i,j),(a,b) in zip(bounds,segs):
    tot=pre[j]-pre[i];t=a
    grp=[]
    for w in range(i,j):
        d=(b-a)*S[w]/tot;grp.append([round(t,3),round(t+d,3),' '+words[w]]);t+=d
    res.append({'s':a,'e':b,'t':' '.join(words[i:j]),'w':grp})
    print(f'{a:6.2f}-{b:6.2f} | '+' '.join(words[i:j]))
print('rate',rate,'cost',round(cost,2),file=sys.stderr)
json.dump(res,open(sys.argv[4],'w'),ensure_ascii=False)
