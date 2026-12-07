/* ===== Episode 01 — Rahasia Whoosh: rig, adegan, ketukan teks ===== */
/* ================= kereta (hero) — satu siluet dipakai di semua view ================= */
function nosePath(k){const L=60+400*k,ty=-70-60*(1-k);
  return `M-2600 -230 L${-L} -230 C${-L*.5} -230 ${-L*.1} ${-200+60*k} 0 ${ty} C10 ${ty+22} 0 -36 -30 -30 L-2600 -30 Z`;}
let trainId=0;
function makeTrain(parent){const id='tc'+(trainId++);const g=S('g',{},parent);
  const wheels=[];[-400,-230,-1120,-950,-1700,-1530,-2420].forEach(x=>{const w=S('g',{},g);S('circle',{cx:0,cy:0,r:31,fill:'#1d2c3d',stroke:'#8ea2b5','stroke-width':6},w);S('rect',{x:-3,y:-24,width:6,height:48,fill:'#8ea2b5'},w);wheels.push({el:w,x});});
  [-315,-1035,-1615].forEach(x=>S('rect',{x:x-150,y:-52,width:300,height:26,rx:6,fill:'#2b3b4e'},g));
  const cp=S('clipPath',{id},defs);const cpath=S('path',{d:nosePath(1)},cp);
  const body=S('path',{d:nosePath(1),fill:'url(#gBody)'},g);
  const inner=S('g',{'clip-path':`url(#${id})`},g);
  const win=S('rect',{x:-2600,y:-190,width:2140,height:44,rx:12,fill:'#0f2337'},inner);
  for(let x=-2560;x<-480;x+=95)S('rect',{x,y:-186,width:70,height:36,rx:8,fill:'#1d3a55'},inner);
  const cab=S('path',{d:'',fill:'#0f2337'},inner);
  S('rect',{x:-2600,y:-124,width:2700,height:16,fill:'#e5484d'},inner);
  S('rect',{x:-2600,y:-104,width:2700,height:6,fill:'#8b98a6'},inner);
  S('rect',{x:-2600,y:-62,width:2700,height:32,fill:'#9fb1c2'},inner);
  [-1310,-2390].forEach(x=>S('rect',{x,y:-232,width:10,height:204,fill:'#7d8ea0'},inner));
  const lamp=S('ellipse',{rx:16,ry:7,fill:'#fffbe6'},g);
  /* pantograf kecil di atap */
  const pg=S('g',{transform:'translate(-1500 -232)'},g);S('path',{d:'M-60 0 L40 -60 L-30 -110',stroke:'#5b6c7e','stroke-width':7,fill:'none'},pg);S('rect',{x:-80,y:-118,width:100,height:9,rx:3,fill:'#c3ced8'},pg);
  function setK(k){const L=60+400*k,ty=-70-60*(1-k);const d=nosePath(k);body.setAttribute('d',d);cpath.setAttribute('d',d);
    win.setAttribute('width',Math.max(0,2600-L-30));
    cab.setAttribute('d',`M${-L-40} -196 L${-L*.62} -196 C${-L*.36} -190 ${-L*.2} -170 ${-L*.16} ${-150+0*k} L${-L-40} -150 Z`);
    lamp.setAttribute('cx',-12-L*.05);lamp.setAttribute('cy',ty+16);}
  setK(1);
  return {g,setK,wheels};}
function spinWheels(tr,d,r=31){tr.wheels.forEach(w=>w.el.setAttribute('transform',`translate(${w.x} -31) rotate(${(d/r*57.3)%360})`));}

/* =====================================================================
   VIEW A — PETA Jakarta → Bandung
   ===================================================================== */
const mapCam=$('#mapCam');
{const g=mapCam;
  /* laut = latar; daratan Jawa bagian barat */
  S('path',{d:'M-1400 470 C-800 460 -300 520 120 500 C220 495 250 540 330 520 C420 498 520 470 700 452 C900 432 1200 420 2400 400 L2400 3200 L-1400 3200 Z',fill:'#11263c',stroke:'#78d3c4','stroke-width':3,'stroke-opacity':.45},g);
  /* garis kontur di sekitar Bandung */
  for(let i=0;i<7;i++)S('ellipse',{cx:840,cy:1310,rx:180+i*80,ry:120+i*55,fill:'none',stroke:'#78d3c4','stroke-opacity':.13-i*.012,'stroke-width':2.5},g);
  for(let i=0;i<4;i++)S('ellipse',{cx:520,cy:1080,rx:90+i*60,ry:60+i*40,fill:'none',stroke:'#78d3c4','stroke-opacity':.09,'stroke-width':2},g);
  /* gunung */
  [[700,1110,70],[930,1150,90],[1010,1240,60],[640,1270,50]].forEach(([x,y,s])=>S('path',{d:`M${x-s} ${y} L${x-s*.2} ${y-s*1.1} L${x+s*.2} ${y-s*1.1} L${x+s} ${y} Z`,fill:'#1b3550',stroke:'#78d3c4','stroke-opacity':.35,'stroke-width':2.5},g));
  /* sungai & jalan tol tipis */
  S('path',{d:'M180 520 C220 700 160 900 260 1100 C330 1250 300 1500 380 1800',fill:'none',stroke:'#2d5a7a','stroke-width':6},g);
  S('path',{d:'M290 585 C400 700 560 760 620 900 C700 1050 760 1180 860 1290',fill:'none',stroke:'#5c7690','stroke-width':4,'stroke-dasharray':'14 12','stroke-opacity':.6},g);
  /* kota */
  S('circle',{cx:300,cy:560,r:70,fill:'#78d3c4',opacity:.12},g);S('circle',{cx:830,cy:1300,r:80,fill:'#78d3c4',opacity:.12},g);
}
const ROUTE='M300 560 C420 640 470 720 540 820 C610 920 640 1060 720 1150 C760 1200 790 1260 830 1300';
S('path',{d:ROUTE,fill:'none',stroke:'#3e5874','stroke-width':16,'stroke-linecap':'round'},mapCam);
const routeEl=S('path',{d:ROUTE,fill:'none',stroke:'#f3f7f9','stroke-width':12,'stroke-linecap':'round'},mapCam);
const RL=routeEl.getTotalLength();routeEl.setAttribute('stroke-dasharray',RL);
const route2=S('path',{d:ROUTE,fill:'none',stroke:'#78d3c4','stroke-width':12,'stroke-linecap':'round',filter:'url(#glowF)'},mapCam);route2.setAttribute('stroke-dasharray',`160 ${RL}`);
const stations=[[0,'Jakarta',36,-44,'start'],[.33,null],[.72,null],[1,'Bandung',-30,96,'end']].map(([f,name,dx,dy,anc])=>{const p=routeEl.getPointAtLength(RL*f);const g=S('g',{},mapCam);
  S('circle',{cx:0,cy:0,r:20,fill:'#0c192a',stroke:'#f3f7f9','stroke-width':7},g);
  if(name)TX(name,dx,dy,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':84,fill:'#f3f7f9','text-anchor':anc},g);
  return {g,f,p};});
const mk=S('g',{},mapCam);S('rect',{x:-34,y:-15,width:68,height:30,rx:15,fill:'#f3f7f9'},mk);S('rect',{x:-34,y:-3,width:68,height:6,fill:'#e5484d'},mk);
const mapRouteQ=t=>t<3?eo(seg(t,.15,1.7)):sm(seg(t,3.6,5.6));
function renderMap(t){const q=mapRouteQ(t);routeEl.setAttribute('stroke-dashoffset',RL*(1-(t<3?q:1)));
  const pt=routeEl.getPointAtLength(RL*q),p2=routeEl.getPointAtLength(Math.min(RL,RL*q+2)),ang=Math.atan2(p2.y-pt.y,p2.x-pt.x)*57.3;
  mk.setAttribute('transform',`translate(${pt.x} ${pt.y}) rotate(${ang})`);
  route2.setAttribute('stroke-dashoffset',t>=3.6?-(RL*q-160):RL);route2.style.opacity=t>=3.6&&t<5.9?1:0;
  stations.forEach((s,i)=>{const u=bk(seg(t,(t<3?.15:0)+s.f*1.45,(t<3?.15:0)+s.f*1.45+.35));s.g.setAttribute('transform',`translate(${s.p.x} ${s.p.y}) scale(${t<3?u:1})`);});
  const e=sm(seg(t,.7,1.75)),cx=lerp(lerp(300,pt.x,.6),560,e),cy=lerp(lerp(560,pt.y,.6),980,e),z=lerp(2.3,1.0,e)*(1+.05*sm(seg(t,3.4,6.2)))*(1+Math.sin(R*.9)*.006);
  mapCam.setAttribute('transform',`translate(540 700) scale(${z}) translate(${-cx} ${-cy})`);}

/* =====================================================================
   VIEW B & G — SAMPING: dunia mengalir, kereta diam di frame
   ===================================================================== */
const sideCam=$('#sideCam');const SP=2160;
const sideStrips=[];
function strip(parent,f,draw,P=SP){const g=S('g',{},parent);for(let c=0;c<3;c++)draw(S('g',{transform:`translate(${c*P} 0)`},g),c);sideStrips.push({el:g,f,P});return g;}
const sideL={};['far','hills','trees','deep','masts','ground','hero','front'].forEach(k=>sideL[k]=S('g',{},sideCam));
strip(sideL.far,.04,g=>{S('path',{d:'M0 1180 L0 1010 L240 930 L420 880 L520 878 L700 950 L900 1000 L1150 900 L1300 860 L1420 900 L1700 980 L1900 940 L2160 1010 L2160 1180 Z',fill:'#16314c'},g);});
strip(sideL.hills,.13,g=>{S('path',{d:'M0 1200 L0 1090 C300 1040 500 1110 800 1070 C1100 1030 1300 1100 1600 1060 C1900 1030 2050 1080 2160 1090 L2160 1200 Z',fill:'#122a41'},g);});
strip(sideL.trees,.38,g=>{for(let i=0;i<16;i++){const x=i*135+rnd(i)*50,r=34+rnd(i+3)*30;S('circle',{cx:x,cy:1215-r,r,fill:'#0f2a3a'},g);S('rect',{x:x-4,y:1215-r,width:8,height:r,fill:'#0f2a3a'},g);}});
/* tiang listrik & kabel (dunia yang sama dengan view pantograf) */
strip(sideL.masts,1,g=>{for(let i=0;i<3;i++){const x=i*720+200;S('rect',{x:x-7,y:900,width:14,height:360,fill:'#4f6479'},g);S('path',{d:`M${x} 930 L${x+120} 930 M${x} 970 L${x+120} 990`,stroke:'#4f6479','stroke-width':6},g);}
  for(let x=0;x<2160;x+=180)S('rect',{x,y:938,width:2.5,height:56,fill:'#4f6479'},g);});
S('path',{d:'M-400 938 H1500',stroke:'#4f6479','stroke-width':3},sideL.masts);S('path',{d:'M-400 994 H1500',stroke:'#6d8399','stroke-width':3},sideL.masts);
strip(sideL.ground,1,g=>{S('rect',{x:0,y:1262,width:SP,height:48,fill:'#2e4660'},g);S('rect',{x:0,y:1258,width:SP,height:8,fill:'#a9b8c6'},g);for(let x=0;x<SP;x+=90)S('rect',{x,y:1272,width:46,height:26,rx:3,fill:'#3f5a75'},g);
  S('rect',{x:0,y:1310,width:SP,height:800,fill:'#0b1a29'},g);for(let i=0;i<10;i++)S('rect',{x:i*216+rnd(i)*80,y:1340+rnd(i+9)*60,width:120+rnd(i+2)*120,height:6,rx:3,fill:'#18324a'},g);});
strip(sideL.ground,1.15,g=>{S('rect',{x:0,y:1392,width:SP,height:10,fill:'#6d8399'},g);S('rect',{x:0,y:1420,width:SP,height:10,fill:'#6d8399'},g);for(let x=0;x<SP;x+=72)S('rect',{x,y:1404,width:40,height:30,rx:3,fill:'#1d3550'},g);S('rect',{x:0,y:1436,width:SP,height:40,fill:'#132a40'},g);});
strip(sideL.ground,1.4,g=>{for(let x=0;x<SP;x+=160){S('rect',{x,y:1520,width:10,height:110,fill:'#20405c'},g);}S('rect',{x:0,y:1540,width:SP,height:7,fill:'#20405c'},g);S('rect',{x:0,y:1590,width:SP,height:7,fill:'#20405c'},g);});
strip(sideL.front,1.7,g=>{for(let i=0;i<9;i++){const x=i*240+rnd(i+20)*120,h=60+rnd(i+30)*90;S('path',{d:`M${x} 1920 L${x+20} ${1920-h-200} L${x+46} 1920 Z`,fill:'#07121d'},g);}});
const sTrain=makeTrain(sideL.hero);
/* angka di dalam dunia: berdiri di belakang kereta, kereta menyapunya */
const n350=S('g',{},sideL.deep);const n350t=TX('350',0,0,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':430,fill:'#f3f7f9','text-anchor':'start'},n350);
TX('km/jam',14,-450,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':110,fill:'#78d3c4'},n350);
const D_B=makeD([[6.25,1500],[10.6,1500]]),D_G=makeD([[66.2,1700],[77.6,1700]]);
function renderSide(t){const G=t>=66.2,D=G?D_G:D_B,d=D(R);
  for(const s of sideStrips)s.el.setAttribute('transform',`translate(${-mod(d*s.f,s.P)} 0)`);
  /* angka 350: B masuk 6.5, G masuk 70.7; menghitung naik seperti odometer */
  const t0=G?70.65:7.15,on=t>=t0;n350.style.visibility=on?'visible':'hidden';
  if(on){const x=(G?560:1110)-(d-D(newOf(t0)))*(G?.12:.66);n350.setAttribute('transform',`translate(${x} 1150)`);n350t.textContent=String(Math.round(350*eo(seg(t,t0,t0+(G?1.3:1.5)))));}
  sTrain.g.setAttribute('transform',`translate(${930+Math.sin(R*1.3)*6} ${1262+Math.sin(R*11)*1.2}) scale(.95)`);spinWheels(sTrain,d/.95);
  const [z,cx,cy]=G?kf([[66.2,1.42,640,1060],[70.4,1.36,640,1060],[71.2,1.3,610,1040],[74,1.34,620,1040]],t):kf([[6.25,1.65,800,1120],[7.6,1.42,660,1060],[10.6,1.36,640,1050]],t);
  sideCam.setAttribute('transform',`translate(540 960) scale(${z*(1+Math.sin(R*.9)*.006)}) translate(${-cx} ${-cy})`);}

/* =====================================================================
   VIEW C — REL close-up: sambungan baut, celah, sentakan, las
   ===================================================================== */
const railCam=$('#railCam');const RP=1300;
const D_C=makeD([[10.5,900],[12,900],[14.6,0],[16.2,0],[17.2,1000],[18.7,1000],[19.8,2400],[22.2,2400],[22.6,350],[24.0,350],[24.8,2600],[26.6,2600]]);
const G0=mod(540+D_C(newOf(15)),RP);   /* sambungan yang berhenti tepat di tengah */
const WX=[300,780],WR=165;
/* waktu roda melindas celah (dihitung sekali dari profil -> tetap fungsi murni) */
const HITS=[];{let prev=null;for(let t=newOf(10.5);t<newOf(22.5);t+=1/240){const d=D_C(t);for(const wx of WX){const ph=Math.floor((d+wx-G0)/RP);const key=wx+':'+ph;if(prev&&prev[wx]!==undefined&&prev[wx]!==ph)HITS.push({t,v:D_C.v(t)});(prev=prev||{})[wx]=ph;}}}
function jolt(t){let s=0;for(const h of HITS){const u=t-h.t;if(u<0||u>1.4)continue;s+=(8+h.v/36)*Math.exp(-u*5)*Math.sin(u*38);}return s;}
const rl={};['bg','sleep','rail','joints','wheels','bogie','body','labels','graph'].forEach(k=>rl[k]=S('g',{},railCam));
S('rect',{x:-600,y:1380,width:2300,height:900,fill:'#0a1724'},rl.bg);
const stones=S('g',{},rl.bg);for(let i=0;i<70;i++)S('circle',{cx:rnd(i)*2600,cy:1395+rnd(i+50)*120,r:9+rnd(i+90)*14,fill:['#33475b','#3f556a','#2a3b4d'][i%3]},stones);
const sleepG=S('g',{},rl.sleep);for(let i=0;i<9;i++)S('rect',{x:i*360,y:1310,width:180,height:72,rx:6,fill:'#5d6f82'},sleepG);
S('rect',{x:-600,y:1180,width:2300,height:55,fill:'url(#gSteel)'},rl.rail);S('rect',{x:-600,y:1180,width:2300,height:7,fill:'#f3f8fb',opacity:.8},rl.rail);
S('rect',{x:-600,y:1235,width:2300,height:55,fill:'#6e8297'},rl.rail);S('rect',{x:-600,y:1290,width:2300,height:22,fill:'#5c7086'},rl.rail);
const joints=[0,1,2].map(()=>{const g=S('g',{},rl.joints);
  const plate=S('g',{},g);S('rect',{x:-150,y:1238,width:300,height:48,rx:6,fill:'#45586d',stroke:'#2b3a4b','stroke-width':3},plate);[-110,-55,55,110].forEach(x=>{S('circle',{cx:x,cy:1262,r:13,fill:'#c3ced8',stroke:'#2b3a4b','stroke-width':3},plate);});
  const gap=S('g',{},g);S('rect',{x:-11,y:1176,width:22,height:62,fill:'#04090f'},gap);S('rect',{x:-11,y:1286,width:22,height:28,fill:'#04090f'},gap);
  const bead=S('rect',{x:-16,y:1176,width:32,height:136,rx:8,fill:'#ffb547',filter:'url(#glowF)'},g);
  const seam=S('rect',{x:-2,y:1182,width:4,height:126,fill:'#9cb0c2',opacity:.5},g);
  const sparks=S('g',{},g);const sp=[];for(let i=0;i<14;i++)sp.push(S('circle',{r:4+rnd(i)*4,fill:'#ffe2a1'},sparks));
  return {g,plate,gap,bead,seam,sp};});
function wheel(parent,x){const g=S('g',{},parent);S('circle',{cx:0,cy:0,r:WR+16,fill:'#2b3a4b'},g);S('circle',{cx:0,cy:0,r:WR,fill:'#33475c',stroke:'#9fb1c2','stroke-width':10},g);
  const sp=S('g',{},g);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;S('circle',{cx:Math.cos(a)*95,cy:Math.sin(a)*95,r:22,fill:'#22303f'},sp);}S('circle',{cx:0,cy:0,r:44,fill:'#9fb1c2'},g);S('circle',{cx:0,cy:0,r:18,fill:'#2b3a4b'},g);return {g,sp,x};}
const rWheels=WX.map(x=>wheel(rl.wheels,x));
const springs=WX.map(x=>S('path',{fill:'none',stroke:'#c3ced8','stroke-width':12,'stroke-linejoin':'round'},rl.bogie));
const bogie=S('rect',{x:160,y:965,width:760,height:70,rx:14,fill:'#2b3b4e'},rl.bogie);
const rBody=S('g',{},rl.body);S('path',{d:'M-200 690 L1300 690 L1300 860 L-200 860 Z',fill:'url(#gBody)'},rBody);S('rect',{x:-200,y:690,width:1500,height:6,fill:'#ffffff'},rBody);S('rect',{x:-200,y:744,width:1500,height:20,fill:'#e5484d'},rBody);S('rect',{x:-200,y:800,width:1500,height:60,fill:'#9fb1c2'},rBody);
/* label dunia */
const lbBaut=S('g',{},rl.labels);S('path',{d:'M0 1300 L0 1342',stroke:'#f3f7f9','stroke-width':4},lbBaut);TX('sambungan baut',0,1400,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':52,fill:'#f3f7f9','text-anchor':'middle',stroke:'#071321','stroke-width':12,'paint-order':'stroke','stroke-linejoin':'round'},lbBaut);
const lbCelah=S('g',{},rl.labels);S('path',{d:'M-22 1150 L-22 1166 M22 1150 L22 1166 M-22 1158 L22 1158',stroke:'#ffb547','stroke-width':4},lbCelah);TX('celah',0,1132,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':44,fill:'#ffb547','text-anchor':'middle'},lbCelah);
/* seismograf getaran */
const gp=S('g',{},rl.graph);S('rect',{x:70,y:1600,width:940,height:200,rx:24,fill:'rgba(3,9,16,.55)',stroke:'rgba(120,211,196,.3)','stroke-width':3},gp);
S('path',{d:'M100 1712 H980',stroke:'rgba(255,255,255,.12)','stroke-width':2},gp);TX('getaran',104,1652,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':36,fill:'#9fb1c2'},gp);
const trace=S('polyline',{fill:'none','stroke-width':5,'stroke-linejoin':'round'},gp);
function renderRail(t){const d=D_C(R),J=jolt(R);
  stones.setAttribute('transform',`translate(${-mod(d,1300)} 0)`);sleepG.setAttribute('transform',`translate(${-mod(d,360)} 0)`);
  const weldStart=22.5,welded=t>24.6;
  /* sambungan: hitung yang terlihat */
  const k0=Math.floor((d-300-G0)/RP);
  joints.forEach((j,i)=>{const k=k0+i,x=G0+k*RP-d;j.g.setAttribute('transform',`translate(${x} 0)`);j.g.style.visibility=(x>-300&&x<1400)?'visible':'hidden';
    const u=sm(seg(t,weldStart+clamp(x/1080)*.5,weldStart+clamp(x/1080)*.5+.55));const cool=seg(t,23.5,24.6);
    j.gap.setAttribute('opacity',1-u);j.bead.setAttribute('opacity',u*(1-cool));j.bead.setAttribute('fill',cool>.5?'#ff7a3d':'#ffb547');j.seam.setAttribute('opacity',u*.6);
    const fl=seg(t,weldStart+.3+clamp(x/1080)*.5,weldStart+1.1+clamp(x/1080)*.5);j.plate.setAttribute('transform',`translate(${fl*60} ${fl*fl*520}) rotate(${fl*24})`);j.plate.setAttribute('opacity',1-fl);
    j.sp.forEach((c,n)=>{const st=weldStart+clamp(x/1080)*.5+rnd(n+i*20)*.6,a=seg(t,st,st+.55);const ang=-Math.PI*(.15+.7*rnd(n+5)),v=260+rnd(n+9)*320;
      c.setAttribute('cx',Math.cos(ang)*v*a);c.setAttribute('cy',1180+Math.sin(ang)*v*a+500*a*a);c.setAttribute('opacity',a>0&&a<1?1-a:0);});});
  rWheels.forEach(w=>{const lift=0;w.g.setAttribute('transform',`translate(${w.x} ${1180-WR+J*.12})`);w.sp.setAttribute('transform',`rotate(${(d/WR*57.3)%360})`);});
  const bodyY=J*.75;rBody.setAttribute('transform',`translate(0 ${bodyY}) rotate(${J*.02} 540 600)`);bogie.setAttribute('transform',`translate(0 ${J*.3})`);
  springs.forEach((s,i)=>{const x=WX[i],top=860+bodyY,bot=965+J*.3;let p=`M${x} ${top}`;for(let n=1;n<=6;n++)p+=` L${x+(n%2?-34:34)} ${top+(bot-top)*n/6.4}`;p+=` L${x} ${bot}`;s.setAttribute('d',p);});
  /* label: ikut sambungan tengah */
  const xc=G0+Math.round((d+540-G0)/RP)*RP-d;
  const a1=seg(t,13.35,13.7)*(1-seg(t,14.3,14.6));lbBaut.setAttribute('transform',`translate(${xc} 0)`);lbBaut.setAttribute('opacity',a1);
  const a2=bk(seg(t,14.85,15.25))*(1-seg(t,16.0,16.3));lbCelah.setAttribute('transform',`translate(${xc} ${(1-a2)*30})`);lbCelah.setAttribute('opacity',clamp(a2));
  /* seismograf */
  let pts='';for(let i=0;i<=110;i++){const x=100+i*8,tt=R-(980-x)/320;const v=tt<newOf(10.5)?0:jolt(tt);pts+=`${x},${1712-clamp(v,-80,80)*.95} `;}
  trace.setAttribute('points',pts);trace.setAttribute('stroke',t>22.45?'#78d3c4':'#ffb547');
  const [z,cx,cy]=kf([[10.5,1.06,540,1000],[13.9,1,540,960],[14.75,2.05,540,1205],[16.05,2.05,540,1205],[16.9,1,540,960],[22.4,1,540,960],[22.9,1.3,540,940],[24.2,1.3,540,940],[24.9,1,540,960],[26.6,1.04,540,980]],t);
  const sh=J*.35;railCam.setAttribute('transform',`translate(${540+Math.sin(R*53)*sh*.4} ${960+sh}) scale(${z*(1+Math.sin(R*.9)*.006)}) translate(${-cx} ${-cy})`);}

/* =====================================================================
   VIEW D — KERIKIL → BETON → JEMBATAN
   ===================================================================== */
const sectCam=$('#sectCam'),viaCam=$('#viaCam');
const D_D=makeD([[26.4,700],[30,700],[30.3,500],[33.6,500],[34.0,260],[35.0,120],[35.6,0],[36.2,0],[36.6,700],[39.2,900]]);
const sd={};['bed','slab','stones','sleep','rail','wheels','body','labels'].forEach(k=>sd[k]=S('g',{},sectCam));
const SDP=1440;
S('rect',{x:-400,y:1150,width:1900,height:900,fill:'#0b1928'},sd.bed);
const slabG=S('g',{},sd.slab);S('rect',{x:0,y:1146,width:1080,height:250,fill:'url(#gConc)'},slabG);S('rect',{x:0,y:1146,width:1080,height:8,fill:'#d4dde5'},slabG);
const slabLines=S('g',{},slabG);for(let i=0;i<4;i++)S('rect',{x:i*480,y:1150,width:6,height:246,fill:'#6c7e8f'},slabLines);
S('rect',{x:0,y:1396,width:1080,height:30,fill:'#56687a'},slabG);
const slabClip=S('clipPath',{id:'slabClip'},defs);const slabClipR=S('rect',{x:0,y:0,width:0,height:1920},slabClip);slabG.setAttribute('clip-path','url(#slabClip)');
const ST=[];for(let i=0;i<300;i++){const x=rnd(i+400)*SDP,y=1158+Math.pow(rnd(i+800),.8)*360,r=10+rnd(i+1200)*15;
  const c=S('path',{d:`M${-r} 0 L${-r*.4} ${-r*.9} L${r*.6} ${-r*.8} L${r} ${-r*.1} L${r*.5} ${r*.8} L${-r*.6} ${r*.7} Z`,fill:['#4a5f74','#5b7088','#3c4f63','#667b91'][i%4]},sd.stones);ST.push({c,x,y,s:rnd(i+77)});}
const SLP=[];for(let i=0;i<6;i++)SLP.push(S('rect',{width:150,height:40,rx:6,fill:'#7b8c9d'},sd.sleep));
const CLP=[];for(let i=0;i<6;i++){const g=S('g',{},sd.labels);S('path',{d:'M-62 22 C-62 -4 -40 -14 -22 -10 L-22 6 C-34 4 -44 10 -44 22 Z M62 22 C62 -4 40 -14 22 -10 L22 6 C34 4 44 10 44 22 Z',fill:'#78d3c4'},g);
  const b=S('g',{},g);[-50,50].forEach(x=>{S('circle',{cx:x,cy:18,r:9,fill:'#0c192a'},b);});const bl=[-50,50].map(x=>S('rect',{x:x-7,y:16,width:14,height:4,fill:'#78d3c4'},b));CLP.push({g,bl});}
const ruler=S('g',{},sd.labels);S('rect',{x:-70,y:-60,width:140,height:26,rx:4,fill:'#ffb547'},ruler);for(let i=0;i<=28;i++)S('rect',{x:-70+i*5,y:-60,width:1.4,height:i%5?8:14,fill:'#3a2a10'},ruler);
TX('mm',0,-72,{'font-family':'Big Shoulders Display','font-weight':800,'font-size':34,fill:'#ffb547','text-anchor':'middle'},ruler);S('path',{d:'M-10 -32 L0 -4 L10 -32 Z',fill:'#ffb547'},ruler);
const levelL=S('path',{d:'M-40 1074 H1120',stroke:'#78d3c4','stroke-width':6,'stroke-linecap':'round',filter:'url(#glowF)'},sd.labels);
const SLPH=mod(720+D_D(54.4),240);
const railTop=S('path',{fill:'url(#gSteel)'},sd.rail),railWeb=S('path',{fill:'#6e8297'},sd.rail);
const SDW=[330,750],SR=105;const sdWheels=SDW.map(x=>{const g=S('g',{},sd.wheels);S('circle',{r:SR+10,fill:'#2b3a4b'},g);S('circle',{r:SR,fill:'#33475c',stroke:'#9fb1c2','stroke-width':8},g);const sp=S('g',{},g);for(let i=0;i<5;i++){const a=i/5*6.283;S('circle',{cx:Math.cos(a)*58,cy:Math.sin(a)*58,r:14,fill:'#22303f'},sp);}S('circle',{r:26,fill:'#9fb1c2'},g);return {g,sp};});
const sdBody=S('g',{},sd.body);S('rect',{x:-300,y:670,width:1700,height:170,fill:'url(#gBody)'},sdBody);S('rect',{x:-300,y:670,width:1700,height:6,fill:'#ffffff'},sdBody);S('rect',{x:-300,y:724,width:1700,height:18,fill:'#e5484d'},sdBody);S('rect',{x:-300,y:780,width:1700,height:60,fill:'#9fb1c2'},sdBody);
S('rect',{x:180,y:845,width:720,height:60,rx:14,fill:'#2b3b4e'},sdBody);
const lbKer=S('g',{},sd.labels);TX('kerikil',540,1360,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':62,fill:'#f3f7f9','text-anchor':'middle',stroke:'#071321','stroke-width':14,'paint-order':'stroke','stroke-linejoin':'round'},lbKer);
/* jembatan */
const via={};['far','hills','piers','deck','train','valley'].forEach(k=>via[k]=S('g',{},viaCam));
S('path',{d:'M-200 1120 L-200 900 L150 820 L330 760 L460 770 L650 860 L900 800 L1100 840 L1300 900 L1300 1120 Z',fill:'#16314c'},via.far);
const viaHill=S('path',{d:'M-200 1500 C100 1380 300 1460 520 1400 C760 1340 950 1430 1300 1380 L1300 1800 L-200 1800 Z',fill:'#10273c'},via.hills);
const piers=S('g',{},via.piers);for(let i=0;i<6;i++){const x=i*380;S('path',{d:`M${x-40} 1130 L${x+40} 1130 L${x+30} 1180 L${x+30} 2150 L${x-30} 2150 L${x-30} 1180 Z`,fill:'#7c8d9d'},piers);S('rect',{x:x-30,y:1180,width:14,height:970,fill:'#93a3b2'},piers);}
S('rect',{x:-200,y:1078,width:1500,height:56,fill:'url(#gConc)'},via.deck);S('rect',{x:-200,y:1072,width:1500,height:8,fill:'#d4dde5'},via.deck);S('rect',{x:-200,y:1134,width:1500,height:10,fill:'#5d6f82'},via.deck);
const vTrain=makeTrain(via.train);
const vTrees=S('g',{},via.valley);
const terr=S('path',{fill:'#183450',stroke:'#2c5576','stroke-width':4},via.valley);const road=S('path',{fill:'none',stroke:'#2d3f52','stroke-width':34,'stroke-linejoin':'round'},via.valley);const roadL=S('path',{fill:'none',stroke:'#f3f7f9','stroke-width':4,'stroke-dasharray':'26 22'},via.valley);
const cars=[0,1,2,3].map(i=>{const g=S('g',{},via.valley);S('rect',{x:-44,y:-34,width:88,height:30,rx:12,fill:['#ffb547','#e5484d','#78d3c4','#f3f7f9'][i]},g);S('rect',{x:-26,y:-50,width:52,height:20,rx:8,fill:['#ffb547','#e5484d','#78d3c4','#f3f7f9'][i]},g);[-26,26].forEach(x=>S('circle',{cx:x,cy:-4,r:9,fill:'#0c192a'},g));return g;});
const terrLine=S('path',{fill:'none',stroke:'#ffb547','stroke-width':5,'stroke-dasharray':'18 14'},via.valley);const deckLine=S('path',{d:'',stroke:'#78d3c4','stroke-width':7,'stroke-linecap':'round',filter:'url(#glowF)'},via.valley);
const vLbl=S('g',{},via.valley);const lbRel=TX('rel tetap rata',1000,1050,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':40,fill:'#78d3c4','text-anchor':'end',stroke:'#071321','stroke-width':10,'paint-order':'stroke'},vLbl);
const lbTanah=TX('tanah naik-turun',60,1840,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':44,fill:'#ffb547','text-anchor':'start',stroke:'#071321','stroke-width':10,'paint-order':'stroke'},vLbl);
const lbJalan=TX('jalan raya',80,1700,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':40,fill:'#f3f7f9',stroke:'#071321','stroke-width':10,'paint-order':'stroke'},vLbl);
const ty=(x,dv)=>1560+140*Math.sin((x+dv)/300)+50*Math.sin((x+dv)/113+1);
function renderSect(t){const d=D_D(R);
  const A=lerp(0,34,sm(seg(t,30.3,31.6)))*(1-sm(seg(t,33.8,35.0)));
  const wave=x=>A*Math.sin((x+d)*6.2832/760);
  const wipe=1080*eo(seg(t,33.8,34.8));slabClipR.setAttribute('width',wipe);slabLines.setAttribute('transform',`translate(${-mod(d,480)} 0)`);
  ST.forEach((s,i)=>{let x=mod(s.x-d,SDP)-180;const pop=bk(seg(t,27.1+s.s*1.3,27.1+s.s*1.3+.35));
    const sh=A*(.5+s.s)*.5;let dx=sh*Math.sin(R*4+i),dy=wave(x)*(1-(s.y-1150)/400)+sh*.4*Math.cos(R*3.3+i);
    const f=x<wipe?seg(t,33.8+(x/1080)*1+.05,34.9+(x/1080)*1):0;dy+=f*f*700;
    s.c.setAttribute('transform',`translate(${x+dx} ${s.y+dy}) scale(${pop}) rotate(${(s.s*360+f*200)|0})`);s.c.setAttribute('opacity',(1-f)*(x<-60||x>1140?0:1));});
  SLP.forEach((r,i)=>{const x=mod(i*240-d+SLPH,1440)-180;r.setAttribute('x',x-75);r.setAttribute('y',1110+wave(x));
    const c=CLP[i],ap=bk(seg(R,51.3+i*.09,51.65+i*.09));c.g.setAttribute('transform',`translate(${x} ${1090+wave(x)-(1-ap)*60})`);c.g.setAttribute('opacity',clamp(ap*3));
    const turn=sm(seg(R,53.9,54.9))*540;c.bl.forEach((b,k)=>b.setAttribute('transform',`rotate(${turn} ${k?50:-50} 18)`));});
  const zc=sm(seg(R,52.9,53.7))*(1-sm(seg(R,55.4,56.1)));ruler.setAttribute('transform',`translate(540 ${1080-bk(seg(R,53.5,53.9))*0})`);ruler.setAttribute('opacity',seg(R,53.5,53.8)*(1-seg(R,55.3,55.6)));
  const ll=eo(seg(R,56.2,57.0));levelL.setAttribute('d',`M-40 1078 H${-40+1160*ll}`);levelL.setAttribute('opacity',ll>0?(1-seg(R,58.4,58.7)):0);
  let top='',bot='';for(let x=-40;x<=1120;x+=20){const y=1080+wave(x);top+=(x===-40?'M':'L')+x+' '+y+' ';}
  let web=top;for(let x=1120;x>=-40;x-=20){const y=1080+wave(x)+30;top+=`L${x} ${y} `;}railTop.setAttribute('d',top+'Z');
  let wp='';for(let x=-40;x<=1120;x+=20)wp+=(x===-40?'M':'L')+x+' '+(1110+wave(x))+' ';for(let x=1120;x>=-40;x-=20)wp+=`L${x} ${1112+wave(x)+0} `;railWeb.setAttribute('d',wp+'Z');
  const y1=wave(SDW[0]),y2=wave(SDW[1]);sdWheels.forEach((w,i)=>{w.g.setAttribute('transform',`translate(${SDW[i]} ${1080-SR+(i?y2:y1)})`);w.sp.setAttribute('transform',`rotate(${(d/SR*57.3)%360})`);});
  const ang=Math.atan2(y2-y1,SDW[1]-SDW[0])*57.3;sdBody.setAttribute('transform',`translate(0 ${(y1+y2)/2}) rotate(${ang} 540 860)`);
  lbKer.setAttribute('opacity',seg(t,27.9,28.3)*(1-seg(t,29.9,30.2)));
  /* transisi jembatan: kamera mundur jauh */
  const v=sm(seg(t,37.0,37.75));
  const [z,cx,cy]=kf([[26.4,1.08,540,1000],[29,1,540,980],[30.4,1,540,980],[31.4,1.0,540,990],[33.6,1.0,540,990],[34.4,1,540,980],[37,1,540,980]],t);
  sectCam.setAttribute('transform',`translate(540 960) scale(${z*lerp(1,.22,v)*(1+1.1*zc)}) translate(${-lerp(cx,540,zc)} ${-lerp(lerp(cy,1080,v),1070,zc)})`);sectCam.setAttribute('opacity',1-sm(seg(t,37.25,37.7)));
  viaCam.style.display=t>=37.0?'':'none';
  if(t>=37){const dv=D_D(R)*.55;piers.setAttribute('transform',`translate(${-mod(dv,380)} 0)`);
    let tp='',tl2='';for(let x=-220;x<=1320;x+=20){const y=ty(x,dv);tp+=(x===-220?'M':'L')+x+' '+y.toFixed(1)+' ';}terr.setAttribute('d',tp+'L1320 2200 L-220 2200 Z');
    const tlv=eo(seg(R,64.5,65.4));let tq='';for(let x=-220;x<=-220+1540*tlv;x+=20)tq+=(x===-220?'M':'L')+x+' '+(ty(x,dv)-4).toFixed(1)+' ';terrLine.setAttribute('d',tq||'M0 0');terrLine.setAttribute('opacity',tlv>0?1-seg(R,67.9,68.2):0);
    const dl=eo(seg(R,63.9,64.6));deckLine.setAttribute('d',`M-200 1070 H${-200+1500*dl}`);deckLine.setAttribute('opacity',dl>0?1-seg(R,67.9,68.2):0);
    lbRel.setAttribute('opacity',seg(R,64.3,64.6)*(1-seg(R,66.1,66.4)));lbTanah.setAttribute('opacity',seg(R,65.0,65.3)*(1-seg(R,66.1,66.4)));lbTanah.setAttribute('y',1330);
    const ro=sm(seg(R,66.2,66.7));let rp='';for(let x=-220;x<=1320;x+=20)rp+=(x===-220?'M':'L')+x+' '+(ty(x,dv)+24).toFixed(1)+' ';road.setAttribute('d',rp);roadL.setAttribute('d',rp);road.setAttribute('opacity',ro);roadL.setAttribute('opacity',ro);roadL.setAttribute('stroke-dashoffset',(dv%48).toFixed(1));
    lbJalan.setAttribute('opacity',seg(R,66.6,66.9));lbJalan.setAttribute('y',ty(80,dv)+110);
    cars.forEach((c,i)=>{const x=mod(i*390+R*260-dv*0+120,1560)-240,xx=x;const y=ty(xx,dv)+10;const y2=ty(xx+10,dv)+10;c.setAttribute('transform',`translate(${xx} ${y}) rotate(${Math.atan2(y2-y,10)*57.3}) scale(.9)`);c.setAttribute('opacity',ro);});viaHill.setAttribute('transform',`translate(${-mod(dv*.15,200)} 0)`);
    vTrain.g.setAttribute('transform',`translate(${760+Math.sin(R*1.2)*5} 1078) scale(.42)`);spinWheels(vTrain,dv/.42);
    const zz=lerp(4.6,1,eo(seg(t,37.0,37.9)))*(1+.04*sm(seg(t,37.9,39.1)));
    viaCam.setAttribute('transform',`translate(540 1000) scale(${zz}) translate(${-lerp(560,540,eo(seg(t,37,37.9)))} ${-lerp(1078,1040,eo(seg(t,37,37.9)))})`);viaCam.setAttribute('opacity',sm(seg(t,37.15,37.55)));}}

/* =====================================================================
   VIEW E — UDARA: moncong tumpul vs lancip, garis aliran
   ===================================================================== */
const aeroCam=$('#aeroCam');
const ae={};['ground','lines','train','chev'].forEach(k=>ae[k]=S('g',{},aeroCam));
const D_E=makeD([[39.1,1000],[41.3,1000],[42.2,2000],[51.1,2000]]);
const aeGround=S('g',{},ae.ground);S('rect',{x:-200,y:1300,width:1500,height:700,fill:'#0b1a29'},ae.ground);S('rect',{x:-200,y:1296,width:1500,height:10,fill:'#a9b8c6'},ae.ground);
for(let i=0;i<26;i++)S('rect',{x:i*120,y:1312,width:60,height:24,rx:3,fill:'#3f5a75'},aeGround);S('rect',{x:-200,y:1440,width:3400,height:10,fill:'#6d8399'},aeGround);S('rect',{x:-200,y:1470,width:3400,height:10,fill:'#6d8399'},aeGround);for(let i=0;i<46;i++)S('rect',{x:i*72-200,y:1452,width:40,height:30,rx:3,fill:'#1d3550'},aeGround);for(let i=0;i<22;i++)S('rect',{x:i*160-200,y:1600,width:12,height:130,fill:'#20405c'},aeGround);S('rect',{x:-200,y:1624,width:3400,height:8,fill:'#20405c'},aeGround);ae.ground.appendChild(aeGround);
const aTrain=makeTrain(ae.train);const AS=1.7,ATX=830,ATY=1300;
const NL=17,LINES=[];for(let i=0;i<NL;i++){LINES.push({y0:600+i*40,el:S('path',{fill:'none','stroke-width':i%3?4:6,'stroke-linecap':'round'},ae.lines)});}
const CHEV=[0,1,2,3].map(i=>S('path',{d:'M0 -50 L-46 0 L0 50',fill:'none',stroke:'#ffb547','stroke-width':16,'stroke-linecap':'round','stroke-linejoin':'round'},ae.chev));
function renderAero(t){const k=kf([[39.1,1],[39.6,1],[40.3,0],[45.9,0],[47.1,1]],t)[0];aTrain.setK(k);
  aTrain.g.setAttribute('transform',`translate(${ATX} ${ATY}) scale(${AS})`);const da=D_E(R);spinWheels(aTrain,da/AS);
  aeGround.setAttribute('transform',`translate(${-mod(da,1440)} 0)`);
  const roofY=ATY-230*AS,tipY=ATY+(-70-60*(1-k))*AS,w=lerp(70,560,k),top=roofY-150;
  const col=k<.5?'#ffb547':'#78d3c4';
  LINES.forEach((L,i)=>{let y0=L.y0,yt;
    if(y0<top)yt=y0-28*clamp(1-(top-y0)/320);else yt=top+(y0-top)*(132/(1260-top));
    let p='';for(let x=1140;x>=-60;x-=16){const b=sm((ATX+w*.55-x)/w);let y=lerp(y0,yt,b);
      if(k<1){const env=clamp(1-Math.abs(x-(ATX-120))/520)*(y0>top-60?1:.35);y+=(1-k)*env*(26*Math.sin(x*.045+R*16+i*1.7)+14*Math.sin(x*.11-R*9+i));}
      if(x>ATX&&y0>tipY-40&&k<.6){/* aliran menumpuk di depan muka tumpul */const pile=(1-k/.6)*clamp(1-(x-ATX)/260);y=lerp(y,tipY-90-(1260-y0)*.08,pile*.65);}
      p+=(x===1140?'M':'L')+x+' '+y.toFixed(1)+' ';}
    L.el.setAttribute('d',p);L.el.setAttribute('stroke',col);L.el.setAttribute('stroke-opacity',.35+.45*((i*37)%10)/10);
    L.el.setAttribute('stroke-dasharray',`${90+(i%4)*30} ${60+(i%3)*40}`);L.el.setAttribute('stroke-dashoffset',(-da*.9-i*97).toFixed(1));});
  /* panah tekanan di depan muka */
  CHEV.forEach((c,i)=>{const on=i===0?seg(t,42.15,42.45):seg(t,44.45+i*.12,44.7+i*.12);const off=seg(t,45.5,45.9);
    const x=ATX+90+i*70+Math.sin(R*9+i)*8;c.setAttribute('transform',`translate(${x} ${tipY-10})`);c.setAttribute('opacity',on*(1-off));});
  const [z,cx,cy]=kf([[39.1,1.15,640,960],[40.4,1,540,880],[45.8,1,540,880],[46.6,1.12,700,960],[48.2,1,540,880]],t);
  aeroCam.setAttribute('transform',`translate(540 960) scale(${z*(1+Math.sin(R*.9)*.006)}) translate(${-cx} ${-cy})`);}

/* =====================================================================
   VIEW F — LISTRIK: kabel 25.000 V, pantograf, kabel ngayun, ditarik tegang
   ===================================================================== */
const pantoCam=$('#pantoCam');
const pt={};['far','masts','wires','arcs','panto','body','fx','labels'].forEach(k=>pt[k]=S('g',{},pantoCam));
const D_F=makeD([[50.9,1400],[66.3,1400]]);
const pFar=S('g',{},pt.far);for(let c=0;c<2;c++)S('path',{d:`M${c*1600} 1420 L${c*1600} 1250 L${c*1600+300} 1180 L${c*1600+520} 1210 L${c*1600+800} 1150 L${c*1600+1100} 1230 L${c*1600+1400} 1190 L${c*1600+1600} 1250 L${c*1600+1600} 1420 Z`,fill:'#13304a'},pFar);
const MP=1300,pMasts=S('g',{},pt.masts);for(let c=0;c<3;c++){const x=c*MP+300;S('rect',{x:x-14,y:520,width:28,height:900,fill:'#4f6479'},pMasts);S('path',{d:`M${x} 560 L${x+200} 560 M${x} 660 L${x+200} 880`,stroke:'#4f6479','stroke-width':10,fill:'none'},pMasts);S('rect',{x:x+180,y:550,width:26,height:40,rx:6,fill:'#c9a46a'},pMasts);}
const messenger=S('path',{fill:'none',stroke:'#6d8399','stroke-width':5},pt.wires);const droppers=S('path',{fill:'none',stroke:'#6d8399','stroke-width':3},pt.wires);
const contact=S('path',{fill:'none',stroke:'#c3ced8','stroke-width':7},pt.wires);const volt=S('path',{fill:'none',stroke:'#78d3c4','stroke-width':9,'stroke-linecap':'round',filter:'url(#glowF)'},pt.wires);
const arc=S('path',{fill:'none',stroke:'#e8fffb','stroke-width':6,'stroke-linejoin':'round',filter:'url(#glowF)'},pt.arcs);const arc2=S('path',{fill:'none',stroke:'#78d3c4','stroke-width':3},pt.arcs);
const tArrows=S('g',{},pt.fx);const tArrL=S('path',{d:'M0 -40 L-50 0 L0 40 M-50 0 H90',fill:'none',stroke:'#78d3c4','stroke-width':12,'stroke-linecap':'round','stroke-linejoin':'round'},tArrows);const tArrR=S('path',{d:'M0 -40 L50 0 L0 40 M50 0 H-90',fill:'none',stroke:'#78d3c4','stroke-width':12,'stroke-linecap':'round','stroke-linejoin':'round'},tArrows);
const pushA=S('g',{},pt.fx);[0,1,2].forEach(i=>S('path',{d:`M-34 ${i*46} L0 ${i*46-34} L34 ${i*46}`,fill:'none',stroke:'#78d3c4','stroke-width':11,'stroke-linecap':'round','stroke-linejoin':'round'},pushA));
const contactGlow=S('circle',{r:26,fill:'#78d3c4',filter:'url(#glowF)'},pt.fx);
/* pantograf */
const pBase=S('g',{},pt.panto);S('rect',{x:360,y:1385,width:200,height:22,rx:6,fill:'#5b6c7e'},pBase);[380,540].forEach(x=>{S('rect',{x:x-10,y:1360,width:20,height:30,rx:4,fill:'#c9a46a'},pBase);});
const armLo=S('path',{fill:'none',stroke:'#5b6c7e','stroke-width':22,'stroke-linecap':'round'},pt.panto),armUp=S('path',{fill:'none',stroke:'#7d8ea0','stroke-width':14,'stroke-linecap':'round'},pt.panto);
const knee=S('circle',{r:16,fill:'#c3ced8'},pt.panto);
const head=S('g',{},pt.panto);S('rect',{x:-160,y:0,width:320,height:20,rx:6,fill:'#c3ced8'},head);S('path',{d:'M-160 10 C-200 10 -215 30 -220 50 M160 10 C200 10 215 30 220 50',stroke:'#c3ced8','stroke-width':10,fill:'none',stroke_linecap:'round'},head);S('rect',{x:-130,y:-6,width:260,height:8,rx:3,fill:'#2b3a4b'},head);
/* atap kereta */
const pBody=S('g',{},pt.body);S('path',{d:'M-300 1420 C-200 1396 1300 1396 1400 1420 L1400 2000 L-300 2000 Z',fill:'url(#gBody)'},pBody);S('rect',{x:-300,y:1520,width:1700,height:110,fill:'#0f2337'},pBody);
const pWin=S('g',{},pBody);for(let x=-260;x<1400;x+=170)S('rect',{x,y:1530,width:140,height:90,rx:14,fill:'#1d3a55'},pWin);S('rect',{x:-300,y:1680,width:1700,height:18,fill:'#e5484d'},pBody);
const lbArm=S('g',{},pt.labels);S('path',{d:'M700 1160 L800 1100',stroke:'#f3f7f9','stroke-width':4},lbArm);TX('lengan',812,1095,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':48,fill:'#f3f7f9'},lbArm);TX('pantograf',812,1148,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':48,fill:'#78d3c4'},lbArm);
const KX=700,KY=1160,PX=560;
function renderPanto(t){const d=D_F(R);
  pMasts.setAttribute('transform',`translate(${-mod(d,MP)} 0)`);pFar.setAttribute('transform',`translate(${-mod(d*.08,1600)} 0)`);
  const A=kf([[58.5,0],[59.3,62],[61.25,62],[62.5,0]],t)[0];const tens=sm(seg(t,61.3,62.4));
  const wy=x=>880+A*Math.sin((x+d)*6.2832/1100+R*5);
  let c='',m='',dr='';for(let x=-60;x<=1140;x+=15){c+=(x===-60?'M':'L')+x+' '+wy(x).toFixed(1)+' ';}
  for(let x=-60;x<=1140;x+=15){const u=mod(x+d-300,MP)/MP;m+=(x===-60?'M':'L')+x+' '+(580+120*4*u*(1-u)*(1-tens*.55)+A*.4*Math.sin((x+d)*6.2832/1100+R*5)).toFixed(1)+' ';}
  for(let x0=-mod(d,150);x0<1140;x0+=150){const u=mod(x0+d-300,MP)/MP;dr+=`M${x0.toFixed(1)} ${(580+120*4*u*(1-u)*(1-tens*.55)+A*.4*Math.sin((x0+d)*6.2832/1100+R*5)).toFixed(1)} L${x0.toFixed(1)} ${wy(x0).toFixed(1)} `;}
  contact.setAttribute('d',c);messenger.setAttribute('d',m);droppers.setAttribute('d',dr);
  contact.setAttribute('stroke',t>61.3?'#bff0e6':'#c3ced8');
  /* listrik mengalir */
  const vo=seg(t,52.7,53.1);volt.setAttribute('d',c);volt.setAttribute('stroke-dasharray','70 230');volt.setAttribute('stroke-dashoffset',(R*1400).toFixed(0));volt.setAttribute('opacity',vo*(t>58.5&&t<61.3?.5:1));
  /* kepala pantograf: saat kabel mengayun, kepala tertinggal -> celah -> busur api */
  const ph=(PX+d)*6.2832/1100+R*5,w0=wy(PX);let gap=Math.max(0,A*1.05*Math.sin(ph-.9));const press=sm(seg(t,63.7,64.3));
  const hy=w0+gap+Math.sin(R*7)*1.2*(1-press);
  head.setAttribute('transform',`translate(${PX} ${hy})`);
  const kx=KX,ky=lerp(KY,hy+290,.3);armLo.setAttribute('d',`M400 1380 L${kx} ${ky}`);armUp.setAttribute('d',`M${kx} ${ky} L${PX} ${hy+16}`);knee.setAttribute('cx',kx);knee.setAttribute('cy',ky);
  const sparking=gap>7&&t>58.6&&t<61.6;
  if(sparking){const s=Math.floor(R*30);let p=`M${PX} ${w0}`;const n=6;for(let i=1;i<n;i++)p+=` L${PX+(rnd(s*13+i)-.5)*70} ${w0+gap*i/n}`;p+=` L${PX} ${hy}`;arc.setAttribute('d',p);arc2.setAttribute('d',p);arc.setAttribute('opacity',1);arc2.setAttribute('opacity',1);}
  else{arc.setAttribute('opacity',0);arc2.setAttribute('opacity',0);}
  $('#flash').style.opacity=sparking?(.08+.1*rnd(Math.floor(R*30))):0;
  tArrows.setAttribute('opacity',seg(t,61.4,61.8)*(1-seg(t,63.4,63.7)));const pull=Math.sin(R*6)*8;tArrL.setAttribute('transform',`translate(${70-pull} ${wy(70)})`);tArrR.setAttribute('transform',`translate(${1010+pull} ${wy(1010)})`);
  pushA.setAttribute('opacity',press);pushA.setAttribute('transform',`translate(${PX+250} ${hy+60-mod(R*60,46)})`);
  contactGlow.setAttribute('cx',PX);contactGlow.setAttribute('cy',w0);contactGlow.setAttribute('opacity',press*(.7+.3*Math.sin(R*12))+(t>52.9&&t<58.5?.45:0));
  lbArm.setAttribute('opacity',seg(t,57.25,57.6)*(1-seg(t,58.5,58.8)));
  const [z,cx,cy]=kf([[50.9,1.1,540,1050],[52,1,540,980],[56.9,1,540,980],[57.6,1.18,640,1080],[58.5,1.18,640,1080],[59.1,1,540,980],[63.6,1,540,980],[64.4,1.45,560,950],[66.3,1.5,560,950]],t);
  const sh=sparking?(rnd(Math.floor(R*30))-.5)*12:0;
  pantoCam.setAttribute('transform',`translate(${540+sh} ${960+sh*.6}) scale(${z*(1+Math.sin(R*.9)*.006)}) translate(${-cx} ${-cy})`);}

Object.assign(RENDER,{map:renderMap,side:renderSide,rail:renderRail,sect:renderSect,aero:renderAero,panto:renderPanto});

/* ================= ketukan teks (posisi = waktu adegan) ================= */
/* A */
tl.fromTo('#t142',{opacity:0,y:60,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.45,ease:'power3.out'},1.8);count('#n142',1.8,.85,142);
tl.to('#t142',{opacity:0,scale:.6,y:-80,filter:'blur(10px)',duration:.35,ease:'power2.in'},3.3);
tl.fromTo('#t45',{opacity:0,y:50},{opacity:1,y:0,duration:.4,ease:'power3.out'},3.55);tl.fromTo('#ring45',{attr:{'stroke-dashoffset':1005.3}},{attr:{'stroke-dashoffset':1005.3*.25},duration:1.1,ease:'power2.inOut'},3.7);count('#n45',3.7,1.1,45);
tl.to('#t45',{opacity:0,y:-60,filter:'blur(12px)',duration:.3},5.95);
/* B */
say('#tGoyang',9.05,10.25);
/* C */
tag(1,10.74,22.45,26.15);
slam('#tGetar',18.95,22.2,1);tl.to('#tGetar',{x:'+=10',duration:.05,repeat:40,yoyo:true,ease:'none'},19.5);
say('#tSatu',22.75,25.15);pop('#tNol',25.45,26.2);
/* D */
tag(2,26.62,33.75,38.85);
{const el=$('#tGelombang');el.innerHTML='bergelombang'.split('').map(c=>`<span style="display:inline-block">${c}</span>`).join('');
 const L=el.querySelectorAll('span');tl.fromTo(el,{opacity:0},{opacity:1,duration:.2},32.3);tl.fromTo(L,{y:120,opacity:0},{y:0,opacity:1,duration:.5,stagger:.04,ease:'back.out(2)'},32.3);
 L.forEach((s,i)=>tl.to(s,{y:i%2?-26:26,rotation:i%2?-6:6,duration:.42,yoyo:true,repeat:5,ease:'sine.inOut'},32.65+i*.05));
 }

/* E */
tag(3,39.32,45.85,50.65);
pop('#tX2',42.15,45.6);pop('#tX4',44.4,45.6);tl.to('#tX4 .disp',{scale:1.06,duration:.25,yoyo:true,repeat:3,ease:'sine.inOut'},45.0);
say('#tBelah',47.9,50.55,.12);
/* F */
tag(4,51.04,61.25,66.0);
tl.fromTo('#t25k',{opacity:0,scale:.8,filter:'blur(10px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.4,ease:'back.out(1.6)'},53.9);count('#n25k',53.9,1.3,25000,v=>Math.round(v).toLocaleString('id-ID'));
tl.to('#t25k',{opacity:0,y:-50,filter:'blur(12px)',duration:.3},56.8);
slam('#tLepas',59.85,61.05,1);tl.to('#tLepas',{y:'+=8',duration:.04,repeat:20,yoyo:true,ease:'none'},60.3);
say('#tTegang',61.75,63.55);pop('#tPas',64.0,66.0);
/* G: rekap */
['#r1','#r2','#r3','#r4'].forEach((s,i)=>{const at=[66.45,67.55,68.6,69.6][i];tl.fromTo(s,{opacity:0,y:80,rotation:i%2?4:-4,scale:.85,filter:'blur(10px)'},{opacity:1,y:0,rotation:0,scale:1,filter:'blur(0px)',duration:.5,ease:'back.out(1.6)'},at);});
tl.to(['#r1','#r2','#r3','#r4'],{opacity:0,y:760,scale:.25,filter:'blur(8px)',duration:.6,stagger:.06,ease:'power3.in'},70.45);
/* H: ending bawaan engine, kereta lewat di rel bawah slogan */
endcard({at:ENDCARD_AT,makeHero:layer=>{const tr=makeTrain(layer);return {update(p){const nx=lerp(-120,1900,p);tr.g.setAttribute('transform',`translate(${nx} 1398) scale(.4)`);spinWheels(tr,nx/.4);}};}});
/* --- ketukan baru, langsung di waktu video --- */
RAW=true;
slam('#tWhoosh',3.45,6.0,1);
tl.to('#tGelombang',{opacity:0,y:-60,filter:'blur(12px)',duration:.3},43.8);say('#tKerasa',44.3,46.35);
slam('#tBeton',49.95,51.0,-1);say('#tLurus',57.15,58.55);
pop('#t80',59.75,63.5);say('#tJalan',66.55,68.05);
RAW=false;
