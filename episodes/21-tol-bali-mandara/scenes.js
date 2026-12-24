/* ===== 21 Tol Bali Mandara — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff5a4e',SEA='#14425f',SEA2='#1d5a7c',LAND='#2f5a46',ROAD='#d7dee5';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function car(p,col,w=44,h=24){const g=S('g',{},p);S('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:6,fill:col},g);S('rect',{x:w/2-14,y:-h/2+4,width:8,height:h-8,rx:2,fill:'#0c192a',opacity:.5},g);return g;}
function moto(p){const g=S('g',{},p);S('rect',{x:-18,y:-6,width:36,height:12,rx:6,fill:MNT},g);S('circle',{cx:2,r:8,fill:INK},g);return g;}
function xMark(p){const g=S('g',{},p);S('circle',{r:44,fill:RED},g);S('path',{d:'M-18 -18 L18 18 M18 -18 L-18 18',stroke:INK,'stroke-width':10,'stroke-linecap':'round'},g);return g;}

/* ================= TELUK BENOA (dari atas) ================= */
const bayCam=$('#bayCam');
S('rect',{x:-800,y:-400,width:2700,height:2900,fill:SEA},bayCam);
const bw=S('g',{},bayCam);const BW=[];for(let i=0;i<14;i++)BW.push(S('path',{d:'M0 0 q20 -10 40 0 q20 10 40 0',fill:'none',stroke:SEA2,'stroke-width':5},bw));
S('path',{d:'M-300 560 L1400 560 L1400 760 C1100 800 860 735 620 768 C420 795 330 760 -300 780 Z',fill:LAND},bayCam);
S('path',{d:'M-300 760 L330 760 C342 920 352 1120 342 1520 L-300 1520 Z',fill:LAND},bayCam);
S('path',{d:'M-300 1500 L342 1500 C480 1350 700 1335 860 1300 C1020 1270 1200 1300 1400 1285 L1400 2500 L-300 2500 Z',fill:LAND},bayCam);
const rw=S('g',{},bayCam);S('rect',{x:-200,y:1110,width:490,height:84,fill:'#5d6b78'},rw);S('path',{d:'M-180 1152 H270',stroke:INK,'stroke-width':6,'stroke-dasharray':'30 24'},rw);
const dpLbl=LBL(bayCam,'Denpasar',190,735,40,'#cfe6d9');LBL(bayCam,'Bandara',150,1255,36,'#cfe6d9');LBL(bayCam,'Ngurah Rai',150,1298,36,'#cfe6d9');LBL(bayCam,'Nusa Dua',930,1385,40,'#cfe6d9');
const tbLbl=LBL(bayCam,'Teluk Benoa',760,1000,42,'#7fb2cc');
const oldRoad=S('path',{d:'M318 880 L322 1500',stroke:'#8a7a62','stroke-width':26,fill:'none'},bayCam);
const jam=S('g',{},bayCam);const JC=[];for(let i=0;i<16;i++){const c=car(jam,AMB,22,40);JC.push(c);}
const xr=xMark(bayCam);
const pushA=S('g',{},bayCam);[[-1],[1]].forEach(([d])=>S('path',{d:`M${319+d*24} 1152 h${d*60} M${319+d*70} 1136 l${d*16} 16 l${-d*16} 16`,stroke:AMB,'stroke-width':9,fill:'none','stroke-linecap':'round'},pushA));
const tollG=S('g',{},bayCam);
const tollPaths=['M600 768 L650 900 L700 1060 L860 1300','M700 1060 L345 1150'].map(d=>{S('path',{d,stroke:MNT,'stroke-width':40,fill:'none',filter:'url(#gl)',opacity:.5,pathLength:1,class:'tglow'},tollG);return S('path',{d,stroke:ROAD,'stroke-width':26,fill:'none','stroke-linecap':'round',pathLength:1},tollG);});
const glows=[...tollG.querySelectorAll('.tglow')];
const tc=S('g',{},bayCam);const TC=[];for(let i=0;i<10;i++)TC.push({g:car(tc,[MNT,INK,AMB][i%3],20,12),o:i/10});
const kmTag=S('g',{},bayCam);S('rect',{x:-90,y:-36,width:180,height:72,rx:16,fill:'rgba(6,16,28,.85)',stroke:MNT,'stroke-width':4},kmTag);LBL(kmTag,'12,7 km',0,14,40,MNT);
function along(pts,u){let L=0;const seg2=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg2.push(l);L+=l;}let d=u*L;for(let i=0;i<seg2.length;i++){if(d<=seg2[i]){const k=d/seg2[i];return[lerp(pts[i][0],pts[i+1][0],k),lerp(pts[i][1],pts[i+1][1],k)];}d-=seg2[i];}return pts.at(-1);}
const MAIN=[[600,768],[650,900],[700,1060],[860,1300]],BR=[[700,1060],[345,1150]];
function renderBay(t){
  BW.forEach((w,i)=>{const x=mod(i*137+R*18,1300)-100,y=820+(i*97)%480;w.setAttribute('transform',`translate(${x} ${y})`);});
  const end=t>=B.req;
  const p=end?1:t<B.m1?eo(seg(t,.4,2.6)):eo(seg(t,B.pindah+.2,B.pindah+2.4));
  tollG.querySelectorAll('path').forEach(e=>{e.setAttribute('stroke-dasharray','1 1');e.setAttribute('stroke-dashoffset',1-p);});
  show(tollG,t<B.m1||t>=B.pindah?1:1-seg(t,B.m1,B.m1+.4));
  glows.forEach(g=>g.setAttribute('opacity',.35+.25*Math.sin(R*4)));
  TC.forEach((c,i)=>{const u=mod(R*.07+c.o,1);const [x,y]=i%3==2?along(BR,u):along(MAIN,u);c.g.setAttribute('transform',`translate(${x} ${y})`);show(c.g,p>.98&&(t<B.m1||t>B.pindah+2.4||end)?1:0);});
  const kb=bk(seg(t,B.nama+.6,B.nama+1.1))*(1-seg(t,B.kenapa,B.kenapa+.3));show(kmTag,kb>0?1:0);kmTag.setAttribute('transform',`translate(860 1060) scale(${kb})`);
  /* macet di jalan lama */
  const jm=!end&&t>=B.macet&&t<B.pindah+2.4;show(jam,jm?seg(t,B.macet,B.macet+.5):0);
  JC.forEach((c,i)=>{const y=900+i*31+(t<B.lebar?Math.sin(R*.8+i)*4:0);c.setAttribute('transform',`translate(319 ${y})`);c.firstChild.setAttribute('fill',t>B.macet+1?(i%2?RED:AMB):INK);});
  const xb=end?0:bk(seg(t,B.lebar+1,B.lebar+1.5))*(1-seg(t,B.pindah,B.pindah+.3));show(xr,xb>0?1:0);xr.setAttribute('transform',`translate(250 1030) scale(${xb})`);
  show(pushA,!end&&t>B.lebar&&t<B.pindah?(.5+.5*Math.sin(R*6)):0);
  show(rw,1);show(dpLbl,!end&&t>=B.m1-.2&&t<B.pindah+1.4?0:1);oldRoad.setAttribute('stroke',t>B.macet&&t<B.pindah&&!end?'#a0523e':'#8a7a62');
  /* kamera */
  let cx=560,cy=1080,z=1;
  if(!end&&t>=B.m1&&t<B.pindah){const u=sm(seg(t,B.m1,B.macet+1));cx=lerp(560,330,u);cy=lerp(1080,1060,u);z=lerp(1,1.45,u);}
  else if(!end&&t>=B.pindah){const u=1-sm(seg(t,B.pindah,B.pindah+1.4));cx=lerp(600,330,u);cy=lerp(1080,1060,u);z=lerp(1.05,1.45,u);}
  cam(bayCam,cx,cy,z);}

/* ================= POTONGAN: lumpur & tiang pancang ================= */
const seCam=$('#seCam');
const WY=1100,MUD=1260,HARD=1540,PT=WY-120;
S('rect',{x:-400,y:WY,width:1900,height:MUD-WY,fill:SEA2},seCam);
const swv=S('path',{fill:'none',stroke:'#3d86ad','stroke-width':6},seCam);
S('rect',{x:-400,y:MUD,width:1900,height:HARD-MUD,fill:'#5a4632'},seCam);
const bub=S('g',{},seCam);const BU=[];for(let i=0;i<18;i++)BU.push(S('ellipse',{rx:16,ry:8,fill:'#6e583f'},bub));
S('rect',{x:-400,y:HARD,width:1900,height:900,fill:'#2b2721'},seCam);for(let i=0;i<30;i++)S('circle',{cx:rnd(i)*1100,cy:HARD+30+rnd(i+50)*300,r:10+rnd(i+9)*18,fill:'#3d372e'},seCam);
LBL(seCam,'lumpur',960,MUD+70,38,'#d6bf9c','end');LBL(seCam,'tanah keras',960,HARD+70,38,'#bfb5a6','end');
const sink=S('g',{},seCam);S('rect',{x:-240,y:-24,width:480,height:48,rx:6,fill:ROAD},sink);for(let i=0;i<4;i++)car(sink,[AMB,INK,MNT,AMB][i],60,26).setAttribute('transform',`translate(${-160+i*110} -40)`);
const sx=xMark(seCam);
const PX=[150,280,410,540,670,800,930];const piles=PX.map(x=>{const g=S('g',{},seCam);const body=S('rect',{x:x-14,y:PT,width:28,height:100,fill:'#c9d3dc'},g);const tip=S('path',{d:'M-14 0 L0 40 L14 0 Z',fill:'#c9d3dc'},g);const gl=S('circle',{r:30,fill:MNT,filter:'url(#gl)',opacity:0},g);return{g,body,tip,gl,x};});
const hammer=S('g',{},seCam);S('rect',{x:-40,y:-110,width:80,height:100,rx:10,fill:AMB},hammer);
const deck=S('g',{},seCam);S('rect',{x:110,y:-40,width:860,height:40,rx:6,fill:ROAD},deck);for(let i=0;i<6;i++)car(deck,[AMB,INK,MNT][i%3],60,26).setAttribute('transform',`translate(${200+i*140} -56)`);
const field=S('g',{},seCam);for(let i=0;i<40;i++){const x=40+i*26;S('rect',{x,y:HARD-330+((i*7)%5)*4,width:10,height:420,fill:'#8fa2b3',opacity:.45},field);}
function renderSect(t){
  let d='';for(let x=-400;x<=1500;x+=40)d+=(d?' L':'M')+`${x} ${WY+Math.sin(R*2+x*.03)*6}`;swv.setAttribute('d',d);
  BU.forEach((b,i)=>{const ph=mod(R*.3+rnd(i),1);b.setAttribute('cx',60+rnd(i+3)*960);b.setAttribute('cy',HARD-20-ph*(HARD-MUD-40));show(b,.5*(1-ph));});
  /* ditaruh langsung: ambles */
  const s1=seg(t,B.taruh+.3,B.tiang-.4);const sy=lerp(WY-140,MUD+80,eo(s1));show(sink,t>B.m2&&t<B.tiang?1:0);sink.setAttribute('transform',`translate(540 ${t<B.taruh?WY-140:sy}) rotate(${lerp(0,7,s1)})`);
  const xb=bk(seg(t,B.tiang-1.6,B.tiang-1.1))*(1-seg(t,B.tiang-.3,B.tiang));show(sx,xb>0?1:0);sx.setAttribute('transform',`translate(540 ${WY-80}) scale(${xb})`);
  /* tiang dipancang satu per satu */
  const span=Math.max(1,(B.rencana-B.tiang)-.8);
  const pd=span/PX.length*.9;
  piles.forEach((p,i)=>{const a=B.tiang+.3+i*pd;const u=seg(t,a,a+pd);const L=lerp(60,HARD+60-PT,eo(u));
    p.body.setAttribute('height',L);p.tip.setAttribute('transform',`translate(${p.x} ${PT+L})`);p.gl.setAttribute('cx',p.x);p.gl.setAttribute('cy',PT+L);
    show(p.g,t>=a?1:0);p.gl.setAttribute('opacity',u>=1?.5+.3*Math.sin(R*5+i):0);});
  const act=piles.findIndex((p,i)=>{const a=B.tiang+.3+i*pd;return t>=a&&t<a+pd;});
  show(hammer,act>=0&&t<B.rencana?1:0);if(act>=0){const u=seg(t,B.tiang+.3+act*pd,B.tiang+.3+(act+1)*pd);hammer.setAttribute('transform',`translate(${PX[act]} ${PT-Math.abs(Math.sin(u*6*Math.PI))*50})`);}
  const db=sm(seg(t,B.rencana-.6,B.rencana+.4));show(deck,db);deck.setAttribute('transform',`translate(0 ${lerp(PT-90,PT,db)})`);
  show(field,seg(t,B.rencana+.3,B.rencana+1));
  cam(seCam,540,t<B.tiang?1180:lerp(1180,1300,sm(seg(t,B.tiang,B.tiang+1))),t<B.tiang?1:lerp(1,.82,sm(seg(t,B.tiang,B.tiang+1))));}

/* ================= DEK: dikebut 14 bulan, jalur motor ================= */
const dkCam=$('#dkCam');
S('rect',{x:-400,y:-400,width:1900,height:2800,fill:SEA},dkCam);
const dw=S('g',{},dkCam);const DW=[];for(let i=0;i<16;i++)DW.push(S('path',{d:'M0 0 q20 -10 40 0 q20 10 40 0',fill:'none',stroke:SEA2,'stroke-width':5},dw));
const RY1=860,RY2=1300;
S('rect',{x:-400,y:RY1,width:1900,height:RY2-RY1,fill:'#4a5866'},dkCam);
S('rect',{x:-400,y:RY1-14,width:1900,height:14,fill:ROAD},dkCam);S('rect',{x:-400,y:RY2,width:1900,height:14,fill:ROAD},dkCam);
const mLane=S('rect',{x:-400,y:RY2-120,width:1900,height:120,fill:MNT,opacity:.18},dkCam);S('rect',{x:-400,y:RY2-128,width:1900,height:8,fill:INK},dkCam);
for(let x=-400;x<1500;x+=90)S('rect',{x,y:RY1+150,width:50,height:6,fill:INK,opacity:.7},dkCam);
const mLbl=S('g',{},dkCam);S('rect',{x:320,y:RY2+40,width:440,height:72,rx:16,fill:MNT},mLbl);LBL(mLbl,'jalur motor',540,RY2+89,42,'#0c192a');
const DC=[];for(let i=0;i<8;i++)DC.push({g:car(dkCam,[AMB,INK,'#8fb4ff'][i%3],90,44),lane:i%2,o:i/8});
const DM=[];for(let i=0;i<7;i++)DM.push({g:moto(dkCam),o:i/7});
const hud=S('g',{},$('#v_deck'));
const tlg=S('g',{transform:'translate(130 1690)'},hud);S('rect',{x:-40,y:-110,width:900,height:210,rx:22,fill:'rgba(6,16,28,.88)'},tlg);
S('rect',{x:0,y:-14,width:820,height:28,rx:14,fill:'#1d2e40'},tlg);const tFill=S('rect',{x:0,y:-14,height:28,rx:14,fill:AMB},tlg);
const tLbl=LBL(tlg,'',0,64,36,INK,'start');
const flag=S('g',{transform:'translate(820 0)'},tlg);S('rect',{x:-4,y:-80,width:8,height:94,fill:INK},flag);S('path',{d:'M4 -80 L120 -62 L4 -44 Z',fill:RED},flag);LBL(flag,'APEC',-10,64,36,RED,'end');
const stamp=S('g',{},tlg);S('rect',{x:-150,y:-44,width:300,height:88,rx:14,fill:'none',stroke:MNT,'stroke-width':6},stamp);LBL(stamp,'RESMI 23/9/2013',0,14,34,MNT);
function renderDeck(t){
  DW.forEach((w,i)=>{const x=mod(i*151-R*30,1300)-100,y=(i%2?RY1-160-(i*37)%300:RY2+150+(i*53)%260);w.setAttribute('transform',`translate(${x} ${y})`);});
  const fast=t>=B.kebut?2.2:1;
  DC.forEach((c,i)=>{const x=mod(c.o*1500+R*160*fast,1500)-200;c.g.setAttribute('transform',`translate(${x} ${RY1+75+c.lane*150})`);});
  const mo=t>=B.motor;DM.forEach((m,i)=>{const x=mod(m.o*1500+R*130,1500)-200;m.g.setAttribute('transform',`translate(${x} ${RY2-60+(i%2?18:-18)}) scale(1.6)`);show(m.g,mo?seg(t,B.motor,B.motor+.5):0);});
  mLane.setAttribute('opacity',mo?.18+.14*Math.sin(R*4):.06);
  const lb=bk(seg(t,B.motor+.6,B.motor+1.1));show(mLbl,lb>0?1:0);mLbl.setAttribute('transform',`translate(${540*(1-lb)} ${(RY2+75)*(1-lb)}) scale(${lb})`);
  show(tlg,seg(t,B.apec,B.apec+.4)*(1-seg(t,B.motor-.3,B.motor)));
  const f=seg(t,B.kebut+.2,B.resmi-.2);tFill.setAttribute('width',820*.9*eo(f));tFill.setAttribute('fill',f>=1?MNT:AMB);
  tLbl.textContent=t<B.kebut?'mulai bangun':(Math.round(14*eo(f))+' bulan');
  const sb=bk(seg(t,B.resmi+.4,B.resmi+.9));show(stamp,sb>0?1:0);stamp.setAttribute('transform',`translate(${820*.9-150} -90) rotate(-6) scale(${sb})`);
  const z=t<B.motor?1:lerp(1,1.25,sm(seg(t,B.motor,B.motor+1.2)));
  cam(dkCam,540,t<B.motor?1080:lerp(1080,1180,sm(seg(t,B.motor,B.motor+1.2))),z);}

Object.assign(RENDER,{bay:renderBay,sect:renderSect,deck:renderDeck});

/* ================= teks ================= */
say('#tOpen',.1,B.nama-.25,.1);say('#tNama',B.nama,B.kenapa-.25);count('#n127',B.nama+.3,1.4,12.7,v=>v.toFixed(1).replace('.',','));
slam('#tKenapa',B.kenapa,B.tiga-.25);slam('#tTiga',B.tiga,B.m1-.3);
tag(1,B.m1,B.pindah,B.m2-.3);tag(2,B.m2,B.tiang,B.m3-.3);tag(3,B.m3,B.kebut,B.req-.3);
say('#tMacet',B.macet,B.lebar-.25);say('#tLebar',B.lebar,B.pindah-.25);say('#tPindah',B.pindah,B.m2-.3);
say('#tLumpur',B.m2+1.2,B.taruh-.25);say('#tTaruh',B.taruh,B.tiang-.25);say('#tTiang',B.tiang,B.rencana-.25);
say('#tRencana',B.rencana,B.m3-.3);count('#n30k',B.rencana+.1,1.4,30000,v=>Math.round(v).toLocaleString('id-ID'));
say('#tApec',B.apec,B.kebut-.25);say('#tKebut',B.kebut,B.resmi-.25);say('#tResmi',B.resmi,B.motor-.25);say('#tMotor',B.motor,B.req-.3);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('rect',{x:-150,y:-8,width:300,height:16,rx:4,fill:ROAD},g);[-110,0,110].forEach(x=>S('rect',{x:x-6,y:8,width:12,height:60,fill:GREY},g));const c=car(g,MNT,60,24);c.setAttribute('transform','translate(0 -20)');
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1380)`);}};}});
