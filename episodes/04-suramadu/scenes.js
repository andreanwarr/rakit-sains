/* ===== 04 Suramadu — adegan. Semua waktu dari B (beats.json) ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',RED='#e5484d',GREY='#9fb1c2';
lg('seaG',[[0,'#14425c'],[1,'#061624']]);lg('pyl',[[0,'#ffffff'],[1,'#c4d0da']],1,0);
lg('seaH',[[0,'#2a7c95'],[.22,'#14425c'],[.5,'#0a2638'],[.78,'#14425c'],[1,'#2a7c95']],1,0);
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle',w=800)=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':w,'font-size':sz,fill},p);
function sea(p,y){const g=S('g',{},p);S('rect',{x:-600,y,width:2300,height:1200,fill:'url(#seaG)'},g);
  const ws=[];for(let i=0;i<6;i++)ws.push(S('path',{fill:'none',stroke:'#3a7f9c','stroke-width':4,opacity:.45-i*.05},g));
  return{g,update(){ws.forEach((w,i)=>{const yy=y+26+i*40,o=(R*40*(i%2?1:-1)+i*37)%120;let d=`M${-600+o} ${yy}`;for(let x=-600;x<1800;x+=60)d+=` q30 ${i%2?9:-9} 60 0`;w.setAttribute('d',d);});}};}
function car(p,c=INK){const g=S('g',{},p);S('rect',{x:-46,y:-30,width:92,height:24,rx:8,fill:c},g);S('path',{d:'M-30 -30 L-18 -48 H18 L30 -30 Z',fill:c},g);
  S('rect',{x:-14,y:-45,width:28,height:13,rx:3,fill:'#1d3a55'},g);[-28,28].forEach(x=>S('circle',{cx:x,cy:-5,r:10,fill:'#0b1622'},g));return g;}
function motor(p,c=AMB){const g=S('g',{},p);[-20,20].forEach(x=>S('circle',{cx:x,cy:-10,r:11,fill:'none',stroke:c,'stroke-width':5},g));
  S('path',{d:'M-20 -10 L0 -26 L20 -10 M0 -26 L-4 -52 M-4 -52 L10 -40',stroke:c,'stroke-width':6,fill:'none','stroke-linecap':'round'},g);S('circle',{cx:-4,cy:-62,r:9,fill:c},g);return g;}
function ship(p){const g=S('g',{},p);S('path',{d:'M-150 0 L150 0 L120 44 L-130 44 Z',fill:'#c9d5df'},g);S('rect',{x:-150,y:-6,width:300,height:10,fill:RED},g);
  S('rect',{x:40,y:-78,width:80,height:72,fill:INK},g);S('rect',{x:52,y:-66,width:56,height:16,fill:'#1d3a55'},g);
  [[-120,'#ffb547'],[-80,'#78d3c4'],[-40,'#e5484d'],[0,'#8fb4ff']].forEach(([x,c])=>S('rect',{x,y:-44,width:36,height:38,fill:c},g));
  S('rect',{x:90,y:-120,width:14,height:42,fill:'#5d7186'},g);return g;}
function pylon(p,x,base,top){const g=S('g',{},p);
  S('path',{d:`M${x-30} ${base} L${x-12} ${top} L${x+12} ${top} L${x+30} ${base} Z`,fill:'url(#pyl)'},g);
  S('rect',{x:x-34,y:lerp(top,base,.42),width:68,height:16,fill:'#c4d0da'},g);return g;}
function fan(p,x,top,deckY,n,reach){const ls=[];for(let k=0;k<n;k++){const y=top+18+k*14;
  [-1,1].forEach(s=>ls.push({el:S('line',{x1:x,y1:y,x2:x,y2:y,stroke:MNT,'stroke-width':3.2},p),x,y,tx:x+s*(50+k*(reach-50)/(n-1)),ty:deckY}));}return ls;}
function drawFan(ls,u){ls.forEach((l,i)=>{const v=clamp(u*1.6-(i%((ls.length/2)|0))/(ls.length)*1.2);l.el.setAttribute('x2',lerp(l.x,l.tx,eo(v)));l.el.setAttribute('y2',lerp(l.y,l.ty,eo(v)));show(l.el,v>0?1:0);});}

/* ================= HERO: jembatan utama dari samping ================= */
const heroCam=$('#heroCam');
const hSea=sea(heroCam,1330);
const hDeckY=1250;
S('rect',{x:-500,y:hDeckY,width:2080,height:24,fill:INK},heroCam);S('rect',{x:-500,y:hDeckY+24,width:2080,height:10,fill:GREY},heroCam);
[-260,-60,1140,1340].forEach(x=>S('rect',{x:x-12,y:hDeckY+30,width:24,height:200,fill:'#9fb1c2'},heroCam));
const hP=[290,790].map(x=>pylon(heroCam,x,1420,760));
const hFan=[290,790].map(x=>fan(heroCam,x,760,hDeckY,9,240));drawFan(hFan.flat(),1);
const hCars=[0,1,2,3].map(i=>car(heroCam,i%2?INK:'#8fb4ff'));
const hMoto=motor(heroCam);const hX=S('g',{},heroCam);S('circle',{r:46,fill:'none',stroke:RED,'stroke-width':8},hX);S('path',{d:'M-30 -30 L30 30 M30 -30 L-30 30',stroke:RED,'stroke-width':10,'stroke-linecap':'round'},hX);
const hShip=ship(heroCam);
const hWind=[0,1,2,3,4].map(()=>S('path',{fill:'none',stroke:AMB,'stroke-width':6,'stroke-linecap':'round'},heroCam));
const hLen=S('g',{},heroCam);S('line',{x1:-500,x2:1580,y1:1470,y2:1470,stroke:AMB,'stroke-width':5,'stroke-dasharray':'18 14'},hLen);
function renderHero(t){
  hSea.update();
  const L=2080;
  hCars.forEach((c,i)=>{const x=-500+mod(R*150+i*520,L);c.setAttribute('transform',`translate(${x} ${hDeckY})`);});
  const mx=t<B.motor+3.5?lerp(80,640,seg(t,B.open,B.kenapa)):-500+mod(R*120+300,L);
  hMoto.setAttribute('transform',`translate(${mx} ${hDeckY})`);
  const xu=bk(seg(t,B.motor+.2,B.motor+.6))*(1-seg(t,B.kenapa+.6,B.kenapa+1));show(hX,xu>0?1:0);hX.setAttribute('transform',`translate(${mx} ${hDeckY-70}) scale(${xu})`);
  const su=seg(t,B.kapal,B.kapal+5);show(hShip,t>B.kapal&&t<B.m1+1?1:0);hShip.setAttribute('transform',`translate(${lerp(1300,-200,su)} 1336)`);
  const wu=t>B.angin0&&t<B.m1+1;hWind.forEach((w,i)=>{const y=880+i*70,x=-300+mod(R*700+i*260,1700);w.setAttribute('d',`M${x} ${y} h160 q30 0 30 -24`);show(w,wu?.9:0);});
  show(hLen,seg(t,B.km,B.km+.5)*(1-seg(t,B.motor,B.motor+.4)));
  let z,cx,cy;
  if(t<B.recap){z=kf([[0,1.55],[B.km,1.55],[B.km+1.4,.62],[B.motor,.62],[B.motor+.8,1.1],[B.selat,1.1],[B.selat+1.2,.8]],t)[0];
    cx=kf([[0,290],[B.km,290],[B.km+1.4,540],[B.motor,540],[B.motor+.8,mx],[B.selat,mx],[B.selat+1.2,540]],t)[0];
    cy=kf([[0,1000],[B.km+1.4,1150],[B.motor+.8,985],[B.selat+1.2,1070]],t)[0];}
  else{z=lerp(.95,.82,sm(seg(t,B.recap,B.recap+6)));cx=540;cy=lerp(1100,1180,sm(seg(t,B.recap,B.recap+6)));}
  cam(heroCam,cx,cy+Math.sin(R*.5)*6,z);}

/* ================= SHIP: tiang di tengah vs jembatan kabel ================= */
const shipCam=$('#shipCam');
const sSea=sea(shipCam,1330);const sDeckY=1150;
const found=[290,790].map(x=>S('rect',{x:x-70,y:1330,width:140,height:220,rx:10,fill:'#2b4a66'},shipCam));
const piers=[90,290,540,790,990].map(x=>S('rect',{x:x-16,y:sDeckY+30,width:32,height:300,fill:x===540?RED:'#9fb1c2'},shipCam));
const sPyl=[290,790].map(x=>{const g=S('g',{},shipCam);pylon(g,x,1420,700);return g;});
const sFanG=S('g',{},shipCam);const sFan=[290,790].map(x=>fan(sFanG,x,700,sDeckY,9,240)).flat();
S('rect',{x:-500,y:sDeckY,width:2080,height:26,fill:INK},shipCam);S('rect',{x:-500,y:sDeckY+26,width:2080,height:8,fill:GREY},shipCam);
const sCars=[0,1].map(i=>car(shipCam,i?INK:'#8fb4ff'));
const sShip=ship(shipCam);
const sX=S('g',{},shipCam);S('circle',{r:60,fill:'rgba(229,72,77,.15)',stroke:RED,'stroke-width':8},sX);S('path',{d:'M-34 -34 L34 34 M34 -34 L-34 34',stroke:RED,'stroke-width':12,'stroke-linecap':'round'},sX);
const dim=S('g',{},shipCam);S('line',{x1:290,x2:790,y1:sDeckY-60,y2:sDeckY-60,stroke:AMB,'stroke-width':5},dim);
[290,790].forEach(x=>S('line',{x1:x,x2:x,y1:sDeckY-80,y2:sDeckY-40,stroke:AMB,'stroke-width':5},dim));TXT(dim,'434 m',540,sDeckY-80,64,AMB);
const clr=S('g',{},shipCam);S('line',{x1:950,x2:950,y1:sDeckY+36,y2:1325,stroke:MNT,'stroke-width':5},clr);
S('path',{d:`M935 ${sDeckY+56} L950 ${sDeckY+36} L965 ${sDeckY+56} M935 1305 L950 1325 L965 1305`,stroke:MNT,'stroke-width':5,fill:'none'},clr);TXT(clr,'35 m',1000,1250,56,MNT,'start');
const hDim=S('g',{},shipCam);S('line',{x1:150,x2:150,y1:700,y2:1420,stroke:AMB,'stroke-width':4,'stroke-dasharray':'12 10'},hDim);TXT(hDim,'146 m',170,790,54,AMB,'start');
const flow=[];for(let i=0;i<24;i++)flow.push(S('circle',{r:9,fill:AMB,filter:'url(#gl)'},shipCam));
const flowD=[];for(let i=0;i<12;i++)flowD.push(S('circle',{r:10,fill:AMB,filter:'url(#gl)'},shipCam));
function renderShip(t){
  sSea.update();
  const built=seg(t,B.kabel,B.kabel+1.2);
  piers.forEach((p,i)=>{const mid=i===2;const o=mid?1-seg(t,B.s1,B.s1+.6):(i===1||i===3?1-seg(t,B.kabel,B.kabel+.6):1);show(p,o);});
  sPyl.forEach(g=>{const u=eo(built);g.setAttribute('transform',`translate(0 ${(1-u)*900})`);show(g,u>0?1:0);});
  found.forEach(f=>show(f,seg(t,B.kabel,B.kabel+.8)));
  drawFan(sFan,seg(t,B.menara,B.menara+2.2));
  show(hDim,seg(t,B.menara+.4,B.menara+.9)*(1-seg(t,B.bentang,B.bentang+.3)));
  sCars.forEach((c,i)=>c.setAttribute('transform',`translate(${-300+mod(R*160+i*900,1700)} ${sDeckY})`));
  /* kapal: fase A mendekat & mentok tiang; fase B lewat di bawah */
  let sx;if(t<B.s1)sx=lerp(1350,720,eo(seg(t,B.lewat,B.tiang+.4)));else sx=lerp(1350,-300,seg(t,B.ruang,B.ruang+5.5));
  if(t>=B.s1&&t<B.ruang)sx=1350;
  sShip.setAttribute('transform',`translate(${sx} 1336)`);
  const xu=bk(seg(t,B.tiang+.3,B.tiang+.7))*(1-seg(t,B.s1-.2,B.s1+.2));show(sX,xu>0?1:0);sX.setAttribute('transform',`translate(540 1250) scale(${xu})`);
  show(dim,seg(t,B.bentang,B.bentang+.5));show(clr,seg(t,B.ruang,B.ruang+.5));
  /* aliran beban: dek -> kabel -> puncak menara -> turun ke fondasi */
  const fu=t>B.beban&&t<B.m2;flow.forEach((c,i)=>{const l=sFan[(i*3)%sFan.length];const u=mod(R*.6+i*.13,1);
    c.setAttribute('cx',lerp(l.tx,l.x,u));c.setAttribute('cy',lerp(l.ty,l.y,u));show(c,fu?.95:0);});
  const du=t>B.turun&&t<B.m2;flowD.forEach((c,i)=>{const x=i%2?790:290,u=mod(R*.7+i*.17,1);c.setAttribute('cx',x);c.setAttribute('cy',lerp(740,1520,u));show(c,du?.95:0);});
  const z=kf([[B.m1,1],[B.tiang,1.1],[B.s1,1.1],[B.kabel+1,.92],[B.bentang,.92],[B.ruang,1],[B.beban,.95]],t)[0];
  const cy=kf([[B.m1,1180],[B.tiang,1230],[B.kabel+1,1090],[B.ruang,1150],[B.beban,1110]],t)[0];
  cam(shipCam,540,cy,z);}

/* ================= SECTIONS: 5,4 km dibagi tiga ================= */
const secCam=$('#secCam');
const SY=1150,X0=120,X1=960;
S('rect',{x:X0,y:SY+20,width:X1-X0,height:260,fill:'url(#seaH)'},secCam);
S('path',{d:`M-200 ${SY+10} H${X0+10} L${X0+40} ${SY+300} H-200 Z`,fill:'#2f4f3a'},secCam);S('path',{d:`M1280 ${SY+10} H${X1-10} L${X1-40} ${SY+300} H1280 Z`,fill:'#2f4f3a'},secCam);
TXT(secCam,'SURABAYA',60,SY-30,40,GREY);TXT(secCam,'MADURA',1020,SY-30,40,GREY);
const SCL=(X1-X0)/5214,segs=[[1458,'cw'],[560,'ap'],[818,'mn'],[560,'ap'],[1818,'cw']];
let xx=X0;const SEG=[];segs.forEach(([m,k])=>{const w=m*SCL;SEG.push({x:xx,w,k});xx+=w;});
const segG={cw:[],ap:[],mn:[]};
SEG.forEach(sg=>{const g=S('g',{},secCam);segG[sg.k].push(g);
  const step=sg.k==='cw'?40*SCL:80*SCL;
  if(sg.k!=='mn')for(let x=sg.x;x<=sg.x+sg.w+.1;x+=step)S('line',{x1:x,x2:x,y1:SY+8,y2:SY+80,stroke:'currentColor','stroke-width':1.6},g);
  else{[sg.x+192*SCL,sg.x+sg.w-192*SCL].forEach(px=>{S('line',{x1:px,x2:px,y1:SY-50,y2:SY+90,stroke:'currentColor','stroke-width':4},g);
    for(let k=0;k<5;k++){S('line',{x1:px,y1:SY-46+k*7,x2:px-(8+k*6),y2:SY,stroke:'currentColor','stroke-width':1.2},g);S('line',{x1:px,y1:SY-46+k*7,x2:px+(8+k*6),y2:SY,stroke:'currentColor','stroke-width':1.2},g);}});}
  S('rect',{x:sg.x,y:SY,width:sg.w,height:8,fill:'currentColor'},g);});
const ghost=S('g',{},secCam);for(let i=0;i<7;i++){const px=X0+60+i*120;S('line',{x1:px,x2:px,y1:SY-60,y2:SY+90,stroke:RED,'stroke-width':5},ghost);
  for(let k=0;k<5;k++){S('line',{x1:px,y1:SY-54+k*8,x2:px-(10+k*9),y2:SY,stroke:RED,'stroke-width':2},ghost);S('line',{x1:px,y1:SY-54+k*8,x2:px+(10+k*9),y2:SY,stroke:RED,'stroke-width':2},ghost);}}
const money=[0,1,2,3,4,5].map(i=>TXT(secCam,'$',X0+100+i*140,SY-110,60,AMB));
const lab=(t1,t2,x,y,c)=>{const g=S('g',{},secCam);TXT(g,t1,x,y,30,c);TXT(g,t2,x,y+30,22,INK,'middle',700);return g;};
const lCw=lab('JALAN LAYANG','tiang tiap 40 m',X0+117,SY+150,GREY),lAp=lab('PENGHUBUNG','bentang 80 m',SEG[1].x+SEG[1].w/2,SY+200,MNT),lMn=lab('JEMBATAN KABEL','434 m · alur kapal',SEG[2].x+SEG[2].w/2,SY-100,AMB);
const sShip2=ship(secCam);
function renderSections(t){
  const col=seg(t,B.tiga,B.tiga+.6);
  segG.cw.forEach(g=>g.setAttribute('color',col>0?GREY:INK));segG.ap.forEach(g=>g.setAttribute('color',col>0?MNT:INK));segG.mn.forEach(g=>g.setAttribute('color',col>0?AMB:INK));
  segG.cw.forEach(g=>show(g,1-.75*seg(t,B.mahal,B.mahal+.4)*(1-col)));segG.ap.forEach(g=>show(g,1-.75*seg(t,B.mahal,B.mahal+.4)*(1-col)));
  const gu=seg(t,B.mahal+.3,B.mahal+1.4)*(1-seg(t,B.s2,B.s2+.5));show(ghost,gu);
  money.forEach((m,i)=>{const u=seg(t,B.mahal+1+i*.25,B.mahal+1.5+i*.25)*(1-seg(t,B.s2,B.s2+.4));show(m,u);m.setAttribute('y',SY-110-u*30);});
  show(lCw,seg(t,B.layang,B.layang+.4));show(lAp,seg(t,B.tengah,B.tengah+.4));show(lMn,seg(t,B.alur,B.alur+.4));
  sShip2.setAttribute('transform',`translate(${SEG[2].x+SEG[2].w/2} ${SY+60+Math.sin(R*2)*2}) scale(.18)`);show(sShip2,seg(t,B.alur,B.alur+.5));
  const z=kf([[B.m2,1.05],[B.layang,1.05],[B.layang+.8,2.3],[B.tengah,2.3],[B.alur,2.3],[B.hemat,2.3],[B.hemat+1.2,1.05]],t)[0];
  const cx=kf([[B.m2,540],[B.layang,540],[B.layang+.8,X0+117],[B.tengah,X0+117],[B.tengah+.8,SEG[1].x+SEG[1].w/2],[B.alur,SEG[1].x+SEG[1].w/2],[B.alur+.8,540],[B.hemat,540]],t)[0];
  cam(secCam,cx,SY+40,z);}

/* ================= WIND: potongan dek, lajur motor, sensor angin ================= */
const windCam=$('#windCam');
const WY=1200;
S('rect',{x:-400,y:1520,width:1900,height:600,fill:'url(#seaG)'},windCam);
const laneHi=[[140,230],[850,940]].map(([a,b])=>S('rect',{x:a,y:WY-8,width:b-a,height:8,fill:MNT},windCam));
S('rect',{x:120,y:WY,width:840,height:34,fill:INK},windCam);S('path',{d:`M240 ${WY+34} L540 ${WY+120} L840 ${WY+34} Z`,fill:'#c4d0da'},windCam);
S('rect',{x:526,y:WY+110,width:28,height:420,fill:'#9fb1c2'},windCam);
[120,946].forEach(x=>S('rect',{x,y:WY-46,width:14,height:46,fill:GREY},windCam));
[[400,'#8fb4ff'],[680,INK]].forEach(([x,c])=>{const g=S('g',{transform:`translate(${x} ${WY})`},windCam);
  S('rect',{x:-70,y:-110,width:140,height:100,rx:18,fill:c},g);S('rect',{x:-54,y:-98,width:108,height:40,rx:8,fill:'#1d3a55'},g);[-48,48].forEach(x=>S('rect',{x:x-14,y:-14,width:28,height:16,rx:4,fill:'#0b1622'},g));});
const wMoto=S('g',{},windCam);S('rect',{x:-9,y:-60,width:18,height:60,rx:8,fill:AMB},wMoto);S('rect',{x:-30,y:-72,width:60,height:10,rx:5,fill:AMB},wMoto);
S('path',{d:'M-14 -72 L-10 -128 H10 L14 -72 Z',fill:AMB},wMoto);S('circle',{cx:0,cy:-146,r:18,fill:AMB},wMoto);
const wArr=[0,1,2,3,4,5].map(()=>S('path',{fill:'none',stroke:AMB,'stroke-width':7,'stroke-linecap':'round'},windCam));
const anemo=S('g',{},windCam);S('rect',{x:-6,y:-260,width:12,height:260,fill:GREY},anemo);const cups=S('g',{transform:'translate(0 -260)'},anemo);
[0,120,240].forEach(a=>{const r=a*Math.PI/180;S('line',{x1:0,y1:0,x2:Math.cos(r)*46,y2:Math.sin(r)*16,stroke:INK,'stroke-width':5},cups);S('circle',{cx:Math.cos(r)*46,cy:Math.sin(r)*16,r:12,fill:MNT},cups);});
const gate=S('g',{},windCam);S('rect',{x:-8,y:-80,width:16,height:80,fill:GREY},gate);const arm=S('g',{transform:'translate(0 -70)'},gate);
for(let i=0;i<5;i++)S('rect',{x:0,y:-7,width:22,height:14,fill:i%2?INK:RED,transform:`translate(${i*22} 0)`},arm);
const closed=S('g',{},windCam);S('rect',{x:-120,y:-36,width:240,height:62,rx:12,fill:RED},closed);TXT(closed,'DITUTUP',0,16,50,INK);
let spin=0,lastR=0;
function renderWind(t){
  const wind=t<B.oleng?0:t<B.sebelas?.5:1;
  wArr.forEach((w,i)=>{const y=WY-260+i*48,x=-300+mod(R*(500+wind*600)+i*230,1700);w.setAttribute('d',`M${x} ${y} h${120+wind*80} q30 0 30 -22`);show(w,wind>0?.85:0);});
  const tilt=wind?Math.sin(R*5)*10*wind:0;const gone=seg(t,B.tutup+.4,B.tutup+1.4);
  wMoto.setAttribute('transform',`translate(${185} ${WY}) rotate(${tilt} 0 0) translate(0 ${gone*40})`);show(wMoto,1-gone);
  laneHi.forEach(l=>{show(l,seg(t,B.lajur,B.lajur+.4));l.setAttribute('fill',t>B.tutup?RED:MNT);});
  const au=eo(seg(t,B.sensor,B.sensor+.7));show(anemo,au>0?1:0);anemo.setAttribute('transform',`translate(60 ${WY-46+(1-au)*300})`);
  const dR=R-lastR;lastR=R;spin+=(dR>0&&dR<.2?dR:0)*(4+14*wind);cups.setAttribute('transform',`translate(0 -260) scale(1 1) rotate(${(spin*60)%360})`);
  const gu=seg(t,B.tutup,B.tutup+.4);show(gate,gu>0?1:0);gate.setAttribute('transform',`translate(250 ${WY-46})`);arm.setAttribute('transform',`translate(0 -70) rotate(${lerp(-90,180,eo(seg(t,B.tutup+.2,B.tutup+.8)))})`);
  const cu=bk(seg(t,B.tutup+.6,B.tutup+1));show(closed,cu>0?1:0);closed.setAttribute('transform',`translate(185 ${WY-300}) scale(${cu})`);
  const z=kf([[B.m3,1],[B.oleng,1.25],[B.s3,1.25],[B.lajur,1],[B.sensor,1],[B.tutup,1.15],[B.mobil,1]],t)[0];
  const cx=kf([[B.m3,540],[B.oleng,300],[B.s3,300],[B.lajur,540],[B.sensor,420],[B.tutup,300],[B.mobil,540]],t)[0];
  cam(windCam,cx,WY-120,z);}

Object.assign(RENDER,{hero:renderHero,ship:renderShip,sections:renderSections,wind:renderWind});

/* ================= teks ================= */
const fk=v=>v.toFixed(1).replace('.',',');
say('#tSura',.1,B.motor-.25,.1);say('#tKm',B.km,B.motor-.25);count('#nKm',B.km,1.4,5.4,fk);say('#tLaut',B.laut,B.motor-.25);
slam('#tMotor',B.motor,B.selat-.3);
say('#tSelat',B.selat,B.m1-.3);
tl.set('#tTiga',{opacity:1},B.kapal);['#w1','#w2','#w3'].forEach((w,i)=>tl.fromTo(w,{opacity:0,y:40},{opacity:1,y:0,duration:.4,ease:'back.out(2)'},[B.kapal,B.kapal+.75,B.angin0][i]));tl.to('#tTiga',{opacity:0,duration:.3},B.m1-.3);
tl.set('#tSelat',{y:150},0);
tag(1,B.m1,B.s1,B.m2-.3);tag(2,B.m2,B.s2,B.m3-.3);tag(3,B.m3,B.s3,B.recap-.3);
say('#tLewat',B.lewat,B.s1-.25);say('#tKabel',B.s1+.2,B.beban-.25);say('#tMenara',B.menara,B.bentang-.2);say('#tBentang',B.bentang,B.ruang-.2);say('#tRuang',B.ruang,B.beban-.25);
say('#tBeban',B.beban,B.m2-.3);
say('#tMahal',B.mahal,B.s2-.25);say('#tDibagi',B.s2+.2,B.m3-.3);say('#tHemat',B.hemat,B.m3-.3);
say('#tOleng',B.oleng,B.s3-.25);say('#tLajur',B.lajur,B.sebelas-.25);say('#tMs',B.sebelas,B.tutup-.25);count('#nMs',B.sebelas+.1,1.4,11);say('#tKmj',B.kmj,B.tutup-.25);
slam('#tTutup',B.tutup,B.recap-.3);say('#tMobil',B.mobil,B.recap-.3);
tl.set('#tRecap',{opacity:1},B.recap);['#r1','#r2','#r3'].forEach((r,i)=>tl.fromTo(r,{opacity:0,x:-60},{opacity:1,x:0,duration:.45,ease:'power3.out'},B.recap+[0,1.2,3.1][i]));tl.to('#tRecap',{opacity:0,duration:.3},B.req-.25);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

/* ending: mobil lewat di rel */
endcard({at:ENDCARD_AT,makeHero(layer){const c=car(layer,'#8fb4ff'),m=motor(layer);
  return{update(p){const x=lerp(-150,1250,p);c.setAttribute('transform',`translate(${x} 1396) scale(1)`);m.setAttribute('transform',`translate(${x-140} 1396)`);}};}});
