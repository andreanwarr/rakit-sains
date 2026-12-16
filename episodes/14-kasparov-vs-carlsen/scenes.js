/* ===== 14 Kasparov vs Carlsen — adegan. Amber = Kasparov, mint = Carlsen. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',RED='#ff6b5a',GREY='#9fb1c2';
lg('kW',[[0,'#ffffff'],[1,'#c9d5df']]);lg('kB',[[0,'#24384d'],[1,'#0a1520']]);
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:22},glowF);
const KING='M-120 0 L120 0 L105 -40 L-105 -40 Z M-80 -40 L80 -40 L55 -250 L-55 -250 Z M-95 -250 L95 -250 L80 -285 L-80 -285 Z M-70 -285 C-110 -330 -100 -400 -40 -410 C-10 -415 0 -395 0 -395 C0 -395 10 -415 40 -410 C100 -400 110 -330 70 -285 Z M-14 -410 L14 -410 L14 -445 L40 -445 L40 -470 L14 -470 L14 -500 L-14 -500 L-14 -470 L-40 -470 L-40 -445 L-14 -445 Z';
function king(p,side){const g=S('g',{},p);const c=side?MNT:AMB;
  const halo=S('ellipse',{cx:0,cy:-250,rx:210,ry:280,fill:c,opacity:.3,filter:'url(#gl)'},g);
  S('path',{d:KING,fill:side?'url(#kB)':'url(#kW)',stroke:c,'stroke-width':9,'stroke-linejoin':'round'},g);return{g,halo};}
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
function board(p,cx,top,bot,wTop,wBot){const g=S('g',{},p);
  const P=(u,v)=>{const k=v/8,w=lerp(wTop,wBot,k),y=lerp(top,bot,Math.pow(k,1.25));return[cx-w/2+w*u/8,y];};
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const a=P(j,i),b=P(j+1,i),c=P(j+1,i+1),d=P(j,i+1);S('path',{d:`M${a}L${b}L${c}L${d}Z`,fill:(i+j)%2?'#132a42':'#25496e'},g);}
  return g;}
function laptop(p){const g=S('g',{},p);S('rect',{x:-200,y:-260,width:400,height:250,rx:16,fill:'#0f2236',stroke:MNT,'stroke-width':7},g);
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)S('rect',{x:-170+j*40,y:-232+i*40,width:40,height:40,fill:(i+j)%2?'#1f4466':'#3b6a93'},g);
  S('rect',{x:60,y:-232,width:34,height:200,rx:6,fill:'#101820'},g);const ev=S('rect',{x:60,width:34,rx:6,fill:INK},g);
  S('path',{d:'M-240 0 h480 l-30 34 h-420 Z',fill:'#5d7186'},g);return{g,ev};}

/* ================= DUEL ================= */
const duelCam=$('#duelCam');
board(duelCam,540,1180,1560,560,1180);
const kK=king(duelCam,0),kC=king(duelCam,1);
const vsT=TXT(duelCam,'VS',540,1120,170,INK);
const lK=TXT(duelCam,'KASPAROV',300,1465,64,AMB),lC=TXT(duelCam,'CARLSEN',780,1465,64,MNT);
const badge=[[300,AMB,'1985'],[780,MNT,'2013']].map(([x,c,y])=>{const g=S('g',{},duelCam);S('circle',{cx:0,cy:0,r:78,fill:'rgba(6,16,28,.9)',stroke:c,'stroke-width':8},g);TXT(g,'22',0,26,86,c);TXT(g,y,0,120,44,INK);return{g,x};});
const ghost=S('g',{},duelCam);{const g=king(ghost,0);g.g.setAttribute('transform','scale(.55)');g.halo.setAttribute('opacity',0);ghost.setAttribute('opacity',0);}
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){
  const end=t>=B.q;
  /* pembuka: Carlsen sudah di kanan; Kasparov masuk di "Garry Kasparov" */
  const inC=end?eo(seg(t,B.q,B.q+.6)):eo(seg(t,0,.6)),inK=end?eo(seg(t,B.q+.12,B.q+.7)):eo(seg(t,B.garry,B.garry+.6));
  const sw=end?Math.sin((t-B.q)*4.2):(t>B.adu?Math.sin((t-B.adu)*3.2):0);
  const bob=Math.sin(R*1.6)*6;
  kK.g.setAttribute('transform',`translate(${lerp(-300,300,inK)} ${1330+bob}) scale(${.72*(1+.06*Math.max(0,sw))})`);
  kC.g.setAttribute('transform',`translate(${lerp(1380,780,inC)} ${1330-bob}) scale(${.72*(1+.06*Math.max(0,-sw))})`);
  kK.halo.setAttribute('opacity',.3+.35*Math.max(0,sw));kC.halo.setAttribute('opacity',.3+.35*Math.max(0,-sw));
  /* Fischer bayangan sebentar di kiri sebelum digeser Kasparov */
  show(ghost,end?0:seg(t,.3,.8)*(1-seg(t,B.tapi,B.tapi+.6))*.5);ghost.setAttribute('transform',`translate(300 1330)`);
  show(vsT,seg(t,(end?B.q:B.garry)+.4,(end?B.q:B.garry)+.8));
  show(lK,end?1:seg(t,B.garry+.5,B.garry+.9));show(lC,end?1:seg(t,.6,1));
  badge.forEach((b,i)=>{const u=end?0:bk(seg(t,B.umur+.3+i*.2,B.umur+.8+i*.2))*(1-seg(t,B.tiga,B.tiga+.4));show(b.g,u>0?1:0);b.g.setAttribute('transform',`translate(${b.x} 880) scale(${u})`);});
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 820) scale(${b})`);
  cam(duelCam,540,1060,end?lerp(1.08,1,eo(seg(t,B.q,B.q+1.2))):lerp(1.12,1.02,sm(seg(t,0,B.r1))));}

/* ================= RONDE 1: rating ================= */
const raCam=$('#raCam');
const BASE=1500,Y=r=>BASE-(r-2600)*1.7;
S('rect',{x:120,y:BASE,width:840,height:8,rx:4,fill:'#5d7186'},raCam);
const l2800=S('g',{},raCam);S('line',{x1:110,x2:970,y1:Y(2800),y2:Y(2800),stroke:INK,'stroke-width':5,'stroke-dasharray':'20 14',opacity:.8},l2800);TXT(l2800,'2800',965,Y(2800)-14,44,INK,'end');
const barK=S('rect',{x:200,width:240,rx:16,fill:AMB},raCam),barC=S('rect',{x:640,width:240,rx:16,fill:MNT},raCam);
const nK=TXT(raCam,'',320,0,96,INK),nC=TXT(raCam,'',760,0,96,INK);
TXT(raCam,'KASPAROV',320,BASE+80,56,AMB);TXT(raCam,'CARLSEN',760,BASE+80,56,MNT);
const crown=S('path',{d:'M-60 0 L-70 -60 L-35 -30 L0 -75 L35 -30 L70 -60 L60 0 Z',fill:MNT,stroke:INK,'stroke-width':5},raCam);
function bar(el,r){el.setAttribute('y',Y(r));el.setAttribute('height',Math.max(0,BASE-Y(r)));}
function renderRating(t){
  const k1=eo(seg(t,B.y90,B.k2800+1)),k2=eo(seg(t,B.k2851,B.k2851+1));
  const rk=2600+200*k1+51*k2;bar(barK,rk);show(barK,seg(t,B.y90,B.y90+.3));
  nK.textContent=Math.round(rk);nK.setAttribute('y',Y(rk)-24);show(nK,seg(t,B.y90,B.y90+.3));
  show(l2800,seg(t,B.k2800+.6,B.k2800+1.1));
  const c1=eo(seg(t,B.c2882,B.c2882+1.4)),rc=2600+282*c1;bar(barC,rc);show(barC,seg(t,B.y14,B.y14+.3));
  nC.textContent=Math.round(rc);nC.setAttribute('y',Y(rc)-24);show(nC,seg(t,B.y14,B.y14+.3));
  const cr=bk(seg(t,B.tertinggi,B.tertinggi+.5));crown.setAttribute('transform',`translate(760 ${Y(2882)-130}) scale(${cr})`);show(crown,cr>0?1:0);
  barK.style.filter=t>B.k2851&&t<B.y14?'drop-shadow(0 0 18px rgba(255,181,71,.8))':'';barC.style.filter=t>B.tertinggi?'drop-shadow(0 0 18px rgba(120,211,196,.8))':'';
  cam(raCam,540,1160,1);}

/* ================= RONDE 2: lama di puncak (1 kotak = 1 bulan) ================= */
const reCam=$('#reCam');
const SQ=30,GP=4,COL=24,X0=540-(COL*(SQ+GP)-GP)/2;
const gK=S('g',{},reCam),gC=S('g',{},reCam),KQ=[],CQ=[];
TXT(gK,'KASPAROV · 255 bulan',X0,880,46,AMB,'start');TXT(gC,'CARLSEN · sejak Juli 2011',X0,1310,46,MNT,'start');
for(let i=0;i<255;i++)KQ.push(S('rect',{x:X0+(i%COL)*(SQ+GP),y:900+Math.floor(i/COL)*(SQ+GP),width:SQ,height:SQ,rx:5,fill:AMB},gK));
const CN=186;for(let i=0;i<CN;i++)CQ.push(S('rect',{x:X0+(i%COL)*(SQ+GP),y:1330+Math.floor(i/COL)*(SQ+GP),width:SQ,height:SQ,rx:5,fill:MNT},gC));
const chain=S('rect',{x:X0-10,y:1320,width:COL*(SQ+GP)+12,height:8*(SQ+GP)+12,rx:14,fill:'none',stroke:MNT,'stroke-width':6},gC);
function renderReign(t){
  const nk=Math.round(255*eo(seg(t,B.k255+.2,B.k255+2.6)));KQ.forEach((q,i)=>show(q,i<nk?1:.08));
  show(gC,seg(t,B.belum,B.belum+.4));
  const nc=Math.round(CN*eo(seg(t,B.putus+.3,B.putus+2.6)));CQ.forEach((q,i)=>show(q,i<nc?1:.08));
  show(chain,seg(t,B.beruntun,B.beruntun+.4));chain.style.filter=t>B.beruntun?`drop-shadow(0 0 ${12+6*Math.sin(R*5)}px rgba(120,211,196,.9))`:'';
  show(gK,1-.6*seg(t,B.putus,B.putus+.5));
  cam(reCam,540,1120,1);}

/* ================= RONDE 3: lawan mesin ================= */
const maCam=$('#maCam');
const mK=king(maCam,0);
const deep=S('g',{},maCam);S('rect',{x:-150,y:-420,width:300,height:420,rx:14,fill:'#1c2735',stroke:'#5b8def','stroke-width':7},deep);
const leds=[];for(let r=0;r<8;r++)for(let c=0;c<5;c++)leds.push(S('rect',{x:-115+c*48,y:-390+r*46,width:30,height:14,rx:4,fill:'#5b8def'},deep));
TXT(deep,'DEEP BLUE',0,70,58,'#5b8def');
const yr97=TXT(maCam,'1997',790,925,80,INK);
const xMark=S('g',{},maCam);S('path',{d:'M-60 -60 L60 60 M60 -60 L-60 60',stroke:RED,'stroke-width':22,'stroke-linecap':'round'},xMark);
const mC=king(maCam,1);
const laps=[0,1,2,3,4,5].map(()=>laptop(maCam));
const spl=S('g',{},maCam);S('rect',{x:-200,y:700,width:740,height:1100,fill:'rgba(255,181,71,.08)'},spl);S('rect',{x:540,y:700,width:740,height:1100,fill:'rgba(120,211,196,.08)'},spl);S('line',{x1:540,x2:540,y1:760,y2:1600,stroke:INK,'stroke-width':4,opacity:.4},spl);
const sL=TXT(maCam,'SEBELUM MESIN',290,1560,56,AMB),sR=TXT(maCam,'SESUDAH MESIN',790,1560,56,MNT);
function renderMachine(t){
  const phA=1-seg(t,B.era-.3,B.era+.2),phS=seg(t,B.susah,B.susah+.6);
  const bob=Math.sin(R*1.6)*6;
  /* Kasparov vs Deep Blue */
  mK.g.setAttribute('transform',`translate(${lerp(260,290,phS)} ${1380+bob}) scale(${lerp(.6,.55,phS)})`);show(mK.g,Math.max(phA*seg(t,B.r3,B.r3+.5),phS));
  deep.setAttribute('transform','translate(790 1380)');show(deep,phA*seg(t,B.y97,B.y97+.5));
  leds.forEach((l,i)=>show(l,.35+.65*((Math.sin(R*9+i*1.7)>0)?1:0)));
  show(yr97,phA*seg(t,B.y97,B.y97+.4));
  const x=bk(seg(t,B.deep+1,B.deep+1.5));xMark.setAttribute('transform',`translate(300 1100) scale(${x*phA})`);show(xMark,x>0?phA:0);
  mK.halo.setAttribute('opacity',t>B.deep+1&&t<B.era?.08:.3);
  /* Carlsen di tengah laptop */
  const phE=seg(t,B.era,B.era+.6)*(1-seg(t,B.susah-.3,B.susah+.2));
  mC.g.setAttribute('transform',`translate(${lerp(540,790,phS)} ${1380-bob}) scale(${lerp(.6,.55,phS)})`);show(mC.g,Math.max(phE,phS));
  laps.forEach((l,i)=>{const a=i/6*Math.PI*2+R*.3,u=bk(seg(t,B.latihan+i*.15,B.latihan+i*.15+.4));
    l.g.setAttribute('transform',`translate(${540+Math.cos(a)*360} ${1200+Math.sin(a)*230}) scale(${.32*u})`);show(l.g,u>0?phE:0);
    const evh=100+60*Math.sin(R*1.3+i);l.ev.setAttribute('y',-32-evh);l.ev.setAttribute('height',evh);});
  show(spl,phS);show(sL,seg(t,B.sebelum,B.sebelum+.4));show(sR,seg(t,B.sesudah,B.sesudah+.4));
  mK.halo.setAttribute('opacity',t>B.sebelum&&t<B.sesudah?.6:(t>B.deep+1&&t<B.era?.08:.3));mC.halo.setAttribute('opacity',t>B.sesudah?.6:.3);
  cam(maCam,540,1160,1);}

Object.assign(RENDER,{duel:renderDuel,rating:renderRating,reign:renderReign,machine:renderMachine});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tFis',.1,B.tapi-.25,.1);say('#tRaja',B.tapi,B.garry-.25);slam('#tGarry',B.garry,B.adu-.25);
say('#tSiapa',B.adu,B.umur-.25);pop('#tTahan',B.tahan,B.umur-.25);
say('#t22',B.umur,B.tiga-.25);slam('#tAdu',B.tiga,B.r1-.3);
ronde(1,B.r1,B.y90,B.r2-.3);ronde(2,B.r2,B.k255,B.r3-.3);ronde(3,B.r3,B.y97,B.q-.3);
say('#t2800',B.y90,B.k2851-.25);say('#t2851',B.k2851,B.y14-.25);say('#tRekor',B.rekor,B.y14-.25);
say('#t2882',B.y14,B.r2-.3);say('#tTert',B.tertinggi,B.r2-.3);
say('#t255',B.k255,B.putus-.25);count('#n255',B.k255+.2,2.4,255);say('#t21',B.tahun21,B.putus-.25);
say('#tPutus',B.putus,B.r3-.3);pop('#tBeruntun',B.beruntun,B.r3-.3);
say('#tDeep',B.y97,B.era-.25);say('#tPertama',B.pertama,B.era-.25);
say('#tEra',B.era,B.susah-.25);say('#tLatihan',B.latihan,B.susah-.25);
say('#tSusah',B.susah,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=king(layer,0),b=king(layer,1);
  return{update(p){const x=lerp(-300,1350,p);a.g.setAttribute('transform',`translate(${x-200} 1396) scale(.32)`);b.g.setAttribute('transform',`translate(${x} 1396) scale(.32)`);}};}});
