/* ===== Episode 06 — Tol Layang MBZ: rig & adegan ===== */
const OX=540,OY=1000;
lg('gAsph',[[0,'#46535f'],[1,'#252e38']]);
lg('gBox',[[0,'#8fb3cf'],[.5,'#5d84a6'],[1,'#3c5d7c']]);
lg('gOil',[[0,'#ffd36b'],[1,'#e09a2c']]);
lg('gNight',[[0,'#02060c'],[1,'rgba(10,26,46,0)']]);
const CARC=['#e5484d','#f3f7f9','#ffb547','#78d3c4','#9fb1c2','#5b8fd6'];
const cam=(el,cx,cy,z,rot=0,ox=OX,oy=OY)=>el.setAttribute('transform',`translate(${ox} ${oy}) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`);
const shake=(t,a,b,amp)=>{const u=seg(t,a,b);if(u<=0||u>=1)return [0,0];const k=amp*(1-u);return [Math.sin(t*93)*k,Math.cos(t*71)*k];};
const vis=(e,on)=>e.setAttribute('opacity',on?1:0);
/* mobil tampak samping, (0,0) = tengah bawah roda */
function makeCar(p,c,k=1){const g=S('g',{},p);const b=S('g',{transform:`scale(${k})`},g);
  S('path',{d:'M-66 -16 L-66 -40 Q-64 -46 -56 -46 L-36 -46 L-22 -66 L28 -66 L44 -46 L60 -44 Q66 -42 66 -34 L66 -16 Z',fill:c},b);
  S('path',{d:'M-30 -46 L-18 -61 L4 -61 L4 -46 Z M10 -46 L10 -61 L25 -61 L37 -46 Z',fill:'#0f2337',opacity:.85},b);
  [-38,38].forEach(x=>{S('circle',{cx:x,cy:-14,r:15,fill:'#121b25'},b);S('circle',{cx:x,cy:-14,r:6,fill:'#9fb1c2'},b);});
  const br=S('rect',{x:-68,y:-42,width:7,height:9,rx:2,fill:'#ff5a4f',opacity:0},b);return {g,br};}
/* jalan tampak samping */
function makeRoad(p,x0,x1,y,th=40){const g=S('g',{},p);S('rect',{x:x0,y,width:x1-x0,height:th,fill:'url(#gAsph)'},g);S('rect',{x:x0,y,width:x1-x0,height:4,fill:'#7d8ea0'},g);
  S('line',{x1:x0,y1:y+th*.45,x2:x1,y2:y+th*.45,stroke:'#f3f7f9','stroke-width':5,'stroke-dasharray':'40 34','stroke-opacity':.75},g);return g;}
function makeSkyline(p,x0,x1,yb,seed=0,col='#13293f'){const g=S('g',{},p);let x=x0,i=0;while(x<x1){const w=70+rnd(i+seed)*110,h=90+rnd(i*7+seed)*230;S('rect',{x,y:yb-h,width:w-10,height:h,fill:col},g);
  for(let wy=yb-h+20;wy<yb-20;wy+=34)for(let wx=x+12;wx<x+w-26;wx+=26)if(rnd(wx*3+wy)>.55)S('rect',{x:wx,y:wy,width:12,height:16,fill:'#2a4a66',opacity:.8},g);x+=w;i++;}return g;}
function arrow(p,col,w=14){const g=S('g',{},p);const l=S('rect',{x:0,y:-w/2,width:0,height:w,rx:w/2,fill:col},g);const h=S('path',{d:`M0 ${-w*1.6} L${w*2.4} 0 L0 ${w*1.6} Z`,fill:col},g);
  return {g,set(x,y,len,ang,o=1){g.setAttribute('transform',`translate(${x} ${y}) rotate(${ang})`);l.setAttribute('width',Math.max(0,len));h.setAttribute('transform',`translate(${Math.max(0,len)} 0)`);g.setAttribute('opacity',o);}};}
function cone(p,x,y,k=1){const c=S('g',{},p);S('path',{d:'M-20 0 L-6 -52 L6 -52 L20 0 Z',fill:'#ffb547'},c);S('rect',{x:-12,y:-34,width:24,height:9,fill:'#f3f7f9'},c);S('rect',{x:-24,y:-4,width:48,height:6,rx:2,fill:'#e09a2c'},c);c.setAttribute('transform',`translate(${x} ${y}) scale(${k})`);return c;}
/* gelagar/dek tampak samping: concrete -> steel box */
function makeDeck(p,x0,x1,y,h){const g=S('g',{},p);const c=S('rect',{x:x0,y,width:x1-x0,height:h,fill:'url(#gConc)'},g);const st=S('g',{opacity:0},g);
  S('rect',{x:x0,y,width:x1-x0,height:h,fill:'url(#gBox)'},st);for(let x=x0;x<x1;x+=34)S('rect',{x,y:y+6,width:4,height:h-12,fill:'#2f4b66',opacity:.7},st);
  S('rect',{x:x0,y,width:x1-x0,height:7,fill:'#c9d7e3'},st);S('rect',{x:x0,y:y+h-7,width:x1-x0,height:7,fill:'#2f4b66'},st);
  S('rect',{x:x0,y:y-10,width:x1-x0,height:10,fill:'#3c4855'},g);return {g,c,st};}

/* ---------- rig perspektif: melihat sepanjang jalan tol (X kiri-kanan, Y naik, Z menjauh; meter) ---------- */
const PV={hor:860,K:320,H:5};
const P=(X,Y,Z)=>[540+X*PV.K/Z,PV.hor+(PV.H-Y)*PV.K/Z];
const pts=a=>a.map(q=>P(...q).map(v=>v.toFixed(1)).join(',')).join(' ');
function makePersp(p,{night=false,seed=0}={}){const o={};const g=S('g',{},p);o.g=g;
  if(night){S('rect',{x:-1200,y:-1400,width:3500,height:PV.hor+1400,fill:'url(#gNight)'},g);
    for(let i=0;i<70;i++)S('circle',{cx:-300+rnd(i+3)*1700,cy:-200+rnd(i+9)*(PV.hor+50),r:1.5+rnd(i)*2.5,fill:'#f3f7f9',opacity:.25+rnd(i+1)*.6},g);
    o.moon=S('circle',{cx:860,cy:640,r:56,fill:'#fff4d6',filter:'url(#glowF)'},g);}
  else makeSkyline(g,-700,1800,PV.hor+2,seed,'#132a40');
  S('polygon',{points:pts([[-90,0,2.2],[90,0,2.2],[90,0,500],[-90,0,500]]),fill:night?'#0a1520':'#1b2a22'},g);
  S('polygon',{points:pts([[-15.5,0,2.2],[15.5,0,2.2],[15.5,0,500],[-15.5,0,500]]),fill:night?'#141c25':'#2a333d'},g);
  S('polygon',{points:pts([[-1,0,2.2],[1,0,2.2],[1,0,500],[-1,0,500]]),fill:night?'#25313c':'#56636f'},g);
  [-15,-1,1,15].forEach(X=>{const a=P(X,0,2.2),b=P(X,0,500);S('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#c8d3dc','stroke-width':4,'stroke-opacity':.7},g);});
  [-11.5,-8,-4.5,4.5,8,11.5].forEach(X=>{for(let Z=2.4;Z<160;Z+=9){const a=P(X,0,Z),b=P(X,0,Z+4);S('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#f3f7f9','stroke-width':Math.max(1,30/Z),'stroke-opacity':.6},g);}});
  o.under=S('g',{},g);o.objs=S('g',{},g);o.items=[];
  /* mobil: tampak belakang (menjauh, lampu merah) atau depan (mendekat, lampu putih) */
  o.cars=[];const LC=[-13.25,-9.75,-6.25,-2.75,2.75,6.25,9.75,13.25];
  for(let i=0;i<34;i++){const lane=i%8,away=lane<4;const e=S('g',{},o.objs);const col=CARC[(i*5+seed)%6];
    S('rect',{x:-.95,y:-1.55,width:1.9,height:1.25,rx:.25,fill:col},e);S('rect',{x:-.75,y:-1.45,width:1.5,height:.5,rx:.12,fill:'#0f2337',opacity:.9},e);
    S('rect',{x:-1,y:-.45,width:2,height:.3,rx:.1,fill:'#121b25'},e);
    const lt=[-.7,.7].map(x=>S('rect',{x:x-.18,y:-.85,width:.36,height:.2,rx:.06,fill:away?'#ff5a4f':'#fff6d8',opacity:away?.55:.9},e));
    o.cars.push({e,lt,X:LC[lane],lane,away,z0:rnd(i*7+seed)*150,v:(away?1:-1)*(14+rnd(i+seed*3)*7)});o.items.push({e,z:0});}
  o.sync=()=>{o.items.sort((a,b)=>b.z-a.z);o.items.forEach(it=>o.objs.appendChild(it.e));};
  /* kotak 3D sederhana di atas tanah: tampak muka (Z0), bawah (kalau di atas mata), samping (kalau di luar sumbu) */
  o.box=(fill,side='#5f6f7e',bot='#4b5a69')=>{const e=S('g',{},o.objs);const b=S('polygon',{fill:bot},e),s=S('polygon',{fill:side},e),f=S('polygon',{fill},e);const it={e,z:0};o.items.push(it);
    it.set=(X0,X1,Y0,Y1,Z0,Z1,op=1)=>{it.z=Z0;e.setAttribute('opacity',op);f.setAttribute('points',pts([[X0,Y0,Z0],[X1,Y0,Z0],[X1,Y1,Z0],[X0,Y1,Z0]]));
      b.setAttribute('points',Y0>PV.H?pts([[X0,Y0,Z0],[X1,Y0,Z0],[X1,Y0,Z1],[X0,Y0,Z1]]):'');
      const sx=X1<0?X1:(X0>0?X0:null);s.setAttribute('points',sx===null?'':pts([[sx,Y0,Z0],[sx,Y1,Z0],[sx,Y1,Z1],[sx,Y0,Z1]]));};return it;};
  /* mobil bergerak; brake(t) -> 0..1 berhenti; laneOn(lane) -> tampil */
  o.drive=(Rt,{laneOn=()=>true,brake=0}={})=>{o.cars.forEach(c=>{const Z=c.away?mod(c.z0+c.v*Rt,156)+3.2:mod(c.z0+c.v*Rt,156)+3.2;const on=laneOn(c.lane)&&Z>3.3&&Z<150;
    const it=o.items.find(q=>q.e===c.e);it.z=Z;c.e.setAttribute('transform',`translate(${P(c.X,0,Z).join(' ')}) scale(${PV.K/Z})`);c.e.setAttribute('opacity',on?Math.min(1,(150-Z)/30):0);
    c.lt.forEach(l=>l.setAttribute('opacity',c.away?(.5+.5*brake):.9));});};
  return o;}
/* waktu efektif mobil: melambat lalu berhenti setelah tb */
const slowR=(Rv,tb,k=1.6)=>Rv<tb?Rv:tb+(1-Math.exp(-(Rv-tb)*k))/k;

/* ================= A: hook — tol bawah padat, tol layang tumbuh di atasnya (juga dipakai di penutup) ================= */
const hookCam=$('#hookCam');const hk={};
{const g=hookCam;makeSkyline(g,-900,2000,1200,3);S('rect',{x:-900,y:1240,width:2900,height:900,fill:'#0e1a26'},g);makeRoad(g,-900,2000,1200);
  hk.lo=[];for(let i=0;i<16;i++)hk.lo.push({c:makeCar(g,CARC[i%6],.9),x0:i*190+rnd(i)*60,v:420+rnd(i+4)*160,dir:i%2?1:-1});
  hk.streak=S('g',{},g);hk.st=[];for(let i=0;i<14;i++)hk.st.push(S('rect',{x:0,y:1080+rnd(i+2)*110,width:160+rnd(i)*240,height:4,rx:2,fill:'#f3f7f9',opacity:.0},hk.streak));
  hk.piers=[];for(let i=0;i<8;i++){const x=-720+i*360;const pg=S('g',{},g);S('rect',{x:x-24,y:0,width:48,height:380,fill:'url(#gConc)'},pg);S('rect',{x:x-90,y:-6,width:180,height:34,rx:4,fill:'#9fb1c2'},pg);hk.piers.push({pg,x});}
  hk.deckClip=S('clipPath',{id:'hkClip'},defs);hk.dc=S('rect',{x:-900,y:700,width:0,height:200},hk.deckClip);
  const dg=S('g',{'clip-path':'url(#hkClip)'},g);hk.deck=makeDeck(dg,-900,2000,785,40);hk.deck.st.setAttribute('opacity',1);
  hk.hi=[];for(let i=0;i<9;i++)hk.hi.push({c:makeCar(dg,CARC[(i+3)%6],.75),x0:i*330,v:360+rnd(i+9)*120,dir:i%2?1:-1});
  hk.bar=S('g',{},g);for(let k=0;k<6;k++)S('rect',{x:-150+k*50,y:-74,width:50,height:28,fill:k%2?'#f3f7f9':'#e5484d'},hk.bar);
  [-140,140].forEach(x=>S('rect',{x:x-6,y:-74,width:12,height:74,fill:'#9fb1c2'},hk.bar));
  hk.x=S('g',{},g);S('circle',{r:120,fill:'none',stroke:'#e5484d','stroke-width':18},hk.x);S('path',{d:'M-84 -84 L84 84',stroke:'#e5484d','stroke-width':18,'stroke-linecap':'round'},hk.x);
  hk.dim=S('g',{},g);hk.dimL=S('line',{x1:0,y1:735,x2:0,y2:735,stroke:'#78d3c4','stroke-width':6},hk.dim);
  hk.dimA=S('path',{fill:'#78d3c4'},hk.dim);}
function renderHook(t){const late=t>86;
  const vR=late?R:R;hk.lo.forEach((o,i)=>{const x=mod(o.x0+o.dir*o.v*vR,3040)-900;o.c.g.setAttribute('transform',`translate(${x} 1200) scale(${o.dir} 1)`);});
  hk.st.forEach((s,i)=>{const x=mod(rnd(i)*3000+(i%2?1:-1)*1900*R,3000)-900;s.setAttribute('x',x);s.setAttribute('opacity',(1-seg(t,1.6,2.6))*(.35+.35*rnd(i+5)));});
  hk.piers.forEach((p,i)=>{const u=late?1:eo(seg(t,4.3+i*.09,5.1+i*.09));p.pg.setAttribute('transform',`translate(0 ${1200-380*u})`);p.pg.setAttribute('opacity',u>0?1:0);});
  const d=late?1:sm(seg(t,5.0,6.8));hk.dc.setAttribute('width',2900*d);
  hk.hi.forEach((o,i)=>{const x=mod(o.x0+o.dir*o.v*R,3000)-900;o.c.g.setAttribute('transform',`translate(${x} 775) scale(${o.dir} 1)`);o.c.g.setAttribute('opacity',late||t>7.5?1:0);});
  const bu=eo(seg(t,2.25,2.7)),bx=1-ei(seg(t,3.9,4.3));hk.bar.setAttribute('transform',`translate(540 ${1200-300*(1-bu)})`);hk.bar.setAttribute('opacity',t>2.2&&t<4.3?1:0);
  const xu=bk(seg(t,2.9,3.25));hk.x.setAttribute('transform',`translate(540 1160) scale(${xu*bx})`);hk.x.setAttribute('opacity',t>2.9&&t<4.3?1:0);
  const du=eo(seg(t,7.05,7.9));hk.dimL.setAttribute('x1',540-470*du);hk.dimL.setAttribute('x2',540+470*du);hk.dimA.setAttribute('d',`M${540-470*du} 735 l26 -16 v32 Z M${540+470*du} 735 l-26 -16 v32 Z`);hk.dim.setAttribute('opacity',du*(1-seg(t,8.4,8.8)));
  const [sx,sy]=shake(t,0,.55,9),[bx2,by2]=shake(t,2.9,3.4,7);
  const k=late?kf([[86.79,540,1000,.78],[90.5,540,990,.9]],t):kf([[0,560,1160,2.15],[.45,540,1130,1.55],[3.9,540,1120,1.42],[4.6,540,1010,.92],[8.6,540,1000,.95],[12.9,540,990,.8]],t);
  cam(hookCam,k[0]+sx+bx2,k[1]+sy+by2,k[2]*(1+Math.sin(R*.8)*.004));}

/* ================= B: Masalah 1 — kepala tiang melintang menutup lajur (perspektif) ================= */
const crossCam=$('#crossCam');const cr=makePersp(crossCam,{seed:2});
cr.col=cr.box('url(#gConc)');cr.head=cr.box('#b4c1cc','#8a99a8','#7c8d9d');cr.sc=S('g',{},cr.objs);cr.items.push({e:cr.sc,z:9.5});
cr.poles=[-14,-11,-8,-5,-2.2,2.2,5,8,11,14].map(X=>S('line',{stroke:'#ffb547','stroke-width':6},cr.sc));
cr.brace=[0,1,2,3,4,5,6,7].map(()=>S('line',{stroke:'#e09a2c','stroke-width':4},cr.sc));
function renderCross(t){const ZP=10;const up=eo(seg(t,15.3,16.4));cr.col.set(-.9,.9,0,14*up,ZP-.9,ZP+.9);
  const w=14*eo(seg(t,16.6,18.6));cr.head.set(-Math.max(.95,w),Math.max(.95,w),14,16,ZP-1.1,ZP+1.1,up>.98?1:0);
  const su=seg(t,19.3,20.3);cr.poles.forEach((l,i)=>{const X=[-14,-11,-8,-5,-2.2,2.2,5,8,11,14][i];const a=P(X,0,ZP),b=P(X,14*eo(seg(t,19.3+i*.05,19.9+i*.05)),ZP);
    l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);l.setAttribute('stroke-width',5);});
  cr.brace.forEach((l,i)=>{const sideL=i<4,X0=sideL?-14+i*3:2.2+(i-4)*3,a=P(X0,2+((i%2)?6:0),ZP),b=P(X0+3,8+((i%2)?-6:0)+((i%2)?6:0),ZP);l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);});
  cr.sc.setAttribute('opacity',su>0?1:0);
  const br=sm(seg(t,20.4,21.4));cr.drive(slowR(R,20.4),{brake:br});cr.sync();
  const [sx,sy]=shake(t,20.35,21.1,8);const k=kf([[12.99,540,900,1.18],[15.3,540,880,1.08],[18.8,540,860,.98],[22.2,540,900,1.04]],t);cam(crossCam,k[0]+sx,k[1]+sy,k[2]);}

/* ================= C: Solusi 1 — tampak atas: kepala tiang dicor sejajar, diangkat, diputar 90° ================= */
const topCam=$('#topCam');const tp={};
{const g=topCam;S('rect',{x:-600,y:-400,width:2300,height:2800,fill:'#1b2a22'},g);S('rect',{x:70,y:-400,width:940,height:2800,fill:'#2a333d'},g);S('rect',{x:500,y:-400,width:80,height:2800,fill:'#56636f'},g);
  [70,500,580,1010].forEach(x=>S('rect',{x:x-3,y:-400,width:6,height:2800,fill:'#c8d3dc',opacity:.7},g));
  [175,280,395,685,790,905].forEach(x=>{for(let y=-400;y<2400;y+=110)S('rect',{x:x-3,y,width:6,height:55,fill:'#f3f7f9',opacity:.55},g);});
  tp.cars=[];const LX=[122,227,342,447,632,737,852,957];for(let i=0;i<30;i++){const lane=i%8,down=lane<4;const c=S('g',{},g);
    S('rect',{x:-26,y:-48,width:52,height:96,rx:12,fill:CARC[(i*7)%6]},c);S('rect',{x:-20,y:down?8:-30,width:40,height:22,rx:5,fill:'#0f2337',opacity:.85},c);S('rect',{x:-20,y:down?-34:14,width:40,height:14,rx:4,fill:'#0f2337',opacity:.6},c);
    tp.cars.push({c,x:LX[lane],y0:rnd(i*3+1)*2800,v:(down?1:-1)*(330+rnd(i+2)*140)});}
  tp.sh=S('rect',{x:-350,y:-40,width:700,height:80,rx:6,fill:'#000',opacity:.35},g);
  tp.head=S('g',{},g);tp.form=S('rect',{x:-360,y:-46,width:720,height:92,rx:6,fill:'none',stroke:'#ffb547','stroke-width':8,'stroke-dasharray':'26 14'},tp.head);
  tp.conc=S('rect',{x:-350,y:-40,width:700,height:80,rx:6,fill:'url(#gConc)'},tp.head);tp.cl=S('clipPath',{id:'tpClip'},defs);tp.clr=S('rect',{x:-360,y:-50,width:0,height:100},tp.cl);tp.conc.setAttribute('clip-path','url(#tpClip)');
  S('rect',{x:-350,y:-6,width:700,height:12,fill:'#8a99a8',opacity:.6},tp.head);
  tp.disc=S('circle',{r:46,fill:'#9fb1c2',stroke:'#0c192a','stroke-width':6},tp.head);
  tp.rotA=S('path',{d:'M 0 -150 A 150 150 0 0 1 150 0',fill:'none',stroke:'#78d3c4','stroke-width':12,'stroke-linecap':'round'},g);tp.rotH=S('path',{d:'M0 0 l-22 -14 v28 Z',fill:'#78d3c4'},g);}
function renderTop(t){tp.cars.forEach(o=>{const y=mod(o.y0+o.v*R,2800)-400;o.c.setAttribute('transform',`translate(${o.x} ${y})`);});
  const rot=t<31?0:90*eo(seg(t,31.15,32.9));const lift=t<31?0:1-sm(seg(t,33.0,33.6));
  const cast=sm(seg(t,23.2,25.9));const second=t>=31;
  tp.clr.setAttribute('width',720*(second?1:cast));tp.form.setAttribute('opacity',second?0:(1-seg(t,26.0,26.3)));
  const hx=540,hy=1040;tp.head.setAttribute('transform',`translate(${hx} ${hy}) rotate(${90+rot})`);
  tp.sh.setAttribute('transform',`translate(${hx+14+26*lift} ${hy+18+26*lift}) rotate(${90+rot})`);tp.sh.setAttribute('opacity',(second?1:cast)*.35);
  const ru=seg(t,31.1,33.0);tp.rotA.setAttribute('transform',`translate(${hx} ${hy}) rotate(${-90+rot})`);tp.rotA.setAttribute('opacity',ru>0&&ru<1?1:0);tp.rotA.setAttribute('d','M 0 -150 A 150 150 0 0 1 150 0');
  tp.rotH.setAttribute('transform',`translate(${hx} ${hy}) rotate(${rot}) translate(150 0) rotate(90)`);tp.rotH.setAttribute('opacity',ru>0&&ru<1?1:0);
  const k=second?kf([[31.09,540,1000,1.0],[33.2,540,1010,.9],[36.6,540,1000,.86]],t):kf([[22.21,540,1060,1.12],[26.3,540,1000,.94]],t);cam(topCam,k[0],k[1],k[2],second?-4+4*seg(t,31,36):0);}

/* ================= D: Solusi 1 — close-up dua piringan & oli ================= */
const discCam=$('#discCam');const dc={};
{const g=discCam;S('rect',{x:340,y:1060,width:400,height:900,fill:'url(#gConc)'},g);S('rect',{x:340,y:1060,width:400,height:14,fill:'#5d6c7b'},g);
  dc.low=S('rect',{x:400,y:1000,width:280,height:60,rx:6,fill:'url(#gSteel)'},g);
  dc.top=S('g',{},g);S('rect',{x:-300,y:790,width:1680,height:150,fill:'url(#gConc)'},dc.top);S('rect',{x:-300,y:790,width:1680,height:16,fill:'#e6eef4',opacity:.5},dc.top);
  S('rect',{x:400,y:940,width:280,height:60,rx:6,fill:'url(#gSteel)'},dc.top);
  dc.oil=S('rect',{x:404,y:996,width:272,height:8,fill:'url(#gOil)'},g);
  dc.pump=S('g',{},g);S('rect',{x:20,y:1110,width:190,height:150,rx:18,fill:'#2b3e52',stroke:'#4f667d','stroke-width':6},dc.pump);S('rect',{x:50,y:1140,width:130,height:40,rx:8,fill:'#ffb547'},dc.pump);
  dc.pipe=S('path',{d:'M210 1185 H300 Q340 1185 340 1145 V1030 H400',fill:'none',stroke:'#3d5063','stroke-width':26,'stroke-linejoin':'round'},g);
  dc.flow=S('path',{d:'M210 1185 H300 Q340 1185 340 1145 V1030 H400',fill:'none',stroke:'#ffd36b','stroke-width':12,'stroke-dasharray':'26 22','stroke-linecap':'round'},g);
  dc.up=[440,540,640].map(()=>arrow(g,'#78d3c4',16));
  dc.lp=S('g',{},g);TX('piringan',760,1012,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':44,fill:'#f3f7f9'},dc.lp);S('line',{x1:700,y1:1000,x2:750,y2:1000,stroke:'#f3f7f9','stroke-width':4},dc.lp);
  dc.lo=S('g',{},g);TX('oli',150,980,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':48,fill:'#ffd36b'},dc.lo);}
function renderDisc(t){const fl=seg(t,26.6,28.6);dc.flow.setAttribute('stroke-dashoffset',-R*160);dc.flow.setAttribute('opacity',sm(fl)*(1-seg(t,30.6,31)));
  const lift=28*eo(seg(t,28.5,30.0));dc.top.setAttribute('transform',`translate(0 ${-lift})`);dc.oil.setAttribute('y',996-lift);dc.oil.setAttribute('height',8+lift);dc.oil.setAttribute('opacity',sm(seg(t,27.2,27.9)));
  const au=seg(t,28.5,30.4);dc.up.forEach((a,i)=>a.set([440,540,640][i],880-lift-20*Math.sin(R*6+i),90*eo(au),-90,au>0?1-seg(t,30.4,30.9):0));
  dc.lp.setAttribute('opacity',sm(seg(t,27.5,28.0)));dc.lo.setAttribute('opacity',sm(seg(t,26.6,27.1)));
  const k=kf([[26.37,540,1060,1.25],[28.4,500,1040,1.05],[31.0,540,990,1.2]],t);cam(discCam,k[0],k[1],k[2]);}

/* ================= E: Masalah/Solusi 2 — jarak tiang (tampak samping) ================= */
const piersCam=$('#piersCam');const pr={};
{const g=piersCam;makeSkyline(g,-900,2000,1240,8);S('rect',{x:-900,y:1280,width:2900,height:800,fill:'#0e1a26'},g);makeRoad(g,-900,2000,1240);
  pr.cars=[];for(let i=0;i<12;i++)pr.cars.push({c:makeCar(g,CARC[(i+1)%6],.85),x0:i*240,v:300+rnd(i+6)*90,dir:i%2?1:-1});
  pr.ghost=S('g',{},g);pr.gh=[];for(let i=0;i<14;i++)pr.gh.push(S('rect',{width:40,height:440,y:800,fill:'none',stroke:'#ffb547','stroke-width':5,'stroke-dasharray':'16 12'},pr.ghost));
  pr.pl=[];for(let i=0;i<14;i++){const pg=S('g',{},g);S('rect',{x:-22,y:800,width:44,height:440,fill:'url(#gConc)'},pg);S('rect',{x:-60,y:796,width:120,height:26,rx:4,fill:'#9fb1c2'},pg);
    const cs=S('g',{},pg);cone(cs,-70,1240,.8);cone(cs,70,1240,.8);pr.pl.push({pg,cs});}
  pr.deck=makeDeck(g,-900,2000,756,44);
  pr.dim=S('g',{},g);pr.dl=S('line',{y1:1330,y2:1330,stroke:'#78d3c4','stroke-width':6},pr.dim);pr.dt=[0,1].map(()=>S('rect',{y:1306,width:6,height:48,fill:'#78d3c4'},pr.dim));
  pr.dim2=S('g',{},g);pr.dl2=S('line',{y1:1380,y2:1380,stroke:'#ffb547','stroke-width':5,'stroke-dasharray':'14 10'},pr.dim2);}
function renderPiers(t){const sp=lerp(200,300,sm(seg(t,45.8,47.6)));const n=pr.pl.length;
  const pop=i=>bk(seg(t,38.9+i*.06,39.4+i*.06));const coneOff=1-sm(seg(t,50.9,51.8));
  pr.pl.forEach((o,i)=>{const x=540+(i-6)*sp;o.pg.setAttribute('transform',`translate(${x} 0)`);o.cs.setAttribute('opacity',Math.min(1,pop(Math.abs(i-6)))*(t<42.44?1:coneOff));o.x=x;});
  const steel=sm(seg(t,43.4,44.9));pr.deck.st.setAttribute('opacity',steel);
  const slow=t<42.44?sm(seg(t,40.1,41.2)):1-sm(seg(t,51.0,52.0));
  pr.cars.forEach((o,i)=>{const Rt=t<42.44?slowR(R,40.4,.9):R*(1)-(1-slow)*0;const x=mod(o.x0+o.dir*o.v*(t<42.44?Rt:R),3000)-900;o.c.g.setAttribute('transform',`translate(${x} 1240) scale(${o.dir} 1)`);o.c.br.setAttribute('opacity',t<42.44?slow:0);});
  const du=eo(seg(t,47.0,47.8));const xa=540,xb=540+sp;pr.dl.setAttribute('x1',xa);pr.dl.setAttribute('x2',xa+(xb-xa)*du);pr.dt[0].setAttribute('x',xa-3);pr.dt[1].setAttribute('x',xa+(xb-xa)*du-3);pr.dim.setAttribute('opacity',t>47?1:0);
  const gu=sm(seg(t,48.4,49.6))*(1-sm(seg(t,51.0,51.7)));pr.gh.forEach((r,i)=>{const x=540+(i-6)*200;r.setAttribute('x',x-20);r.setAttribute('opacity',gu*(Math.abs(((x-540)/sp)-Math.round((x-540)/sp))>.08?1:0));});
  pr.dl2.setAttribute('x1',540);pr.dl2.setAttribute('x2',540+200*eo(seg(t,49.6,50.3)));pr.dim2.setAttribute('opacity',gu);
  const k=t<42.44?kf([[36.76,540,1040,1.25],[39.0,540,1020,1.0],[42.4,540,1010,.92]],t):kf([[42.44,540,1000,.9],[46.0,600,1040,.9],[48.0,640,1080,1.0],[52.7,600,1040,.86]],t);cam(piersCam,k[0],k[1],k[2]);}

/* ================= F: Masalah 3 — crane menutup lajur (perspektif, siang) ================= */
function makeCrane(o){const c={};c.body=o.box('#ffb547','#e09a2c','#c98a26');c.cab=o.box('#ffcc6b','#e09a2c','#c98a26');
  c.boomE=S('g',{},o.objs);c.boomIt={e:c.boomE,z:0};o.items.push(c.boomIt);c.boom=S('line',{stroke:'#ffb547','stroke-width':14,'stroke-linecap':'round'},c.boomE);c.cable=S('line',{stroke:'#c8d3dc','stroke-width':3},c.boomE);
  c.gird=o.box('url(#gBox)','#3c5d7c','#2f4b66');
  c.set=(X,Z,gy,gx0,gx1,gz0,gz1)=>{c.body.set(X-2.2,X+2.2,0,2.6,Z-4,Z+4);c.cab.set(X-1.6,X+1.6,2.6,4.6,Z-1,Z+1.5);
    const a=P(X,4.2,Z),tipY=gy+8,b=P((gx0+gx1)/2,tipY,(gz0+gz1)/2);c.boom.setAttribute('x1',a[0]);c.boom.setAttribute('y1',a[1]);c.boom.setAttribute('x2',b[0]);c.boom.setAttribute('y2',b[1]);c.boom.setAttribute('stroke-width',Math.max(4,PV.K/Z*.5));
    const d=P((gx0+gx1)/2,gy+2.4,(gz0+gz1)/2);c.cable.setAttribute('x1',b[0]);c.cable.setAttribute('y1',b[1]);c.cable.setAttribute('x2',d[0]);c.cable.setAttribute('y2',d[1]);c.boomIt.z=Z-4.1;
    c.gird.set(gx0,gx1,gy,gy+2.4,gz0,gz1);};return c;}
const craneCam=$('#craneCam');const cn=makePersp(craneCam,{seed:4});
cn.pier=[18,32,46,60].map(Z=>({c:cn.box('url(#gConc)'),h:cn.box('#b4c1cc','#8a99a8','#7c8d9d'),Z}));cn.cr=makeCrane(cn);
cn.tr=cn.box('#3c4855','#2b3541','#232c36');
function renderCrane(t){cn.pier.forEach(p=>{p.c.set(-.9,.9,0,14,p.Z-.9,p.Z+.9);p.h.set(-14,14,14,16,p.Z-1.1,p.Z+1.1);});
  const lift=2.2+3*sm(seg(t,56.8,59.6));cn.cr.set(-9.5,16,lift,-6,-2,18,32);cn.tr.set(-6.5,-1.5,0,1.8,18,32,1);
  const br=sm(seg(t,57.7,58.6));cn.drive(slowR(R,57.7,1.3),{brake:br,laneOn:l=>l>=4||t<57.6||true});cn.sync();
  const [sx,sy]=shake(t,57.6,58.3,6);const k=kf([[52.75,470,830,1.75],[55.1,440,820,1.55],[59.9,450,820,1.45]],t);cam(craneCam,k[0]+sx,k[1]+sy,k[2]);}

/* ================= G: Solusi 3 — malam, 2 lajur jalan, 2 lajur ditutup, gelagar naik ================= */
const nightCam=$('#nightCam');const nt=makePersp(nightCam,{night:true,seed:6});
nt.pier=[18,32,46,60,74].map(Z=>({c:nt.box('url(#gConc)'),h:nt.box('#8d9aa6','#6b7886','#5c6876'),Z}));
nt.done=[[2,6,32,46],[2,6,46,60],[-6,-2,32,46],[-6,-2,46,60],[6,10,18,32],[-10,-6,32,46]].map(a=>({b:nt.box('url(#gBox)','#3c5d7c','#2f4b66'),a}));
nt.cr=makeCrane(nt);nt.cones=[];for(let Z=6;Z<40;Z+=3.2){const e=S('g',{},nt.objs);S('path',{d:'M-.35 0 L-.12 -.9 L.12 -.9 L.35 0 Z',fill:'#ffb547'},e);S('rect',{x:-.2,y:-.6,width:.4,height:.14,fill:'#f3f7f9'},e);const it={e,z:Z};nt.items.push(it);nt.cones.push({e,it,Z});}
nt.lamp=S('g',{},nightCam);nt.lampC=S('circle',{r:22,fill:'#ffb547',filter:'url(#glowF)'},nt.lamp);
nt.clock=S('g',{},nightCam);S('circle',{cx:0,cy:0,r:90,fill:'rgba(5,12,22,.7)',stroke:'#78d3c4','stroke-width':8},nt.clock);nt.hand=S('path',{fill:'none',stroke:'#78d3c4','stroke-width':16,'stroke-linecap':'round'},nt.clock);
function renderNight(t){nt.pier.forEach(p=>{p.c.set(-.9,.9,0,14,p.Z-.9,p.Z+.9);p.h.set(-14,14,14,16,p.Z-1.1,p.Z+1.1);});
  nt.done.forEach(o=>o.b.set(o.a[0],o.a[1],16,18.4,o.a[2],o.a[3]));
  const gy=lerp(1.5,16,sm(seg(t,60.8,64.4)));nt.cr.set(-5.5,13.5,gy,-6,-2,18,32);
  const cu=bk(seg(t,65.1,65.8))*(1-sm(seg(t,69.3,69.9)));nt.cones.forEach(c=>{c.e.setAttribute('transform',`translate(${P(-8,0,c.Z).join(' ')}) scale(${PV.K/c.Z*Math.max(.0001,cu)})`);});
  const closed=t>65.1&&t<69.6;nt.drive(R,{laneOn:l=>!(closed&&(l===2||l===3))});nt.sync();
  nt.cr.body.e.setAttribute('opacity',t<69.6?1:1-sm(seg(t,69.6,70.1)));
  const p=P(-5.5,5.2,13.5);nt.lamp.setAttribute('transform',`translate(${p[0]} ${p[1]})`);nt.lampC.setAttribute('opacity',.5+.5*Math.sin(R*9)>0?.9:.35);
  const cu2=seg(t,68.1,69.9);nt.clock.setAttribute('transform',`translate(760 1060) scale(${bk(seg(t,68.05,68.5))})`);nt.clock.setAttribute('opacity',t>68.05?(1-seg(t,69.9,70.3)):0);
  const ang=Math.PI*2*Math.min(.999,eo(cu2)*.5);nt.hand.setAttribute('d',`M0 -66 A 66 66 0 ${ang>Math.PI?1:0} 1 ${66*Math.sin(ang)} ${-66*Math.cos(ang)}`);
  const k=kf([[59.96,460,880,1.5],[64.4,470,800,1.4],[65.2,500,880,1.3],[70.4,520,890,1.2]],t);cam(nightCam,k[0],k[1],k[2]);}

/* ================= H: Masalah/Solusi 4 — profil ketinggian ================= */
const profCam=$('#profCam');const pf={};const PM=30,GY=1300;const yM=m=>GY-m*PM;
{const g=profCam;S('rect',{x:-900,y:GY+40,width:2900,height:800,fill:'#0e1a26'},g);makeRoad(g,-900,2000,GY);
  pf.cars=[];for(let i=0;i<10;i++)pf.cars.push({c:makeCar(g,CARC[(i+2)%6],.7),x0:i*300,v:280+rnd(i+11)*90,dir:i%2?1:-1});
  /* simpang susun: jembatan melengkung setinggi 13 m */
  pf.ss=S('g',{},g);const ssD=`M-40 ${GY} C 200 ${GY} 300 ${yM(13)} 540 ${yM(13)} C 780 ${yM(13)} 880 ${GY} 1120 ${GY}`;
  S('path',{d:ssD+` L1120 ${GY+40} C 880 ${GY+40} 780 ${yM(13)+40} 540 ${yM(13)+40} C 300 ${yM(13)+40} 200 ${GY+40} -40 ${GY+40} Z`,fill:'url(#gConc)'},pf.ss);
  for(const x of [330,440,540,640,750])S('rect',{x:x-14,y:0,width:28,height:0,fill:'#7c8d9d'},pf.ss);
  pf.ssPath=S('path',{d:ssD,fill:'none'},g);
  pf.rul=S('g',{},g);S('rect',{x:96,y:yM(20),width:8,height:20*PM,fill:'#f3f7f9'},pf.rul);for(let m=0;m<=20;m+=1)S('rect',{x:100,y:yM(m)-2,width:m%5===0?40:20,height:4,fill:'#f3f7f9'},pf.rul);
  pf.mk=S('g',{},g);S('path',{d:'M96 0 l-34 -20 v40 Z',fill:'#ffb547'},pf.mk);S('rect',{x:110,y:-3,width:900,height:6,fill:'#ffb547',opacity:.55},pf.mk);
  pf.flat=S('g',{},g);S('rect',{x:-200,y:yM(18.1)-40,width:1500,height:40,fill:'none',stroke:'#ffb547','stroke-width':6,'stroke-dasharray':'22 14'},pf.flat);
  for(const x of [200,420,660,880])S('rect',{x:x-16,y:yM(18.1),width:32,height:18.1*PM,fill:'none',stroke:'#ffb547','stroke-width':4,'stroke-dasharray':'14 10'},pf.flat);
  pf.bld=S('g',{},g);for(let f=0;f<5;f++){S('rect',{x:880,y:yM((f+1)*3.6),width:170,height:3.6*PM-6,rx:4,fill:'#1d3a55',stroke:'#4c6d8c','stroke-width':3},pf.bld);TX(String(f+1),965,yM(f*3.6+1.2),{'font-family':'Big Shoulders Display','font-weight':800,'font-size':52,fill:'#9fb1c2','text-anchor':'middle'},pf.bld);}
  /* jalan layang MBZ naik-turun */
  const dY=x=>8+10.1*Math.pow(Math.max(0,Math.cos(clamp((x-540)/420,-1,1)*Math.PI/2)),1.6);pf.dY=dY;
  let a='',b='';for(let x=-400;x<=1480;x+=20){a+=(x===-400?'M':' L')+x+' '+(yM(dY(x))-40);}for(let x=1480;x>=-400;x-=20)b+=' L'+x+' '+yM(dY(x));
  pf.mbz=S('g',{},g);for(let x=-360;x<=1440;x+=180)S('rect',{x:x-14,y:yM(dY(x)),width:28,height:dY(x)*PM,fill:'url(#gConc)'},pf.mbz);
  pf.mbzClip=S('clipPath',{id:'pfClip'},defs);pf.mbzR=S('rect',{x:-400,y:0,width:0,height:2000},pf.mbzClip);
  const dk=S('g',{'clip-path':'url(#pfClip)'},pf.mbz);S('path',{d:a+b+' Z',fill:'url(#gBox)'},dk);S('path',{d:a,fill:'none',stroke:'#c9d7e3','stroke-width':6},dk);
  pf.car=makeCar(g,'#78d3c4',.7);pf.pct=TX('maks 4%',540,0,{'font-family':'Plus Jakarta Sans','font-weight':700,'font-size':40,fill:'#78d3c4','text-anchor':'middle'},g);}
function renderProf(t){pf.cars.forEach(o=>{const x=mod(o.x0+o.dir*o.v*R,3000)-900;o.c.g.setAttribute('transform',`translate(${x} ${GY}) scale(${o.dir} 1)`);});
  const su=eo(seg(t,72.4,73.6));pf.ss.setAttribute('transform',`translate(0 ${GY*(1-su)}) scale(1 ${Math.max(.0001,su)})`);pf.ss.setAttribute('opacity',su>0?1:0);
  const m=13*sm(seg(t,73.8,75.2));pf.mk.setAttribute('transform',`translate(0 ${yM(t<75.9?m:13+5.1*sm(seg(t,76.9,78.2)))})`);pf.mk.setAttribute('opacity',sm(seg(t,73.7,74.0))*(1-sm(seg(t,80.0,80.5))));pf.rul.setAttribute('opacity',sm(seg(t,73.4,73.9))*(1-sm(seg(t,84.5,85))));
  const fu=sm(seg(t,76.0,77.0))*(1-sm(seg(t,80.1,80.8)));pf.flat.setAttribute('opacity',fu);pf.bld.setAttribute('opacity',sm(seg(t,78.4,79.2))*(1-sm(seg(t,80.1,80.6))));
  const mu=sm(seg(t,80.9,84.3));pf.mbzR.setAttribute('width',1900*mu);pf.mbz.setAttribute('opacity',t>80.8?1:0);
  const cx=lerp(-300,1400,mod((R-80.9)/5.2,1));const sl=(pf.dY(cx+10)-pf.dY(cx-10))/20*PM;pf.car.g.setAttribute('transform',`translate(${cx} ${yM(pf.dY(cx))-40}) rotate(${-Math.atan(sl)*57.3})`);pf.car.g.setAttribute('opacity',t>82.4&&cx<-400+1900*mu?1:0);
  pf.pct.setAttribute('x',300);pf.pct.setAttribute('y',yM(pf.dY(300))-80);pf.pct.setAttribute('opacity',sm(seg(t,83.3,83.9)));
  const k=t<80.05?kf([[70.43,540,1120,1.1],[73.5,520,1060,.95],[76.0,560,1020,.9],[80.0,560,1000,.86]],t):kf([[80.05,540,1020,.86],[84.5,540,1000,.9],[86.7,540,1000,.95]],t);cam(profCam,k[0],k[1],k[2]);}

Object.assign(RENDER,{hook:renderHook,cross:renderCross,top:renderTop,disc:renderDisc,piers:renderPiers,crane:renderCrane,night:renderNight,prof:renderProf});

/* hero ending: truk bawa gelagar baja lewat di rel */
function girderHero(layer){const h=S('g',{},layer);S('rect',{x:-260,y:-70,width:300,height:44,fill:'url(#gBox)'},h);for(let x=-250;x<40;x+=30)S('rect',{x,y:-66,width:4,height:36,fill:'#2f4b66'},h);
  S('rect',{x:-270,y:-26,width:330,height:12,fill:'#3c4855'},h);S('path',{d:'M60 -14 L60 -70 L110 -70 L128 -40 L128 -14 Z',fill:'#ffb547'},h);S('rect',{x:74,y:-62,width:30,height:20,fill:'#0f2337'},h);
  const wh=[-230,-180,20,100].map(x=>S('circle',{cx:x,cy:-8,r:14,fill:'#121b25'},h));
  return {update(p){h.setAttribute('transform',`translate(${lerp(-200,1500,p)} 1398)`);h.setAttribute('opacity',p>0&&p<1?1:0);}};}

/* ---------- ketukan teks ---------- */
tl.fromTo('#tNum',{scale:1.22,filter:'blur(0px)'},{scale:1,duration:.4,ease:'expo.out'},0);tl.to('#tNum',{opacity:0,y:-60,filter:'blur(12px)',duration:.3,ease:'power2.in'},2.0);
slam('#tTutup',2.25,4.05);
pop('#tMBZ',4.96,8.55);tl.fromTo('#t36',{opacity:0,y:20},{opacity:1,y:0,duration:.4},7.02);
say('#tQ',8.75,12.75,.07);
tag(1,12.99,22.21,36.5);say('#tMelebar',16.56,19.15);slam('#tKetutup',20.39,22.0);
say('#tSejajar',23.06,26.2);say('#tOli',26.5,28.4);pop('#tAngkat',29.84,31.0);
pop('#t90',31.09,33.0);count('#n90',31.15,1.75,90);
pop('#tSosro',33.11,36.5);tl.fromTo('#tInsinyur',{opacity:0,y:20},{opacity:1,y:0,duration:.4},34.84);
tag(2,36.76,42.44,52.5);slam('#tRapat',38.9,42.3);
say('#tBaja',43.36,46.9);pop('#t60',47.02,50.8);count('#n60',47.05,1.0,60);tl.fromTo('#t40',{opacity:0,y:20},{opacity:1,y:0,duration:.4},48.4);
say('#tSedikit',50.95,52.5);
tag(3,52.75,59.96,70.2);pop('#t2500',55.11,57.5);count('#n2500',55.15,1.4,2500,v=>Math.round(v).toLocaleString('id-ID'));slam('#tKosong',57.63,59.8);
say('#tMalam',60.58,61.95);pop('#tJam',62.4,65.0);say('#t2Lajur',65.13,67.95,.07);pop('#tPerTitik',68.05,70.2);
tag(4,70.43,80.05,86.6);pop('#t13',73.72,75.8);count('#n13',73.8,1.2,13);slam('#t18',78.1,80.0);
say('#tNaik',80.93,84.4);pop('#tNaikTurun',84.53,86.6);
say('#tTotal',87.87,90.4,.07);
endcard({at:ENDCARD_AT,makeHero:girderHero});

/* ---------- light leak (porting dari tes HyperFrames): pembuka + tiap ganti Masalah/Solusi ---------- */
const LEAKS=[[-0.15,1.4,.6,1]].concat([12.99,22.21,36.76,42.44,52.75,59.96,70.43,80.05,86.79,ENDCARD_AT].map((T,i)=>[T-.5,1.4,.5,i%2?1:-1]));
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
