/* ===== Kapal 100 ribu ton vs air: rig & adegan ===== */
lg('gHull',[[0,'#b7c5d1'],[.55,'#8194a7'],[1,'#566a7d']]);
lg('gSea',[[0,'#1d6383'],[.45,'#123f58'],[1,'#081d2c']]);
lg('gSeaF',[[0,'rgba(40,140,175,.55)'],[1,'rgba(6,26,40,.92)']]);
lg('gWat',[[0,'rgba(90,190,225,.55)'],[1,'rgba(30,110,150,.75)']]);
const cam=(el,cx,cy,z,rot=0,ox=540,oy=1000)=>el.setAttribute('transform',`translate(${ox} ${oy}) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`);
const shake=(t,a,b,amp)=>{const u=seg(t,a,b);if(u<=0||u>=1)return [0,0];const k=amp*(1-u);return [Math.sin(t*93)*k,Math.cos(t*71)*k];};
const vis=(e,o)=>e.setAttribute('opacity',o);
const LBL={'font-family':'Plus Jakarta Sans','font-weight':700,'text-anchor':'middle'};
const NUMF={'font-family':'Big Shoulders Display','font-weight':800,'text-anchor':'middle'};
const popIn=(t,a,d=.35)=>bk(seg(t,a,a+d));

/* ---------- kapal induk tampak samping: (0,0) = tengah, di garis air ---------- */
const HULL='M-440 -76 L-446 -30 L-430 20 L-400 56 L300 56 L380 34 L440 -4 L472 -76 Z';
const BELOW='M-441 6 L-430 20 L-400 56 L300 56 L380 34 L433 6 Z';
function makeShip(p,{plain=false}={}){const g=S('g',{},p);
  S('path',{d:HULL,fill:'url(#gHull)'},g);
  S('path',{d:BELOW,fill:'#7a2a33'},g);S('rect',{x:-441,y:0,width:876,height:6,fill:'#1c2630'},g);
  if(!plain)for(let x=-400;x<400;x+=46)S('rect',{x,y:-52,width:20,height:7,rx:2,fill:'#33475a',opacity:.85},g);
  S('path',{d:'M-470 -96 L486 -96 L500 -78 L-462 -76 Z',fill:'#4d5c6a'},g);
  S('rect',{x:-470,y:-100,width:956,height:6,fill:'#6f8091'},g);
  S('line',{x1:-440,y1:-97,x2:470,y2:-97,stroke:'#e9eff3','stroke-width':2,'stroke-dasharray':'18 14',opacity:.55},g);
  S('path',{d:'M150 -100 L150 -174 L206 -174 L220 -132 L220 -100 Z',fill:'url(#gHull)'},g);
  S('rect',{x:158,y:-166,width:50,height:10,fill:'#0f2337'},g);
  S('rect',{x:176,y:-232,width:5,height:60,fill:'#9fb1c2'},g);S('rect',{x:158,y:-210,width:42,height:6,fill:'#9fb1c2'},g);
  S('circle',{cx:178,cy:-236,r:6,fill:'#ffb547'},g);
  if(!plain)[-380,-312,-244,-70,4,300,368].forEach((x,i)=>{const s=i%2?1:.88;
    S('path',{d:`M${x-26*s} -100 L${x+24*s} -100 L${x+32*s} -104 L${x-4*s} -107 L${x-14*s} -120 L${x-21*s} -120 L${x-19*s} -104 Z`,fill:'#a9b9c7'},g);});
  return g;}
/* laut: belakang (di bawah kapal) + depan tembus pandang (di atas bagian kapal yang tercelup) */
function wavePath(y,amp,ph,close=true){let d=`M-400 ${y+Math.sin(-400*.011+ph)*amp}`;for(let x=-360;x<=1480;x+=40)d+=` L${x} ${(y+Math.sin(x*.011+ph)*amp+Math.sin(x*.027-ph*1.7)*amp*.35).toFixed(1)}`;return close?d+' L1480 2600 L-400 2600 Z':d;}
function makeSea(p){const o={};o.back=S('path',{fill:'url(#gSea)'},p);return o;}
function seaFront(o,p){o.front=S('path',{fill:'url(#gSeaF)'},p);o.line=S('path',{fill:'none',stroke:'#9fe3f5','stroke-width':4,opacity:.7},p);
  o.set=(y,amp=7,ph=R*1.6)=>{o.back.setAttribute('d',wavePath(y,amp,ph));o.front.setAttribute('d',wavePath(y,amp,ph));o.line.setAttribute('d',wavePath(y,amp,ph,false));};return o;}
function arrow(p,col,w=18){const g=S('g',{},p);const l=S('rect',{x:-w/2,y:0,width:w,height:0,rx:w/2,fill:col},g);const h=S('path',{d:`M${-w*1.7} 0 L0 ${w*2.4} L${w*1.7} 0 Z`,fill:col},g);
  return {g,set(x,y,len,dir=1,op=1){g.setAttribute('transform',`translate(${x} ${y}) scale(1 ${dir})`);l.setAttribute('height',Math.max(0,len));h.setAttribute('transform',`translate(0 ${len})`);g.setAttribute('opacity',len>2?op:0);}};}
function nailShape(p){const g=S('g',{},p);S('rect',{x:-7,y:-128,width:14,height:240,fill:'url(#gSteel)'},g);S('path',{d:'M-7 112 L0 146 L7 112 Z',fill:'#8ea0b1'},g);
  S('rect',{x:-24,y:-142,width:48,height:14,rx:3,fill:'#c9d5de'},g);return g;}
function cross(p,col='#e5484d'){const g=S('g',{opacity:0},p);S('path',{d:'M-46 -46 L46 46 M46 -46 L-46 46',stroke:col,'stroke-width':18,'stroke-linecap':'round'},g);return g;}

/* ================= A: laut — kapal induk ngapung (pembuka + rangkuman) ================= */
const seaCam=$('#seaCam');const sa={};
sa.sea=makeSea(seaCam);sa.ship=makeShip(seaCam);seaFront(sa.sea,seaCam);
sa.glow=S('ellipse',{cx:0,cy:-20,rx:330,ry:90,fill:'#78d3c4',opacity:0,filter:'url(#glowF)'},sa.ship);
function renderSea(t){const late=t>59;const SY=1060;sa.sea.set(SY);
  const by=Math.sin(R*1.3)*4,rot=Math.sin(R*.9)*.45;sa.ship.setAttribute('transform',`translate(540 ${SY+by}) rotate(${rot})`);
  sa.glow.setAttribute('opacity',late?.35*sm(seg(t,60.3,61.2))*(0.8+.2*Math.sin(R*5)):0);
  const [sx,sy]=shake(t,0,.45,14);
  if(!late)cam(seaCam,540+sx,1000+sy-lerp(40,0,eo(seg(t,0,4.6))),lerp(1.28,1.0,eo(seg(t,0,4.6))));
  else cam(seaCam,540,990,lerp(1.0,1.1,sm(seg(t,59.94,62.9))));}

/* ================= B: paku jatuh ke air, langsung tenggelam ================= */
const nailCam=$('#nailCam');const nl={};
S('rect',{x:280,y:800,width:520,height:610,rx:26,fill:'rgba(159,227,245,.06)',stroke:'#9fe3f5','stroke-width':6,opacity:.8},nailCam);
nl.water=S('path',{fill:'url(#gWat)'},nailCam);
nl.cp=S('clipPath',{id:'tankClip'},defs);S('rect',{x:283,y:803,width:514,height:604,rx:24},nl.cp);
nl.waterG=S('g',{'clip-path':'url(#tankClip)'},nailCam);nl.waterG.appendChild(nl.water);
nl.ring=S('ellipse',{cx:540,cy:960,rx:10,ry:4,fill:'none',stroke:'#e9fbff','stroke-width':5},nailCam);
nl.bub=[];for(let i=0;i<14;i++)nl.bub.push(S('circle',{r:4+rnd(i+40)*7,fill:'none',stroke:'#cdf3ff','stroke-width':3},nailCam));
nl.nail=nailShape(nailCam);
function renderNail(t){const wy=960;nl.water.setAttribute('d',wavePath(wy,4+10*Math.max(0,1-seg(t,5.6,6.6))*(t>5.55),R*3).replace(/-400/g,'250').replace(/1480/g,'830'));
  const [y,r]=kf([[5.12,690,-38],[5.55,930,-24],[6.55,1336,70],[6.9,1382,84]],t);
  nl.nail.setAttribute('transform',`translate(${540+Math.sin(seg(t,5.55,6.6)*3)*30} ${y}) rotate(${r})`);
  const u=seg(t,5.55,6.4);nl.ring.setAttribute('rx',10+u*230);nl.ring.setAttribute('ry',4+u*30);nl.ring.setAttribute('opacity',t>5.55?(1-u)*.9:0);
  nl.bub.forEach((b,i)=>{const t0=5.6+i*.07,uu=seg(t,t0,t0+1.3);b.setAttribute('cx',520+rnd(i+3)*60+Math.sin(R*6+i)*8);b.setAttribute('cy',lerp(1000+i*24,wy+8,uu));b.setAttribute('opacity',t>t0&&uu<1?.8:0);});
  cam(nailCam,540,1060,lerp(1.05,1.15,sm(seg(t,5.12,7.73))));}

/* ================= C: potongan melintang — lambung isinya ruang kosong, paku padat ================= */
const cutCam=$('#cutCam');const ct={};
ct.back=S('rect',{x:-200,y:1130,width:1480,height:900,fill:'url(#gSea)'},cutCam);
const hx=360,hy=1040;
ct.hull=S('path',{d:`M${hx-190} ${hy-150} L${hx-190} ${hy+70} Q${hx-190} ${hy+160} ${hx-100} ${hy+165} L${hx+100} ${hy+165} Q${hx+190} ${hy+160} ${hx+190} ${hy+70} L${hx+190} ${hy-150} Z`,fill:'url(#gSteel)'},cutCam);
ct.air=S('path',{d:`M${hx-174} ${hy-150} L${hx-174} ${hy+70} Q${hx-174} ${hy+146} ${hx-98} ${hy+150} L${hx+98} ${hy+150} Q${hx+174} ${hy+146} ${hx+174} ${hy+70} L${hx+174} ${hy-150} Z`,fill:'#0b1a2b'},cutCam);
ct.airGlow=S('path',{d:ct.air.getAttribute('d'),fill:'#78d3c4',opacity:0},cutCam);
[-95,-40,15,70].forEach(dy=>S('rect',{x:hx-174,y:hy+dy,width:348,height:6,fill:'#7d91a5',opacity:.8},cutCam));
S('rect',{x:hx-280,y:hy-172,width:560,height:22,rx:4,fill:'#4d5c6a'},cutCam);S('rect',{x:hx+120,y:hy-262,width:60,height:90,fill:'url(#gHull)'},cutCam);
ct.nail=S('circle',{cx:830,cy:1330,r:30,fill:'url(#gSteel)'},cutCam);S('circle',{cx:822,cy:1322,r:9,fill:'#e6eef4',opacity:.5},cutCam);
ct.front=S('rect',{x:-200,y:1130,width:1480,height:900,fill:'url(#gSeaF)',opacity:.75},cutCam);
S('line',{x1:-200,y1:1130,x2:1280,y2:1130,stroke:'#9fe3f5','stroke-width':4,opacity:.7},cutCam);
ct.l1=TX('Gerald Ford',hx,hy+240,{...LBL,'font-size':42,fill:'#f3f7f9'},cutCam);
ct.l2=TX('paku',830,1410,{...LBL,'font-size':42,fill:'#f3f7f9'},cutCam);
ct.ring=S('circle',{cx:830,cy:1330,r:50,fill:'none',stroke:'#ffb547','stroke-width':5,opacity:0},cutCam);
function renderCut(t){const g=sm(seg(t,9.34,9.9));ct.airGlow.setAttribute('opacity',g*(.42+.12*Math.sin(R*6)));
  ct.ring.setAttribute('opacity',sm(seg(t,9.6,10.0))*.9);ct.ring.setAttribute('r',46+4*Math.sin(R*7));
  [ct.l1,ct.l2].forEach((e,i)=>vis(e,sm(seg(t,7.9+i*.25,8.3+i*.25))));
  cam(cutCam,lerp(560,520,sm(seg(t,7.73,10.6))),1150,lerp(.95,1.06,sm(seg(t,7.73,10.6))));}

/* ================= D: Masalah 1 — timbangan: 1 m³ baja vs 1 m³ air laut ================= */
const scaleCam=$('#scaleCam');const sc={};const PX=540,PY=1000,BL=360;
S('path',{d:`M${PX} ${PY} L${PX-90} ${PY+400} L${PX+90} ${PY+400} Z`,fill:'#2b4a66'},scaleCam);S('rect',{x:PX-200,y:PY+400,width:400,height:24,rx:8,fill:'#2b4a66'},scaleCam);
sc.beam=S('rect',{x:PX-BL-10,y:PY-9,width:2*BL+20,height:18,rx:9,fill:'#c9d5de'},scaleCam);S('circle',{cx:PX,cy:PY,r:18,fill:'#ffb547'},scaleCam);
function makePan(){const g=S('g',{},scaleCam);const ch=S('path',{fill:'none',stroke:'#9fb1c2','stroke-width':4},g);S('path',{d:'M-140 0 L140 0 L110 22 L-110 22 Z',fill:'#9fb1c2'},g);return {g,ch};}
sc.pl=makePan();sc.pr=makePan();
sc.steel=S('g',{},scaleCam);S('rect',{x:-95,y:-190,width:190,height:190,rx:6,fill:'url(#gSteel)'},sc.steel);S('path',{d:'M-95 -190 L-60 -222 L130 -222 L95 -190 Z',fill:'#e6eef4'},sc.steel);S('path',{d:'M95 -190 L130 -222 L130 -32 L95 0 Z',fill:'#7d91a5'},sc.steel);
sc.wat=S('g',{},scaleCam);S('rect',{x:-95,y:-190,width:190,height:190,rx:6,fill:'url(#gWat)',stroke:'#9fe3f5','stroke-width':4},sc.wat);S('path',{d:'M-95 -190 L-60 -222 L130 -222 L95 -190 Z',fill:'rgba(159,227,245,.45)'},sc.wat);S('path',{d:'M95 -190 L130 -222 L130 -32 L95 0 Z',fill:'rgba(40,120,160,.6)'},sc.wat);
sc.ls=TX('baja 1 m³',0,80,{...LBL,'font-size':42,fill:'#f3f7f9'},sc.steel);sc.ns=TX('7,85 t',18,-250,{...NUMF,'font-size':84,fill:'#ffb547'},sc.steel);
sc.lw=TX('air laut 1 m³',0,80,{...LBL,'font-size':42,fill:'#f3f7f9'},sc.wat);sc.nw=TX('1,03 t',18,-250,{...NUMF,'font-size':84,fill:'#7fc4e6'},sc.wat);
function renderScale(t){
  const th=(16*bk(seg(t,13.95,14.6))-3*Math.sin(seg(t,16.5,17.2)*Math.PI)*(t>16.5))*Math.PI/180;
  sc.beam.setAttribute('transform',`rotate(${-th*180/Math.PI} ${PX} ${PY})`);
  const L=[PX-BL*Math.cos(th),PY+BL*Math.sin(th)],Rr=[PX+BL*Math.cos(th),PY-BL*Math.sin(th)];
  [[sc.pl,L],[sc.pr,Rr]].forEach(([p,[x,y]])=>{p.g.setAttribute('transform',`translate(${x} ${y+230})`);p.ch.setAttribute('d','M0 -230 L-130 0 M0 -230 L130 0');});
  const ys=kf([[13.76,-700],[13.97,0]],t)[0],yw=kf([[16.32,-700],[16.52,0]],t)[0];
  sc.steel.setAttribute('transform',`translate(${L[0]} ${L[1]+230+Math.min(0,ys)})`);vis(sc.steel,t>13.76?1:0);
  sc.wat.setAttribute('transform',`translate(${Rr[0]} ${Rr[1]+230+Math.min(0,yw)})`);vis(sc.wat,t>16.32?1:0);
  vis(sc.ns,popIn(t,14.9));vis(sc.nw,popIn(t,17.45));
  const [sx,sy]=shake(t,13.97,14.4,12);
  cam(scaleCam,540+sx,1080+sy,lerp(.9,1.0,sm(seg(t,10.63,13.7))),lerp(-2,0,sm(seg(t,10.63,13.7))));}

/* ================= E: Solusi 1 — baja dipipihkan, dilipat jadi lambung, isinya udara ================= */
const foldCam=$('#foldCam');const fd={};const FX=540,FY=880;
const SQ=[[-70,-70],[-70,70],[70,70],[70,-70],[40,-70],[10,-70],[-10,-70],[-40,-70]];
const PL=[[-380,-12],[-380,12],[380,12],[380,-12],[230,-12],[80,-12],[-80,-12],[-230,-12]];
const UH=[[-300,-200],[-250,110],[250,110],[300,-200],[282,-200],[234,94],[-234,94],[-282,-200]];
const morph=(A,B,u)=>A.map((p,i)=>[lerp(p[0],B[i][0],u),lerp(p[1],B[i][1],u)]);
fd.sea=makeSea(foldCam);
fd.air=S('polygon',{points:'-282,-200 -234,94 234,94 282,-200',fill:'#78d3c4',opacity:0},foldCam);
fd.parts=[];for(let i=0;i<26;i++)fd.parts.push(S('circle',{r:5+rnd(i+70)*5,fill:'#cff7ee',opacity:0},foldCam));
fd.poly=S('polygon',{fill:'url(#gSteel)',stroke:'#e6eef4','stroke-width':2},foldCam);
fd.nail=nailShape(foldCam);
seaFront(fd.sea,foldCam);
fd.lu=TX('udara',0,-60,{...LBL,'font-size':48,fill:'#0c192a'},foldCam);
fd.chart=S('g',{},foldCam);S('rect',{x:-40,y:-280,width:500,height:330,rx:22,fill:'rgba(5,12,22,.82)',stroke:'rgba(120,211,196,.5)','stroke-width':3},fd.chart);
TX('ton per m³',210,-236,{...LBL,'font-size':32,fill:'#9fb1c2'},fd.chart);
fd.bars=[['baja',7.85,'#c9d5de'],['air laut',1.03,'#7fc4e6'],['kapal',7.85,'#78d3c4']].map(([n,v,c],i)=>{const x=40+i*150;const r=S('rect',{x,y:0,width:90,height:0,rx:8,fill:c},fd.chart);
  TX(n,x+45,40,{...LBL,'font-size':30,fill:'#f3f7f9'},fd.chart);const v_=TX('',x+45,0,{...NUMF,'font-size':40,fill:c},fd.chart);return {r,v_,v,x};});
fd.ref=S('line',{x1:-20,x2:440,stroke:'#7fc4e6','stroke-width':3,'stroke-dasharray':'10 8'},fd.chart);
function renderFold(t){const u1=sm(seg(t,18.6,19.6)),u2=sm(seg(t,20.4,21.6));const pts=morph(morph(SQ,PL,u1),UH,u2);
const SY=FY+lerp(500,40,eo(seg(t,21.9,23.0)));
  const fy=FY+Math.sin(R*1.3)*3*(t>23);fd.sea.set(SY,5);
  fd.poly.setAttribute('points',pts.map(p=>`${(p[0]+FX).toFixed(1)},${(p[1]+fy).toFixed(1)}`).join(' '));
  const a=sm(seg(t,21.7,22.6));fd.air.setAttribute('transform',`translate(${FX} ${fy})`);fd.air.setAttribute('opacity',a*(.42+.1*Math.sin(R*5)));
  fd.lu.setAttribute('x',FX);fd.lu.setAttribute('y',fy-70);vis(fd.lu,a);
  fd.parts.forEach((c,i)=>{const px=FX-220+rnd(i+11)*440,py=fy-180+mod(rnd(i+19)*260-R*40*(0.5+rnd(i)),260);c.setAttribute('cx',px+Math.sin(R*2+i)*10);c.setAttribute('cy',py);c.setAttribute('opacity',a*.5);});
  /* grafik massa jenis */
  const ch=sm(seg(t,23.6,24.2));fd.chart.setAttribute('transform',`translate(${FX-210} ${1330+(1-ch)*60})`);vis(fd.chart,ch);
  const K=26;fd.bars.forEach((b,i)=>{let v=b.v;if(i===2)v=lerp(7.85,.9,eo(seg(t,24.3,25.6)));const hh=v*K*ch;b.r.setAttribute('y',-hh);b.r.setAttribute('height',hh);
    b.v_.setAttribute('y',-hh-14);b.v_.textContent=i===2?(v<1?'< 1':v.toFixed(2).replace('.',',')):b.v.toFixed(2).replace('.',',');});
  fd.ref.setAttribute('y1',-1.03*K);fd.ref.setAttribute('y2',-1.03*K);
  /* paku: jatuh di samping lambung, tenggelam */
  const [ny,nr]=kf([[26.7,560,-30],[27.05,SY-10,-20],[28.2,SY+430,60]],t);fd.nail.setAttribute('transform',`translate(${FX+410} ${ny}) rotate(${nr}) scale(.7)`);vis(fd.nail,t>26.7?1:0);
  cam(foldCam,540,lerp(900,1005,sm(seg(t,21.5,23.5))),lerp(1.08,.92,sm(seg(t,19,23.5))));}

/* ================= F: Masalah 2 — kapal melayang, siapa yang nahan? ================= */
const liftCam=$('#liftCam');const lf={};
lf.sea=makeSea(liftCam);seaFront(lf.sea,liftCam);
lf.shadow=S('ellipse',{cx:540,cy:1302,rx:420,ry:26,fill:'#02080f',opacity:.45},liftCam);
lf.rope=S('line',{x1:330,y1:-400,x2:330,y2:0,stroke:'#c9d5de','stroke-width':8,'stroke-dasharray':'26 14'},liftCam);
lf.pillar=S('rect',{x:700,width:70,fill:'url(#gConc)'},liftCam);
lf.ship=makeShip(liftCam);
lf.arw=arrow(liftCam,'#ffb547',26);lf.lab=TX('100.000 ton',0,0,{...NUMF,'font-size':70,fill:'#ffb547'},liftCam);
lf.x1=cross(liftCam);lf.x1.setAttribute('id','lfx1');lf.x2=cross(liftCam);
function renderLift(t){const SY=1300;lf.sea.set(SY,6);const y=880+Math.sin(R*1.1)*10;
  lf.ship.setAttribute('transform',`translate(540 ${y}) rotate(${Math.sin(R*.8)*1.2})`);
  const a=eo(seg(t,28.9,29.8));lf.arw.set(540,y+70,a*260,1);lf.lab.setAttribute('x',540);lf.lab.setAttribute('y',y+440);vis(lf.lab,a);lf.arw.g.parentNode.appendChild(lf.arw.g);
  const r=sm(seg(t,31.3,31.7));lf.rope.setAttribute('y1',y-270);lf.rope.setAttribute('y2',lerp(y-270,y-110,r));vis(lf.rope,r);
  lf.x1.setAttribute('transform',`translate(330 ${y-190}) scale(${popIn(t,31.85)})`);vis(lf.x1,t>31.85?1:0);
  const pv=sm(seg(t,32.18,32.5));lf.pillar.setAttribute('y',lerp(SY,y+60,pv));lf.pillar.setAttribute('height',Math.max(0,SY-lerp(SY,y+60,pv)));vis(lf.pillar,pv);
  lf.x2.setAttribute('transform',`translate(735 ${(y+SY)/2+20}) scale(${popIn(t,32.75)})`);vis(lf.x2,t>32.75?1:0);
  cam(liftCam,540,960,lerp(.86,.95,sm(seg(t,28.29,33.4))),lerp(1.5,-1,sm(seg(t,28.29,33.4))));}

/* ================= G: Solusi 2 — kapal nyelup, air tersingkir = berapa kolam, dorong ke atas ================= */
const dispCam=$('#dispCam');const dp={};const DSY=900;
dp.sea=makeSea(dispCam);
dp.ghost=S('path',{d:BELOW+' M-441 0 L433 0 L433 6 L-441 6 Z',fill:'#7fdcf5',opacity:0,stroke:'#e9fbff','stroke-width':4},dispCam);
dp.ship=makeShip(dispCam);seaFront(dp.sea,dispCam);
dp.splash=[];for(let i=0;i<22;i++)dp.splash.push(S('circle',{r:5+rnd(i+90)*8,fill:'#d9f6ff'},dispCam));
dp.rul=S('g',{},dispCam);S('rect',{x:0,y:0,width:6,height:60,fill:'#ffb547'},dp.rul);[0,20,40,60].forEach(y=>S('rect',{x:-10,y:y-2,width:26,height:4,fill:'#ffb547'},dp.rul));
dp.rl=TX('12 m',60,44,{...NUMF,'font-size':60,fill:'#ffb547','text-anchor':'start'},dp.rul);
dp.pools=[];for(let i=0;i<39;i++){const c=i%8,r=Math.floor(i/8);const g=S('g',{},dispCam);S('rect',{x:-44,y:-24,width:88,height:48,rx:6,fill:'#2b8fbf',stroke:'#cdf3ff','stroke-width':3},g);
  for(let k=1;k<4;k++)S('line',{x1:-40,x2:40,y1:-24+k*12,y2:-24+k*12,stroke:'#e9fbff','stroke-width':2,opacity:.6},g);dp.pools.push({g,x:540+(c-3.5)*112,y:1150+r*66});}
dp.down=arrow(dispCam,'#ffb547',26);dp.up=arrow(dispCam,'#78d3c4',26);
dp.ld=TX('berat kapal',0,0,{...LBL,'font-size':40,fill:'#ffb547'},dispCam);dp.lu=TX('dorongan air',0,0,{...LBL,'font-size':40,fill:'#78d3c4'},dispCam);
dp.eq=TX('=',0,0,{...NUMF,'font-size':150,fill:'#f3f7f9'},dispCam);
function renderDisp(t){dp.sea.set(DSY,6);const land=eo(seg(t,33.5,35.0));const y=lerp(DSY-260,DSY,land)+Math.sin(R*1.3)*3*(t>35);
  dp.ship.setAttribute('transform',`translate(540 ${y})`);
  const su=seg(t,34.55,35.6);dp.splash.forEach((c,i)=>{const a=-Math.PI*(.1+.8*rnd(i+5)),v=160+rnd(i+8)*260,side=i%2?1:-1;
    c.setAttribute('cx',540+side*(300+rnd(i)*160)+Math.cos(a)*v*su*side*.4);c.setAttribute('cy',DSY-Math.sin(-a)*v*su+600*su*su);c.setAttribute('opacity',su>0&&su<1?(1-su):0);});
  const ru=sm(seg(t,36.6,37.0));dp.rul.setAttribute('transform',`translate(${540+455} ${y})`);vis(dp.rul,ru*(1-sm(seg(t,38.0,38.3))));
  /* air yang disingkirkan: bayangan bentuk lambung terangkat keluar, lalu jadi kolam */
  const g1=sm(seg(t,38.07,38.6)),g2=sm(seg(t,38.6,39.3));dp.ghost.setAttribute('transform',`translate(540 ${DSY+g2*240}) scale(${1-g2*.15})`);
  dp.ghost.setAttribute('opacity',g1*.85*(1-sm(seg(t,39.15,39.5))));
  dp.pools.forEach((p,i)=>{const t0=39.2+i*.045,u=popIn(t,t0,.3);p.g.setAttribute('transform',`translate(${p.x} ${p.y}) scale(${u})`);vis(p.g,(t>t0?1:0)*(1-sm(seg(t,41.4,41.8))));});
  /* panah: berat ke bawah, dorongan air ke atas, sama panjang */
  const a=eo(seg(t,41.7,42.4)),b=eo(seg(t,42.1,43.4));dp.down.set(420,y-120,a*230,1);dp.up.set(660,y+260,b*230,-1);
  dp.ld.setAttribute('x',420);dp.ld.setAttribute('y',y-150);vis(dp.ld,a);dp.lu.setAttribute('x',660);dp.lu.setAttribute('y',y+320);vis(dp.lu,b);
  dp.eq.setAttribute('x',540);dp.eq.setAttribute('y',y+170);vis(dp.eq,popIn(t,43.6));
  [dp.down.g,dp.up.g,dp.ld,dp.lu,dp.eq].forEach(e=>dispCam.appendChild(e));
  const zu=sm(seg(t,35.4,36.8))*(1-sm(seg(t,37.9,38.6))),zo=sm(seg(t,37.9,38.8))*(1-sm(seg(t,41.3,41.9)));
  cam(dispCam,540+255*zu,lerp(lerp(860,900,sm(seg(t,35.5,37))),1050,zo),lerp(lerp(.95,1.3,zu),.92,zo));}

/* ================= H: Masalah/Solusi 3 — lambung bocor vs ruang kedap air (potongan memanjang) ================= */
const leakCam=$('#leakCam');const lk={};const LSY=1000;
lk.sea=makeSea(leakCam);
lk.ship=S('g',{},leakCam);
S('path',{d:HULL,fill:'url(#gSteel)'},lk.ship);
lk.cp=S('clipPath',{id:'hullIn'},defs);S('path',{d:'M-428 -76 L-432 -30 L-418 18 L-392 44 L296 44 L370 26 L424 -6 L452 -76 Z'},lk.cp);
lk.in=S('g',{'clip-path':'url(#hullIn)'},lk.ship);
S('rect',{x:-460,y:-90,width:940,height:150,fill:'#0b1a2b'},lk.in);
lk.glow=[];lk.water=S('rect',{x:-460,y:60,width:940,height:0,fill:'url(#gWat)'},lk.in);
const BH=[-330,-220,-110,0,110,220,330];
lk.cw=S('rect',{x:220,y:60,width:110,height:0,fill:'url(#gWat)'},lk.in);
for(let i=0;i<=BH.length;i++){const x0=i?BH[i-1]:-460,x1=i<BH.length?BH[i]:480;lk.glow.push(S('rect',{x:x0+6,y:-80,width:x1-x0-12,height:130,fill:'#78d3c4',opacity:0},lk.in));}
lk.bh=BH.map(x=>S('rect',{x:x-5,y:-80,width:10,height:0,fill:'#c9d5de'},lk.in));
lk.door=S('rect',{x:211,y:-20,width:18,height:0,fill:'#ffb547'},lk.in);
S('path',{d:'M-470 -96 L486 -96 L500 -78 L-462 -76 Z',fill:'#4d5c6a'},lk.ship);S('path',{d:'M150 -96 L150 -174 L206 -174 L220 -132 L220 -96 Z',fill:'url(#gHull)'},lk.ship);
lk.hole=S('path',{d:'M262 40 l12 -14 l8 12 l12 -16 l10 18 l-8 10 Z',fill:'#e5484d'},lk.ship);
lk.jet=[];for(let i=0;i<16;i++)lk.jet.push(S('circle',{r:4+rnd(i+33)*6,fill:'#bdf0ff'},lk.ship));
seaFront(lk.sea,leakCam);
lk.ring=S('circle',{r:40,fill:'none',stroke:'#78d3c4','stroke-width':6,opacity:0},leakCam);
function renderLeak(t){const sol=t>=51.8;lk.sea.set(LSY,6);
  let dy=0,rot=0,lvl=0;
  if(!sol){lvl=eo(seg(t,48.0,51.6));dy=lerp(0,150,ei(seg(t,48.4,51.7)));rot=lerp(0,7,sm(seg(t,48.4,51.7)));}
  else{const c=sm(seg(t,55.9,57.2));dy=c*12;rot=c*.9;}
  lk.ship.setAttribute('transform',`translate(540 ${LSY+dy+Math.sin(R*1.3)*3}) rotate(${rot}) scale(1.02)`);
  lk.water.setAttribute('y',60-lvl*140);lk.water.setAttribute('height',lvl*140);
  const holeOn=!sol?t>46.65:t>55.76;vis(lk.hole,holeOn?1:0);
  const jt=!sol?seg(t,46.7,51.6):seg(t,55.8,57.2);lk.jet.forEach((c,i)=>{const ph=mod(R*1.8+rnd(i),1);c.setAttribute('cx',278+Math.sin(i)*10);c.setAttribute('cy',40-ph*90*(1-.3*rnd(i+2)));c.setAttribute('opacity',jt>0&&jt<1?(1-ph)*.9:0);});
  lk.bh.forEach((b,i)=>{const u=sol?sm(seg(t,52.4+i*.25,52.8+i*.25)):0;b.setAttribute('y',50-130*u);b.setAttribute('height',130*u);});
  const cu=sol?sm(seg(t,55.9,57.0)):0;lk.cw.setAttribute('y',60-cu*80);lk.cw.setAttribute('height',cu*80);
  const du=sol?eo(seg(t,56.89,57.25)):0;lk.door.setAttribute('height',du*60);vis(lk.door,sol&&t>56.8?1:0);
  lk.ring.setAttribute('cx',540+220*1.02);lk.ring.setAttribute('cy',LSY+dy+10);lk.ring.setAttribute('r',40+eo(seg(t,56.89,57.6))*90);vis(lk.ring,sol?(1-seg(t,56.89,57.6))*(t>56.89):0);
  lk.glow.forEach((g,i)=>vis(g,sol&&i!==6?sm(seg(t,57.89+i*.06,58.4+i*.06))*(.25+.08*Math.sin(R*5+i)):0));
  if(!sol)cam(leakCam,lerp(540,600,sm(seg(t,45.62,51.6))),lerp(990,1040,sm(seg(t,47,51.6))),lerp(.98,1.12,sm(seg(t,45.62,51.6))),lerp(0,1.5,sm(seg(t,48,51.6))));
  else cam(leakCam,lerp(540,600,sm(seg(t,55.2,56.5))),1000,lerp(.96,1.1,sm(seg(t,55.2,56.8)))-sm(seg(t,57.6,59.5))*.12);}

Object.assign(RENDER,{sea:renderSea,nail:renderNail,cut:renderCut,scale:renderScale,fold:renderFold,lift:renderLift,disp:renderDisp,leak:renderLeak});

/* hero ending: kapal induk kecil lewat di rel */
function shipHero(layer){const h=S('g',{},layer);const s=makeShip(h,{plain:true});s.setAttribute('transform','translate(0 -30) scale(.32)');
  return {update(p){h.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1398)`);h.setAttribute('opacity',p>0&&p<1?1:0);}};}

/* ---------- ketukan teks ---------- */
tl.fromTo('#tNum',{scale:1.22},{scale:1,duration:.4,ease:'expo.out'},0);tl.to('#tNum',{opacity:0,y:-60,filter:'blur(12px)',duration:.3,ease:'power2.in'},1.55);
pop('#tNgapung',1.72,2.9);
pop('#tFord',3.06,4.95);tl.fromTo('#tInduk',{opacity:0,y:20},{opacity:1,y:0,duration:.4},3.4);
say('#tPaku',5.12,7.6,.07);
say('#tBeda',7.73,9.2,.07);pop('#tRuang',9.34,10.45);
tag(1,10.63,18.37,28.0);say('#tBerat',11.6,13.6,.07);
pop('#tVs',15.0,18.2);tl.to('#tVs2',{opacity:1,duration:.3},17.45);
say('#tLambung',18.98,21.55,.07);pop('#tUdara',21.67,23.55);say('#tRata',23.7,26.55,.07);slam('#tRongga',26.7,28.1);
tag(2,28.29,33.39,45.4);say('#tNahan',29.25,31.15,.07);slam('#tTali',31.3,33.2);
say('#tAir',34.3,36.55,.07);pop('#t12',36.72,37.95);count('#n12',36.75,.8,12);
pop('#tKolam',39.12,41.5);count('#n39',39.15,1.8,39);
say('#tDorong',41.65,43.45,.07);pop('#tSama',43.6,45.4);
tag(3,45.62,51.8,59.7);slam('#tBocor',46.65,47.95);say('#tGanti',48.03,51.6,.07);
say('#tSekat',52.39,55.6,.07);slam('#tTutup',56.89,57.8);pop('#tAman',57.89,59.75);
say('#tRecap',59.94,62.7,.07);
endcard({at:ENDCARD_AT,makeHero:shipHero});

/* ---------- light leak (porting dari tes HyperFrames): pembuka + tiap ganti Masalah/Solusi ---------- */
const LEAKS=[[-0.15,1.4,.6,1]].concat([10.63,18.37,28.29,33.39,45.62,51.8,59.94,ENDCARD_AT].map((T,i)=>[T-.5,1.4,.5,i%2?1:-1]));
const lkEl=$('#leak'),lkA=$('#lkA'),lkR=$('#lkR'),lkG=$('#lkG');
const sio=u=>.5-.5*Math.cos(Math.PI*clamp(u,0,1));
function leakUpd(t){const L=LEAKS.find(l=>t>=l[0]&&t<l[0]+l[1]);if(!L){lkEl.style.opacity=0;return;}
  const p=(t-L[0])/L[1],k=L[2];let o;
  if(p<.08)o=0;else if(p<.32)o=.9*Math.sin(Math.PI/2*(p-.08)/.24);else if(p<.42)o=.9;else if(p<.62)o=lerp(.9,.46,sio((p-.42)/.2));else if(p<.68)o=.46;else o=.46*(1-(1-Math.cos(Math.PI/2*clamp((p-.68)/.26,0,1))));
  lkEl.style.opacity=o*k;lkEl.style.transform=`scaleX(${L[3]})`;const e=sio(p);
  lkA.style.transform=`translateX(${lerp(-20,18,e)}%) scale(${lerp(.92,1.1,e)}) rotate(${lerp(-4,2,e)}deg)`;
  lkR.style.transform=`translate(${lerp(20,-16,e)}%,${lerp(-8,8,e)}%) scale(${lerp(1.08,.94,e)})`;
  lkG.style.transform=`translateX(${lerp(-28,24,e)}%) rotate(${lerp(-6,4,e)}deg)`;}
for(const k in RENDER){const f=RENDER[k];RENDER[k]=t=>{f(t);leakUpd(t);};}
