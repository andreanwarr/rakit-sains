/* ===== 17 Orca vs Hiu Putih — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d';
const ORC='#0e141b',SHK='#7f93a3',BELLY='#e8eef2';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);

/* laut: gradasi + sinar */
const seaG=lg('seaG',[[0,'#1c5a7a'],[.5,'#0f3550'],[1,'#071a2a']],0,1);
function sea(p){S('rect',{x:-300,y:-200,width:1680,height:2400,fill:'url(#seaG)'},p);
  const rays=S('g',{opacity:.12},p);for(let i=0;i<6;i++)S('path',{d:`M${i*200-60} -200 L${i*200+80} -200 L${i*200+260} 1900 L${i*200+120} 1900 Z`,fill:'#bfe8f2'},rays);
  const bub=[];for(let i=0;i<18;i++)bub.push(S('circle',{r:4+(i%4)*3,fill:'none',stroke:'#bfe8f2','stroke-width':2,opacity:.5},p));
  return t=>bub.forEach((b,i)=>{const y=1900-((t*60+i*137)%2000);b.setAttribute('cx',(i*173)%1080+Math.sin(t+i)*10);b.setAttribute('cy',y);});}

/* orca tampak samping hadap kanan, panjang ±600, pusat badan y=0 */
function orca(p){const g=S('g',{},p);const tail=S('g',{},g);
  S('path',{d:'M40 -10 L-70 -70 Q-40 -10 -70 50 Z',fill:ORC},tail);
  S('path',{d:'M30 -20 Q120 -95 330 -95 Q520 -95 600 -10 Q560 50 330 70 Q130 70 30 20 Z',fill:ORC},g);
  S('path',{d:'M280 -90 L320 -250 L380 -92 Z',fill:ORC},g);
  S('path',{d:'M110 40 Q300 85 520 30 Q440 70 300 72 Q170 70 110 40 Z',fill:INK},g);
  S('ellipse',{cx:470,cy:-38,rx:34,ry:14,fill:INK,transform:'rotate(-8 470 -38)'},g);
  S('path',{d:'M330 40 L250 120 L380 60 Z',fill:ORC},g);
  return{g,step(ph){tail.setAttribute('transform',`rotate(${Math.sin(ph)*9} 40 0)`);}};}
/* hiu putih */
function shark(p){const g=S('g',{},p);const tail=S('g',{},g);
  S('path',{d:'M40 -5 L-60 -120 L-20 -5 L-50 90 Z',fill:SHK},tail);
  S('path',{d:'M30 -10 Q140 -80 330 -82 Q500 -80 600 0 Q520 50 330 62 Q140 60 30 15 Z',fill:SHK},g);
  S('path',{d:'M60 20 Q300 70 560 18 Q460 58 330 62 Q160 58 60 20 Z',fill:BELLY},g);
  S('path',{d:'M270 -78 L300 -200 L360 -78 Z',fill:SHK},g);S('path',{d:'M340 30 L280 120 L400 40 Z',fill:SHK},g);
  S('circle',{cx:520,cy:-22,r:9,fill:'#0b0f14'},g);
  for(let i=0;i<5;i++)S('path',{d:`M${430-i*16} -20 q-6 22 0 44`,stroke:'#5e7282','stroke-width':4,fill:'none'},g);
  S('path',{d:'M545 25 L585 15',stroke:'#4c5d6a','stroke-width':5},g);
  return{g,step(ph){tail.setAttribute('transform',`rotate(${Math.sin(ph)*12} 40 0)`);}};}
function place(a,x,y,s,flip=false,rot=0){a.g.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${flip?-s:s} ${s})`);}
function seal(p){const g=S('g',{},p);S('ellipse',{rx:70,ry:26,fill:'#5b4a3c'},g);S('circle',{cx:62,cy:-8,r:22,fill:'#5b4a3c'},g);S('path',{d:'M-70 0 l-30 -18 l0 36 z',fill:'#5b4a3c'},g);return g;}

/* ================= DUEL ================= */
const duelCam=$('#duelCam');const seaD=sea(duelCam);
const dO=orca(duelCam),dS=shark(duelCam);
const lO=TXT(duelCam,'ORCA',280,1480,80,MNT),lS=TXT(duelCam,'HIU PUTIH',800,1480,80,AMB);
const vs=TXT(duelCam,'VS',540,1180,100,MNT);
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){seaD(t);
  const end=t>=B.q,T0=end?B.q:0;
  const iS=eo(seg(t,T0,T0+.8)),iO=eo(seg(t,end?T0+.1:B.lawan,(end?T0+.1:B.lawan)+.8));
  dO.step(R*5);dS.step(R*6+1);
  place(dS,lerp(1800,1000,iS),1300+Math.sin(R*1.3)*14,.7,true);
  place(dO,lerp(-900,60,iO),1300+Math.sin(R*1.1+1)*14,.72);show(dO.g,end?1:seg(t,B.lawan-.1,B.lawan+.2));
  const sw=end?Math.sin((t-B.q)*4):0;
  dO.g.style.filter=end&&sw>.3?'drop-shadow(0 0 18px rgba(120,211,196,.9))':'';dS.g.style.filter=end&&sw<-.3?'drop-shadow(0 0 18px rgba(255,181,71,.9))':'';
  show(vs,seg(t,end?T0+.6:B.lawan+.5,(end?T0+.6:B.lawan+.5)+.4)*(end?1-seg(t,B.belain,B.belain+.3):1));
  show(lO,seg(t,end?T0+.7:B.lawan+.6,(end?T0+.7:B.lawan+.6)+.4));show(lS,seg(t,T0+.6,T0+1));
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 1060) scale(${b})`);
  cam(duelCam,540,1250,end?1:lerp(1.12,1,sm(seg(t,0,6))));}

/* ================= RONDE 1: penggaris 10 m ================= */
const szCam=$('#szCam');const seaS=sea(szCam);
const X0=190,PM=70;   // 1 m = 70 px
const ruler=S('g',{},szCam);S('rect',{x:X0,y:1500,width:PM*10,height:10,fill:INK,opacity:.8},ruler);
for(let m=0;m<=10;m++){S('rect',{x:X0+m*PM-2,y:m%5?1490:1475,width:4,height:m%5?30:45,fill:INK,opacity:.8},ruler);if(m%2===0)TXT(ruler,m+' m',X0+m*PM,1590,40,GREY);}
const sS=shark(szCam),sO=orca(szCam);
const barS=S('rect',{x:X0,y:1466,height:14,rx:7,fill:AMB},szCam),barO=S('rect',{x:X0,y:1522,height:14,rx:7,fill:MNT},szCam);
const vS=TXT(szCam,'6 m',0,1160,64,AMB),vO=TXT(szCam,'±9,8 m',0,1420,64,MNT);
const wt=S('g',{},szCam);S('path',{d:'M-110 60 L-80 -60 L80 -60 L110 60 Z',fill:'#3a4a58'},wt);S('rect',{x:-30,y:-95,width:60,height:40,rx:14,fill:'none',stroke:'#3a4a58','stroke-width':14},wt);TXT(wt,'TON',0,30,70,INK);
function renderSize(t){seaS(t);sS.step(R*6);sO.step(R*5);
  const a=eo(seg(t,B.hiu6,B.hiu6+1.2)),b=eo(seg(t,B.orca10,B.orca10+1.4));
  show(sS.g,seg(t,B.r1,B.r1+.5));place(sS,X0,1060,PM*6/640);   // panjang gambar ±640 unit
  show(sO.g,seg(t,B.orca10-.2,B.orca10+.3));place(sO,X0+20,1385,PM*9.8/640);
  barS.setAttribute('width',PM*6*a);barO.setAttribute('width',PM*9.8*b);show(barS,a>0?1:0);show(barO,b>0?1:0);
  vS.setAttribute('x',X0+PM*6+90);show(vS,seg(t,B.hiu6+1,B.hiu6+1.4));vS.setAttribute('y',1080);
  vO.setAttribute('x',960);vO.setAttribute('y',1300);show(vO,seg(t,B.orca10+1.2,B.orca10+1.6));
  const w=bk(seg(t,B.ton,B.ton+.5));wt.setAttribute('transform',`translate(860 ${900+ (1-w)*-200}) scale(${w})`);show(wt,w>0?1:0);
  cam(szCam,540,1250,1);}

/* ================= RONDE 2: cara berburu ================= */
const huCam=$('#huCam');const seaH=sea(huCam);
S('rect',{x:-200,y:1180,width:1480,height:8,fill:MNT,opacity:.35},huCam);
const sl=seal(huCam);S('rect',{x:-300,y:-200,width:1680,height:1180,fill:"#4f8fb0",opacity:.25},huCam);
const hS=shark(huCam);
const pod=[0,1,2,3,4].map(()=>orca(huCam));
const ring=S('circle',{cx:540,cy:1560,r:260,fill:'none',stroke:MNT,'stroke-width':6,'stroke-dasharray':'20 18'},huCam);
const fishBall=S('g',{},huCam);for(let i=0;i<40;i++)S('ellipse',{cx:Math.cos(i*2.4)*(20+i*2.6),cy:Math.sin(i*2.4)*(16+i*2),rx:12,ry:5,fill:'#c7d6df'},fishBall);
function renderHunt(t){seaH(t);
  const up=t<B.kelompok;
  const sx=600,sp=seg(t,B.nyergap+.4,B.nyergap+1.3);
  sl.setAttribute('transform',`translate(${sx+40} ${up?990+Math.sin(R*2)*6-(sp>=1?60:0):990}) rotate(${sp>=1?-30:0})`);show(sl,up?seg(t,B.sendiri,B.sendiri+.5):0);
  hS.step(R*(sp>0&&sp<1?14:5));
  const sy=lerp(1340,1090,eo(sp)),sxx=t<B.nyergap?lerp(-400,sx-400,eo(seg(t,B.sendiri,B.sendiri+2))):sx-400;
  place(hS,sp>0?sx-300:sxx,sp>0?sy:1300,.6,false,sp>0?-60*Math.sin(Math.PI*Math.min(sp,1)*.5):0);show(hS.g,up?seg(t,B.sendiri,B.sendiri+.4):0);
  const pk=seg(t,B.kelompok,B.kelompok+.8);
  pod.forEach((o,i)=>{o.step(R*5+i);const a=R*.6+i*Math.PI*2/5,rr=lerp(900,330,eo(pk));const x=540+Math.cos(a)*rr,y=1560+Math.sin(a)*rr*.55;
    place(o,x-90,y,.28,Math.sin(a)>0,0);show(o.g,pk);});
  show(ring,seg(t,B.tim,B.tim+.6)*(up?0:1));fishBall.setAttribute('transform',`translate(540 1560) scale(${lerp(1,.6,seg(t,B.tim,B.tim+3))})`);show(fishBall,pk);
  cam(huCam,540,up?1100:1420,1);}

/* ================= RONDE 3: catatan nyata ================= */
const reCam=$('#reCam');const seaR=sea(reCam);
const card=(y,yr,place)=>{const g=S('g',{},reCam);S('rect',{x:140,y,width:800,height:170,rx:26,fill:'rgba(6,16,28,.85)',stroke:AMB,'stroke-width':5},g);TXT(g,yr,260,y+112,96,AMB);TX(place,380,y+104,{'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':50,fill:INK},g);return g;};
const c97=card(1080,'1997','California, AS'),c17=card(1290,'2017','Afrika Selatan');
const liver=S('g',{},reCam);for(let i=0;i<8;i++){const g=S('g',{transform:`translate(${190+i*100} 1540)`},liver);const s=shark(g);place(s,-45,0,.15,false,0);S('path',{d:'M-10 -18 L10 18 M10 -18 L-10 18',stroke:RED,'stroke-width':6},g);}
const rS=[0,1,2].map(()=>shark(reCam)),rO=orca(reCam);
function renderRec(t){seaR(t);
  const fl=t<B.kabur;
  show(c97,fl?seg(t,B.th97,B.th97+.5):0);c97.setAttribute('transform',`translate(${(1-eo(seg(t,B.th97,B.th97+.6)))*-900} 0)`);
  show(c17,fl?seg(t,B.th17,B.th17+.5):0);c17.setAttribute('transform',`translate(${(1-eo(seg(t,B.th17,B.th17+.6)))*900} 0)`);
  [...liver.children].forEach((g,i)=>show(g,fl&&t>B.delapan+.15*i?1:0));
  const k=seg(t,B.kabur+1.6,B.kabur+4.2);
  rS.forEach((s,i)=>{s.step(R*(k>0?12:5)+i);place(s,lerp(480+i*90+Math.sin(R*.8+i)*30,-900,eo(k)),1020+i*190,.4,k>0);show(s.g,fl?0:1);});
  rO.step(R*5);place(rO,lerp(1500,620,eo(seg(t,B.kabur+.8,B.kabur+3.2))),1250,.6,true);show(rO.g,fl?0:1);
  cam(reCam,540,1250,1);}

Object.assign(RENDER,{duel:renderDuel,size:renderSize,hunt:renderHunt,rec:renderRec});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.ketemu-.25,.1);say('#tPaus',B.lawan+.4,B.ketemu-.25);
say('#tSiapa',B.ketemu,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);
slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.hiu6,B.r2-.3);ronde(2,B.r2,B.sendiri,B.r3-.3);ronde(3,B.r3,B.th97,B.q-.3);
say('#tHiu6',B.hiu6,B.orca10-.25);say('#tOrca10',B.orca10,B.ton-.2);slam('#tTon',B.ton,B.r2-.3);
say('#tSendiri',B.sendiri,B.kelompok-.25);say('#tBawah',B.nyergap,B.kelompok-.25);
say('#tKelompok',B.kelompok,B.r3-.3);say('#tTim',B.tim,B.r3-.3);
say('#t97',B.th97,B.th17-.25);say('#tHati',B.hati-.6,B.th17-.25);
say('#t17',B.th17,B.kabur-.25);say('#tBangkai',B.delapan,B.kabur-.25);count('#nBangkai',B.delapan,1.2,8);
say('#tKabur',B.kabur,B.q-.3);say('#tBalik',B.balik,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tBelain',B.belain,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=orca(layer),b=shark(layer);
  return{update(p){const x=lerp(-300,1350,p);a.step(p*60);b.step(p*60+1);place(a,x-260,1350,.32);place(b,x,1360,.3);}};}});
