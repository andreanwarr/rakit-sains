/* ===== 32 Gorila vs Grizzly — gorila kiri (abu), grizzly kanan (cokelat/amber) ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',GOR='#3d434b',GOR2='#8d959e',BR='#7a5232',BR2='#a8774c';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
/* gorila menghadap kanan, titik (0,0)=tanah tengah */
function gorilla(p){const g=S('g',{},p);const o={g};
  o.armB=S('path',{d:'M30 -230 Q120 -200 130 -40 L100 0 L70 0 L80 -60 Q70 -170 20 -190 Z',fill:'#2c3137'},g);
  S('path',{d:'M-120 0 Q-140 -60 -110 -150 Q-90 -250 0 -260 Q80 -255 90 -180 Q95 -100 60 -40 L50 0 Z',fill:GOR},g);
  S('path',{d:'M-90 -150 Q-60 -230 10 -235 Q-40 -200 -60 -130 Z',fill:GOR2,opacity:.7},g);
  S('rect',{x:-100,y:-50,width:60,height:50,rx:20,fill:'#2c3137'},g);S('rect',{x:20,y:-50,width:55,height:50,rx:20,fill:'#2c3137'},g);
  const h=S('g',{transform:'translate(70 -250)'},g);o.head=h;S('path',{d:'M-50 10 Q-55 -60 0 -75 Q50 -60 55 0 Q55 40 15 45 H-25 Q-50 40 -50 10 Z',fill:'#2c3137'},h);
  S('path',{d:'M-10 -10 Q30 -25 55 0 Q60 30 20 40 Q-5 38 -10 15 Z',fill:'#545b63'},h);S('circle',{cx:22,cy:-16,r:6,fill:'#120f0c'},h);S('rect',{x:-12,y:-30,width:60,height:8,rx:4,fill:'#1b1f24'},h);
  o.mouth=S('path',{d:'M15 26 Q35 30 50 22',stroke:'#120f0c','stroke-width':5,fill:'none'},h);
  o.armF=S('g',{transform:'translate(40 -200)'},g);S('path',{d:'M-20 0 Q60 10 70 120 L80 190 L40 200 L30 130 Q20 60 -30 40 Z',fill:'#353a41'},o.armF);S('ellipse',{cx:62,cy:198,rx:32,ry:16,fill:'#2c3137'},o.armF);return o;}
/* grizzly menghadap kiri */
function bear(p){const g=S('g',{},p);const o={g};
  S('path',{d:'M-170 -120 Q-180 -210 -100 -235 Q-20 -275 60 -240 Q160 -230 180 -150 Q190 -80 150 -40 L150 0 H105 L100 -50 Q20 -40 -60 -50 L-70 0 H-115 L-120 -60 Q-160 -80 -170 -120 Z',fill:BR},g);
  S('path',{d:'M-90 -225 Q-20 -270 50 -245 Q0 -230 -70 -200 Z',fill:BR2,opacity:.8},g);
  const h=S('g',{transform:'translate(-180 -150)'},g);o.head=h;S('path',{d:'M60 -50 Q20 -80 -20 -50 Q-60 -40 -75 -5 Q-80 20 -55 28 Q-10 40 40 30 Q70 10 60 -50 Z',fill:BR},h);
  S('circle',{cx:40,cy:-62,r:18,fill:BR},h);S('ellipse',{cx:-70,cy:4,rx:12,ry:10,fill:'#1a120c'},h);S('circle',{cx:-25,cy:-30,r:6,fill:'#120f0c'},h);
  o.jaw=S('path',{d:'M-70 20 Q-30 36 20 30',stroke:'#1a120c','stroke-width':5,fill:'none'},h);
  o.paw=S('g',{transform:'translate(-110 0)'},g);S('ellipse',{cx:0,cy:-8,rx:36,ry:16,fill:'#5e3e25'},o.paw);o.claws=[];for(let i=0;i<4;i++)o.claws.push(S('path',{d:`M${-34+i*12} -4 q-14 6 -22 22`,stroke:'#efe6d6','stroke-width':6,fill:'none','stroke-linecap':'round'},o.paw));return o;}
/* ---------- arena ---------- */
const ar=$('#arCam');S('rect',{x:0,y:1300,width:1080,height:40,fill:'#2b3b2c'},ar);S('rect',{x:0,y:1340,width:1080,height:200,fill:'#1f2b20'},ar);
const G=gorilla(ar),Bz=bear(ar);
const vsT=TXT(ar,'VS',540,1000,150,AMB);
const rings=S('g',{},ar);const RG=[];for(let i=0;i<3;i++)RG.push(S('circle',{r:40,fill:'none',stroke:MNT,'stroke-width':8},rings));
const ruler=S('g',{},ar);S('rect',{x:-10,y:-10,width:220,height:56,rx:8,fill:'#e8d8a8'},ruler);for(let i=0;i<=10;i++)S('rect',{x:i*20,y:-10,width:4,height:i%5?18:32,fill:'#3a2a12'},ruler);LBL(ruler,'10 cm',100,36,26,'#3a2a12');
function renderArena(t){const fin=t>=B.q;const r3=t>=B.r3&&!fin;
  const zin=t<B.adu?eo(seg(t,0,B.lawan+.6)):1;
  let gx=r3?260:lerp(-300,250,zin),bx=r3?820:lerp(1400,830,seg(t,B.lawan-.2,B.lawan+.8));if(fin){gx=270;bx=820;}
  const gs=r3||fin?.9:1.05,bs=r3||fin?1.25:1.4;
  G.g.setAttribute('transform',`translate(${gx} 1300) scale(${gs})`);Bz.g.setAttribute('transform',`translate(${bx} 1300) scale(${bs})`);
  /* napas */
  G.head.setAttribute('transform',`translate(70 ${-250+Math.sin(R*3)*3})`);Bz.head.setAttribute('transform',`translate(-180 ${-150+Math.sin(R*3+1)*3})`);
  show(vsT,(t<B.adu?seg(t,B.siapa,B.siapa+.3):0)+(fin?1:0));vsT.setAttribute('transform',`translate(540 1000) scale(${1+.1*Math.sin(R*8)}) translate(-540 -1000)`);
  /* r3: cakar & gertak */
  const cl=r3?seg(t,B.cakar,B.cakar+.4)*(1-seg(t,B.pamer-.2,B.pamer)):0;
  Bz.paw.setAttribute('transform',`translate(-110 ${-cl*120}) scale(${1+cl*.8})`);Bz.claws.forEach(c=>c.setAttribute('stroke',cl>.5?AMB:'#efe6d6'));
  show(ruler,cl);ruler.setAttribute("transform",`translate(${bx-400} ${1300-160})`);
  const beat=r3&&t>=B.pamer?1:0;const bb=beat?Math.abs(Math.sin(R*9)):0;
  G.armF.setAttribute('transform',`translate(40 -200) rotate(${beat?-60-bb*40:0} 0 0)`);G.armB.setAttribute('transform',beat?`rotate(${-10-bb*10} 30 -230)`:'');
  RG.forEach((r,i)=>{const ph=mod(R*1.5+i/3,1);r.setAttribute('r',60+ph*260);r.setAttribute('cx',gx+40);r.setAttribute('cy',1300-180);show(r,beat?(1-ph)*.45:0);});
  ar.setAttribute('transform',`translate(${beat?Math.sin(R*40)*3:0} 0)`);}
/* ---------- scale (ronde 1) ---------- */
const sc=$('#scCam');const piv=S('path',{d:'M540 1300 L480 1400 H600 Z',fill:'#5d7286'},sc);const beam=S('g',{},sc);
S('rect',{x:-430,y:-14,width:860,height:28,rx:14,fill:'#9fb1c2'},beam);
const gS=S('g',{transform:'translate(-300 -14)'},beam),bS=S('g',{transform:'translate(300 -14)'},beam);
const G2=gorilla(gS),B2=bear(gS===gS?bS:bS);G2.g.setAttribute('transform','scale(.75)');B2.g.setAttribute('transform','scale(.65)');
const kgG=TXT(sc,'0',0,0,90,'#cfd6dd'),kgB=TXT(sc,'0',0,0,90,AMB);const kgl1=LBL(sc,'kg',0,0,34,GREY),kgl2=LBL(sc,'kg',0,0,34,GREY);
function renderScale(t){const a=t<B.griz1?0:lerp(0,9,eo(seg(t,B.griz1,B.griz1+1)));beam.setAttribute('transform',`translate(540 1290) rotate(${a+Math.sin(R*2)*.4})`);
  const ug=seg(t,B.gor1,B.gor1+1.2),ub=seg(t,B.griz1,B.griz1+1.2);
  kgG.textContent=ug<1?Math.round(140*ug):'140–220';kgB.textContent=ub<1?Math.round(300*ub):'300+';show(kgG,ug>0?1:0);show(kgB,ub>0?1:0);show(kgl1,ug>0?1:0);show(kgl2,ub>0?1:0);
  const rad=a*Math.PI/180;const p1=[540-300*Math.cos(rad),1290-300*Math.sin(rad)],p2=[540+300*Math.cos(rad),1290+300*Math.sin(rad)];
  kgG.setAttribute('x',p1[0]);kgG.setAttribute('y',p1[1]-310);kgl1.setAttribute('x',p1[0]);kgl1.setAttribute('y',p1[1]-270);
  kgB.setAttribute('x',p2[0]);kgB.setAttribute('y',p2[1]-230);kgl2.setAttribute('x',p2[0]);kgl2.setAttribute('y',p2[1]-190);
  sc.setAttribute('transform',`translate(540 1100) scale(${lerp(1.1,1,eo(seg(t,B.r1,B.r1+1)))}) translate(-540 -1100)`);}
/* ---------- bite (ronde 2): dua dial PSI ---------- */
const bi=$('#biCam');const DIALS=[{x:290,col:'#cfd6dd',nm:'gorila',to:1300,at:()=>B.gig},{x:790,col:AMB,nm:'grizzly',to:1100,at:()=>B.gigz,rng:[1000,1200]}];
const A0=-210,A1=30,ang=v=>A0+(A1-A0)*v/1500;
DIALS.forEach(d=>{const g=S('g',{transform:`translate(${d.x} 1020)`},bi);d.g=g;S('circle',{r:210,fill:'#0f2234',stroke:'#2b4a66','stroke-width':8},g);
  for(let v=0;v<=1500;v+=250){const a=ang(v)*Math.PI/180;S('line',{x1:Math.cos(a)*170,y1:Math.sin(a)*170,x2:Math.cos(a)*195,y2:Math.sin(a)*195,stroke:GREY,'stroke-width':5},g);LBL(g,String(v),Math.cos(a)*140,Math.sin(a)*140+10,24,GREY);}
  if(d.rng){const a1=ang(d.rng[0])*Math.PI/180,a2=ang(d.rng[1])*Math.PI/180;S('path',{d:`M${Math.cos(a1)*185} ${Math.sin(a1)*185} A185 185 0 0 1 ${Math.cos(a2)*185} ${Math.sin(a2)*185}`,stroke:AMB,'stroke-width':14,fill:'none',opacity:.5},g);}
  d.nd=S('path',{d:'M-10 0 L0 -175 L10 0 Z',fill:d.col},g);S('circle',{r:22,fill:d.col},g);d.v=TXT(g,'0',0,110,70,INK);LBL(g,'PSI',0,150,28,GREY);LBL(g,d.nm.toUpperCase(),0,-240,40,d.col);});
const stalk=S('g',{},bi);S('rect',{x:-200,y:-14,width:400,height:44,rx:16,fill:'#6aa04a'},stalk);for(let i=-150;i<200;i+=90)S('rect',{x:i,y:-16,width:6,height:32,fill:'#3d6b2a'},stalk);
const crumbs=[];for(let i=0;i<8;i++)crumbs.push(S('rect',{width:18,height:12,rx:3,fill:'#6aa04a'},bi));
function renderBite(t){DIALS.forEach(d=>{const u=eo(seg(t,d.at()+.3,d.at()+1.5));let v=d.to*u;if(d.rng&&u>=1)v=1000+200*(.5+.5*Math.sin(R*2));
  d.nd.setAttribute('transform',`rotate(${ang(v)+90})`);d.v.textContent=d.rng?(u>=1?'1.000–1.200':Math.round(v)):(u>=1?'±1.300':Math.round(v));});
  const h=seg(t,B.herb,B.herb+.4);show(stalk,h*(1-seg(t,B.pgo,B.pgo+.3)));const chew=t>=B.herb+.6?Math.floor((t-B.herb-.6)*2.5):0;
  stalk.setAttribute('transform',`translate(${540-chew*30} 1340) scale(${Math.max(.2,1-chew*.12)} 1)`);crumbs.forEach((c,i)=>{const ph=mod(R*1.4+i/8,1);c.setAttribute('x',440+rnd(i)*60);c.setAttribute('y',1340+ph*80);show(c,chew>0&&t<B.pgo?1-ph:0);});
  const win=t>=B.pgo?1:0;DIALS[0].g.setAttribute('transform',`translate(290 1020) scale(${1+win*.06*bk(seg(t,B.pgo,B.pgo+.5))})`);}
Object.assign(RENDER,{arena:renderArena,scale:renderScale,bite:renderBite});
/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.siapa-.25,.1);slam('#tSiapa',B.siapa,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.gor1,B.r2-.3);ronde(2,B.r2,B.gig,B.r3-.3);ronde(3,B.r3,B.cakar,B.q-.3);
say('#tBerat',B.gor1,B.pg-.25);slam('#tPg',B.pg,B.r2-.3);say('#tGig',B.gig,B.herb-.25);say('#tHerb',B.herb,B.pgo-.25);slam('#tPgo',B.pgo,B.r3-.3);
say('#tCakar',B.cakar,B.pamer-.25);say('#tPamer',B.pamer,B.q-.3);slam('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const b=bear(layer);return{update(p){b.g.setAttribute('transform',`translate(${lerp(1300,-200,p)} 1395) scale(.45)`);}};}});
