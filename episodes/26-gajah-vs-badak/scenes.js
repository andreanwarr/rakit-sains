/* ===== 26 Gajah vs Badak — adegan. Mint = gajah, amber = badak ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
/* hewan: (0,0) = tanah tengah, menghadap kanan */
function rhino(p){const g=S('g',{},p);const C='#9a9fa5',D='#7b8086';
  const L=[[-95,D],[75,D],[-70,C],[100,C]].map(([x,c])=>S('rect',{x:x-20,y:-95,width:40,height:95,rx:10,fill:c},g));
  S('ellipse',{cx:0,cy:-140,rx:160,ry:78,fill:C},g);S('path',{d:'M-40 -205 Q0 -150 -20 -80',stroke:D,'stroke-width':5,fill:'none'},g);
  S('path',{d:'M120 -190 Q210 -175 240 -120 L230 -95 Q170 -90 125 -100 Z',fill:C},g);
  S('path',{d:'M222 -130 L262 -205 L240 -122 Z',fill:'#e9e2cf'},g);S('path',{d:'M195 -150 L210 -188 L215 -150 Z',fill:'#e9e2cf'},g);
  S('path',{d:'M140 -185 L130 -215 L158 -192 Z',fill:D},g);S('circle',{cx:180,cy:-150,r:5,fill:'#1a1a1a'},g);
  S('path',{d:'M-158 -150 q-20 10 -18 40',stroke:D,'stroke-width':6,fill:'none'},g);return{g,L};}
function elephant(p){const g=S('g',{},p);const C='#848c94',D='#6a727a';
  const L=[[-120,D],[90,D],[-85,C],[125,C]].map(([x,c])=>S('rect',{x:x-28,y:-150,width:56,height:150,rx:14,fill:c},g));
  S('ellipse',{cx:0,cy:-240,rx:200,ry:120,fill:C},g);
  S('circle',{cx:190,cy:-280,r:95,fill:C},g);S('path',{d:'M110 -360 Q60 -280 100 -170 Q150 -190 170 -240 Q180 -330 110 -360 Z',fill:D},g);
  S('path',{d:'M255 -260 Q300 -160 260 -60 Q250 -40 270 -30',stroke:C,'stroke-width':44,fill:'none','stroke-linecap':'round'},g);
  S('path',{d:'M235 -225 Q300 -180 320 -150',stroke:'#f2ead6','stroke-width':16,fill:'none','stroke-linecap':'round'},g);
  S('circle',{cx:225,cy:-300,r:7,fill:'#1a1a1a'},g);S('path',{d:'M-198 -240 q-25 30 -20 80',stroke:D,'stroke-width':8,fill:'none'},g);return{g,L};}
function place(a,x,y,s,flip=false,rot=0){a.g.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${flip?-s:s} ${s})`);}
function walk(a,ph){a.L.forEach((l,i)=>l.setAttribute('transform',`rotate(${Math.sin(ph+(i%2?Math.PI:0))*10} ${l.getAttribute('x')*1+20} 0)`));}

const sv=$('#svCam');const GY=1300;
S('rect',{x:-300,y:GY-8,width:1700,height:900,fill:'#6b5a33'},sv);S('rect',{x:-300,y:GY-8,width:1700,height:16,fill:'#8c7a48'},sv);
const acacia=S('g',{transform:'translate(900 1290)'},sv);S('rect',{x:-10,y:-190,width:20,height:190,fill:'#4a3a24'},acacia);S('ellipse',{cy:-200,rx:150,ry:36,fill:'#3f6b3f'},acacia);
for(let i=0;i<18;i++)S('path',{d:'M0 0 l5 -18 l5 18',transform:`translate(${rnd(i)*1080} ${GY+40+rnd(i+9)*300})`,stroke:'#8fae5c','stroke-width':4,fill:'none'},sv);
/* duel / senjata */
const E=elephant(sv),Rh=rhino(sv);const vs=TXT(sv,'VS',540,1020,150,INK);
/* jungkat-jungkit */
const saw=S('g',{transform:`translate(540 ${GY})`},sv);S('path',{d:'M-50 0 L0 -120 L50 0 Z',fill:'#5d7286'},saw);
const plank=S('g',{transform:'translate(0 -120)'},saw);S('rect',{x:-460,y:-14,width:920,height:28,rx:10,fill:'#c9a86a'},plank);
const sRh=rhino(plank),sE=elephant(plank);
const wR=S('g',{},plank);S('rect',{x:-110,y:-40,width:220,height:70,rx:16,fill:AMB},wR);TXT(wR,'2,3 ton',0,14,50,'#0c192a');
const wE=S('g',{},plank);S('rect',{x:-120,y:-40,width:240,height:70,rx:16,fill:MNT},wE);TXT(wE,'> 2× lipat',0,14,48,'#0c192a');
/* callout senjata */
function callout(p,x1,y1,x2,y2,txt,col){const g=S('g',{},p);S('path',{d:`M${x1} ${y1} L${x2} ${y2}`,stroke:col,'stroke-width':5},g);S('circle',{cx:x1,cy:y1,r:10,fill:col},g);
  const w=txt.length*23+56;S('rect',{x:x2-w/2,y:y2-40,width:w,height:72,rx:16,fill:'rgba(6,16,28,.9)',stroke:col,'stroke-width':4},g);LBL(g,txt,x2,y2+12,40,col);return g;}
const cR=[callout(sv,450,1090,330,790,'cula',AMB),callout(sv,150,1150,230,930,'kulit beberapa cm',AMB)];
const cE=[callout(sv,600,1150,720,790,'gading',MNT),callout(sv,630,1240,930,880,'belalai',MNT),callout(sv,900,1070,820,1010,'bobot buat ngedorong',MNT)];
/* catatan nyata */
const herd=S('g',{},sv);const young=[0,1,2,3].map(()=>elephant(herd)),rhs=[0,1,2].map(()=>rhino(herd)),bulls=[0,1,2,3,4,5].map(()=>elephant(herd));
const pin=S('g',{},sv);S('path',{d:'M0 0 C-40 -50 -40 -100 0 -100 C40 -100 40 -50 0 0 Z',fill:RED},pin);S('circle',{cy:-65,r:16,fill:INK},pin);
const hud=S('g',{},$('#v_sav'));const tally=S('g',{transform:'translate(540 1680)'},hud);S('rect',{x:-420,y:-80,width:840,height:160,rx:24,fill:'rgba(6,16,28,.88)'},tally);
const XS=[];for(let i=0;i<12;i++){const g=S('g',{transform:`translate(${-385+i*70} -10)`},tally);S('path',{d:'M-22 -22 L22 22 M22 -22 L-22 22',stroke:RED,'stroke-width':9,'stroke-linecap':'round'},g);XS.push(g);}
LBL(tally,'puluhan badak putih mati (1992–1997)',0,60,32,INK);
const p1=S('g',{},hud);S('rect',{x:-200,y:-50,width:400,height:100,rx:22,fill:MNT},p1);TXT(p1,'+1 GAJAH',0,22,62,'#0c192a');

function renderSav(t){
  const duel=t<B.r1||t>=B.q, R1=t>=B.r1&&t<B.r2, R2=t>=B.r2&&t<B.r3, R3=t>=B.r3&&t<B.q;
  /* duel & ronde 2 */
  const showBig=duel||R2;show(E.g,showBig?1:0);show(Rh.g,showBig?1:0);show(vs,duel?seg(t,.8,1.2):0);
  if(duel){const u=t<B.r1?eo(seg(t,0,1.4)):eo(seg(t,B.q,B.q+1));place(E,lerp(1400,880,u),GY,.95,true);place(Rh,lerp(-300,180,u),GY,1.1);walk(E,R*4*(u<1));walk(Rh,R*5*(u<1));}
  else if(R2){place(E,880,GY,.95,true);place(Rh,180,GY,1.1);walk(E,0);walk(Rh,0);}
  cR.forEach((c,i)=>show(c,R2?seg(t,B.cula+.3+i*.9,B.cula+.7+i*.9):0));cE.forEach((c,i)=>show(c,R2?seg(t,B.gading+.3+i*.7,B.gading+.7+i*.7):0));
  /* ronde 1 */
  show(saw,R1?seg(t,B.r1+.4,B.r1+.8):0);
  const rOn=seg(t,B.b23,B.b23+.6),eOn=seg(t,B.g2x,B.g2x+.6);
  const ang=t<B.g2x?lerp(0,-12,eo(rOn)):lerp(-12,16,eo(seg(t,B.g2x+.3,B.g2x+1.2)));plank.setAttribute('transform',`translate(0 -120) rotate(${ang})`);
  place(sRh,-330,-14-lerp(400,0,eo(rOn)),.7);show(sRh.g,rOn>0?1:0);place(sE,320,-14-lerp(500,0,eo(eOn)),.68,true);show(sE.g,eOn>0?1:0);
  wR.setAttribute('transform',`translate(-330 -230) rotate(${-ang})`);show(wR,seg(t,B.b23+.6,B.b23+1));wE.setAttribute('transform',`translate(320 -330) rotate(${-ang})`);show(wE,seg(t,B.g2x+.8,B.g2x+1.2));
  const pb=bk(seg(t,B.p1+.2,B.p1+.7))*(1-seg(t,B.r2-.2,B.r2));show(p1,pb>0?1:0);p1.setAttribute('transform',`translate(540 1650) scale(${pb})`);
  /* ronde 3 */
  show(herd,R3?1:0);const calm=t>=B.senior;
  young.forEach((y,i)=>{const chase=t>=B.puluhan&&!calm;const x=calm?lerp(560,520,0)+i*90-40:(chase?mod(i*230+R*160,1500)-200:300+i*120);place(y,x,GY+10+(i%2)*30,.45,false);walk(y,chase?R*8+i:0);show(y.g,t>=B.pil+.4?1:0);});
  rhs.forEach((r,i)=>{const chase=t>=B.puluhan&&!calm;const x=chase?mod(i*500+R*160+180,1500)-200:780+i*100;place(r,x,GY+20+(i%2)*25,.45);walk(r,chase?R*9:0);show(r.g,t>=B.pil+.4&&!(t>=B.enam)?1:seg(t,B.enam,B.enam+.6)>0?1-seg(t,B.enam,B.enam+.6):0);});
  bulls.forEach((b,i)=>{const u=eo(seg(t,B.enam+.3+i*.15,B.enam+2+i*.15));place(b,lerp(1500,620+(i%3)*150,u),GY-30+Math.floor(i/3)*60,.62,true);walk(b,u<1?R*5:0);show(b.g,t>=B.enam?1:0);});
  show(pin,R3?seg(t,B.pil,B.pil+.4)*(1-seg(t,B.puluhan,B.puluhan+.4)):0);pin.setAttribute('transform',`translate(540 ${1000-Math.abs(Math.sin(R*3))*20})`);
  show(tally,R3?seg(t,B.puluhan+.2,B.puluhan+.6)*(1-seg(t,B.enam-.3,B.enam)):0);
  XS.forEach((x,i)=>show(x,t>B.puluhan+.5+i*.15?1:0));}

Object.assign(RENDER,{sav:renderSav});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.siapa-.25,.1);say('#tSub',B.lawan+.5,B.siapa-.25);
say('#tSiapa',B.siapa,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.b23,B.r2-.3);ronde(2,B.r2,B.cula,B.r3-.3);ronde(3,B.r3,B.pil,B.q-.3);
say('#tB23',B.b23,B.g2x-.25);say('#tG2x',B.g2x,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tCula',B.cula,B.gading-.25);say('#tGading',B.gading,B.r3-.3);
say('#tPil',B.pil,B.puluhan-.25);say('#tPuluhan',B.puluhan,B.enam-.25);say('#tEnam',B.enam,B.senior-.25);say('#tSenior',B.senior,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tBelain',B.belain,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=elephant(layer),b=rhino(layer);
  return{update(p){const x=lerp(-300,1500,p);walk(a,p*60);walk(b,p*70);place(a,x,1400,.3);place(b,x-200,1400,.3);}};}});
