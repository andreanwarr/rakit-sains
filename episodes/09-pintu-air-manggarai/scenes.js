/* ===== 09 Pintu Air Manggarai — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d',RIV='#3f8fd0',DROP='#8fd0ff',ORG='#ff8a3d',YEL='#ffd84a',GRN='#5bd18b';
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);

/* ================= GAUGE: papan duga air ================= */
const gaugeCam=$('#gaugeCam');
const cmY=cm=>1560-(cm-650)*2.2;
const LV=[[650,750,GRN,'NORMAL'],[750,850,YEL,'SIAGA 3'],[850,950,ORG,'SIAGA 2'],[950,1010,RED,'SIAGA 1']];
S('rect',{x:-300,y:cmY(1010)-40,width:1680,height:1200,fill:'#0f2236'},gaugeCam);
S('rect',{x:120,y:cmY(1010),width:60,height:cmY(640)-cmY(1010),fill:'#5d6b78'},gaugeCam);S('rect',{x:900,y:cmY(1010),width:60,height:cmY(640)-cmY(1010),fill:'#5d6b78'},gaugeCam);
const board=S('g',{},gaugeCam);
S('rect',{x:360,y:cmY(1010),width:170,height:cmY(640)-cmY(1010),fill:INK},board);
for(let c=650;c<=1000;c+=10){const y=cmY(c),big=c%50===0;S('rect',{x:360,y:y-3,width:big?110:60,height:6,fill:'#c43a3a'},board);if(big)TXT(board,c+'',345,y+16,40,GREY,'end');}
const bands=LV.map(([a,b,c,n])=>{const g=S('g',{},gaugeCam);S('rect',{x:550,y:cmY(b),width:46,height:cmY(a)-cmY(b),fill:c},g);const lb=TXT(g,n,620,(cmY(a)+cmY(b))/2+18,52,c,'start');return{g,lb,a,b,c};});
const water=S('path',{fill:RIV,opacity:.55},gaugeCam);
const wline=S('path',{fill:'none',stroke:DROP,'stroke-width':6},gaugeCam);
const lvlTag=S('g',{},gaugeCam);S('rect',{x:-130,y:-44,width:260,height:88,rx:20,fill:'#0b1622',stroke:INK,'stroke-width':5},lvlTag);const lvlTx=TXT(lvlTag,'',0,22,62,INK);
const gRain=[];for(let i=0;i<50;i++)gRain.push({el:S('line',{stroke:DROP,'stroke-width':3,opacity:.5,'stroke-linecap':'round'},gaugeCam),x:20+((i*137.5)%1040),o:(i*.618)%1});
const gov=S('g',{},gaugeCam);S('circle',{r:60,fill:RED},gov);S('path',{d:'M-30 18 L-30 -6 L-16 8 L0 -22 L16 8 L30 -6 L30 18 Z',fill:INK},gov);
function lvlAt(t){
  if(t<B.m2)return kf([[0,690],[B.open+.6,700],[B.siaga0,968],[B.gerbang,972]],t)[0];
  return kf([[B.m2,700],[B.kapan,720],[B.kapan+1.6,840],[B.s2,720],[B.normal,700],[B.normal+.9,720],[B.s3a,720],[B.s3a+1,790],[B.s2a,790],[B.s2a+1,890],[B.s1a,890],[B.s1a+1,975]],t)[0];}
function renderGauge(t){
  const L=lvlAt(t),y=cmY(L);
  let d=`M-300 ${y}`;for(let x=-300;x<=1380;x+=40)d+=` L${x} ${y+Math.sin(R*2.4+x*.025)*8}`;
  wline.setAttribute('d',d);water.setAttribute('d',d+` L1380 2200 L-300 2200 Z`);
  const cur=LV.find(l=>L<l[1])||LV[3];
  bands.forEach(b=>{const on=L>=b.a&&L<b.b||(b.b===1010&&L>=950);show(b.g,on?1:.35);b.lb.setAttribute('font-size',on?60:46);});
  lvlTx.textContent=Math.round(L)+' cm';lvlTag.setAttribute('transform',`translate(780 ${y+80})`);lvlTag.querySelector('rect').setAttribute('stroke',cur[2]);
  const rn=t<B.m2;gRain.forEach(r=>{const yy=cmY(1010)-200+mod(R*1.1+r.o,1)*900;r.el.setAttribute('x1',r.x);r.el.setAttribute('x2',r.x-8);r.el.setAttribute('y1',yy);r.el.setAttribute('y2',yy+40);show(r.el,rn?.5:0);});
  const gb=bk(seg(t,B.gub,B.gub+.5));show(gov,t>B.m2&&gb>0?1:0);gov.setAttribute('transform',`translate(780 ${cmY(L)+240}) scale(${gb})`);
  cam(gaugeCam,540,1170,.92);}

/* ================= MAP: Ciliwung, Manggarai, BKB, Katulampa ================= */
const mapCam=$('#mapCam');
const MG=[540,1180];
S('rect',{x:-1200,y:-600,width:3480,height:1250,fill:'#123f63'},mapCam);
S('rect',{x:-1200,y:650,width:3480,height:2400,fill:'#152a20'},mapCam);
const RV={
  up:'M560 1960 C680 1800 440 1650 560 1500 S500 1300 540 1180',
  city:'M540 1180 C560 1050 640 950 640 820',
  bkb:'M540 1180 C420 1180 200 1150 190 1000 S170 760 170 640'};
const pth={};for(const k in RV){pth[k]=S('path',{d:RV[k],fill:'none',stroke:RIV,'stroke-width':34,'stroke-linecap':'round'},mapCam);}
const bkbLen=pth.bkb.getTotalLength();pth.bkb.setAttribute('stroke-dasharray',`${bkbLen} ${bkbLen}`);
/* kota */
const city=S('g',{},mapCam);
[[560,800],[600,760],[700,790],[740,840],[590,870],[700,880],[760,760],[530,760]].forEach(([x,y],i)=>{S('rect',{x:x-20,y:y-16,width:40,height:32,fill:'#cfd9e1'},city);S('path',{d:`M${x-26} ${y-16} L${x} ${y-36} L${x+26} ${y-16}Z`,fill:i%2?'#e5484d':'#ffb547'},city);});
S('rect',{x:610,y:690,width:110,height:40,fill:INK},city);S('path',{d:'M600 690 L665 660 L730 690Z',fill:INK},city);S('line',{x1:665,y1:660,x2:665,y2:620,stroke:INK,'stroke-width':4},city);S('path',{d:'M665 620 h30 v10 h-30z',fill:RED},city);
const mtL=TXT(mapCam,'Menteng · Istana',650,950,40,INK);
const flood=S('ellipse',{cx:650,cy:800,fill:RIV,opacity:0},mapCam);
/* pintu air */
const gate=S('g',{transform:'translate(556 1100) rotate(-12)'},mapCam);S('rect',{x:-60,y:-14,width:120,height:28,rx:6,fill:'#5d6b78'},gate);const door=S('rect',{x:-40,y:-10,height:20,fill:AMB},gate);
const mgDot=S('circle',{cx:MG[0],cy:MG[1],r:22,fill:INK,stroke:'#0b1622','stroke-width':6},mapCam);
const mgL=TXT(mapCam,'MANGGARAI',MG[0]+40,MG[1]+70,50,INK,'start');
const bkbL=TXT(mapCam,'Banjir Kanal Barat',230,1080,42,MNT,'start');
const ciL=TXT(mapCam,'Ciliwung',610,1430,46,DROP,'start');
/* hulu */
const katu=S('g',{transform:'translate(560 1990)'},mapCam);S('rect',{x:-80,y:-20,width:160,height:40,rx:8,fill:'#5d6b78'},katu);S('rect',{x:-10,y:-110,width:20,height:90,fill:'#9fb1c2'},katu);S('circle',{cy:-120,r:16,fill:AMB},katu);
TXT(katu,'Bendung Katulampa',0,90,48,INK);TXT(katu,'Bogor',0,146,40,GREY);
const cloud=S('g',{},mapCam);[[460,1770,110],[580,1740,140],[700,1780,100]].forEach(([x,y,r])=>S('ellipse',{cx:x,cy:y,rx:r,ry:r*.5,fill:'#55606e'},cloud));
const cRain=[];for(let i=0;i<20;i++)cRain.push({el:S('line',{stroke:DROP,'stroke-width':4,opacity:.7,'stroke-linecap':'round'},mapCam),x:400+i*20,o:(i*.618)%1});
const sun=S('g',{transform:'translate(860 1200)'},mapCam);S('circle',{r:44,fill:YEL},sun);for(let a=0;a<8;a++)S('line',{x1:Math.cos(a*.785)*60,y1:Math.sin(a*.785)*60,x2:Math.cos(a*.785)*84,y2:Math.sin(a*.785)*84,stroke:YEL,'stroke-width':8,'stroke-linecap':'round'},sun);
const rings=[0,1,2].map(()=>S('circle',{cx:560,cy:1880,fill:'none',stroke:AMB,'stroke-width':8},mapCam));
const link=S('line',{x1:720,y1:1890,x2:720,y2:1200,stroke:AMB,'stroke-width':6,'stroke-dasharray':'20 16'},mapCam);
const sig=S('circle',{r:16,fill:AMB,filter:'url(#gl)'},mapCam);
const surge=S('ellipse',{rx:90,ry:60,fill:DROP,opacity:.0,filter:'url(#gl)'},mapCam);
const clock=S('g',{},mapCam);S('circle',{r:50,fill:'#0b1622',stroke:MNT,'stroke-width':8},clock);const hand=S('line',{x1:0,y1:0,x2:0,y2:-34,stroke:MNT,'stroke-width':8,'stroke-linecap':'round'},clock);S('line',{x1:0,y1:0,x2:22,y2:0,stroke:MNT,'stroke-width':8,'stroke-linecap':'round'},clock);
/* partikel air */
function flowP(path,n,speed){const L=path.getTotalLength();const ps=[];for(let i=0;i<n;i++)ps.push(S('circle',{r:7,fill:DROP},mapCam));
  return{set(on,sp=1,off=0){ps.forEach((p,i)=>{const u=mod(R*speed*sp/L*60+i/n+off,1),pt=path.getPointAtLength(u*L);p.setAttribute('cx',pt.x);p.setAttribute('cy',pt.y);show(p,on);});}};}
const fUp=flowP(pth.up,28,4),fCity=flowP(pth.city,10,4),fBkb=flowP(pth.bkb,22,4);
function renderMap(t){
  const late=t>=B.m3,rec=t>=B.recap;
  /* aliran ke kota vs BKB */
  const bu=late?1:eo(seg(t,B.belok,B.belok+1.4));
  pth.bkb.setAttribute('stroke-dashoffset',bkbLen*(1-bu));show(bkbL,late?1:seg(t,B.bkb,B.bkb+.5));
  const cityW=late?14:t<B.s1?lerp(34,56,seg(t,B.semua,B.semua+1)):lerp(56,14,eo(seg(t,B.belok,B.belok+1.4)));
  pth.city.setAttribute('stroke-width',cityW);pth.bkb.setAttribute('stroke-width',lerp(20,46,bu));
  fUp.set(1);fCity.set(1,cityW/34);fBkb.set(bu>.9?1:0,1.2);
  const fl=late?0:eo(seg(t,B.menteng,B.menteng+1.6))*(1-eo(seg(t,B.belok+.4,B.belok+2)));
  flood.setAttribute('rx',40+fl*230);flood.setAttribute('ry',30+fl*150);flood.setAttribute('opacity',fl*.55);
  const dOpen=late?.35:t<B.sebagian?1:lerp(1,.35,eo(seg(t,B.sebagian,B.sebagian+.8)));door.setAttribute('width',80*dOpen);
  gate.style.filter=!late&&t>B.sebagian?`drop-shadow(0 0 ${8+6*Math.sin(R*6)}px #78d3c4)`:'';
  mgDot.setAttribute('r',22+(t<B.m1?4*Math.sin(R*5):0));
  /* hulu */
  const hide=late&&!rec?1-seg(t,B.bogor,B.bogor+1):1;[city,mtL,pth.bkb,pth.city,gate].forEach(e=>e.setAttribute("opacity",hide));show(bkbL,(late?1:seg(t,B.bkb,B.bkb+.5))*hide);fBkb.set(bu>.9?hide:0,1.2);fCity.set(hide,cityW/34);
  const cl=late&&!rec?1:0;show(cloud,cl*seg(t,B.bogor,B.bogor+.6));show(sun,cl*seg(t,B.bogor+1,B.bogor+1.6));
  cRain.forEach(r=>{const y=1790+mod(R*1.3+r.o,1)*120;r.el.setAttribute('x1',r.x);r.el.setAttribute('x2',r.x-6);r.el.setAttribute('y1',y);r.el.setAttribute('y2',y+30);show(r.el,cl*seg(t,B.bogor,B.bogor+.6));});
  const al=late&&t>B.hulu&&!rec;rings.forEach((r,i)=>{const u=mod(R*.8+i/3,1);r.setAttribute('r',40+u*200);show(r,al?(1-u):0);});
  show(link,late&&t>B.katu&&!rec?.8:0);link.setAttribute('stroke-dashoffset',R*60);
  const su=mod((t-B.katu)/1.6,1);sig.setAttribute('cx',720);sig.setAttribute('cy',lerp(1890,1200,su));show(sig,late&&t>B.katu&&!rec?1:0);
  const w=seg(t,B.jam,B.recap),pt=pth.up.getPointAtLength((1-w)*pth.up.getTotalLength());surge.setAttribute('cx',pt.x);surge.setAttribute('cy',pt.y);surge.setAttribute('opacity',late&&t>B.jam&&!rec?.7:0);
  show(clock,late&&t>B.jam&&!rec?1:0);clock.setAttribute('transform',`translate(880 1520)`);hand.setAttribute('transform',`rotate(${R*120})`);
  let z,cy;
  if(rec){z=1.3;cy=940;}
  else if(!late){z=kf([[0,1.7],[B.gerbang,1.7],[B.gerbang+1.4,1.3],[B.m1,1.3]],t)[0];cy=kf([[0,1200],[B.gerbang,1200],[B.gerbang+1.4,940],[B.m1,940]],t)[0];}
  else{z=kf([[B.m3,1.3],[B.bogor,1.3],[B.bogor+1.6,.75]],t)[0];cy=kf([[B.m3,940],[B.bogor,940],[B.bogor+1.6,1500]],t)[0];}
  cam(mapCam,540,cy,z);}

Object.assign(RENDER,{gauge:renderGauge,map:renderMap});

/* ================= teks ================= */
say('#tMusim',.1,B.siaga0-.25,.1);slam('#tSiaga1',B.siaga0+.9,B.gerbang-.3);say('#t950',B.siaga0+1.2,B.gerbang-.3);
say('#tGerbang',B.gerbang+.3,B.gimana-.25);slam('#tGimana',B.gimana,B.m1-.3);
tag(1,B.m1,B.s1,B.m2-.3);tag(2,B.m2,B.s2,B.m3-.3);tag(3,B.m3,B.s3,B.recap-.3);
say('#tSemua',B.semua,B.s1-.25);
pop('#tBelok',B.belok,B.sebagian-.25);say('#tBkb',B.bkb,B.sebagian-.25);
say('#tSebagian',B.sebagian,B.m2-.3);
say('#tKapan',B.kapan,B.s2-.25);say('#tUkur',B.ukur,B.gub-.25);say('#tGub',B.gub,B.m3-.3);
say('#tBogor',B.bogor,B.s3-.25);say('#tHulu',B.hulu,B.jam-.25);say('#tKatu',B.katu,B.jam-.25);say('#tJam',B.jam,B.recap-.3);
tl.set('#tRecap',{opacity:1},B.recap);['#r1','#r2','#r3'].forEach((r,i)=>tl.fromTo(r,{opacity:0,x:-60},{opacity:1,x:0,duration:.45,ease:'power3.out'},B.recap+[0,.9,1.7][i]));tl.to('#tRecap',{opacity:0,duration:.3},B.req-.25);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

/* ending: gelombang air lewat di rel */
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);const w=S('path',{fill:RIV,opacity:.8},g);const d=S('g',{},g);S('rect',{x:-40,y:-70,width:80,height:70,rx:6,fill:'#5d6b78'},d);S('rect',{x:-30,y:-60,width:60,height:30,fill:AMB},d);
  return{update(p){let s='M-200 1396';for(let x=-200;x<=1280;x+=40)s+=` L${x} ${1396-14-Math.sin(x*.03+p*20)*8}`;w.setAttribute('d',s+' L1280 1400 L-200 1400Z');d.setAttribute('transform',`translate(${lerp(-150,1250,p)} 1396)`);}};}});
