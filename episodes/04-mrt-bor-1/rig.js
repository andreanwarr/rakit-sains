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
