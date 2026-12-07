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
/* ===== Episode 05 — MRT bor part 2: adegan & ketukan ===== */
const OX=540,OY=1060;
const TXT=(s,x,y,sz,col,anc='middle',fam='Plus Jakarta Sans',p)=>TX(s,x,y,{'font-family':fam,'font-weight':fam==='Plus Jakarta Sans'?700:800,'font-size':sz,fill:col,'text-anchor':anc},p);
/* muka kepala bor tampak depan (jari-jari r): roda dengan jari-jari & pisau cakram */
function makeFaceDisk(p,r){const g=S('g',{},p);S('circle',{r,fill:'#5b6e81',stroke:'#c9d3dc','stroke-width':r*.06},g);const rot=S('g',{},g);
  for(let i=0;i<6;i++){const a=i*60/57.3;S('rect',{x:-r*.07,y:-r*.95,width:r*.14,height:r*.95,rx:r*.04,fill:'#8fa3b5',transform:`rotate(${i*60})`},rot);
    for(let k=1;k<=3;k++)S('circle',{cx:Math.sin(a)*r*.3*k,cy:-Math.cos(a)*r*.3*k,r:r*.06,fill:'#e4ecf2'},rot);}
  S('circle',{r:r*.16,fill:'#2b3e52',stroke:'#78d3c4','stroke-width':r*.03},g);return {g,rot};}
/* ---------- A: menukik dari permukaan ke 28 m ---------- */
const deepCam=$('#deepCam');const dp={};const D28=1100;
{const g=deepCam;makeSkyline(g,-500,1600,700,21);
  const mo=S('g',{transform:'translate(540 700)'},g);S('rect',{x:-150,y:-40,width:300,height:40,fill:'#1d3550'},mo);S('path',{d:'M-26 -40 L-14 -330 L14 -330 L26 -40 Z',fill:'#2b4a66'},mo);
  S('rect',{x:-40,y:-350,width:80,height:22,rx:4,fill:'#2b4a66'},mo);S('path',{d:'M-16 -350 Q0 -420 16 -350 Z',fill:'#ffb547'},mo);
  makeSoil(g,-500,740,2100,1800,21);const rd=makeRoad(g,-500,1600,700);rd.set();
  S('rect',{x:120,y:740,width:8,height:D28,fill:'#f3f7f9'},g);for(let m=0;m<=28;m+=2){const y=740+m/28*D28;S('rect',{x:120,y:y-2,width:m%10===0?46:26,height:4,fill:'#f3f7f9'},g);if(m%10===0&&m)TXT(m+' m',180,y+12,34,'#9fb1c2','start',undefined,g);}
  dp.tun=S('g',{transform:`translate(600 ${740+D28-110})`},g);S('circle',{r:150,fill:'#0c1824',stroke:'url(#gRingC)','stroke-width':30},dp.tun);dp.disk=makeFaceDisk(dp.tun,118);
  dp.mk=S('path',{d:'M116 0 l-34 -22 v44 Z',fill:'#78d3c4'},g);}
function renderDeep(t){const k=kf([[0,540,760,1.0],[1.0,540,800,1.0],[3.7,560,1650,.95],[5.4,580,1700,1.0]],t);cam(deepCam,k[0],k[1],k[2],0,OX,OY);
  dp.disk.rot.setAttribute('transform',`rotate(${R*40})`);const m=sm(seg(t,1.0,3.8));dp.mk.setAttribute('transform',`translate(0 ${740+m*D28})`);}
/* ---------- B: rute fase 2, Bundaran HI ke Kota ---------- */
const routeCam=$('#routeCam');const ro={};
{const g=routeCam;for(let i=0;i<60;i++){const x=-100+(i%8)*170+rnd(i+90)*30,y=560+Math.floor(i/8)*170+rnd(i+93)*30;S('rect',{x,y,width:120,height:120,rx:10,fill:'#122a41',opacity:.8},g);}
  S('path',{d:'M560 1700 L540 1400',stroke:'#3e5874','stroke-width':22,'stroke-linecap':'round'},g);
  const RT='M540 1400 L530 1250 L500 1120 L470 1010 L480 900 L520 800 L560 700 L590 620';ro.p=S('path',{d:RT,fill:'none',stroke:'#78d3c4','stroke-width':22,'stroke-linecap':'round','stroke-linejoin':'round',filter:'url(#glowF)'},g);
  ro.L=ro.p.getTotalLength();ro.p.setAttribute('stroke-dasharray',ro.L);
  ro.st=[0,.18,.36,.5,.64,.78,.9,1].map((f,i)=>{const pt=ro.p.getPointAtLength(ro.L*f);const s=S('g',{transform:`translate(${pt.x} ${pt.y})`},g);S('circle',{r:i%7?14:24,fill:'#0c192a',stroke:'#f3f7f9','stroke-width':6},s);return {s,f};});
  ro.lab=[[0,'Bundaran HI'],[.5,'Harmoni'],[1,'Kota']].map(([f,n])=>{const pt=ro.p.getPointAtLength(ro.L*f);return TXT(n,pt.x+44,pt.y+22,f%1?52:72,'#f3f7f9','start','Big Shoulders Display',g);});}
function renderRoute(t){const q=sm(seg(t,6.3,7.6));ro.p.setAttribute('stroke-dashoffset',ro.L*(1-q));
  ro.st.forEach(o=>o.s.setAttribute('opacity',q>=o.f-.001?1:0));ro.lab.forEach((l,i)=>l.setAttribute('opacity',sm(seg(t,[6.46,7.1,6.96][i],[6.46,7.1,6.96][i]+.3))));
  const k=kf([[5.4,540,1150,.86],[9.5,540,1070,.92]],t);cam(routeCam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- C: Masalah 1, tampak atas: jalan menyempit, kanal, gedung rapat ---------- */
const topCam=$('#topCam');const tp={};const RW=y=>lerp(560,240,clamp((1400-y)/800));
{const g=topCam;let L='',Rr='';for(let y=1800;y>=300;y-=50){L+=(L?' L':'M')+(540-RW(y)/2)+' '+y;}for(let y=300;y<=1800;y+=50)Rr+=` L${540+RW(y)/2} ${y}`;
  S('path',{d:L+Rr+' Z',fill:'#2e4258'},g);S('path',{d:'M540 1800 V300',stroke:'#f3f7f9','stroke-width':6,'stroke-dasharray':'40 34','stroke-opacity':.6},g);
  tp.canal=S('g',{},g);let C='',C2='';for(let y=1800;y>=300;y-=50){C+=(C?' L':'M')+(540-RW(y)/2-150)+' '+y;}for(let y=300;y<=1800;y+=50)C2+=` L${540-RW(y)/2-40} ${y}`;
  S('path',{d:C+C2+' Z',fill:'url(#gWater)'},tp.canal);tp.rip=[];for(let i=0;i<10;i++)tp.rip.push(S('rect',{width:40,height:5,rx:2,fill:'#9fd3f0',opacity:.6},tp.canal));
  tp.bl=[];for(let y=300;y<1800;y+=120){[-1,1].forEach(sd=>{const w=sd<0?150:220;const x=sd<0?540-RW(y+60)/2-150-14-w:540+RW(y+60)/2+14;const b=S('rect',{x,y,width:w,height:108,rx:6,fill:'#20354b',stroke:'#3a5470','stroke-width':4},g);tp.bl.push({b,y,sd});});}
  tp.tun=[-1,1].map(sd=>{const r=S('rect',{x:540+sd*80-70,y:0,width:140,height:0,rx:20,fill:'#78d3c4','fill-opacity':.35,stroke:'#78d3c4','stroke-width':5,'stroke-dasharray':'18 12'},g);return r;});
  tp.hit=[-1,1].map(sd=>S('rect',{x:sd<0?540-150-80:540+150-30,y:420,width:110,height:520,rx:20,fill:'#e5484d','fill-opacity':.45,stroke:'#e5484d','stroke-width':6},g));
  tp.lab=TXT('kanal',0,0,40,'#cfe9f7','middle',undefined,g);tp.lab2=TXT('Sawah Besar',540,560,56,'#ffb547','middle','Big Shoulders Display',g);}
function renderTop(t){tp.rip.forEach((r,i)=>{const y=mod(300+i*150+R*60,1500)+300;r.setAttribute('x',540-RW(y)/2-110+rnd(i)*40);r.setAttribute('y',y);});
  const u=sm(seg(t,13.0,15.5)),top=lerp(1800,380,u);tp.tun.forEach(r=>{r.setAttribute('y',top);r.setAttribute('height',1800-top);});
  const h=seg(t,15.9,16.6);tp.hit.forEach(r=>r.setAttribute('opacity',t>15.9?(.6+.4*Math.sin(R*10))*sm(h):0));
  tp.bl.forEach(o=>o.b.setAttribute('stroke',t>15.67&&o.y<1000?'#ffb547':'#3a5470'));
  tp.lab.setAttribute('transform',`translate(${540-RW(1000)/2-95} 1000) rotate(-90)`);tp.lab.setAttribute('opacity',sm(seg(t,15.0,15.4)));tp.lab2.setAttribute('opacity',sm(seg(t,12.9,13.3)));
  const k=kf([[9.57,540,1250,.95],[12.9,540,1200,.95],[15.2,540,820,1.0],[17.6,540,800,1.05]],t);cam(topCam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- D: Solusi 1, stasiun empat lantai dengan terowongan bertumpuk ---------- */
const stackCam=$('#stackCam');const st={};const FY=[660,840,1020,1200,1380];
{const g=stackCam;makeSkyline(g,-400,1500,650,23);makeSoil(g,-400,680,1900,1400,23);const rd=makeRoad(g,-400,1500,640);rd.set();
  S('rect',{x:220,y:660,width:620,height:720,fill:'#0f2337',stroke:'#c9d3dc','stroke-width':14},g);
  st.fl=[0,1,2,3].map(i=>{const f=S('rect',{x:228,y:FY[i]+4,width:604,height:172,fill:'#78d3c4',opacity:0},g);return f;});
  for(let i=1;i<4;i++)S('rect',{x:220,y:FY[i]-6,width:620,height:12,fill:'#c9d3dc'},g);
  [['B1  concourse',0],['B2  peron',1],['B3  ruang servis',2],['B4  peron',3]].forEach(([s,i])=>TXT(s,250,FY[i]+56,40,'#f3f7f9','start',undefined,g));
  [1,3].forEach(i=>{S('rect',{x:240,y:FY[i]+130,width:560,height:14,fill:'#6d8399'},g);});
  st.tr=[1,3].map(i=>{const tr=S('g',{},g);S('rect',{x:0,y:-62,width:380,height:62,rx:16,fill:'#e8eef2'},tr);S('rect',{x:0,y:-46,width:380,height:18,fill:'#0f2337'},tr);S('rect',{x:0,y:-16,width:380,height:6,fill:'#e5484d'},tr);return {tr,y:FY[i]+130};});
  st.tun=[1,3].map(i=>{const s=S('g',{},g);S('circle',{r:84,fill:'#0c1824',stroke:'url(#gRingC)','stroke-width':22},s);return {s,y:FY[i]+90};});
  S('rect',{x:110,y:660,width:8,height:720,fill:'#f3f7f9'},g);for(let m=0;m<=28;m+=4){S('rect',{x:110,y:660+m/28*720-2,width:28,height:4,fill:'#f3f7f9'},g);}
  st.mk=S('g',{},g);S('path',{d:'M104 0 l-30 -20 v40 Z',fill:'#78d3c4'},st.mk);st.mlab=TXT('0 m',60,-30,60,'#78d3c4','middle','Big Shoulders Display',st.mk);}
function renderStack(t){st.tun.forEach((o,i)=>{const u=eo(seg(t,[20.6,21.4][i],[21.3,22.1][i]));o.s.setAttribute('transform',`translate(${lerp(1400,960,u)} ${o.y})`);});
  st.tr.forEach((o,i)=>{const x=lerp(-500,330,eo(seg(t,22.7+i*.3,24+i*.3)));o.tr.setAttribute('transform',`translate(${x} ${o.y})`);});
  st.fl.forEach((f,i)=>{const u=seg(t,24.0+i*.3,24.9+i*.3);f.setAttribute('opacity',u>0&&u<1?.35*Math.sin(u*Math.PI):0);});
  const m=28*sm(seg(t,25.9,27.3));st.mk.setAttribute('transform',`translate(0 ${660+m/28*720})`);st.mlab.textContent=Math.round(m)+' m';st.mk.setAttribute('opacity',sm(seg(t,25.7,26)));
  const k=kf([[17.61,540,1030,.95],[28,540,1040,.95]],t);cam(stackCam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- E & F: sisa beton (Masalah 2) & alat potong (Solusi 2) ---------- */
function makeBore(g,seed){const o={};makeSkyline(g,-500,1700,640,seed);makeSoil(g,-500,680,2300,1400,seed);o.road=makeRoad(g,-500,1700,640);o.road.set();
  makeLining(g,-1500,-50,150,75,28);o.tbm=makeTBM(g,{R:150,L:700,gantry:true,teeth:10});
  o.blk=S('g',{},g);o.bclip=S('clipPath',{id:'bc'+seed},defs);o.brect=S('rect',{x:700,y:900,width:400,height:500},o.bclip);
  const bb=S('g',{'clip-path':`url(#bc${seed})`},o.blk);S('path',{d:'M720 1000 L900 990 L930 1120 L905 1290 L735 1300 L710 1160 Z',fill:'#8a96a2',stroke:'#5d6c7b','stroke-width':6},bb);
  for(let k=0;k<4;k++)S('path',{d:`M712 ${1040+k*70} L925 ${1030+k*72}`,stroke:'#b0673a','stroke-width':6},bb);
  o.sp=[];for(let i=0;i<14;i++)o.sp.push(S('rect',{width:24,height:5,rx:2,fill:i%2?'#ffb547':'#fff1c2'},g));
  o.deb=[];for(let i=0;i<16;i++)o.deb.push(S('rect',{width:12+rnd(i+seed)*12,height:10+rnd(i+3)*10,rx:2,fill:'#9aa6b1'},g));
  o.cars=[0,1,2].map(i=>makeCar(g,CARC[(i+seed)%6],.9));return o;}
const boreCam=$('#boreCam'),bo=makeBore(boreCam,25);
function renderBore(t){const fx=lerp(380,712,sm(seg(t,28.2,32.6)));const [sx,sy]=shake(t,32.6,33.9,8);bo.tbm.g.setAttribute('transform',`translate(${fx+sx*.4} 1150)`);bo.tbm.rot(t<32.65?R*1.6:32.65*1.6+Math.sin(t*40)*.02);
  bo.sp.forEach((e,i)=>{const ph=mod(R*3+rnd(i),1),a=(rnd(i+5)*140-70)/57.3;e.setAttribute('transform',`translate(${fx+10+Math.cos(a)*ph*120} ${1150+(rnd(i)-.5)*240+Math.sin(a)*ph*120}) rotate(${a*57.3})`);e.setAttribute('opacity',t>32.6&&t<33.8?1-ph:0);});
  bo.deb.forEach(d=>d.setAttribute('opacity',0));bo.cars.forEach((c,i)=>c.g.setAttribute('transform',`translate(${mod(i*500+R*160,1900)-400} 640)`));
  const k=kf([[28.12,520,1000,1.0],[32.6,640,1010,1.1],[33.8,660,1000,1.12]],t);cam(boreCam,k[0]+sx,k[1]+sy,k[2],0,OX,OY);}
const cutCam=$('#cutCam'),cu=makeBore(cutCam,27);
function renderCut(t){const g1=sm(seg(t,35.6,38.9)),fx=712+230*g1+180*sm(seg(t,38.9,42.2));cu.tbm.g.setAttribute('transform',`translate(${fx} 1150)`);cu.tbm.rot(R*2.6);
  cu.brect.setAttribute('x',fx+12);cu.blk.setAttribute('opacity',1-seg(t,38.7,39.1));
  cu.deb.forEach((d,i)=>{const ph=mod(R*1.8+rnd(i+1),1);d.setAttribute('transform',`translate(${fx+20-ph*200} ${1150+(rnd(i+2)-.5)*220+ph*ph*60}) rotate(${ph*300})`);d.setAttribute('opacity',t>35.6&&t<39?1-ph:0);});
  cu.sp.forEach((e,i)=>{const ph=mod(R*3+rnd(i),1);e.setAttribute('transform',`translate(${fx+10+ph*60} ${1150+(rnd(i)-.5)*240})`);e.setAttribute('opacity',t>35.6&&t<38.8?(1-ph)*.8:0);});
  cu.cars.forEach((c,i)=>c.g.setAttribute('transform',`translate(${mod(i*500+R*160,1900)-400} 640)`));
  const k=kf([[33.81,700,1060,1.12],[38.9,820,1060,1.1],[40.6,760,1000,1.0],[42.2,760,990,1.0]],t);cam(cutCam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- G & H: gedung bersejarah (Masalah 3) & sensor (Solusi 3) ---------- */
function makeHeri(g,seed){const o={};makeSoil(g,-500,1000,2200,1200,seed);const rd=makeRoad(g,-500,1600,980,22);rd.set();
  const bs=[];const mk=(x,draw)=>{const b=S('g',{},g);draw(b);bs.push({b,x});return b;};
  mk(225,b=>{S('rect',{x:120,y:640,width:210,height:340,fill:'#3a5470'},b);for(let y=660;y<960;y+=40)for(let x=135;x<315;x+=34)S('rect',{x,y,width:22,height:26,fill:'#18324a'},b);S('rect',{x:110,y:625,width:230,height:18,fill:'#4f6a86'},b);});
  mk(540,b=>{S('rect',{x:370,y:780,width:340,height:200,fill:'#d9c9a8'},b);S('rect',{x:355,y:760,width:370,height:24,fill:'#c2ae88'},b);for(let x=395;x<700;x+=52)S('rect',{x,y:800,width:22,height:170,fill:'#ede2cb'},b);S('rect',{x:500,y:880,width:80,height:100,fill:'#5c4a38'},b);});
  mk(880,b=>{S('rect',{x:750,y:800,width:260,height:180,fill:'#e7dcc6'},b);S('rect',{x:850,y:720,width:60,height:90,fill:'#e7dcc6'},b);S('path',{d:'M840 720 L880 680 L920 720 Z',fill:'#b5523b'},b);
    S('path',{d:'M790 980 V900 Q880 820 970 900 V980 Z',fill:'#5c4a38'},b);for(let x=770;x<1000;x+=44)S('rect',{x,y:830,width:20,height:40,rx:10,fill:'#5c4a38'},b);});
  o.bs=bs;o.labs=[['Gedung Sarinah',225],['Museum Mandiri',540],['Stasiun Beos',880]].map(([n,x])=>TXT(n,x,1050,36,'#f3f7f9','middle',undefined,g));
  o.tun=S('g',{},g);makeLining(o.tun,-1500,0,90,60,20);o.tbm=makeTBM(o.tun,{R:90,L:420,gantry:false,teeth:8});return o;}
const heriCam=$('#heriCam'),he=makeHeri(heriCam,29);
he.cr=he.bs.map((o,i)=>{let d=`M${o.x-30+i*10} 990`;for(let k=1;k<6;k++)d+=` L${o.x-30+i*10+(k%2?24:-14)} ${990-k*36}`;const p=S('path',{d,fill:'none',stroke:'#e5484d','stroke-width':7,'stroke-linecap':'round'},heriCam);const L=p.getTotalLength();p.setAttribute('stroke-dasharray',L);p._L=L;return p;});
function renderHeri(t){const fx=lerp(-150,1250,seg(t,42.3,52.4));he.tun.setAttribute('transform',`translate(${fx} 1260)`);he.tbm.g.setAttribute('transform','translate(0 0)');he.tbm.rot(R*2);
  he.labs.forEach((l,i)=>l.setAttribute('opacity',sm(seg(t,[45.9,47.04,47.95][i],[45.9,47.04,47.95][i]+.3))));
  const c=seg(t,50.1,51.6);he.cr.forEach((p,i)=>p.setAttribute('stroke-dashoffset',p._L*(1-sm(seg(t,50.1+i*.2,51.3+i*.2)))));
  he.bs.forEach(o=>o.b.setAttribute('transform',`rotate(${-1.4*sm(c)*(o.x<540?-1:1)} ${o.x} 990)`));
  const [sx,sy]=shake(t,50.2,51.6,5);const k=kf([[42.29,540,1010,.98],[47.9,560,1010,1.0],[52.4,560,990,1.06]],t);cam(heriCam,k[0]+sx,k[1]+sy,k[2],0,OX,OY);}
const heri2Cam=$('#heri2Cam'),h2=makeHeri(heri2Cam,31);h2.labs.forEach(l=>l.setAttribute('opacity',1));
h2.sen=[];[[180,700],[290,860],[430,820],[640,840],[780,860],[960,840]].forEach(([x,y])=>{const s=S('circle',{cx:x,cy:y,r:13,fill:'#78d3c4',stroke:'#0c192a','stroke-width':4},heri2Cam);const r=S('circle',{cx:x,cy:y,r:13,fill:'none',stroke:'#78d3c4','stroke-width':4},heri2Cam);h2.sen.push({s,r});});
h2.pan=S('g',{},heri2Cam);S('rect',{x:590,y:1080,width:470,height:180,rx:20,fill:'rgba(6,16,28,.92)',stroke:'#78d3c4','stroke-width':4},h2.pan);TXT('pantauan gerak gedung',612,1118,28,'#9fb1c2','start',undefined,h2.pan);
S('path',{d:'M615 1205 H1035',stroke:'#2b4a66','stroke-width':3,'stroke-dasharray':'10 10'},h2.pan);h2.line=S('path',{fill:'none',stroke:'#78d3c4','stroke-width':6,'stroke-linejoin':'round'},h2.pan);
h2.dot=S('circle',{r:12,fill:'#ffb547'},h2.pan);h2.ok=S('path',{d:'M985 1118 l14 16 l28 -32',fill:'none',stroke:'#78d3c4','stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'},h2.pan);
function renderHeri2(t){const fx=lerp(-150,1250,seg(t,52.5,60.8));h2.tun.setAttribute('transform',`translate(${fx} 1345)`);h2.tbm.rot(R*2);
  h2.sen.forEach((o,i)=>{const on=t>53.06+i*.15;o.s.setAttribute('opacity',on?1:0);const ph=mod(R*1.2+i*.17,1);o.r.setAttribute('r',13+ph*30);o.r.setAttribute('opacity',on?1-ph:0);});
  const pu=sm(seg(t,53.6,54.2));h2.pan.setAttribute('opacity',pu);h2.pan.setAttribute('transform',`translate(0 ${(1-pu)*40})`);
  const n=Math.floor(42*sm(seg(t,54.2,59.4)));let d='';let last=[615,1205];for(let i=0;i<=n;i++){const x=615+i*10;const bump=i>=30&&i<=34?-34*Math.sin((i-30)/4*Math.PI):0;const y=1205+Math.sin(i*2.1)*4+bump;d+=(i?' L':'M')+x+' '+y;last=[x,y];}
  h2.line.setAttribute('d',d);const al=t>58.2&&t<59.7;h2.dot.setAttribute('cx',615+32*10);h2.dot.setAttribute('cy',1171);h2.dot.setAttribute('opacity',al?.6+.4*Math.sin(R*14):0);
  h2.ok.setAttribute('opacity',sm(seg(t,59.7,60.1)));
  const k=kf([[52.47,540,1000,.92],[56.9,540,1020,.88],[60.8,540,1020,.88]],t);cam(heri2Cam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- I & J: lewat bawah kanal (Masalah 4) & tekanan seimbang (Solusi 4) ---------- */
function makeCanal(g,seed){const o={};makeSkyline(g,-500,290,760,seed);makeSkyline(g,800,1700,760,seed+1);makeSoil(g,-500,780,2200,1400,seed);
  const a=makeRoad(g,-500,300,760);a.set();const b=makeRoad(g,780,1700,760);b.set();
  S('path',{d:'M300 760 L330 760 L330 920 L750 920 L750 760 L780 760 L780 960 L300 960 Z',fill:'#8a99a8'},g);S('rect',{x:330,y:800,width:420,height:120,fill:'url(#gWater)'},g);
  o.rip=[0,1,2,3].map(()=>S('rect',{width:60,height:6,rx:3,fill:'#9fd3f0',opacity:.6},g));
  o.l1=TXT('Jl. Gajah Mada',160,730,40,'#f3f7f9','middle',undefined,g);o.l2=TXT('Jl. Hayam Wuruk',920,730,40,'#f3f7f9','middle',undefined,g);TXT('kanal',540,870,40,'#cfe9f7','middle',undefined,g);
  o.tun=S('g',{},g);makeLining(o.tun,-2000,-560,140,70,26);o.tbm=makeTBM(o.tun,{R:140,L:620,gantry:true,teeth:10});return o;}
const canalCam=$('#canalCam'),ca=makeCanal(canalCam,33);
ca.drops=[];for(let i=0;i<14;i++)ca.drops.push(S('path',{d:'M0 -14 Q9 0 0 8 Q-9 0 0 -14 Z',fill:'#5bb4e6'},canalCam));ca.pud=S('ellipse',{rx:0,ry:10,fill:'#3b8fc0',opacity:.8},canalCam);
function renderCanal(t){const fx=lerp(300,820,sm(seg(t,60.9,66.6)));ca.tun.setAttribute('transform',`translate(${fx} 1200)`);ca.tbm.rot(R*1.8);
  ca.rip.forEach((r,i)=>{r.setAttribute('x',330+mod(i*110+R*50,360));r.setAttribute('y',830+i*20);});
  ca.l1.setAttribute('opacity',sm(seg(t,62.6,62.9)));ca.l2.setAttribute('opacity',sm(seg(t,63.5,63.8)));
  const tx=fx-620;ca.drops.forEach((d,i)=>{const ph=mod(R*1.1+rnd(i),1);d.setAttribute('transform',`translate(${tx+20+rnd(i+4)*80} ${lerp(1000,1300,ph)})`);d.setAttribute('opacity',t>64.6?1-ph*.6:0);});
  const pw=90*sm(seg(t,65,66.9));ca.pud.setAttribute('cx',tx+60);ca.pud.setAttribute('cy',1316);ca.pud.setAttribute('rx',pw);
  const k=kf([[60.84,540,1000,1.0],[64.5,560,1020,1.0],[66.9,500,1050,1.08]],t);cam(canalCam,k[0],k[1],k[2],0,OX,OY);}
const canal2Cam=$('#canal2Cam'),c2=makeCanal(canal2Cam,35);c2.l1.setAttribute('opacity',1);c2.l2.setAttribute('opacity',1);
c2.inA=[1120,1200,1280].map(y=>({a:arrow(canal2Cam,'#78d3c4',14),y}));c2.outA=[1110,1290].map(y=>({a:arrow(canal2Cam,'#ffb547',14),y}));c2.wA=[1200].map(y=>({a:arrow(canal2Cam,'#3b8fc0',14),y}));
function renderCanal2(t){const fx=840+40*seg(t,66.9,72.6);c2.tun.setAttribute('transform',`translate(${fx} 1200)`);c2.tbm.rot(R*1.8);c2.tbm.fill(sm(seg(t,67.5,69)));
  c2.rip.forEach((r,i)=>{r.setAttribute('x',330+mod(i*110+R*50,360));r.setAttribute('y',830+i*20);});
  c2.inA.forEach((o,i)=>o.a.set(fx-160,o.y,80*eo(seg(t,69.1+i*.1,69.8+i*.1)),0));
  c2.outA.forEach((o,i)=>o.a.set(fx+130,o.y,80*eo(seg(t,70.5+i*.1,71.1+i*.1)),180));c2.wA.forEach(o=>o.a.set(fx+130,o.y,80*eo(seg(t,70.6,71.2)),180));
  const k=kf([[66.94,620,1060,1.12],[69,700,1080,1.22],[72.6,720,1080,1.25]],t);cam(canal2Cam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- K: ekor mesin, sikat baja + gemuk penyegel ---------- */
const sealCam=$('#sealCam');const se={};
{const g=sealCam;makeSoil(g,-300,500,1700,1600,37);
  S('rect',{x:-300,y:820,width:1700,height:110,fill:'url(#gShield)'},g);TXT('kulit ekor mesin',830,890,40,'#0c192a','middle',undefined,g);
  S('rect',{x:-300,y:1110,width:1700,height:130,fill:'url(#gRingC)'},g);for(let x=-300;x<1400;x+=230)S('rect',{x,y:1110,width:5,height:130,fill:'#5d6c7b'},g);TXT('cincin beton',830,1190,40,'#0c192a','middle',undefined,g);
  S('rect',{x:-300,y:930,width:1700,height:180,fill:'#0a1219'},g);S('rect',{x:-300,y:1240,width:1700,height:600,fill:'#0c1824'},g);
  se.gr=[];se.br=[];[300,480,660].forEach((x,k)=>{const b=S('g',{},g);for(let i=0;i<16;i++){const y=935+i*11;S('path',{d:`M${x} 930 L${x+(i-8)*3+6} ${1108}`,stroke:'#c9d3dc','stroke-width':4},b);}S('rect',{x:x-14,y:930,width:40,height:16,fill:'#8295a8'},b);se.br.push(b);
    if(k<2){const gg=S('rect',{x:x+38,y:932,width:118,height:176,rx:20,fill:'#c98b3a',opacity:.85},g);se.gr.push(gg);}});
  se.w=S('rect',{x:-300,y:932,width:0,height:176,fill:'url(#gWater)'},g);
  se.lab=TXT('air tanah',118,1000,44,'#cfe9f7','start','Big Shoulders Display',g);
  se.ok=S('g',{},g);S('circle',{cx:245,cy:1060,r:34,fill:'#0c192a',stroke:'#78d3c4','stroke-width':8},se.ok);S('path',{d:'M229 1044 L261 1076 M261 1044 L229 1076',stroke:'#78d3c4','stroke-width':10,'stroke-linecap':'round'},se.ok);}
function renderSeal(t){se.br.forEach((b,i)=>{const u=bk(seg(t,73.4+i*.25,73.9+i*.25));b.setAttribute('transform',`translate(0 ${(1-u)*-200})`);b.setAttribute('opacity',u>0?1:0);});
  se.gr.forEach((g_,i)=>{const u=sm(seg(t,74.6+i*.3,75.4+i*.3));g_.setAttribute('transform',`translate(${(1-u)*0} 0)`);g_.setAttribute('opacity',u*.9);});
  const ww=lerp(0,580,eo(seg(t,75.6,76.6)))+Math.sin(R*5)*8;se.w.setAttribute('width',Math.max(0,ww));se.lab.setAttribute('opacity',sm(seg(t,75.6,76)));
  se.ok.setAttribute('opacity',sm(seg(t,76.5,76.9)));se.ok.setAttribute('transform',`translate(${0} 0)`);
  const k=kf([[72.6,600,1040,1.25],[75.5,560,1040,1.22],[78.2,540,1040,1.25]],t);cam(sealCam,k[0],k[1],k[2],0,OX,OY);}
/* ---------- L: tembus ke stasiun ---------- */
const tembusCam=$('#tembusCam');const tb={};
{const g=tembusCam;makeSoil(g,-600,500,2600,1500,39);S('rect',{x:1000,y:820,width:900,height:600,fill:'#18324a'},g);S('rect',{x:1000,y:1260,width:900,height:20,fill:'#6d8399'},g);
  for(let x=1060;x<1900;x+=140)S('rect',{x,y:860,width:60,height:10,rx:4,fill:'#ffe9b0'},g);
  tb.wall=S('g',{},g);S('rect',{x:930,y:760,width:80,height:720,fill:'#9aa9b6'},tb.wall);for(let y=780;y<1460;y+=60)S('path',{d:`M935 ${y} L1005 ${y+40}`,stroke:'#7c8d9d','stroke-width':5},tb.wall);
  tb.hole=S('circle',{cx:970,cy:1100,r:0,fill:'#18324a'},g);
  tb.tun=S('g',{},g);makeLining(tb.tun,-2400,-640,150,75,28);tb.tbm=makeTBM(tb.tun,{R:150,L:700,gantry:true,teeth:10});
  tb.ch=[];for(let i=0;i<18;i++)tb.ch.push(S('rect',{width:26+rnd(i+50)*30,height:18+rnd(i+51)*24,rx:3,fill:'#9aa9b6'},g));}
function renderTembus(t){const fx=lerp(520,935,sm(seg(t,78.3,82.3)))+120*eo(seg(t,82.34,83.3));tb.tun.setAttribute('transform',`translate(${fx} 1100)`);tb.tbm.rot(R*2);
  const b=seg(t,82.3,83.3);tb.hole.setAttribute('r',b>0?150*eo(seg(t,82.3,82.6)):0);
  tb.ch.forEach((c,i)=>{const u=seg(t,82.32,83.4),a=(rnd(i)*120-60)/57.3,v=200+rnd(i+3)*500;c.setAttribute('transform',`translate(${990+Math.cos(a)*v*eo(u)} ${1100+Math.sin(a)*v*eo(u)+300*u*u}) rotate(${u*500*(rnd(i+7)-.5)})`);c.setAttribute('opacity',u>0&&u<1?1:0);});
  $('#flash').style.opacity=0;
  const [sx,sy]=shake(t,82.3,83.2,10);const k=kf([[78.29,600,1080,.95],[82.3,800,1090,1.05],[83.4,860,1090,1.02]],t);cam(tembusCam,k[0]+sx,k[1]+sy,k[2],0,OX,OY);}
Object.assign(RENDER,{deep:renderDeep,route:renderRoute,top:renderTop,stack:renderStack,bore:renderBore,cut:renderCut,heri:renderHeri,heri2:renderHeri2,canal:renderCanal,canal2:renderCanal2,seal:renderSeal,tembus:renderTembus});

/* ---------- ketukan teks ---------- */
say('#tDalam',.25,3.55);slam('#t28',3.75,5.3);count('#n28',3.79,.9,28);
say('#tFase',5.5,7.45);say('#tKenapa',7.63,9.4);
tag(1,9.57,17.61,27.95);slam('#tMuat',10.9,17.4);
say('#tTumpuk',18.26,22.55);pop('#t4L',24.9,27.95);tl.fromTo('#t4Lb',{opacity:0,y:20},{opacity:1,y:0,duration:.4},25.98);
tag(2,28.12,33.81,42.05);slam('#tBeton',29.15,33.55);
say('#tPotong',35.6,38.8);say('#tJalan',38.93,42.05);
tag(3,42.29,52.47,60.6);slam('#tRetak',49.9,52.3);
say('#tSensor',53.06,57.7);say('#tKetahuan',57.9,60.6);
tag(4,60.84,66.94,78.05);say('#tKanal',64.5,66.75);
say('#tSama',69.1,72.5);pop('#tSikat',73.4,78.05);
pop('#t58',80.2,83.25);count('#n58',80.21,1.2,5.8,v=>v.toFixed(1).replace('.',','));tl.fromTo('#t58b',{opacity:0,y:20},{opacity:1,y:0,duration:.4},82.34);
endcard({at:ENDCARD_AT,makeHero:tbmHero});
