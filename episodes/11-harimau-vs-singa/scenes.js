/* ===== 11 Harimau Sumatra vs Singa — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d',LIO='#e6c27a';
const TIG='#e8862f',TIGd='#1b1410',LNB='#d9a35a',MANE='#8a4f1d';
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);

/* kucing besar tampak samping, hadap kanan, tanah y=0, panjang ±600 */
function bigcat(p,lion,mane=true){const g=S('g',{},p),col=lion?LNB:TIG,dk=lion?'#b98642':'#c96a1c';
  const tail=S('path',{d:'M128 -165 C60 -175 30 -130 18 -80',fill:'none',stroke:col,'stroke-width':16,'stroke-linecap':'round'},g);
  if(lion)S('circle',{cx:18,cy:-78,r:14,fill:MANE},g);
  const legs=[[165,1],[210,0],[400,1],[445,0]].map(([x,back])=>{const l=S('g',{},g);S('rect',{x:x-17,y:-130,width:34,height:126,rx:14,fill:back?dk:col},l);S('ellipse',{cx:x+6,cy:-6,rx:24,ry:10,fill:back?dk:col},l);return{l,x};});
  S('path',{d:'M120 -150 C120 -205 205 -218 300 -214 C400 -210 455 -205 474 -172 C486 -140 474 -108 440 -100 L172 -100 C130 -100 120 -122 120 -150 Z',fill:col},g);
  if(!lion){[200,240,280,320,360,400,440].forEach((x,i)=>S('path',{d:`M${x} -212 q${-10} 30 ${4} 60`,stroke:TIGd,'stroke-width':10,fill:'none','stroke-linecap':'round'},g));
    S('path',{d:'M55 -165 q4 14 -6 22 M35 -140 q8 10 -2 20',stroke:TIGd,'stroke-width':8,fill:'none'},g);}
  if(lion&&mane)S('circle',{cx:505,cy:-198,r:86,fill:MANE},g);
  S('path',{d:'M480 -248 l8 -26 l18 22 z M540 -250 l12 -24 l10 26 z',fill:lion&&mane?MANE:col},g);
  S('circle',{cx:518,cy:-200,r:56,fill:col},g);
  S('ellipse',{cx:566,cy:-182,rx:30,ry:22,fill:lion?'#f1d9a8':'#f7e9d6'},g);
  S('circle',{cx:530,cy:-214,r:7,fill:'#111'},g);S('path',{d:'M588 -190 l8 6 l-8 6 z',fill:'#5a3418'},g);
  if(!lion)[[492,-238,508,-222],[498,-176,514,-186]].forEach(([a,b,c,d])=>S('path',{d:`M${a} ${b} L${c} ${d}`,stroke:TIGd,'stroke-width':6},g));
  return{g,step(ph){legs.forEach((L,i)=>L.l.setAttribute('transform',`rotate(${Math.sin(ph+(i%2)*Math.PI)*10} ${L.x} -120)`));tail.setAttribute('transform',`rotate(${Math.sin(ph*.5)*6} 128 -165)`);}};}
function place(a,x,y,s,flip=false){a.g.setAttribute('transform',`translate(${x} ${y}) scale(${flip?-s:s} ${s})`);}
function tree(p,x,y,s,col='#1f4d3c'){const g=S('g',{transform:`translate(${x} ${y}) scale(${s})`},p);S('rect',{x:-12,y:-120,width:24,height:120,fill:'#4a3324'},g);S('circle',{cy:-160,r:80,fill:col},g);S('circle',{cx:-55,cy:-120,r:55,fill:col},g);S('circle',{cx:55,cy:-120,r:55,fill:col},g);return g;}
function acacia(p,x,y,s){const g=S('g',{transform:`translate(${x} ${y}) scale(${s})`},p);S('path',{d:'M-8 0 L-4 -120 L-40 -170 M-4 -120 L30 -175',stroke:'#4a3324','stroke-width':14,fill:'none'},g);S('ellipse',{cy:-190,rx:130,ry:30,fill:'#5d7a33'},g);return g;}

/* ================= DUEL ================= */
const duelCam=$('#duelCam');
const DG=1320;
S('rect',{x:-400,y:DG,width:940,height:800,fill:'#1c3a24'},duelCam);S('rect',{x:540,y:DG,width:940,height:800,fill:'#8a7a3c'},duelCam);
[[-60,DG],[90,DG],[230,DG]].forEach(([x,y],i)=>tree(duelCam,x,y,.9+(i%2)*.2));acacia(duelCam,930,DG,1);
const dT=bigcat(duelCam,false),dL=bigcat(duelCam,true);
const lT=TXT(duelCam,'HARIMAU',280,DG+110,72,AMB),lL=TXT(duelCam,'SINGA',800,DG+110,72,LIO);
const vs=TXT(duelCam,'VS',540,DG-150,120,MNT);
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){
  const end=t>=B.q,T0=end?B.q:0;
  const iT=eo(seg(t,T0,T0+.7)),iL=eo(seg(t,T0+.15,T0+.85));
  dT.step(R*4);dL.step(R*4+1);
  place(dT,lerp(-700,-10,iT),DG,.78);place(dL,lerp(1800,1090,iL),DG,.82,true);
  const sw=end?Math.sin((t-B.q)*4):0;
  dT.g.style.filter=end&&sw>.3?'drop-shadow(0 0 18px rgba(255,181,71,.8))':'';dL.g.style.filter=end&&sw<-.3?'drop-shadow(0 0 18px rgba(255,181,71,.8))':'';
  show(vs,seg(t,T0+.5,T0+.9)*(end?1-seg(t,B.hs+1,B.hs+1.3):1));show(lT,seg(t,T0+.6,T0+1));show(lL,seg(t,T0+.7,T0+1.1));
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 ${DG-330}) scale(${b})`);
  cam(duelCam,540,1180,end?1:lerp(1.1,1,sm(seg(t,0,5))));}

/* ================= RONDE 1: timbangan ================= */
const scCam=$('#scCam');
const PV=[540,1080],ARM=360;
S('path',{d:`M${PV[0]} ${PV[1]} L${PV[0]-90} 1480 L${PV[0]+90} 1480 Z`,fill:'#3d5a74'},scCam);S('rect',{x:300,y:1480,width:480,height:24,rx:8,fill:'#3d5a74'},scCam);
const beam=S('g',{},scCam);S('rect',{x:-ARM-20,y:-12,width:2*ARM+40,height:24,rx:12,fill:GREY},beam);S('circle',{r:22,fill:INK},beam);
function pan(){const g=S('g',{},scCam);S('path',{d:'M0 0 L-130 200 M0 0 L130 200',stroke:GREY,'stroke-width':5},g);S('path',{d:'M-170 200 h340 l-30 34 h-280 z',fill:'#5d6b78'},g);return g;}
const panT=pan(),panL=pan();
const sT=bigcat(panT,false),sL=bigcat(panL,true);
const wT=TXT(scCam,'',0,0,64,AMB),wL=TXT(scCam,'',0,0,64,LIO);
const x2=TXT(scCam,'×2',0,0,110,LIO);
function renderScale(t){
  const inT=eo(seg(t,B.kecil,B.kecil+.8)),inL=eo(seg(t,B.kg2,B.kg2+.8));
  const ang=lerp(-7,0,inT)*(t<B.kg2?1:0)+(t>=B.kg2?lerp(-7,11,eo(seg(t,B.kg2+.3,B.kg2+1.6))):0)+Math.sin(R*2)*.6;
  beam.setAttribute('transform',`translate(${PV[0]} ${PV[1]}) rotate(${ang})`);
  const a=ang*Math.PI/180,lx=PV[0]-Math.cos(a)*ARM,ly=PV[1]-Math.sin(a)*ARM,rx=PV[0]+Math.cos(a)*ARM,ry=PV[1]+Math.sin(a)*ARM;
  panT.setAttribute('transform',`translate(${lx} ${ly})`);panL.setAttribute('transform',`translate(${rx} ${ry})`);
  place(sT,-150,200-(1-inT)*500,.5);show(sT.g,inT);place(sL,170,200-(1-inL)*500,.62,true);show(sL.g,inL);
  wT.textContent='100–140 kg';wT.setAttribute('x',lx);wT.setAttribute('y',ly+300);show(wT,seg(t,B.kg1,B.kg1+.5));
  wL.textContent='186–225 kg';wL.setAttribute('x',rx);wL.setAttribute('y',ry+300);show(wL,seg(t,B.kg2+.6,B.kg2+1.1));
  const xb=bk(seg(t,B.dua,B.dua+.5));x2.setAttribute('transform',`translate(${rx-20} ${ry-150}) scale(${xb})`);show(x2,xb>0?1:0);
  cam(scCam,540,1180,1);}

/* ================= RONDE 2: cara berburu ================= */
const huCam=$('#huCam');
/* atas: harimau di semak */
S('rect',{x:-200,y:1060,width:1480,height:16,fill:'#2f5a35'},huCam);
const bushes=S('g',{},huCam);[[120,1070],[330,1075],[760,1072],[980,1068]].forEach(([x,y])=>{S('ellipse',{cx:x,cy:y-40,rx:120,ry:60,fill:'#2f6b3a'},bushes);S('ellipse',{cx:x+50,cy:y-70,rx:70,ry:45,fill:'#3c8048'},bushes);});
const prey=S('g',{},huCam);S('ellipse',{cx:0,cy:-70,rx:70,ry:40,fill:'#a27b4f'},prey);S('circle',{cx:70,cy:-100,r:24,fill:'#a27b4f'},prey);[-40,-10,30,50].forEach(x=>S('rect',{x,y:-40,width:10,height:40,fill:'#7d5d3a'},prey));
const hT=bigcat(huCam,false);
const front=S('g',{},huCam);[[250,1075],[540,1078]].forEach(([x,y])=>S('ellipse',{cx:x,cy:y-30,rx:130,ry:46,fill:'#3c8048'},front));
/* bawah: kawanan singa */
S('rect',{x:-200,y:1470,width:1480,height:500,fill:'#6f6230'},huCam);
const pride=[];for(let i=0;i<15;i++){const c=bigcat(huCam,true,i<4);const r=Math.floor(i/5),k=i%5;pride.push({c,x:130+k*180+(r%2)*60,y:1250+r*95,male:i<4});}
const ring=S('g',{},huCam);
function renderHunt(t){
  const ng=t>=B.ngendap,pc=seg(t,B.ngendap+1.2,B.ngendap+1.9);
  const tx=t<B.ngendap?lerp(-500,120,eo(seg(t,B.sendiri,B.sendiri+1.6))):lerp(120,560,eo(pc));
  const crouch=ng&&pc<=0?.86:1,jump=Math.sin(Math.PI*clamp(pc))*-120;
  hT.step(t<B.ngendap?R*5:0);
  hT.g.setAttribute('transform',`translate(${tx} ${1070+jump}) scale(.5 ${.5*crouch})`);
  prey.setAttribute('transform',`translate(${pc>=1?860+((t-B.ngendap-1.9)*200):860} 1070)`);show(prey,seg(t,B.sendiri,B.sendiri+.6)*(1-seg(t,B.kelompok-.3,B.kelompok)));
  pride.forEach((p,i)=>{const b=eo(seg(t,B.kelompok+i*.07,B.kelompok+i*.07+.5));p.c.step(R*3+i);place(p.c,p.x-90+(1-b)*-600,p.y+(p.male?0:0),.26);show(p.c.g,b);
    p.c.g.style.filter=t>B.kawanan+1.5&&p.male?`drop-shadow(0 0 ${10+6*Math.sin(R*6)}px rgba(255,181,71,.9))`:'';});
  cam(huCam,540,1180,1);}

/* ================= RONDE 3: medan + fakta 600 ================= */
const laCam=$('#laCam');
const forest=S('g',{},laCam);
S('path',{d:'M-100 1180 L260 760 L420 920 L560 700 L900 1180 Z',fill:'#2a3f4f'},forest);const peak=S('g',{},forest);
S('rect',{x:-200,y:1100,width:1480,height:120,fill:'#1c3a24'},forest);
for(let i=0;i<11;i++)tree(forest,-40+i*110,1180,.55+(i%3)*.12,i%2?'#1f4d3c':'#25603f');
const sav=S('g',{},laCam);S('rect',{x:-200,y:1180,width:1480,height:800,fill:'#a08a42'},sav);for(let i=0;i<40;i++){const x=(i*97)%1100,y=1220+((i*53)%260);S('path',{d:`M${x} ${y} l6 -24 l6 24 l6 -18 l6 18`,stroke:'#7d6b2c','stroke-width':4,fill:'none'},sav);}acacia(sav,880,1450,1.1);
const lT3=bigcat(laCam,false),lL3=bigcat(laCam,true);
const dots=S('g',{},laCam);const DOTS=[];for(let i=0;i<600;i++){const c=i%30,r=Math.floor(i/30);DOTS.push(S('circle',{cx:115+c*29,cy:840+r*29,r:10,fill:AMB},dots));}
const thought=S('g',{},laCam);S('ellipse',{cx:540,cy:1080,rx:470,ry:300,fill:'rgba(11,22,34,.85)',stroke:MNT,'stroke-width':6},thought);[[220,1440,34],[150,1520,22]].forEach(([x,y,r])=>S('circle',{cx:x,cy:y,r,fill:'rgba(11,22,34,.85)',stroke:MNT,'stroke-width':5},thought));
const thT=bigcat(thought,false),thL=bigcat(thought,true);
function renderLand(t){
  lT3.step(R*4);lL3.step(R*4);
  const ff=t<B.fakta?1:1-seg(t,B.fakta,B.fakta+.8);
  show(forest,ff);show(sav,ff);
  place(lT3,lerp(-200,120,(Math.sin(R*.5)+1)/2),1150,.5);show(lT3.g,ff*seg(t,B.r3,B.r3+.6));
  place(lL3,lerp(1100,960,eo(seg(t,B.padang,B.padang+1))),1600,.55,true);show(lL3.g,ff*seg(t,B.padang,B.padang+.4));
  forest.style.filter=t>B.hutan&&t<B.padang?'drop-shadow(0 0 14px rgba(120,211,196,.5))':'';
  show(peak,seg(t,B.hutan+1.6,B.hutan+2.1));
  const en=t>=B.enam&&t<B.kepala+.4;const nd=Math.round(600*eo(seg(t,B.enam+.2,B.enam+2.6)));
  DOTS.forEach((d,i)=>d.setAttribute('opacity',en&&i<nd?1:0));show(dots,1-seg(t,B.kepala,B.kepala+.4));
  const th=eo(seg(t,B.kepala,B.kepala+.6));show(thought,th);
  thT.step(R*5);thL.step(R*5+1);place(thT,200,1200,.36);place(thL,880,1200,.38,true);
  cam(laCam,540,1150,1);}

Object.assign(RENDER,{duel:renderDuel,scale:renderScale,hunt:renderHunt,land:renderLand});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.ketemu-.25,.1);say('#tRaja',B.raja,B.ketemu-.25);
say('#tSiapa',B.ketemu,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);
slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.kecil,B.r2-.3);ronde(2,B.r2,B.sendiri,B.r3-.3);ronde(3,B.r3,B.hutan,B.q-.3);
say('#tKecil',B.kecil,B.kg1-.25);say('#tKg1',B.kg1,B.dua-.25);tl.set('#lKg2',{opacity:0},0);tl.fromTo('#lKg2',{opacity:0},{opacity:1,duration:.4},B.kg2);
slam('#tDua',B.dua,B.r2-.3);
say('#tSendiri',B.sendiri,B.kelompok-.25);say('#tNgendap',B.ngendap,B.kelompok-.25);
say('#tKelompok',B.kelompok,B.r3-.3);say('#tKawanan',B.kawanan,B.r3-.3);
say('#tHutan',B.hutan,B.padang-.25);say('#tGunung',B.hutan+1.6,B.padang-.25);say('#tPadang',B.padang,B.fakta-.25);
pop('#tFakta',B.fakta,B.enam-.25);say('#tEnam',B.enam,B.kepala-.25);count('#nEnam',B.enam+.2,2.4,600);say('#tLiar',B.enam+.6,B.kepala-.25);
say('#tKepala',B.kepala,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=bigcat(layer,false),b=bigcat(layer,true);
  return{update(p){const x=lerp(-300,1350,p);a.step(p*60);b.step(p*60+1);place(a,x-220,1396,.3);place(b,x,1396,.3);}};}});
