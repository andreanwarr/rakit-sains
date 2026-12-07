/* ===== MRT bor: rig bersama (dipakai part 1 & 2; scenes.js = rig.js + adegan.js, lihat gabung.sh) ===== */
lg('gShield',[[0,'#e4ecf2'],[.45,'#a9b9c7'],[1,'#617488']]);
lg('gHead',[[0,'#8fa3b5'],[1,'#4c5f72']]);
lg('gRingC',[[0,'#c9d3dc'],[1,'#8a99a8']]);
lg('gWater',[[0,'#3b8fc0'],[1,'#17496d']]);
lg('gGrout',[[0,'#a8ebdf'],[1,'#5fb3a5']]);
lg('gAsph',[[0,'#46535f'],[1,'#252e38']]);
const SOIL=['#4a3b31','#3f322a','#352a23','#2c231d'];
/* tanah berlapis: kotak dengan garis lapisan & kerikil */
function makeSoil(p,x,y,w,h,seed=0){const g=S('g',{},p);const n=SOIL.length,lh=h/n;
  SOIL.forEach((c,i)=>S('rect',{x,y:y+i*lh,width:w,height:lh+1,fill:c},g));
  for(let i=1;i<n;i++){let d=`M${x} ${y+i*lh}`;for(let k=0;k<=24;k++)d+=` L${x+w*k/24} ${y+i*lh+Math.sin(k*1.7+i*3+seed)*10}`;S('path',{d,fill:'none',stroke:'#5c4a3d','stroke-width':3,'stroke-opacity':.55},g);}
  for(let i=0;i<Math.round(w*h/9000);i++){S('ellipse',{cx:x+rnd(i+seed*31)*w,cy:y+rnd(i*3+seed+7)*h,rx:4+rnd(i+11)*9,ry:3+rnd(i+13)*6,fill:'#6b5747','fill-opacity':.55},g);}
  return g;}
/* mobil tampak samping, titik (0,0) = tengah bawah roda */
const CARC=['#e5484d','#f3f7f9','#ffb547','#78d3c4','#9fb1c2','#5b8fd6'];
function makeCar(p,c,k=1){const g=S('g',{},p);const b=S('g',{transform:`scale(${k})`},g);
  S('path',{d:'M-66 -16 L-66 -40 Q-64 -46 -56 -46 L-36 -46 L-22 -66 L28 -66 L44 -46 L60 -44 Q66 -42 66 -34 L66 -16 Z',fill:c},b);
  S('path',{d:'M-30 -46 L-18 -61 L4 -61 L4 -46 Z M10 -46 L10 -61 L25 -61 L37 -46 Z',fill:'#0f2337',opacity:.85},b);
  [-38,38].forEach(x=>{S('circle',{cx:x,cy:-14,r:15,fill:'#121b25'},b);S('circle',{cx:x,cy:-14,r:6,fill:'#9fb1c2'},b);});
  const tl_=S('rect',{x:-68,y:-42,width:7,height:9,rx:2,fill:'#ff5a4f',opacity:0},b);return {g,tl:tl_};}
/* ekskavator kecil, (0,0) = tanah di bawah roda; arm(a1,a2) dalam derajat */
function makeDigger(p){const g=S('g',{},p);S('rect',{x:-110,y:-34,width:220,height:34,rx:17,fill:'#25313d'},g);
  for(let x=-90;x<=90;x+=36)S('circle',{cx:x,cy:-17,r:11,fill:'#4c5d6e'},g);
  S('rect',{x:-90,y:-104,width:170,height:70,rx:8,fill:'#ffb547'},g);S('rect',{x:-80,y:-150,width:76,height:50,rx:6,fill:'#ffb547'},g);S('rect',{x:-70,y:-142,width:56,height:34,rx:4,fill:'#0f2337'},g);
  const a=S('g',{},g),b=S('g',{},a),c=S('g',{},b);
  S('rect',{x:0,y:-12,width:190,height:24,rx:10,fill:'#e09a2c'},a);S('rect',{x:0,y:-10,width:150,height:20,rx:9,fill:'#e09a2c'},b);
  S('path',{d:'M0 -14 L54 -14 L46 30 L10 34 Z',fill:'#9aa9b6'},c);
  return {g,arm(a1,a2,a3){a.setAttribute('transform',`translate(40 -90) rotate(${a1})`);b.setAttribute('transform',`translate(186 0) rotate(${a2})`);c.setAttribute('transform',`translate(146 0) rotate(${a3})`);}};}
/* mesin bor (TBM) tampak samping. (0,0) = tengah muka kepala bor, badan ke kiri. R = jari-jari */
function makeTBM(p,{R=120,L=640,gantry=true,teeth=9}={}){const g=S('g',{},p);
  if(gantry){for(let i=0;i<4;i++){const x=-L-60-i*230;S('rect',{x:x-200,y:-R*.62,width:200,height:R*1.25,rx:10,fill:'#2b3e52',stroke:'#4f667d','stroke-width':4},g);
    S('rect',{x:x-180,y:-R*.45,width:70,height:R*.4,rx:5,fill:'#ffb547',opacity:.8},g);S('rect',{x:x-95,y:-R*.45,width:70,height:R*.4,rx:5,fill:'#78d3c4',opacity:.6},g);
    [x-170,x-40].forEach(cx=>S('circle',{cx,cy:R*.66,r:R*.1,fill:'#4f667d'},g));}}
  const body=S('rect',{x:-L,y:-R,width:L-R*.3,height:2*R,rx:12,fill:'url(#gShield)'},g);
  S('rect',{x:-L,y:-R,width:R*.45,height:2*R,rx:8,fill:'#8295a8'},g);
  S('rect',{x:-L*.62,y:-R*.18,width:L*.28,height:R*.36,rx:R*.18,fill:'#71859a'},g);
  const chamber=S('rect',{x:-R*1.25,y:-R*.92,width:R*.95,height:R*1.84,fill:'#0b1622'},g);
  const fillC=S('rect',{x:-R*1.25,y:R*.92,width:R*.95,height:0,fill:'#7a5f48'},g);
  S('rect',{x:-R*1.38,y:-R*.95,width:R*.14,height:R*1.9,fill:'#5b6e81'},g);
  const screw=S('path',{d:`M${-R*1.3} ${R*.7} L${-R*3.4} ${-R*.25}`,stroke:'#3d5063','stroke-width':R*.22,'stroke-linecap':'round'},g);
  const head=S('rect',{x:-R*.32,y:-R*1.06,width:R*.32,height:R*2.12,rx:8,fill:'url(#gHead)'},g);
  const tg=S('g',{},g);const tt=[];for(let i=0;i<teeth;i++)tt.push(S('path',{d:`M0 ${-R*.07} L${R*.16} 0 L0 ${R*.07} Z`,fill:'#e4ecf2'},tg));
  const jacks=S('g',{},g);const jr=[-R*.6,R*.6].map(y=>{S('rect',{x:-L+R*.45,y:y-R*.09,width:R*.6,height:R*.18,rx:4,fill:'#ffb547'},jacks);return S('rect',{x:-L+R*.45,y:y-R*.05,width:0,height:R*.1,fill:'#f3f7f9'},jacks);});
  return {g,R,L,head,chamber,fillC,screw,jacks,
    rot(a){tt.forEach((e,i)=>{const yy=mod(i/teeth*2.12*R+a*R*.9,2.12*R)-1.06*R;e.setAttribute('transform',`translate(0 ${yy}) scale(1 ${Math.cos(yy/R*1.4)*.5+.6})`);});},
    fill(u){const h=R*1.84*u;fillC.setAttribute('y',R*.92-h);fillC.setAttribute('height',h);},
    jack(e){jr.forEach(r=>{r.setAttribute('x',-L+R*.45-e);r.setAttribute('width',e+R*.1);});}};}
/* lapisan terowongan tampak samping (memanjang): pita atas & bawah dengan sambungan tiap cincin */
function makeLining(p,x0,x1,R,w=60,th=22){const g=S('g',{},p);S('rect',{x:x0,y:-R+th,width:x1-x0,height:2*R-2*th,fill:'#0c1824'},g);
  [-R,R-th].forEach(y=>{S('rect',{x:x0,y,width:x1-x0,height:th,fill:'url(#gRingC)'},g);for(let x=x1;x>x0;x-=w)S('rect',{x:x-3,y,width:3,height:th,fill:'#5d6c7b'},g);});
  for(let x=x1;x>x0+40;x-=260){S('circle',{cx:x-130,cy:-R+th+16,r:6,fill:'#ffe9b0'},g);}
  S('rect',{x:x0,y:R-th-14,width:x1-x0,height:5,fill:'#6d8399'},g);return g;}
/* jalan raya dengan aspal yang bisa melengkung turun: dip(x) -> pergeseran y */
function makeRoad(p,x0,x1,y,th=40){const g=S('g',{},p);const fillP=S('path',{fill:'url(#gAsph)'},g);const top=S('path',{fill:'none',stroke:'#7d8ea0','stroke-width':4},g);
  const lane=S('path',{fill:'none',stroke:'#f3f7f9','stroke-width':5,'stroke-dasharray':'40 34','stroke-opacity':.75},g);
  return {g,y,set(dip=()=>0){let a='',b='',c='';const n=60;for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,d=dip(x);a+=(k?' L':'M')+x+' '+(y+d);c+=(k?' L':'M')+x+' '+(y+th*.45+d);}
    for(let k=n;k>=0;k--){const x=x0+(x1-x0)*k/n;b+=' L'+x+' '+(y+th+dip(x)*.7);}
    fillP.setAttribute('d',a+b+' Z');top.setAttribute('d',a);lane.setAttribute('d',c);}};}
/* gedung siluet sederhana */
function makeSkyline(p,x0,x1,yb,seed=0,col='#13293f'){const g=S('g',{},p);let x=x0,i=0;while(x<x1){const w=70+rnd(i+seed)*110,h=90+rnd(i*7+seed)*230;S('rect',{x,y:yb-h,width:w-10,height:h,fill:col},g);
  for(let wy=yb-h+20;wy<yb-20;wy+=34)for(let wx=x+12;wx<x+w-26;wx+=26)if(rnd(wx*3+wy)>.55)S('rect',{x:wx,y:wy,width:12,height:16,fill:'#2a4a66',opacity:.8},g);x+=w;i++;}return g;}
/* panah tekanan */
function arrow(p,col,w=14){const g=S('g',{},p);const l=S('rect',{x:0,y:-w/2,width:0,height:w,rx:w/2,fill:col},g);const h=S('path',{d:`M0 ${-w*1.6} L${w*2.4} 0 L0 ${w*1.6} Z`,fill:col},g);
  return {g,set(x,y,len,ang,o=1){g.setAttribute('transform',`translate(${x} ${y}) rotate(${ang})`);l.setAttribute('width',Math.max(0,len));h.setAttribute('transform',`translate(${Math.max(0,len)} 0)`);g.setAttribute('opacity',o);}};}
const cam=(el,cx,cy,z,rot=0,ox=540,oy=960)=>el.setAttribute('transform',`translate(${ox} ${oy}) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`);
const shake=(t,a,b,amp)=>{const u=seg(t,a,b);if(u<=0||u>=1)return [0,0];const k=amp*(1-u);return [Math.sin(t*93)*k,Math.cos(t*71)*k];};
/* hero ending: mesin bor kecil lewat di rel */
function tbmHero(layer){const h=S('g',{},layer);const m=makeTBM(h,{R:56,L:300,gantry:false,teeth:7});
  return {update(p){h.setAttribute('transform',`translate(${lerp(-200,1500,p)} 1342)`);m.rot(R*3);h.setAttribute('opacity',p>0&&p<1?1:0);}};}
/* ===== Episode 04 — MRT bor part 1: adegan & ketukan ===== */
const OX=540,OY=1060;
/* ---------- A: penampang Jalan Sudirman ---------- */
const sectCam=$('#sectCam');const sect={};
{const g=sectCam;makeSkyline(g,-900,2000,760,1);makeSoil(g,-900,800,3000,1700,1);
  sect.road=makeRoad(g,-900,2100,760);sect.cars=[];for(let i=0;i<10;i++)sect.cars.push({c:makeCar(g,CARC[i%6],.85),x0:i*300+rnd(i)*80,v:140+rnd(i+4)*70,dir:i%2?1:-1});
  makeLining(g,-2200,300,120);sect.tbm=makeTBM(g);
  sect.crack=S('path',{d:'',fill:'none',stroke:'#e5484d','stroke-width':6,'stroke-linecap':'round'},g);
  sect.dimG=S('g',{opacity:0},g);}
function renderSect(t){const fx=820+12*t,dep=34*sm(seg(t,12.35,13.5));const dip=x=>dep*Math.exp(-((x-fx+40)**2)/(2*170*170));
  sect.road.set(dip);sect.cars.forEach(o=>{const x=mod(o.x0+o.dir*o.v*R,3000)-900;o.c.g.setAttribute('transform',`translate(${x} ${760+dip(x)}) scale(${o.dir} 1)`);});
  sect.tbm.g.setAttribute('transform',`translate(${fx} 1180)`);sect.tbm.rot(R*1.6);
  sect.crack.setAttribute('d',`M${fx-110} ${762+dep} l40 -14 l30 22 l40 -18 l36 16`);sect.crack.setAttribute('opacity',sm(seg(t,12.6,13.3)));
  const [sx,sy]=shake(t,12.45,13.6,6);const k=kf([[0,700,1180,1.8],[.4,700,1180,1.8],[4.3,560,1060,.82],[5.2,560,1060,.82],[9.3,700,1140,1.02],[10.2,700,1140,1.02],[13.9,900,960,1.18]],t);
  cam(sectCam,k[0]+sx,k[1]+sy,k[2]*(1+Math.sin(R*.8)*.004),0,OX,OY);}
/* ---------- B: Masalah 1, jalan dibongkar ---------- */
const digCam=$('#digCam');const dig={};
{const g=digCam;makeSkyline(g,-500,1700,860,4);makeSoil(g,-500,900,2200,1300,4);dig.road=makeRoad(g,-500,1700,860);dig.road.set();
  dig.trench=S('path',{fill:'#0b141d',stroke:'#6b5747','stroke-width':8},g);dig.pile=S('path',{fill:'#5d4a3c'},g);
  dig.cones=[300,790].map(x=>{const c=S('g',{},g);S('path',{d:'M-20 0 L-6 -52 L6 -52 L20 0 Z',fill:'#ffb547'},c);S('rect',{x:-12,y:-34,width:24,height:9,fill:'#f3f7f9'},c);c.setAttribute('transform',`translate(${x} 860)`);return c;});
  dig.dg=makeDigger(g);dig.dg.g.setAttribute('transform','translate(120 860)');
  dig.cars=[];for(let i=0;i<6;i++)dig.cars.push(makeCar(g,CARC[(i+2)%6],.9));
  dig.bits=[];for(let i=0;i<14;i++)dig.bits.push(S('rect',{width:16+rnd(i)*20,height:10+rnd(i+2)*10,rx:3,fill:i%3?'#3a4756':'#5d4a3c'},g));}
function renderDig(t){const d=480*sm(seg(t,15.9,17.6))+30*sm(seg(t,14.2,15.2));
  dig.trench.setAttribute('d',`M330 856 L760 856 L${700} ${860+d} L${390} ${860+d} Z`);dig.trench.setAttribute('opacity',d>2?1:0);
  const ph=60*sm(seg(t,15.5,18.5));dig.pile.setAttribute('d',`M-60 862 Q 30 ${862-ph*2} 140 862 Z`);
  const sw=Math.sin(t*3.1);dig.dg.arm(lerp(-28,10,(sw+1)/2)*sm(seg(t,14.3,15.3))-10,30+18*Math.sin(t*3.1+1),70+20*Math.sin(t*3.1+2));
  dig.cars.forEach((c,i)=>{const x=870+i*175+520*(1-eo(seg(t,13.95,15.8)))+Math.max(0,i-2)*0;c.g.setAttribute('transform',`translate(${x} 860) scale(-1 1)`);c.tl.setAttribute('opacity',t>15.5?.6+.4*Math.sin(R*6+i):0);});
  dig.bits.forEach((b,i)=>{const u=seg(t,17.3+rnd(i)*.4,18.6+rnd(i)*.4);const x=lerp(i%2?360:730,(i%2?360:730)+(rnd(i+5)-.5)*300,u),y=850-Math.sin(u*Math.PI)*(160+rnd(i+8)*160)+u*40;
    b.setAttribute('transform',`translate(${x} ${y}) rotate(${u*400*(rnd(i)-.5)})`);b.setAttribute('opacity',u>0&&u<1?1:0);});
  const [sx,sy]=shake(t,17.3,18.2,7);const k=kf([[13.95,540,1040,1.0],[19.4,560,1020,1.14]],t);cam(digCam,k[0]+sx,k[1]+sy,k[2],0,OX,OY);}
/* ---------- C: Solusi 1, peta Senayan - Setiabudi - Bundaran HI ---------- */
const mapCam=$('#mapCam');const mp={};
{const g=mapCam;for(let i=0;i<70;i++){const x=-200+(i%10)*150+rnd(i)*30,y=360+Math.floor(i/10)*190+rnd(i+3)*30;S('rect',{x,y,width:110,height:150,rx:10,fill:'#122a41',opacity:.8},g);}
  const RD='M250 1600 L330 1400 L440 1220 L560 1040 L630 840 L690 640 L705 590';
  S('path',{d:RD,fill:'none',stroke:'#2e4258','stroke-width':74,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  S('path',{d:RD,fill:'none',stroke:'#4c627a','stroke-width':4,'stroke-dasharray':'26 22'},g);
  mp.road=S('path',{d:RD,fill:'none'},g);mp.RL=mp.road.getTotalLength();
  const lab=TX('Jl. Sudirman',0,0,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':34,fill:'#9fb1c2'},g);lab.setAttribute('transform','translate(470 1235) rotate(-58)');
  mp.tS=S('path',{d:'M330 1400 L440 1220 L560 1040',fill:'none',stroke:'#78d3c4','stroke-width':30,'stroke-linecap':'round',filter:'url(#glowF)'},g);
  mp.tN=S('path',{d:'M690 640 L630 840 L560 1040',fill:'none',stroke:'#78d3c4','stroke-width':30,'stroke-linecap':'round',filter:'url(#glowF)'},g);
  mp.LS=mp.tS.getTotalLength();mp.LN=mp.tN.getTotalLength();[mp.tS,mp.tN].forEach((e,i)=>{e.setAttribute('stroke-dasharray',i?mp.LN:mp.LS);});
  [mp.tS,mp.tN].forEach(e=>{const c=e.cloneNode();c.setAttribute('stroke','#0c192a');c.setAttribute('stroke-width',8);c.removeAttribute('filter');g.appendChild(c);e._in=c;});
  mp.cars=[];for(let i=0;i<14;i++)mp.cars.push(S('rect',{x:-11,y:-7,width:22,height:14,rx:4,fill:CARC[i%6]},g));
  mp.st=[[330,1400,'Senayan',-40,0,'end'],[560,1040,'Setiabudi',44,14,'start'],[690,640,'Bundaran HI',-40,0,'end']].map(([x,y,n,dx,dy,a])=>{const s=S('g',{},g);S('circle',{r:26,fill:'#0c192a',stroke:'#f3f7f9','stroke-width':8},s);
    TX(n,dx,dy+14,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':72,fill:'#f3f7f9','text-anchor':a},s);s.setAttribute('transform',`translate(${x} ${y})`);return {s,x,y};});
  mp.ring=S('circle',{cx:560,cy:1040,r:30,fill:'none',stroke:'#78d3c4','stroke-width':8},g);
  mp.m=[0,1,2,3].map(i=>{const m=S('g',{},g);S('rect',{x:-30,y:-15,width:60,height:30,rx:12,fill:'#f3f7f9'},m);S('circle',{cx:30,cy:0,r:16,fill:'#78d3c4'},m);return m;});
  mp.lab=[['Antareja 1 & 2',370,1470,'start'],['Mustikabumi 1 & 2',730,700,'start']].map(([n,x,y,a])=>TX(n,x,y,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':36,fill:'#78d3c4','text-anchor':a,opacity:0},g));}
function renderMap(t){const p=sm(seg(t,23.6,26.8));
  mp.tS.setAttribute('stroke-dashoffset',mp.LS*(1-p));mp.tN.setAttribute('stroke-dashoffset',mp.LN*(1-p));
  [mp.tS,mp.tN].forEach((e,i)=>{e._in.setAttribute('stroke-dasharray',`${(i?mp.LN:mp.LS)*p} 9999`);});
  mp.m.forEach((m,i)=>{const e=i<2?mp.tS:mp.tN,L=i<2?mp.LS:mp.LN;const q=Math.min(L,L*p+(i%2?-10:10)*0);const a=e.getPointAtLength(Math.max(0,q-1)),b=e.getPointAtLength(Math.min(L,q+1));
    const ang=Math.atan2(b.y-a.y,b.x-a.x),off=i%2?13:-13;const x=e.getPointAtLength(q).x-Math.sin(ang)*off,y=e.getPointAtLength(q).y+Math.cos(ang)*off;
    m.setAttribute('transform',`translate(${x} ${y}) rotate(${ang*57.3}) scale(${bk(seg(t,22.83+i*.12,23.3+i*.12))*.9})`);m.setAttribute('opacity',p>=.999&&t>27.6?1-seg(t,27.6,28.2):1);});
  mp.lab.forEach((l,i)=>l.setAttribute('opacity',sm(seg(t,23.97+i*.9,24.5+i*.9))*(1-seg(t,27.4,28))));
  mp.st.forEach((s,i)=>{const at=[23.97,25.55,24.87][i];s.s.setAttribute('transform',`translate(${s.x} ${s.y}) scale(${Math.max(.0001,bk(seg(t,at,at+.4)))})`);});
  const u=seg(t,26.6,27.6);mp.ring.setAttribute('r',30+u*260);mp.ring.setAttribute('opacity',u>0&&u<1?1-u:0);
  const hi=sm(seg(t,27.2,27.8));mp.cars.forEach((c,i)=>{const L=mod(i/14*mp.RL+(i%2?1:-1)*R*90,mp.RL),pt=mp.road.getPointAtLength(L),p2=mp.road.getPointAtLength(Math.min(mp.RL,L+2));
    c.setAttribute('transform',`translate(${pt.x+(i%2?14:-14)} ${pt.y}) rotate(${Math.atan2(p2.y-pt.y,p2.x-pt.x)*57.3}) scale(${1+hi*.5})`);});
  const k=kf([[19.46,470,1120,1.02],[22.7,520,1050,.9],[26.6,530,1045,.9],[29.8,545,1030,.96]],t);cam(mapCam,k[0],k[1],k[2],0,OX,1010);}
/* ---------- D & E: muka galian (Masalah 2) & ruang tekanan (Solusi 2) ---------- */
function makeFace(g,seed){const o={};makeSkyline(g,-500,1700,640,seed);o.soil=makeSoil(g,-500,680,2200,1500,seed);o.road=makeRoad(g,-500,1700,640);
  o.tbm=makeTBM(g,{R:170,L:1100,gantry:false,teeth:11});o.tbm.g.setAttribute('transform','translate(560 1120)');
  o.voidP=S('path',{fill:'#1a120d'},g);o.pile=S('path',{fill:'#6b5747'},g);
  o.bits=[];for(let i=0;i<16;i++)o.bits.push(S('circle',{r:6+rnd(i+seed)*10,fill:'#6b5747'},g));
  o.car=makeCar(g,'#f3f7f9',1);return o;}
const faceCam=$('#faceCam'),fa=makeFace(faceCam,2);
function renderFace(t){const vw=130*sm(seg(t,32.1,33.4)),up=300*sm(seg(t,33.3,35.6));const top=950;
  fa.tbm.rot(t<35.6?R*1.8:35.6*1.8);
  fa.voidP.setAttribute('d',vw<1?'':`M560 1292 L560 ${top} L${575} ${top-up*.7} Q${560+vw*.5} ${top-up-30} ${560+vw*1.35} ${top-up*.55} L${560+vw*1.15} ${top-up*.2} L${560+vw+30} 1120 L${560+vw} 1292 Z`);
  fa.pile.setAttribute('d',`M560 1292 Q ${560+vw*.5} ${1292-80*seg(t,33.3,35.6)} ${560+vw+10} 1292 Z`);
  fa.bits.forEach((b,i)=>{const ph=mod(R*1.3+rnd(i),1),on=t>33.4&&t<36.5;b.setAttribute('cx',565+rnd(i+3)*(vw-10));b.setAttribute('cy',lerp(top-up*.6,1280,ph*ph));b.setAttribute('opacity',on?1:0);});
  const dep=48*sm(seg(t,34.6,35.9));const dip=x=>dep*Math.exp(-((x-650)**2)/(2*150*150));fa.road.set(dip);
  const cx=lerp(1250,760,eo(seg(t,29.8,33.5)));const sl=(dip(cx+20)-dip(cx-20))/40;fa.car.g.setAttribute('transform',`translate(${cx} ${640+dip(cx)}) rotate(${Math.atan(sl)*57.3}) scale(-1 1)`);
  const [sx,sy]=shake(t,33.9,35.4,9);const k=kf([[29.79,560,1000,.98],[33,640,990,1.08],[36.7,660,960,1.12]],t);cam(faceCam,k[0]+sx,k[1]+sy,k[2],0,OX,OY);}
const epbCam=$('#epbCam'),ep=makeFace(epbCam,5);ep.voidP.remove();ep.pile.remove();ep.bits.forEach(b=>b.remove());ep.road.set();
ep.inA=[1030,1120,1210].map(y=>({a:arrow(epbCam,'#78d3c4',16),y}));ep.outA=[1010,1120,1230].map(y=>({a:arrow(epbCam,'#ffb547',16),y}));ep.wA=[1065,1175].map(y=>({a:arrow(epbCam,'#3b8fc0',14),y}));
ep.eq=TX('Earth Pressure Balance',540,830,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':50,fill:'#78d3c4','text-anchor':'middle'},epbCam);
function renderEpb(t){const adv=40*sm(seg(t,44.2,47.6));ep.tbm.g.setAttribute('transform',`translate(${560+adv} 1120)`);ep.tbm.rot(R*1.5);ep.tbm.fill(sm(seg(t,37.3,39.7)));
  ep.inA.forEach((o,i)=>o.a.set(365+adv,o.y,95*eo(seg(t,40.5+i*.1,41.3+i*.1)),0,t<44.2?1:1-seg(t,46.8,47.4)));
  ep.outA.forEach((o,i)=>o.a.set(760+adv,o.y,95*eo(seg(t,41.8+i*.1,42.6+i*.1)),180,t<44.2?1:1-seg(t,46.8,47.4)));
  ep.wA.forEach((o,i)=>o.a.set(850+adv,o.y,80*eo(seg(t,42.95+i*.12,43.6+i*.12)),180,1-seg(t,46.8,47.4)));
  ep.eq.setAttribute('opacity',sm(seg(t,43.6,44.2)));
  const cx=lerp(-200,1300,seg(t,44,47.8));ep.car.g.setAttribute('transform',`translate(${cx} 640)`);
  const k=kf([[36.77,460,1000,1.15],[40.2,520,1000,1.1],[43.9,600,1010,1.0],[47.8,640,1000,1.04]],t);cam(epbCam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- F: lubang 7 m tampak depan, lalu cincin dirakit (Masalah 3 & Solusi 3) ---------- */
const ringCam=$('#ringCam');const rg={};const RC=[540,1060],RR=300;
{const g=ringCam;makeSoil(g,-500,250,2100,2000,7);
  rg.deep=S('g',{},g);for(let k=6;k>=1;k--){const r=RR*Math.pow(.74,k);S('circle',{cx:RC[0],cy:RC[1]+k*6,r,fill:'none',stroke:'#8a99a8','stroke-width':40*Math.pow(.74,k)},rg.deep);}
  rg.hole=S('circle',{cx:RC[0],cy:RC[1],r:RR,fill:'#0a1219'},g);g.insertBefore(rg.hole,rg.deep);
  rg.cracks=[0,55,110,160,215,290,330].map((a,i)=>{let d=`M${RC[0]+Math.cos(a/57.3)*RR} ${RC[1]+Math.sin(a/57.3)*RR}`,r=RR;for(let k=0;k<5;k++){r+=36;const aa=a+(rnd(i*9+k)-.5)*18;d+=` L${RC[0]+Math.cos(aa/57.3)*r} ${RC[1]+Math.sin(aa/57.3)*r}`;}
    const p=S('path',{d,fill:'none',stroke:'#e5484d','stroke-width':7,'stroke-linecap':'round','stroke-linejoin':'round'},g);const L=p.getTotalLength();p.setAttribute('stroke-dasharray',L);p._L=L;return p;});
  rg.dim=S('g',{},g);S('path',{d:`M${RC[0]-RR+20} ${RC[1]} H${RC[0]+RR-20}`,stroke:'#ffb547','stroke-width':8},rg.dim);
  [[RC[0]-RR+20,1],[RC[0]+RR-20,-1]].forEach(([x,s])=>S('path',{d:`M${x} ${RC[1]} l${28*s} -20 v40 Z`,fill:'#ffb547'},rg.dim));
  rg.crumbs=[];for(let i=0;i<12;i++)rg.crumbs.push(S('circle',{r:5+rnd(i+40)*8,fill:'#6b5747'},g));
  rg.seg=[];for(let i=0;i<6;i++){const a0=(i*60+2)/57.3,a1=(i*60+58)/57.3,ri=RR-46,ro=RR;
    const d=`M${Math.cos(a0)*ro} ${Math.sin(a0)*ro} A${ro} ${ro} 0 0 1 ${Math.cos(a1)*ro} ${Math.sin(a1)*ro} L${Math.cos(a1)*ri} ${Math.sin(a1)*ri} A${ri} ${ri} 0 0 0 ${Math.cos(a0)*ri} ${Math.sin(a0)*ri} Z`;
    const s=S('g',{},g);S('path',{d,fill:'url(#gRingC)',stroke:'#5d6c7b','stroke-width':3},s);const am=(a0+a1)/2;S('circle',{cx:Math.cos(am)*(RR-23),cy:Math.sin(am)*(RR-23),r:7,fill:'#5d6c7b'},s);rg.seg.push({s,am});}
  rg.glow=S('circle',{cx:RC[0],cy:RC[1],r:RR+8,fill:'none',stroke:'#78d3c4','stroke-width':10,filter:'url(#glowF)'},g);}
function renderRing(t){const sol=t>=53.73;
  rg.cracks.forEach((p,i)=>{const u=sm(seg(t,51.2+i*.18,52.4+i*.18));p.setAttribute('stroke-dashoffset',p._L*(1-u));p.setAttribute('opacity',1-seg(t,53.73,54.3));});
  rg.dim.setAttribute('opacity',sm(seg(t,49.9,50.4))*(1-seg(t,53.2,53.7)));
  rg.crumbs.forEach((c,i)=>{const ph=mod(R*.9+rnd(i),1);const a=(-120+rnd(i+2)*60)/57.3;c.setAttribute('cx',RC[0]+Math.cos(a)*RR*(.6+rnd(i)*.35));c.setAttribute('cy',RC[1]+Math.sin(a)*RR*.9+ph*ph*500);c.setAttribute('opacity',t>51&&t<53.8&&ph<.9?1:0);});
  rg.seg.forEach((o,i)=>{const u=eo(seg(t,55.1+i*.26,55.6+i*.26));const off=(1-u)*420;o.s.setAttribute('transform',`translate(${RC[0]+Math.cos(o.am)*off} ${RC[1]+Math.sin(o.am)*off}) rotate(${(1-u)*40})`);o.s.setAttribute('opacity',u>0?1:0);});
  rg.deep.setAttribute('opacity',sm(seg(t,57.3,58.5)));rg.hole.setAttribute('fill',sol?'#0c1824':'#0a1219');
  const gl=seg(t,56.9,57.9);rg.glow.setAttribute('opacity',gl>0&&gl<1?Math.sin(gl*Math.PI):0);
  const [sx,sy]=shake(t,51.3,52.6,4);const k=kf([[47.87,540,1060,1.2,0],[53.6,540,1060,1.0,0],[55,540,1060,.95,0],[59.3,540,1080,1.12,-7]],t);cam(ringCam,k[0]+sx,k[1]+sy,k[2],k[3],OX,OY);}
/* ---------- G: mesin dorong diri bertumpu ke cincin ---------- */
const pushCam=$('#pushCam');const pu={};
{const g=pushCam;makeSoil(g,-600,500,2400,1400,9);makeLining(g,-900,410,150,75,28);pu.nr=S('g',{opacity:0},g);[-150,150-28].forEach(y=>S('rect',{x:405,y:1100+y,width:75,height:28,fill:'url(#gRingC)',stroke:'#78d3c4','stroke-width':3},pu.nr));
  pu.tbm=makeTBM(g,{R:150,L:700,gantry:false,teeth:9});pu.ar=arrow(g,'#78d3c4',22);}
function renderPush(t){const a=75*sm(seg(t,59.6,61.3)),fx=1000+a;pu.tbm.g.setAttribute('transform',`translate(${fx} 1100)`);pu.tbm.rot(R*1.5);
  const e=10+a-75*sm(seg(t,61.9,62.7));pu.tbm.jack(e);pu.nr.setAttribute('opacity',sm(seg(t,61.4,61.9)));
  pu.ar.set(560+a,880,170*eo(seg(t,59.7,60.4)),0,1-seg(t,61.6,62));
  const k=kf([[59.3,700,1060,1.0,-4],[63.08,820,1080,1.1,-2]],t);cam(pushCam,k[0],k[1],k[2],k[3],OX,OY);}
/* ---------- H & I: celah di sekeliling cincin (Masalah 4 & Solusi 4) ---------- */
function makeGap(g,seed){const o={};o.soilG=S('g',{},g);makeSoil(o.soilG,-500,200,2200,940,seed);
  S('rect',{x:-500,y:1170,width:2200,height:800,fill:'#0c1824'},g);
  S('rect',{x:-500,y:1170,width:1110,height:44,fill:'url(#gRingC)'},g);for(let x=600;x>-500;x-=75)S('rect',{x:x-3,y:1170,width:3,height:44,fill:'#5d6c7b'},g);
  o.gap=S('rect',{x:-500,y:1140,width:1110,height:30,fill:'#05090d'},g);
  S('rect',{x:600,y:1138,width:1200,height:110,rx:10,fill:'url(#gShield)'},g);S('rect',{x:600,y:1248,width:1200,height:700,fill:'#0c1824'},g);
  for(let x=40;x<600;x+=280)S('circle',{cx:x,cy:1250,r:7,fill:'#ffe9b0'},g);
  o.hl=S('rect',{x:-500,y:1132,width:1110,height:46,rx:8,fill:'none',stroke:'#ffb547','stroke-width':6},g);return o;}
const gapACam=$('#gapACam'),ga=makeGap(gapACam,11);ga.bits=[];for(let i=0;i<22;i++)ga.bits.push(S('circle',{r:4+rnd(i+70)*6,fill:'#8a6e57'},gapACam));
function renderGapA(t){const s=sm(seg(t,66.9,69.2));ga.soilG.setAttribute('transform',`translate(0 ${30*s})`);ga.gap.setAttribute('y',1140+30*s);ga.gap.setAttribute('height',30*(1-s)+.01);
  ga.hl.setAttribute('opacity',t>64.8&&t<67?(.55+.45*Math.sin(R*9)):0);
  ga.bits.forEach((b,i)=>{const ph=mod(R*1.1+rnd(i),1);b.setAttribute('cx',-200+rnd(i+1)*760);b.setAttribute('cy',1120+ph*40);b.setAttribute('opacity',t>66.8&&t<69?1-ph:0);});
  const k=kf([[63.08,300,1100,1.25],[66,250,1130,1.6],[69.6,250,1100,1.4]],t);cam(gapACam,k[0],k[1],k[2],0,OX,OY);}
const gapBCam=$('#gapBCam'),gb=makeGap(gapBCam,13);gb.hl.remove();
gb.pipe=S('path',{d:'M1150 1152 H608',stroke:'#78d3c4','stroke-width':14,'stroke-linecap':'round'},gapBCam);gb.dots=[0,1,2,3].map(()=>S('circle',{r:6,fill:'#f3f7f9'},gapBCam));
gb.fill=S('rect',{x:600,y:1140,width:0,height:30,fill:'url(#gGrout)'},gapBCam);gb.blob=S('circle',{cy:1155,r:22,fill:'#a8ebdf'},gapBCam);
gb.down=[80,330,560].map(x=>({a:arrow(gapBCam,'#ffb547',18),x}));gb.stop=S('path',{d:'',stroke:'#78d3c4','stroke-width':10,'stroke-linecap':'round'},gapBCam);
function renderGapB(t){const f=sm(seg(t,70.3,72.9)),w=1100*f;gb.fill.setAttribute('x',600-w);gb.fill.setAttribute('width',w);gb.blob.setAttribute('cx',600-w);gb.blob.setAttribute('opacity',f>0&&f<1?1:0);
  gb.dots.forEach((d,i)=>{const ph=mod(R*1.5+i/4,1);d.setAttribute('cx',1150-ph*540);d.setAttribute('cy',1152);d.setAttribute('opacity',t>70.2&&t<73.2?1:0);});
  const u=seg(t,73.9,74.6),stopU=seg(t,74.7,75.1);gb.down.forEach(o=>o.a.set(o.x,960,120*eo(u)-30*stopU,90,(u>0?1:0)*(1-seg(t,75.8,76.2))));
  gb.stop.setAttribute('d',stopU>0?`M${-20} 1122 H${700*eo(stopU)}`:'');gb.stop.setAttribute('opacity',1-seg(t,75.8,76.2));
  const k=kf([[69.7,500,1110,1.35],[72.8,250,1120,1.45],[76.2,300,1080,1.25]],t);cam(gapBCam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- J: teaser part 2, terowongan bertumpuk 28 m ---------- */
const teaseCam=$('#teaseCam');const te={};
{const g=teaseCam;makeSkyline(g,-400,1500,650,17);makeSoil(g,-400,690,1900,1300,17);const rd=makeRoad(g,-400,1500,650);rd.set();
  S('rect',{x:150,y:690,width:8,height:690,fill:'#f3f7f9'},g);for(let m=0;m<=28;m+=2){const y=690+m/28*690;S('rect',{x:150,y:y-2,width:m%10===0?44:24,height:4,fill:'#f3f7f9'},g);}
  te.mk=S('g',{},g);S('path',{d:'M146 0 l-34 -20 v40 Z',fill:'#78d3c4'},te.mk);S('rect',{x:160,y:-3,width:620,height:6,fill:'#78d3c4',opacity:.6},te.mk);
  te.lab=TX('0 m',210,-16,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':96,fill:'#78d3c4'},te.mk);
  te.tun=[0,1].map(()=>{const s=S('g',{},g);S('circle',{r:108,fill:'#0c1824',stroke:'url(#gRingC)','stroke-width':26},s);S('rect',{x:-70,y:40,width:140,height:10,fill:'#6d8399'},s);return s;});}
function renderTease(t){const a=eo(seg(t,76.3,77.2)),b=eo(seg(t,78.1,79.2));
  te.tun[0].setAttribute('transform',`translate(640 ${lerp(1250,1040,b)}) scale(${a})`);te.tun[1].setAttribute('transform',`translate(640 ${lerp(1700,1268,b)})`);te.tun[1].setAttribute('opacity',b>0?1:0);
  const m=28*sm(seg(t,80.1,81.6)),y=690+m/28*690;te.mk.setAttribute('transform',`translate(0 ${y})`);te.lab.textContent=Math.round(m)+' m';te.mk.setAttribute('opacity',sm(seg(t,79.9,80.3)));
  const k=kf([[76.28,560,1000,1.0],[82.5,560,1080,1.06]],t);cam(teaseCam,k[0],k[1],k[2],0,OX,OY);}
Object.assign(RENDER,{sect:renderSect,dig:renderDig,map:renderMap,face:renderFace,epb:renderEpb,ring:renderRing,push:renderPush,gapA:renderGapA,gapB:renderGapB,tease:renderTease});

/* ---------- ketukan teks ---------- */
slam('#t323',2.55,4.95);count('#n323',2.6,1.3,323);
pop('#tAntareja',5.13,9.25);
say('#tAmblas',11.5,13.75);
tag(1,13.95,19.46,29.55);slam('#tBongkar',17.3,19.25);
say('#tBawah',20.3,22.6);pop('#t4',22.83,29.5);
tag(2,29.79,36.77,47.6);slam('#tRuntuh',33.95,36.55);
say('#tTahan',37.3,40.35);say('#tSeimbang',40.5,47.55);
tag(3,47.87,53.73,62.85);pop('#t7',49.9,53.5);
say('#tCincin',55.2,59.25);tl.fromTo('#tLebar',{opacity:0,y:20},{opacity:1,y:0,duration:.4},56.9);
say('#tDorong',59.45,62.85);
tag(4,63.08,69.7,76.05);slam('#tCelah',65.9,69.5);
pop('#tGrout',72.85,76.05);
say('#tTumpuk',78.1,82.3);
endcard({at:ENDCARD_AT,makeHero:tbmHero});
