"""Pustaka adegan 2D Rakit Sains. Dipakai oleh episodes/<ep>/adegan.py lewat `python scripts/adegan.py <ep>`.

tulis(no, judul, scn, bg, beats, texts, js, hero, ...) menulis config.js, beats.txt, views.html, ui.html, scenes.js.
  scn    [('lawan',0),('ukur','B.r1'),...]            view mana tampil mulai kapan (view boleh dipakai ulang)
  bg     [(0,'warm'),('B.r1','navy'),...]             latar: warm = masalah/tegang, navy = solusi/tenang
  beats  [('r1','Soal ukuran'),...]+END                kunci waktu | frasa persis di naskah, urut
  texts  [(jenis, mulai, selesai, ukuran|(top,ukuran), 'baris satu|[baris dua]'),...]
         jenis: slam (menghantam), say (kata naik), pop (tumbuh). [..] = amber, {..} = mint, | = baris baru
  js     kode gambar per view; tiap view mengisi RENDER.<view>=t=>{...} yang murni fungsi waktu (t, R)
  hero   gambar kecil episode yang lewat di rel saat ending (pakai g sebagai induk)
Penjelasan lengkap: docs/PANDUAN-VIDEO.md
"""
import glob,pathlib,re
R=str(pathlib.Path(__file__).resolve().parent.parent/'episodes')+'/'
HEAD="""const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};
"""
M='var(--mint)';A='var(--amber)'
def hl(s): return re.sub(r'\[(.+?)\]',lambda m:f'<span style="color:var(--amber)">{m.group(1)}</span>',re.sub(r'\{(.+?)\}',lambda m:f'<span style="color:var(--mint)">{m.group(1)}</span>',s)).replace('|','<br>')
def tulis(no,judul,scn,bg,beats,texts,js,hero,kom='tulis di komentar',tags='',views=None,hs=1):
    ep=glob.glob(f'{R}{no}-*')[0]+'/'
    V=views or list(dict.fromkeys(x[0] for x in scn))
    open(ep+'config.js','w').write(f"""/* {no} {judul} — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — {judul}';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[{','.join(f"['{a}',{b}]" for a,b in scn)},['logo',ENDCARD_AT]];
const BGK=[{','.join(f"[{a},'{c}',540,1050]" for a,c in bg)}];
""")
    open(ep+'beats.txt','w').write('\n'.join(f'{k} | {p}' for k,p in beats)+'\n')
    open(ep+'views.html','w').write('\n'.join(f'  <svg class="view" id="v_{v}" viewBox="0 0 1080 1920"><g id="{v}Cam"></g></svg>' for v in V)+'\n')
    ui=[];an=[]
    for i,(kind,t0,t1,sz,tx) in enumerate(texts):
        top,sz=(sz if isinstance(sz,tuple) else (330,sz))
        ui.append(f'    <div class="blk disp" id="x{i}" style="top:{top}px;font-size:{sz}px;line-height:1.05">{hl(tx)}</div>')
        T=lambda v:v if re.search(r'[^\w]',v) else f'B.{v}'
        an.append(f"{kind}('#x{i}',{T(t0)},{T(t1)}-.25{',.05' if t0=='0.' else ''});")
    ui.append(f'    <div class="blk" id="tKom" style="top:715px;font-size:64px;font-weight:700"><span style="color:var(--mint)">{kom}</span> &#8595;</div>')
    ui.append('    <div class="blk" id="tFol" style="top:900px"><span style="display:inline-flex;align-items:center;gap:26px;background:#f3f7f9;color:#0c192a;border-radius:999px;padding:26px 54px;font-size:58px;font-weight:700"><b style="background:#ffb547;border-radius:999px;width:64px;height:64px;display:inline-grid;place-items:center;font-size:52px;line-height:1">+</b>Follow @rakit_sains</span></div>')
    open(ep+'ui.html','w').write('\n'.join(ui)+'\n')
    open(ep+'scenes.js','w').write(f'/* ===== {no} {judul} ===== */\n'+'{\n'+HEAD+js+'\n'+tags+'\n'+''.join(an)+
      "\npop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);\nendcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);"+hero+"return{update(p){at(g,lerp(-220,1300,p),"+("1350" if hs==1 else f"{1350+40*(1-hs):.0f},{hs}")+");}};}});\n}\n")
    return ep
END=[('kom','Tulis di komentar'),('next','Berikutnya'),('fol','Follow biar nggak'),('slogan','Sekarang kamu tahu')]

# gambar bersama: bidak catur (raja), dipakai episode catur 44, 50, 57
BIDAK="""
const raja=(p,c)=>{const g=G(p);PA(g,'M-70 120 L70 120 L58 84 L-58 84 Z M-44 84 L44 84 L30 -30 L-30 -30 Z M-52 -30 L52 -30 L44 -58 L-44 -58 Z M-44 -58 Q-60 -110 0 -112 Q60 -110 44 -58 Z',c);B4(g,-7,-160,14,52,c,{rx:4});B4(g,-22,-146,44,14,c,{rx:4});return g;};
const robot=(p,c)=>{const g=G(p);B4(g,-70,-110,140,120,c,{rx:26});C(g,-30,-54,15,NAV);C(g,30,-54,15,NAV);B4(g,-34,-24,68,12,NAV,{rx:6});B4(g,-5,-146,10,38,c);C(g,0,-152,14,RED);B4(g,-54,20,108,100,c,{rx:20});B4(g,-96,30,30,72,c,{rx:14});B4(g,66,30,30,72,c,{rx:14});return g;};
const papan=(p,x,y,s,n=8)=>{const g=G(p);for(let i=0;i<n;i++)for(let j=0;j<n;j++)B4(g,x+i*s,y+j*s,s,s,(i+j)%2?'#1d3a55':'#35597c');return g;};
"""
