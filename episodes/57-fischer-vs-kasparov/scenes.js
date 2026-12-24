/* ===== 57 Fischer vs Kasparov ===== */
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

const meja=(p,y)=>{for(let i=0;i<9;i++)for(let j=0;j<3;j++)B4(p,i*120,y+j*60,120,60,(i+j)%2?'#1d3a55':'#35597c');};
const kuda=(p,c)=>{const g=G(p);PA(g,'M-70 120 L70 120 L58 84 L-58 84 Z M-46 84 Q-50 20 -6 -10 Q-40 4 -62 14 Q-86 6 -76 -22 Q-50 -50 -36 -84 L-40 -124 L-8 -104 Q56 -92 58 -10 Q60 40 44 84 Z',c);C(g,-26,-62,8,NAV);return g;};
/* duel */
const du=$('#duelCam');meja(du,1260);const kF=kuda(du,AMB),kK=raja(du,MNT);TXT(du,'FISCHER',270,1340,66,AMB);TXT(du,'KASPAROV',810,1340,66,MNT);const vs=TXT(du,'VS',540,1040,130,INK);const ki=[];for(let i=0;i<14;i++)ki.push(C(du,0,0,7,'#ffd36b'));
function rDuel(t){const p=mod(R+.12,1.8);const h=p<.16?eo(p/.16):p<.6?1-sm((p-.16)/.44):0;at(kF,270+h*150,1106-h*30,1.3,h*12);at(kK,810-h*150,1106-h*30,1.2,-h*12);show(vs,h>.3?0:1);ki.forEach((c,i)=>{const q=(p-.12)/.5,a=i/14*6.28;c.setAttribute('cx',540+Math.cos(a)*q*230);c.setAttribute('cy',1020+Math.sin(a)*q*200);show(c,q>0&&q<1?1-q:0);});}
/* rating */
const rt=$('#rateCam');LN(rt,'M100 1332 H980','#35506b',6);const BR=[[290,AMB,2785,'rf','Fischer · 1972'],[790,MNT,2851,'rk','Kasparov · 1999']].map(([x,c,v,k,n])=>{const b=B4(rt,x-110,1330,220,0,c,{rx:18});const l=TXT(rt,'',x,0,120,INK);LBL(rt,n,x,1392,42,c);return{b,l,v,k};});
function rRate(t){BR.forEach(o=>{const u=eo(seg(t,B[o.k],B[o.k]+1.2)),h=(o.v-2600)/251*430*u;o.b.setAttribute('y',1330-h);o.b.setAttribute('height',h);o.l.textContent=u>0?String(Math.round(o.v*u)):'';o.l.setAttribute('y',1300-h);});}
/* jarak */
const jr=$('#jarCam');for(let i=0;i<7;i++)LN(jr,`M90 ${800+i*90} H990`,'#1d3a55',5);const F1=kuda(jr,AMB);const N2=[0,1,2].map(i=>{const g=G(jr);C(g,0,-60,34,GREY);PA(g,'M-46 60 L46 60 L26 -30 L-26 -30 Z',GREY);return g;});const gp=LN(jr,'M700 830 V1180 M670 830 H730 M670 1180 H730',RED,10);const gt=TXT(jr,'125',855,1050,170,RED);LBL(jr,'poin',855,1105,46,RED);LBL(jr,'nomor dua dunia',330,1400,44,GREY);
function rJar(t){const u=eo(seg(t,B.jauh-.3,B.jauh+1.2));at(F1,480,lerp(1230,890,u)+Math.sin(R*2)*8,1);N2.forEach((g,i)=>at(g,200+i*130,1290+Math.sin(R*3+i)*8,1));const v=seg(t,B.p125-.6,B.p125-.3);show(gp,v);show(gt,v);gt.nextSibling&&show(gt.nextSibling,v);gt.textContent=String(Math.round(125*eo(seg(t,B.p125-.6,B.p125+.5))));}
/* lama berkuasa */
const lm=$('#lamCam');const ct=[[AMB,3,860,'3 tahun','fis'],[MNT,15,1130,'15 tahun','kas']].map(([c,n,y,l,k])=>{const T=[];for(let i=0;i<15;i++)T.push(B4(lm,90+i*61,y,50,120,i<n?c:'#13283d',{rx:10}));const x=TXT(lm,l,90,y-22,84,c,'start');return{T,n,k,x,c};});const kf1=kuda(lm,AMB);const bl=TXT(lm,'',540,1405,100,MNT);
function rLam(t){ct.forEach(o=>o.T.forEach((e,i)=>{const on=i<o.n&&t>=B[o.k]+i*.09;e.setAttribute('fill',on?o.c:'#13283d');}));ct.forEach(o=>show(o.x,seg(t,B[o.k],B[o.k]+.2)));const u=seg(t,B.ngilang,B.ngilang+1);at(kf1,360+u*260,930,.7);show(kf1,t<B.fis?0:1-u);bl.textContent=t>=B.no1?'#1 dunia: '+Math.round(255*eo(seg(t,B.no1,B.no1+1.6)))+' bulan':'';}
/* meledak vs lama */
const ml=$('#mlCam');LN(ml,'M100 1330 H980 M100 1330 V800',GREY,6);const g1=LN(ml,'M110 1320 C220 1310 250 850 300 840 C350 850 360 1310 400 1320',AMB,18),g2=LN(ml,'M330 1320 C420 1000 480 930 560 925 L900 930 C940 960 960 1200 975 1320',MNT,18);[g1,g2].forEach(g=>{g.setAttribute('pathLength',1);g.setAttribute('stroke-dasharray','1 1');});LBL(ml,'waktu berkuasa',540,1395,42,GREY);const t1=TXT(ml,'Fischer',300,800,76,AMB),t2=TXT(ml,'Kasparov',730,880,76,MNT);const xx=TXT(ml,'0 tanding resmi',540,1130,110,RED);
function rMl(t){const u=sm(seg(t,B.jadi,B.jadi+1.4)),v=sm(seg(t,B.lama,B.lama+1.5));g1.setAttribute('stroke-dashoffset',1-u);g2.setAttribute('stroke-dashoffset',1-v);show(g1,u>0?1:0);show(g2,v>0?1:0);show(t1,u);show(t2,v);show(xx,t>=B.sayang?1:0);[g1,g2].forEach(g=>t>=B.sayang&&show(g,.35));}
Object.assign(RENDER,{duel:rDuel,rate:rRate,jar:rJar,lam:rLam,ml:rMl});

slam('#x0',0.,B.takut-.25,.05);say('#x1',B.takut,B.pilih-.25);slam('#x2',B.pilih,B.r1-.25);say('#x3',B.r1,B.p1-.25);slam('#x4',B.p1,B.r2-.25);say('#x5',B.r2,B.nggak-.25);say('#x6',B.nggak,B.p2-.25);slam('#x7',B.p2,B.r3-.25);say('#x8',B.r3,B.p3-.25);slam('#x9',B.p3,B.jadi-.25);say('#x10',B.jadi,B.sayang-.25);say('#x11',B.sayang,B.q-.25);slam('#x12',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);PA(g,'M-46 40 L46 40 L36 18 L-36 18 Z M-28 18 Q-30 -10 -6 -26 Q-24 -20 -38 -14 Q-50 -20 -42 -36 Q-28 -52 -18 -68 L-20 -88 L-4 -78 Q34 -70 34 -26 Q34 0 26 18 Z',AMB);return{update(p){at(g,lerp(-220,1300,p),1358,0.8);}};}});
}
