/* ===== 44 Carlsen vs Stockfish ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const raja=(p,c)=>{const g=G(p);PA(g,'M-70 120 L70 120 L58 84 L-58 84 Z M-44 84 L44 84 L30 -30 L-30 -30 Z M-52 -30 L52 -30 L44 -58 L-44 -58 Z M-44 -58 Q-60 -110 0 -112 Q60 -110 44 -58 Z',c);B4(g,-7,-160,14,52,c,{rx:4});B4(g,-22,-146,44,14,c,{rx:4});return g;};
const robot=(p,c)=>{const g=G(p);B4(g,-70,-110,140,120,c,{rx:26});C(g,-30,-54,15,NAV);C(g,30,-54,15,NAV);B4(g,-34,-24,68,12,NAV,{rx:6});B4(g,-5,-146,10,38,c);C(g,0,-152,14,RED);B4(g,-54,20,108,100,c,{rx:20});B4(g,-96,30,30,72,c,{rx:14});B4(g,66,30,30,72,c,{rx:14});return g;};
const papan=(p,x,y,s,n=8)=>{const g=G(p);for(let i=0;i<n;i++)for(let j=0;j<n;j++)B4(g,x+i*s,y+j*s,s,s,(i+j)%2?'#1d3a55':'#35597c');return g;};

const du=$('#duelCam');for(let i=0;i<9;i++)for(let j=0;j<3;j++)PA(du,`M${i*120} ${1260+j*60} h120 v60 h-120 Z`,(i+j)%2?'#1d3a55':'#35597c');
const kR=raja(du,MNT),kM=robot(du,AMB);const nR=TXT(du,'CARLSEN',280,1336,64,MNT),nM=TXT(du,'STOCKFISH',800,1336,64,AMB);const vs=TXT(du,'VS',540,1010,130,INK);
const qx=G(du);PA(qx,'M-60 90 L60 90 L44 -10 L74 -70 L30 -40 L0 -96 L-30 -40 L-74 -70 L-44 -10 Z',AMB);C(qx,0,-108,12,AMB);const qX=LN(qx,'M-86 -120 L86 104 M86 -120 L-86 104',RED,18);
function rDuel(t){const u=bk(seg(t,-.35,.45));const hop=Math.abs(Math.sin(R*3))*16;at(kR,280-(1-u)*300,1040-hop,1.5*Math.max(.01,1),-4*Math.sin(R*2));at(kM,800+(1-u)*300,1040-Math.abs(Math.cos(R*3))*16,1.35,4*Math.sin(R*2));
  const r=t>=B.ratu&&t<B.q;show(vs,r?0:1);vs.setAttribute('font-size',130+Math.sin(R*7)*8);show(qx,r?1:0);at(qx,540,980,bk(seg(t,B.ratu+.3,B.ratu+.8))*1.2);show(qX,t>=B.ratu+1.1?1:0);}
const rt=$('#rateCam');const BR=[[290,MNT,2882,'rate','Carlsen'],[790,AMB,3650,'sf','Stockfish']].map(([x,c,v,k,n])=>{const b=B4(rt,x-110,1330,220,0,c,{rx:18});const l=TXT(rt,'',x,0,120,INK);LBL(rt,n,x,1395,42,c);return{b,l,v,k};});LN(rt,'M100 1332 H980','#35506b',6);
const gap=G(rt);LN(gap,'M540 830 V1009 M510 830 H570 M510 1009 H570',RED,8);TXT(gap,'±800',540,1110,100,RED);
function rRate(t){BR.forEach(o=>{const u=eo(seg(t,B[o.k],B[o.k]+1.3)),h=(o.v-1500)/2150*500*u;o.b.setAttribute('y',1330-h);o.b.setAttribute('height',h);o.l.textContent=u>0?Math.round(o.v*u).toLocaleString('id-ID').replace('.',''):'';o.l.setAttribute('y',1300-h);});show(gap,seg(t,B.selisih,B.selisih+.3));}
const hi=$('#hitCam');const TR=[];const mk=(x,y,d,sp)=>{if(d>5)return;for(const s of[-1,0,1]){const nx=x+s*sp,ny=y+104;TR.push([d,LN(hi,`M${x} ${y} L${nx} ${ny}`,'#3f6f9a',d>3?2:4),C(hi,nx,ny,d>3?5:10,AMB)]);if(d<4||s)mk(nx,ny,d+1,sp/2.9);}};mk(540,740,1,300);C(hi,540,740,22,INK);
const pil=[LN(hi,'M540 740 L240 844 L343 948 L307 1052',MNT,14),LN(hi,'M540 740 L540 844 L540 948',MNT,14),LN(hi,'M540 740 L840 844 L737 948 L773 1052',MNT,14)];const cn=TXT(hi,'',540,1370,110,AMB);
function rHit(t){const m=t<B.dia;TR.forEach(([d,l,c],i)=>{const u=seg(t,B.juta+d*.22+rnd(i)*.3,B.juta+d*.22+.4+rnd(i)*.3);show(l,m?u:.1);show(c,m?u:.1);});pil.forEach((p,i)=>{const u=seg(t,B.dia+.2+i*.35,B.dia+.8+i*.35);p.setAttribute('stroke-dasharray',`${u*500} 900`);show(p,u>0?1:0);});
  cn.textContent=m?(t>B.juta?Math.round(seg(t,B.juta,B.dia)*9.9e6).toLocaleString('id-ID')+' posisi':''):t<B.p1?'3 pilihan bagus':'';cn.setAttribute('fill',m?AMB:MNT);}
const sa=$('#salahCam');const jam=G(sa);C(jam,0,0,190,'#13283d',{stroke:INK,'stroke-width':12});const hd=LN(jam,'M0 0 V-140',RED,14);for(let i=0;i<12;i++)B4(jam,-5,-178,10,26,GREY,{transform:`rotate(${i*30})`});const swt=[0,1,2,3].map(i=>PA(sa,'M0 -26 Q18 4 0 14 Q-18 4 0 -26 Z',SKY));const sR=raja(sa,MNT),sM=robot(sa,AMB);
const sk=G(sa);B4(sk,150,860,780,430,'#13283d',{rx:36,stroke:AMB,'stroke-width':6});TXT(sk,'1997',540,950,80,GREY);TXT(sk,'2½',310,1130,190,MNT);TXT(sk,'3½',770,1130,190,AMB);LBL(sk,'Kasparov',310,1250,44,MNT);LBL(sk,'Deep Blue',770,1250,44,AMB);
function rSalah(t){const y=t>=B.y97;show(jam,y?0:1);show(sR,y?0:1);show(sM,y?0:1);at(jam,540,900,1);hd.setAttribute('transform',`rotate(${R*150})`);at(sR,270+Math.sin(R*30)*(t>B.capek?6:0),1230,1.2);at(sM,810,1230,1.05);swt.forEach((s,i)=>{const p=mod(R*1.2+i*.25,1);at(s,200+i*46,1010+p*120,1.2);show(s,!y&&t>B.capek?1-p:0);});show(sk,y?seg(t,B.y97,B.y97+.4):0);}
const ny=$('#nyaliCam');papan(ny,220,800,80);const PC=[...'♜♞♝♛♚♝♞♜'].map((c,i)=>TX(c,0,0,{'text-anchor':'middle','font-size':78,fill:INK},ny));const ACAK=[5,2,7,0,3,6,1,4];const sat=TXT(ny,'#1 DUNIA',540,1130,120,MNT);
function rNyali(t){const u=sm(seg(t,B.aneh+.2,B.aneh+1.5));PC.forEach((p,i)=>{const x=lerp(i,ACAK[i],u);p.setAttribute('x',260+x*80);p.setAttribute('y',866-Math.sin(u*3.14)*(40+i*9));p.setAttribute('fill',u>0?AMB:INK);});show(sat,t<B.aneh?1:.15);}
Object.assign(RENDER,{duel:rDuel,rate:rRate,hit:rHit,salah:rSalah,nyali:rNyali});

slam('#x0',0.,B.kuat-.25,.05);say('#x1',B.kuat,B.pilih-.25);slam('#x2',B.pilih,B.rate-.25);say('#x3',B.rate,B.selisih-.25);slam('#x4',B.selisih,B.hit-.25);say('#x5',B.hit,B.dia-.25);say('#x6',B.dia,B.p1-.25);slam('#x7',B.p1,B.salah-.25);say('#x8',B.salah,B.y97-.25);say('#x9',B.y97,B.nyali-.25);say('#x10',B.nyali,B.aneh-.25);say('#x11',B.aneh,B.gaya-.25);say('#x12',B.gaya,B.ratu-.25);slam('#x13',B.ratu,B.q-.25);slam('#x14',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);PA(g,'M-40 40 L40 40 L30 -10 L-30 -10 Z',MNT);C(g,0,-34,26,MNT);return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
