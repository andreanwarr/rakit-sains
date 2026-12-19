/* ===== 38 Mobil listrik (mint, bawah) vs bensin (amber, atas) ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function car(p,col){const g=S('g',{},p);S('path',{d:'M-150 0 V-44 Q-140 -70 -90 -74 L-50 -120 H70 L120 -74 Q160 -70 165 -36 V0 Z',fill:col},g);S('path',{d:'M-38 -110 H62 L100 -78 H-74 Z',fill:'#bfe3ff',opacity:.7},g);
  const w=[];[-90,100].forEach(x=>{const wg=S('g',{transform:`translate(${x} 0)`},g);const sp=S('g',{},wg);S('circle',{r:34,fill:'#111'},sp);S('circle',{r:15,fill:'#888'},sp);S('rect',{x:-3,y:-15,width:6,height:30,fill:'#555'},sp);
    const disc=S('circle',{r:20,fill:'none',stroke:RED,'stroke-width':6,opacity:0},wg);w.push({sp,disc});});return{g,w};}
const rd=$('#rdCam');const LANES=[{y:960,col:AMB,nm:'BENSIN'},{y:1300,col:MNT,nm:'LISTRIK'}];
LANES.forEach(L=>{S('rect',{x:0,y:L.y+34,width:1080,height:14,fill:'#2b3036'},rd);L.dash=S('g',{},rd);for(let i=0;i<8;i++)S('rect',{x:i*160,y:L.y+38,width:80,height:6,fill:'#e7eef3',opacity:.5},L.dash);
  L.c=car(rd,L.col);L.lab=LBL(rd,L.nm,200,L.y-110,34,L.col,'start');});
/* tangki & baterai di kiri atas tiap mobil */
const tank=S('g',{},rd);S('rect',{x:-40,y:-60,width:80,height:110,rx:12,fill:'#1b2a3a',stroke:AMB,'stroke-width':5},tank);const tankF=S('rect',{x:-32,y:-52,width:64,height:94,rx:6,fill:AMB},tank);S('rect',{x:-10,y:-74,width:20,height:16,fill:AMB},tank);
const bat=S('g',{},rd);S('rect',{x:-40,y:-60,width:80,height:110,rx:12,fill:'#1b2a3a',stroke:MNT,'stroke-width':5},bat);const batF=S('rect',{x:-32,y:-52,width:64,height:94,rx:6,fill:MNT},bat);S('rect',{x:-16,y:-72,width:32,height:12,fill:MNT},bat);
/* bar energi */
const EB=LANES.map((L,i)=>{const g=S('g',{transform:`translate(140 ${L.y-215})`},rd);S('rect',{x:0,y:0,width:800,height:40,rx:20,fill:'rgba(255,255,255,.08)'},g);
  const go=S('rect',{x:0,y:0,width:0,height:40,rx:20,fill:L.col},g),heat=S('rect',{x:0,y:0,width:0,height:40,fill:'rgba(255,107,90,.55)'},g);const t=LBL(g,'',800,-12,30,INK,'end');return{g,go,heat,t};});
const puffs=[];for(let i=0;i<10;i++)puffs.push(S('path',{d:'M0 0 q12 -16 0 -32 q-12 -16 0 -32',stroke:RED,'stroke-width':7,fill:'none'},rd));
const smoke=[];for(let i=0;i<6;i++)smoke.push(S('circle',{r:16,fill:'#8b98a5'},rd));
const sparks=[];for(let i=0;i<8;i++)sparks.push(S('path',{d:'M6 -12 L-8 2 H2 L-4 14 L10 -2 H0 Z',fill:MNT},rd));
const tl3=S('g',{transform:'translate(960 720)'},rd);S('rect',{x:-36,y:-90,width:72,height:180,rx:16,fill:'#1b2a3a'},tl3);const lr=S('circle',{cy:-50,r:24,fill:RED},tl3);S('circle',{cy:0,r:24,fill:'#3a2a10'},tl3);S('circle',{cy:50,r:24,fill:'#14301e'},tl3);
const plant=S('g',{transform:'translate(900 1560)'},rd);S('rect',{x:-90,y:-80,width:180,height:100,fill:'#5d7286'},plant);S('rect',{x:40,y:-170,width:40,height:100,fill:'#7d8a96'},plant);const plS=[];for(let i=0;i<4;i++)plS.push(S('circle',{r:16,fill:'#b9c3cc'},plant));
const wire=S('path',{d:'M810 1540 Q600 1600 330 1340',stroke:MNT,'stroke-width':6,fill:'none','stroke-dasharray':'14 10'},rd);
function renderRoad(t){const r1=t>=B.r1&&t<B.r2,r2=t>=B.r2&&t<B.r3,r3=t>=B.r3&&t<B.q;
  /* posisi mobil */
  let spd=[1,1];if(r2){const b=seg(t,B.rem,B.rem+1.5);spd=[1-b,1-seg(t,B.regen,B.regen+1.5)];}if(r3)spd=[0,0];
  LANES.forEach((L,i)=>{const x=r3?520:540;L.c.g.setAttribute('transform',`translate(${x} ${L.y})`);L.c.w.forEach(w=>{w.sp.setAttribute('transform',`rotate(${R*400*spd[i]})`);});
    L.dash.setAttribute('transform',`translate(${-mod(R*600*Math.max(spd[i],.0001),160)} 0)`);});
  tank.setAttribute('transform',`translate(140 ${960-170})`);bat.setAttribute('transform',`translate(140 ${1300-170})`);show(tank,t<B.r1||r3?1:0);show(bat,t<B.r1||r2||r3?1:0);
  /* intro: tangki bocor energi */
  const op=t<B.adu?1:0;tankF.setAttribute('height',94);
  /* ronde 1 bar energi */
  const u1=seg(t,B.bensin+.3,B.bensin+1.8),u2=seg(t,B.ev77+.2,B.ev77+1.6);EB.forEach((e,i)=>show(e.g,r1?1:0));
  EB[0].go.setAttribute('width',800*.25*eo(u1));EB[0].heat.setAttribute('x',800*.25*eo(u1));EB[0].heat.setAttribute('width',t>=B.panas?800*.75*eo(seg(t,B.panas,B.panas+1)):0);EB[0].t.textContent=u1>0?'±12–30% ke roda':'';
  EB[1].go.setAttribute('width',800*.8*eo(u2));EB[1].t.textContent=u2>0?'>77% ke roda':'';
  puffs.forEach((p,i)=>{const ph=mod(R*.9+i/10,1);p.setAttribute('transform',`translate(${400+(i%5)*40} ${900-ph*110})`);show(p,((t<B.adu&&t>=B.buang)||(r1&&t>=B.panas))?(1-ph)*.8:0);});
  /* ronde 2 rem vs regen */
  const hot=r2?seg(t,B.rem+.3,B.rem+1.2):0;LANES[0].c.w.forEach(w=>{show(w.disc,hot*(.6+.4*Math.sin(R*10)));w.disc.setAttribute('fill',hot>.3?RED:'none');});
  const rg=r2&&t>=B.regen?1:0;sparks.forEach((s,i)=>{const ph=mod(R*1.4+i/8,1);const a=[450,1300],b=[140,1170];s.setAttribute('transform',`translate(${lerp(a[0],b[0],ph)} ${lerp(a[1],b[1],ph)-Math.sin(ph*Math.PI)*80}) scale(2)`);show(s,rg*(1-Math.abs(ph-.5)));});
  batF.setAttribute('height',94*(r2?lerp(.6,.75,seg(t,B.regen+.5,B.p2)):.6));batF.setAttribute('y',-52+94*(1-(r2?lerp(.6,.75,seg(t,B.regen+.5,B.p2)):.6)));
  /* ronde 3 macet */
  show(tl3,r3?1:0);lr.setAttribute('opacity',.6+.4*Math.sin(R*4));
  smoke.forEach((s,i)=>{const ph=mod(R*.8+i/6,1);s.setAttribute('cx',340-ph*120);s.setAttribute('cy',950-ph*50);s.setAttribute('r',10+ph*26);show(s,r3&&t>=B.idle?(1-ph)*.7:0);});
  const fuel=r3?lerp(1,.55,seg(t,B.idle+.4,B.q)):1;tankF.setAttribute('height',94*fuel);tankF.setAttribute('y',-52+94*(1-fuel));
  const pl=r3&&t>=B.ingat?seg(t,B.ingat,B.ingat+.5):0;show(plant,pl);show(wire,pl);wire.setAttribute('stroke-dashoffset',R*60);plS.forEach((s,i)=>{const ph=mod(R*.6+i/4,1);s.setAttribute('cx',60-ph*20);s.setAttribute('cy',-180-ph*120);s.setAttribute('r',12+ph*20);show(s,(1-ph)*.7);});
  rd.setAttribute('transform',`translate(540 1120) scale(${t<B.adu?lerp(1.08,1,seg(t,0,B.adu)):1}) translate(-540 -1120)`);}
Object.assign(RENDER,{road:renderRoad});
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tOpen',.1,B.ev-.25,.1);say('#tEv',B.ev,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.bensin,B.r2-.3);ronde(2,B.r2,B.rem,B.r3-.3);ronde(3,B.r3,B.idle,B.q-.3);
say('#tBen',B.bensin,B.ev77-.25);say('#tEv77',B.ev77,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tRem',B.rem,B.regen-.25);say('#tRegen',B.regen,B.p2-.25);slam('#tP2',B.p2,B.r3-.3);
say('#tIdle',B.idle,B.diam-.25);say('#tDiam',B.diam,B.ingat-.25);say('#tIngat',B.ingat,B.q-.3);
say('#tTim',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const c=car(layer,MNT);return{update(p){c.g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1370) scale(.6)`);c.w.forEach(w=>w.sp.setAttribute('transform',`rotate(${p*2000})`));}};}});
