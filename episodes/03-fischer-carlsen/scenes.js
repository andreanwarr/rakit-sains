/* ===== 03 Fischer vs Carlsen — adegan =====
   Semua waktu dari B (beats.json). Amber = Fischer, mint = Carlsen. */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',DK='#0b1622';
lg('kW',[[0,'#ffffff'],[1,'#c9d5df']]);lg('kB',[[0,'#24384d'],[1,'#0a1520']]);
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:22},glowF);
const softF=S('filter',{id:'gs',x:'-30%',y:'-30%',width:'160%',height:'160%'},defs);S('feGaussianBlur',{stdDeviation:6},softF);

const KING='M-120 0 L120 0 L105 -40 L-105 -40 Z M-80 -40 L80 -40 L55 -250 L-55 -250 Z M-95 -250 L95 -250 L80 -285 L-80 -285 Z M-70 -285 C-110 -330 -100 -400 -40 -410 C-10 -415 0 -395 0 -395 C0 -395 10 -415 40 -410 C100 -400 110 -330 70 -285 Z M-14 -410 L14 -410 L14 -445 L40 -445 L40 -470 L14 -470 L14 -500 L-14 -500 L-14 -470 L-40 -470 L-40 -445 L-14 -445 Z';
const PAWN='M-90 0 L90 0 L78 -36 L-78 -36 Z M-55 -36 L55 -36 L32 -150 L-32 -150 Z M-60 -150 L60 -150 L50 -175 L-50 -175 Z M0 -290 A62 62 0 1 1 0.1 -290 Z';
function king(p,side){const g=S('g',{},p);const c=side?MNT:AMB;
  const halo=S('ellipse',{cx:0,cy:-250,rx:210,ry:280,fill:c,opacity:.3,filter:'url(#gl)'},g);
  S('path',{d:KING,fill:side?'url(#kB)':'url(#kW)',stroke:c,'stroke-width':9,'stroke-linejoin':'round'},g);
  return {g,halo};}
function cam(g,cx,cy,z,rot=0){g.setAttribute('transform',`translate(540 960) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
/* papan miring: u,v di 0..8 -> trapesium */
function board(p,cx,top,bot,wTop,wBot,alpha=1){const g=S('g',{opacity:alpha},p);
  const P=(u,v)=>{const k=v/8,w=lerp(wTop,wBot,k),y=lerp(top,bot,Math.pow(k,1.25));return[cx-w/2+w*u/8,y];};
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const a=P(j,i),b=P(j+1,i),c=P(j+1,i+1),d=P(j,i+1);
    S('path',{d:`M${a}L${b}L${c}L${d}Z`,fill:(i+j)%2?'#132a42':'#25496e'},g);}
  const a=P(0,0),b=P(8,0),c=P(8,8),d=P(0,8);S('path',{d:`M${a}L${b}L${c}L${d}Z`,fill:'none',stroke:MNT,'stroke-width':5,opacity:.55},g);return g;}

/* ================= DUEL (pembuka + penutup) ================= */
const duelCam=$('#duelCam');
board(duelCam,540,1180,1560,560,1180);
const kF=king(duelCam,0),kC=king(duelCam,1);
const vsT=TX('VS',540,1120,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':170,fill:INK},duelCam);
const qMark=TX('?',540,1110,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':260,fill:AMB,opacity:0},duelCam);
const lblF=TX('1972',290,1520,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':64,fill:AMB},duelCam);
const lblC=TX('2014',790,1520,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':64,fill:MNT},duelCam);
/* gelembung komentar */
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);
[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){
  const end=t>=B.q, T0=end?B.q:0;
  /* masuk: dua raja dihantam dari samping */
  const inF=eo(seg(t,T0,T0+.55)),inC=eo(seg(t,T0+.12,T0+.67));
  let sF=1,sC=1,hF=.3,hC=.3;
  if(!end){
    const sw=t>B.pilih?Math.sin((t-B.pilih)*3.2):0;   /* lampu sorot bergantian saat "pilih siapa" */
    sF=1+.06*Math.max(0,sw);sC=1+.06*Math.max(0,-sw);hF=.3+.35*Math.max(0,sw);hC=.3+.35*Math.max(0,-sw);
  }else{const sw=Math.sin((t-B.q)*4.2);sF=1+.06*Math.max(0,sw);sC=1+.06*Math.max(0,-sw);hF=.3+.4*Math.max(0,sw);hC=.3+.4*Math.max(0,-sw);}
  const bob=Math.sin(R*1.6)*6;
  kF.g.setAttribute('transform',`translate(${lerp(-300,300,inF)} ${1330+bob}) scale(${.72*sF})`);
  kC.g.setAttribute('transform',`translate(${lerp(1380,780,inC)} ${1330-bob}) scale(${.72*sC})`);
  kF.halo.setAttribute('opacity',hF);kC.halo.setAttribute('opacity',hC);
  const vs=bk(seg(t,T0+.45,T0+.85));vsT.setAttribute('transform',`translate(540 1060) scale(${vs}) translate(-540 -1060)`);
  show(vsT,end?1-seg(t,B.fc,B.fc+.3):1);
  const q=end?bk(seg(t,B.fc,B.fc+.5)):0;show(qMark,q>0?1:0);qMark.setAttribute('transform',`translate(540 1030) scale(${q}) translate(-540 -1030)`);
  show(lblF,end?0:seg(t,B.dua,B.dua+.4));show(lblC,end?0:seg(t,B.dua+.2,B.dua+.6));
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 820) scale(${b})`);
  const z=end?lerp(1.08,1,eo(seg(t,B.q,B.q+1.2))):lerp(1.14,1.02,sm(seg(t,0,B.r72)));
  cam(duelCam,540,1060,z);}

/* ================= RATING ================= */
const ratingCam=$('#ratingCam');
const BASE=1420,Y=r=>BASE-(r-2500)*1.55;
S('rect',{x:120,y:BASE,width:840,height:6,rx:3,fill:'#9fb1c2'},ratingCam);
[2600,2700,2800,2900].forEach(r=>{S('line',{x1:120,x2:960,y1:Y(r),y2:Y(r),stroke:'#9fb1c2','stroke-width':2,'stroke-dasharray':'6 12',opacity:.35},ratingCam);
  TX(r,110,Y(r)+10,{'text-anchor':'end','font-family':'Plus Jakarta Sans','font-weight':700,'font-size':30,fill:'#9fb1c2',opacity:.7},ratingCam);});
const barF=S('rect',{x:200,width:220,rx:14,fill:AMB},ratingCam),barS=S('rect',{x:440,width:70,rx:10,fill:'#5d7186'},ratingCam);
const barC=S('rect',{x:640,width:220,rx:14,fill:MNT},ratingCam);
const nF=TX('',310,0,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':96,fill:INK},ratingCam);
const nC=TX('',750,0,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':96,fill:INK},ratingCam);
const nS=TX('no.2',475,0,{'text-anchor':'middle','font-family':'Plus Jakarta Sans','font-weight':700,'font-size':30,fill:'#9fb1c2'},ratingCam);
const gap=S('g',{},ratingCam);const gapL=S('path',{fill:'none',stroke:AMB,'stroke-width':5},gap);
const gapT=TX('+125',560,0,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':58,fill:AMB},gap);
TX('FISCHER',310,BASE+70,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':60,fill:AMB},ratingCam);
TX('CARLSEN',750,BASE+70,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':60,fill:MNT},ratingCam);
const yF=TX('1972',310,BASE+122,{'text-anchor':'middle','font-family':'Plus Jakarta Sans','font-weight':700,'font-size':38,fill:'#cfdbe6'},ratingCam);
const yC=TX('2014',750,BASE+122,{'text-anchor':'middle','font-family':'Plus Jakarta Sans','font-weight':700,'font-size':38,fill:'#cfdbe6'},ratingCam);
const star=S('path',{d:'M0 -46 L13 -14 L46 -12 L20 9 L29 42 L0 23 L-29 42 L-20 9 L-46 -12 L-13 -14 Z',fill:MNT,stroke:INK,'stroke-width':4},ratingCam);
const neq=TX('≠',540,1080,{'text-anchor':'middle','font-family':'DejaVu Sans','font-weight':700,'font-size':200,fill:AMB},ratingCam);
const chips=[1,2,3].map((n,i)=>{const g=S('g',{},ratingCam);S('circle',{r:78,fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':7},g);
  TX(n,0,30,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':100,fill:INK},g);return g;});
function bar(el,x,r){el.setAttribute('y',Y(r));el.setAttribute('height',Math.max(0,BASE-Y(r)));}
function renderRating(t){
  const uF=eo(seg(t,B.r72+.2,B.r72+1.8)),uS=eo(seg(t,B.r72+1.6,B.r72+2.6)),uC=eo(seg(t,B.c2882+.1,B.c2882+1.7));
  const rF=lerp(2500,2785,uF),rS=lerp(2500,2660,uS),rC=lerp(2500,2882,uC);
  bar(barF,200,rF);bar(barS,440,rS);bar(barC,640,rC);
  nF.textContent=uF>0?Math.round(rF):'';nF.setAttribute('y',Y(rF)-24);
  nC.textContent=uC>0?Math.round(rC):'';nC.setAttribute('y',Y(rC)-24);
  nS.setAttribute('y',Y(rS)-16);show(nS,uS);show(barS,uS>0?1:0);
  const ug=eo(seg(t,B.r72+2.5,B.r72+3.2));show(gap,ug*(1-seg(t,B.c2882,B.c2882+.4)));
  gapL.setAttribute('d',`M520 ${Y(2660)} h20 V${Y(2785)} h-20`);gapT.setAttribute('y',(Y(2660)+Y(2785))/2+20);
  const us=bk(seg(t,B.rec,B.rec+.5));star.setAttribute('transform',`translate(750 ${Y(rC)-150}) scale(${us}) rotate(${R*40})`);show(star,us>0?1:0);
  /* beda zaman: grafik meredup, tanda tidak sama */
  const ub=seg(t,B.beda,B.beda+.5),ut=seg(t,B.tiga,B.tiga+.4);[barF,barS,barC,nF,nC,nS,star].forEach(e=>e.style.opacity=(1-.6*ub)*(1-.8*ut));
  const ne=bk(seg(t,B.beda+.3,B.beda+.8))*(1-seg(t,B.tiga,B.tiga+.3));show(neq,ne>0?1:0);neq.setAttribute('transform',`translate(540 1010) scale(${ne}) translate(-540 -1010)`);
  chips.forEach((c,i)=>{const u=bk(seg(t,B.tiga+.4+i*.25,B.tiga+.9+i*.25));show(c,u>0?1:0);c.setAttribute('transform',`translate(${300+i*240} 980) scale(${u})`);});
  cam(ratingCam,540,1080,lerp(1.05,.98,sm(seg(t,B.r72,B.r1))));}

/* ================= STREAK (ronde 1) ================= */
const streakCam=$('#streakCam');
const fGrid=S('g',{},streakCam),fTiles=[];
for(let i=0;i<20;i++){const c=i%5,r=Math.floor(i/5);const g=S('g',{},fGrid);
  S('rect',{x:-62,y:-62,width:124,height:124,rx:18,fill:'rgba(255,181,71,.16)',stroke:AMB,'stroke-width':5},g);
  S('path',{d:'M-30 2 L-8 26 L34 -24',fill:'none',stroke:AMB,'stroke-width':12,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  fTiles.push({g,x:540+(c-2)*150,y:820+r*150});}
const badges=['Taimanov','Larsen'].map((nm,i)=>{const g=S('g',{},streakCam);
  S('rect',{x:-190,y:-80,width:380,height:160,rx:24,fill:'rgba(6,16,28,.92)',stroke:AMB,'stroke-width':6},g);
  TX('6–0',0,22,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':104,fill:AMB},g);
  TX('vs '+nm,0,62,{'text-anchor':'middle','font-family':'Plus Jakarta Sans','font-weight':700,'font-size':30,fill:'#cfdbe6'},g);return g;});
const cGrid=S('g',{},streakCam),cDots=[];
for(let i=0;i<125;i++){const c=i%15,r=Math.floor(i/15);
  const d=S('path',{d:'M0 -22 L19 -14 V2 C19 14 9 21 0 25 C-9 21 -19 14 -19 2 V-14 Z',fill:MNT},cGrid);cDots.push({d,x:540+(c-7)*58,y:760+r*66});}
const yrs=S('g',{},streakCam);TX('2018',150,1390,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':60,fill:MNT},yrs);
TX('2020',930,1390,{'text-anchor':'end','font-family':'Big Shoulders Display','font-weight':800,'font-size':60,fill:MNT},yrs);
S('line',{x1:270,x2:810,y1:1370,y2:1370,stroke:MNT,'stroke-width':4,'stroke-dasharray':'10 12'},yrs);
function renderStreak(t){
  const toSplit=sm(seg(t,B.fwin,B.fwin+.8));
  /* Fischer: 20 kotak menang menyala satu per satu */
  const fOut=seg(t,B.cbeda,B.cbeda+.4)*(1-toSplit);
  fTiles.forEach((f,i)=>{const u=bk(seg(t,B.f20+.25+i*.13,B.f20+.6+i*.13));
    const x=lerp(f.x,170+(i%5)*62,toSplit),y=lerp(f.y,860+Math.floor(i/5)*62,toSplit),s=lerp(1,.42,toSplit);
    f.g.setAttribute('transform',`translate(${x} ${y}) scale(${u*s})`);show(f.g,u>0?1-fOut:0);});
  badges.forEach((b,i)=>{const u=bk(seg(t,B.sweep+.5+i*.35,B.sweep+1+i*.35));show(b,u>0?1-seg(t,B.cbeda,B.cbeda+.4):0);
    b.setAttribute('transform',`translate(${320+i*440} 1420) scale(${u})`);});
  /* Carlsen: 125 perisai tanpa kalah */
  const cIn=seg(t,B.c125-.2,B.c125+.2);
  cDots.forEach((c,i)=>{const u=eo(seg(t,B.c125+.1+i*.026,B.c125+.35+i*.026));
    const x=lerp(c.x,560+(i%15)*28,toSplit),y=lerp(c.y,800+Math.floor(i/15)*32,toSplit),s=lerp(1,.48,toSplit);
    c.d.setAttribute('transform',`translate(${x} ${y}) scale(${u*s})`);show(c.d,u>0?cIn:0);});
  show(yrs,seg(t,B.c125+2.2,B.c125+2.7)*(1-toSplit));
  cam(streakCam,540,1060,lerp(1.04,1,sm(seg(t,B.r1,B.r1+2)))+.02*Math.sin(R*.5));}

/* ================= STUDY (ronde 2) ================= */
const studyCam=$('#studyCam');
const book=S('g',{},studyCam);
S('path',{d:'M-260 0 C-170 -40 -60 -30 0 10 C60 -30 170 -40 260 0 L260 230 C170 190 60 200 0 240 C-60 200 -170 190 -260 230 Z',fill:'#e9eef2',stroke:'#9fb1c2','stroke-width':6},book);
S('line',{x1:0,y1:10,x2:0,y2:240,stroke:'#9fb1c2','stroke-width':5},book);
for(let i=0;i<6;i++){S('line',{x1:-220,x2:-40,y1:50+i*30,y2:44+i*30,stroke:'#7d8fa1','stroke-width':6,'stroke-linecap':'round'},book);}
const mini=S('g',{},book);for(let i=0;i<4;i++)for(let j=0;j<4;j++)S('rect',{x:40+j*44,y:40+i*40,width:44,height:40,fill:(i+j)%2?'#7d8fa1':'#e9eef2'},mini);
const solo=king(studyCam,0);
const team=[];for(let i=0;i<5;i++){const g=S('g',{},studyCam);S('path',{d:PAWN,fill:'#2a3d52',stroke:'#e5484d','stroke-width':6},g);team.push(g);}
const lapTop=S('g',{},studyCam);
function laptop(p){const g=S('g',{},p);S('rect',{x:-200,y:-260,width:400,height:250,rx:16,fill:'#0f2236',stroke:MNT,'stroke-width':7},g);
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)S('rect',{x:-170+j*40,y:-232+i*40,width:40,height:40,fill:(i+j)%2?'#1f4466':'#3b6a93'},g);
  S('rect',{x:60,y:-232,width:34,height:200,rx:6,fill:'#101820'},g);const ev=S('rect',{x:60,width:34,rx:6,fill:INK},g);
  S('path',{d:'M-240 0 h480 l-30 34 h-420 Z',fill:'#5d7186'},g);return{g,ev};}
const L0=laptop(lapTop);const many=[];for(let i=0;i<5;i++){const g=S('g',{},studyCam);many.push(laptop(g));}
const cK=king(studyCam,1);
function renderStudy(t){
  const fA=sm(seg(t,B.fbuku,B.fbuku+.6))*(1-sm(seg(t,B.ckomp-.2,B.ckomp+.3)));
  const sov=sm(seg(t,B.soviet,B.soviet+.8));
  show(book,fA*(1-sov*.65));book.setAttribute('transform',`translate(${lerp(540,300,sov)} ${lerp(930,1240,sov)}) scale(${lerp(1,.6,sov)}) rotate(${Math.sin(R)*2})`);
  show(solo.g,fA*sov);solo.g.setAttribute('transform',`translate(${lerp(120,250,sov)} 1180) scale(.55)`);
  team.forEach((g,i)=>{const u=bk(seg(t,B.soviet+.4+i*.15,B.soviet+.8+i*.15));show(g,u>0?fA:0);
    g.setAttribute('transform',`translate(${600+i*90} ${1180-(i%2)*60}) scale(${.6*u})`);});
  /* Carlsen: laptop dengan bar evaluasi; lalu lawan-lawannya juga punya */
  const cA=sm(seg(t,B.ckomp,B.ckomp+.6)),lw=sm(seg(t,B.lawan,B.lawan+.8));
  show(lapTop,cA);lapTop.setAttribute('transform',`translate(${lerp(540,300,lw)} ${lerp(1150,1180,lw)}) scale(${lerp(1.15,.6,lw)})`);
  const evh=100+60*Math.sin(R*1.3);[L0,...many].forEach(l=>{l.ev.setAttribute('y',-32-evh);l.ev.setAttribute('height',evh);});
  show(cK.g,cA*lw);cK.g.setAttribute('transform',`translate(150 1220) scale(.45)`);
  team.forEach((g,i)=>{if(t>=B.ckomp){show(g,cA*lw);g.setAttribute('transform',`translate(${600+i*90} ${1260-(i%2)*60}) scale(.5)`);}});
  many.forEach((l,i)=>{const u=bk(seg(t,B.lawan+.5+i*.15,B.lawan+.9+i*.15));show(l.g,u>0?cA:0);
    l.g.setAttribute('transform',`translate(${600+i*90} ${1100-(i%2)*60}) scale(${.32*u})`);});
  cam(studyCam,540,1100,1+.02*Math.sin(R*.6));}

/* ================= LEGACY (ronde 3) ================= */
const legacyCam=$('#legacyCam');
const troF=S('g',{},legacyCam);
function trophy(p,c){const g=S('g',{},p);S('path',{d:'M-90 -220 H90 V-150 C90 -80 50 -40 0 -30 C-50 -40 -90 -80 -90 -150 Z',fill:c},g);
  S('path',{d:'M-90 -200 C-150 -200 -150 -120 -80 -110 M90 -200 C150 -200 150 -120 80 -110',fill:'none',stroke:c,'stroke-width':14},g);
  S('rect',{x:-16,y:-32,width:32,height:60,fill:c},g);S('rect',{x:-70,y:28,width:140,height:34,rx:8,fill:c},g);return g;}
trophy(troF,AMB);TX('1972',0,-120,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':54,fill:DK},troF);
const fK=king(legacyCam,0);
/* jam catur */
const clock=S('g',{},legacyCam);
S('path',{d:'M-300 -40 L300 -40 L330 200 L-330 200 Z',fill:'#20354b',stroke:'#9fb1c2','stroke-width':6},clock);
const btnL=S('rect',{x:-200,y:-80,width:120,height:40,rx:10,fill:AMB},clock),btnR=S('rect',{x:80,y:-80,width:120,height:40,rx:10,fill:'#5d7186'},clock);
[-150,150].forEach(x=>S('rect',{x:x-120,y:20,width:240,height:130,rx:14,fill:'#081320',stroke:'#3b5670','stroke-width':4},clock));
const tL=TX('',-150,115,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':96,fill:INK},clock);
const tR=TX('',150,115,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':96,fill:INK},clock);
const plus=[0,1,2].map(()=>TX('+2',0,0,{'text-anchor':'middle','font-family':'Big Shoulders Display','font-weight':800,'font-size':80,fill:AMB},clock));
/* baris belakang diacak (Chess960) */
const rank=S('g',{},legacyCam);const GL=['♜','♞','♝','♛','♚','♝','♞','♜'];
for(let i=0;i<8;i++)S('rect',{x:-480+i*120,y:-60,width:120,height:120,fill:i%2?'#132a42':'#25496e'},rank);
const pcs=GL.map(g=>TX(g,0,40,{'text-anchor':'middle','font-family':'DejaVu Sans','font-size':104,fill:INK},rank));
const PERM=[[0,1,2,3,4,5,6,7],[2,6,0,4,3,7,1,5],[5,0,7,2,4,1,3,6],[1,4,6,0,3,5,7,2],[6,2,1,5,4,0,3,7],[3,7,5,1,4,6,0,2]];
const crowns=[0,1,2,3,4].map(i=>{const g=S('g',{},legacyCam);S('path',{d:'M-70 40 L-80 -40 L-40 0 L0 -60 L40 0 L80 -40 L70 40 Z',fill:MNT,stroke:INK,'stroke-width':4},g);return g;});
const cK2=king(legacyCam,1);
const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderLegacy(t){
  const pF=1-sm(seg(t,B.jam-.2,B.jam+.3));
  const tu=bk(seg(t,B.fjuara+.2,B.fjuara+.8));show(troF,pF*(tu>0?1:0));troF.setAttribute('transform',`translate(540 ${1080}) scale(${1.5*tu})`);
  /* "berhenti main": raja direbahkan */
  const hk=sm(seg(t,B.henti,B.henti+.9));show(fK.g,pF*seg(t,B.fjuara+.6,B.fjuara+1));
  fK.g.setAttribute('transform',`translate(${lerp(820,800,hk)} 1360) rotate(${-82*hk}) scale(.45)`);
  /* jam: tiap tekan tombol, waktu nambah */
  const jA=sm(seg(t,B.jam,B.jam+.5))*(1-sm(seg(t,B.acak-.2,B.acak+.3)));show(clock,jA);
  clock.setAttribute('transform',`translate(540 1100) scale(1.05)`);
  const pr=Math.max(0,t-B.jam-.8),k=Math.floor(pr/1.2),f=pr%1.2,side=k%2;
  tL.textContent=fmt(300-Math.min(pr,6)*3+Math.ceil(k/2)*2);tR.textContent=fmt(300-Math.max(0,pr-1.2)*2+Math.floor(k/2)*2);
  btnL.setAttribute('y',side?-70:-80);btnR.setAttribute('y',side?-80:-70);
  btnL.setAttribute('fill',side?'#5d7186':AMB);btnR.setAttribute('fill',side?AMB:'#5d7186');
  plus.forEach((p,i)=>{const on=k%3===i&&pr>0;const u=on?seg(f,0,1):0;show(p,on?(1-u)*jA:0);p.setAttribute('x',side?-150:150);p.setAttribute('y',-20-u*120);});
  /* acak */
  const aA=sm(seg(t,B.acak,B.acak+.5))*(1-sm(seg(t,B.cjuara-.2,B.cjuara+.3)));
  const aB=sm(seg(t,B.csek,B.csek+.5));show(rank,Math.max(aA,aB));rank.setAttribute('transform',`translate(540 ${aB>0?1300:1120}) scale(.95)`);
  const st=Math.max(0,t-B.acak-.8),n=Math.min(PERM.length-1,Math.floor(st/0.75)),fr=eo(seg(st%0.75,0,.45));
  const a=PERM[Math.max(0,n-1)],b=PERM[n];
  pcs.forEach((p,i)=>{const x=-420+lerp(a.indexOf(i),b.indexOf(i),n?fr:1)*120;p.setAttribute('x',x);p.setAttribute('y',40-(n?Math.sin(fr*Math.PI)*40:0));});
  /* Carlsen: 5 mahkota, lalu dilepas */
  const cA=sm(seg(t,B.cjuara,B.cjuara+.4))*(1-sm(seg(t,B.csek-.2,B.csek+.3)));
  crowns.forEach((c,i)=>{const u=bk(seg(t,B.cjuara+.3+i*.18,B.cjuara+.7+i*.18));const lift=i===4?eo(seg(t,B.lepas+.3,B.lepas+1.3)):0;
    show(c,u>0?cA*(1-lift):0);c.setAttribute('transform',`translate(${200+i*170} ${1080-lift*260}) scale(${u*.85}) rotate(${lift*30})`);});
  /* raja Carlsen melangkah ke baris catur acak */
  const w=eo(seg(t,B.csek+.4,B.csek+1.6));show(cK2.g,aB);cK2.g.setAttribute('transform',`translate(${lerp(1200,540,w)} ${1220-Math.abs(Math.sin(w*Math.PI*3))*30}) scale(.42)`);
  cam(legacyCam,540,1100,1+.02*Math.sin(R*.55));}

Object.assign(RENDER,{duel:renderDuel,rating:renderRating,streak:renderStreak,study:renderStudy,legacy:renderLegacy});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6,filter:'blur(12px)'},{opacity:1,y:520,scale:1.6,filter:'blur(0px)',duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,filter:'blur(10px)',duration:.3,ease:'power2.in'},out);}
say('#tNama',.12,B.pilih-.25,.1);say('#tBeda',B.dua,B.pilih-.25);slam('#tPilih',B.pilih,B.r72-.3);
say('#tRating',B.r72,B.beda-.3);slam('#tZaman',B.beda,B.r1-.3);pop('#tRonde3',B.tiga,B.r1-.3);
ronde(1,B.r1,B.f20,B.r2-.3);ronde(2,B.r2,B.fbuku,B.r3-.3);ronde(3,B.r3,B.fjuara,B.q-.3);
say('#tF20',B.f20,B.cbeda-.3);count('#nF20',B.f20+.25,2.6,20);say('#tF20b',B.f20+.5,B.belum-.25);say('#tBelum',B.belum,B.cbeda-.3);
say('#tC125',B.cbeda,B.fwin-.3);count('#nC125',B.c125+.1,3.3,125);say('#tC125b',B.c125+.5,B.fwin-.3);
say('#tJago',B.fwin,B.r2-.3);tl.fromTo('#tMustahil',{opacity:0,y:30},{opacity:1,y:0,duration:.45,ease:'power3.out'},B.cmus);
say('#tBuku',B.fbuku,B.soviet-.25);say('#tSoviet',B.soviet,B.ckomp-.3);say('#tKomp',B.ckomp,B.r3-.3);say('#tKomp2',B.ckomp+.6,B.lawan-.25);say('#tLawan',B.lawan,B.r3-.3);
say('#tJuara72',B.fjuara,B.jam-.25);say('#tJam',B.jam,B.acak-.25);say('#tAcak',B.acak,B.cjuara-.25);say('#tAcak2',B.acak+.6,B.cjuara-.25);
say('#tJuara5',B.cjuara,B.q-.3);say('#tLepas',B.lepas,B.csek-.25);say('#tSekarang',B.csek,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

/* ending: dua raja lewat di rel */
endcard({at:ENDCARD_AT,makeHero(layer){const a=king(layer,0),b=king(layer,1);
  return{update(p){const x=lerp(-200,1300,p);a.g.setAttribute('transform',`translate(${x} 1396) scale(.22)`);b.g.setAttribute('transform',`translate(${x-130} 1396) scale(.22)`);}};}});
