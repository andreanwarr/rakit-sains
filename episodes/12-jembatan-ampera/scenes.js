/* ===== 12 Jembatan Ampera — adegan (satu panggung, kamera & keadaan berubah). Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d',RD='#c8282e',RDd='#9a1f24';
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);

const PXM=7;                          // px per meter
const WY=1460;                      // muka air
const DECK=WY-9*PXM;                  // dasar dek saat tertutup (ruang bebas 9 m)
const LIFT=(44.5-9)*PXM;              // kenaikan maksimum
const TX1=278,TX2=802;              // dua menara (bentang 75 m)
const TTOP=WY-63*PXM;                 // puncak menara

const brCam=$('#brCam');
/* sungai & tepian */
S('rect',{x:-600,y:WY,width:2300,height:800,fill:'#14425f'},brCam);
const waves=S('path',{fill:'none',stroke:'#2b6a85','stroke-width':5,opacity:.7},brCam);
S('rect',{x:-600,y:DECK+24,width:420,height:WY-DECK,fill:'#3a3226'},brCam);S('rect',{x:1260,y:DECK+24,width:420,height:WY-DECK,fill:'#3a3226'},brCam);
/* kapal (dibuat dulu biar di belakang dek) */
function ship(mastM){const g=S('g',{},brCam);S('path',{d:'M-150 0 L150 0 L120 40 L-120 40 Z',fill:INK},g);S('rect',{x:-90,y:-40,width:120,height:40,fill:'#cfdbe6'},g);
  const mh=mastM*PXM;S('rect',{x:-6,y:-mh+18,width:12,height:mh-18,fill:'#cfdbe6'},g);S('path',{d:`M6 ${-mh+26} L110 -30 L6 -30 Z`,fill:'#e9eef2',opacity:.9},g);return g;}
const shipLow=ship(24),shipTall=ship(40);
/* jalan pendekat */
const approach=S('g',{},brCam);[[-600,TX1+30],[TX2-30,1700]].forEach(([a,b])=>{S('rect',{x:a,y:DECK,width:b-a,height:24,fill:RD},approach);for(let x=a+40;x<b;x+=120)S('rect',{x:x-12,y:DECK+24,width:24,height:WY-DECK-24,fill:RDd},approach);});
/* menara */
const towers=[TX1,TX2].map(x=>{const g=S('g',{},brCam);S('rect',{x:x-34,y:TTOP,width:68,height:WY-TTOP,fill:RD},g);
  for(let y=TTOP+30;y<WY-20;y+=60)S('path',{d:`M${x-34} ${y} L${x+34} ${y+60} M${x+34} ${y} L${x-34} ${y+60}`,stroke:RDd,'stroke-width':6},g);
  S('rect',{x:x-50,y:TTOP-24,width:100,height:30,fill:RD},g);return g;});
S('rect',{x:TX1-50,y:TTOP-24,width:TX2-TX1+100,height:26,fill:RD},brCam);
/* katrol, kabel, bandul */
const rig=S('g',{},brCam);
const pul=[TX1,TX2].map(x=>{const c=S('circle',{cx:x,cy:TTOP+10,r:18,fill:'#5d6b78',stroke:INK,'stroke-width':4},rig);return c;});
const cabS=[0,1].map(()=>S('line',{stroke:INK,'stroke-width':4},rig)),cabW=[0,1].map(()=>S('line',{stroke:INK,'stroke-width':4},rig));
const cw=[0,1].map(()=>{const g=S('g',{},rig);S('rect',{x:-26,y:0,width:52,height:90,rx:6,fill:AMB,stroke:'#9a6a1c','stroke-width':4},g);TXT(g,'500 t',0,56,24,'#3a2a0c');return g;});
/* bentang tengah */
const span=S('g',{},brCam);const spanR=S('rect',{x:TX1+34,y:0,width:TX2-TX1-68,height:24,fill:RD},span);
for(let x=TX1+60;x<TX2-40;x+=60)S('path',{d:`M${x} 0 l30 24 l30 -24`,stroke:RDd,'stroke-width':4,fill:'none'},span);
const spanGlow=S('rect',{x:TX1+34,y:0,width:TX2-TX1-68,height:24,fill:'none',stroke:MNT,'stroke-width':8,filter:'url(#gl)',opacity:0},span);
/* mobil */
const cars=[];for(let i=0;i<12;i++){const g=S('g',{},brCam);S('rect',{x:-26,y:-26,width:52,height:22,rx:6,fill:['#ffb547','#78d3c4','#e9eef2','#8fb4ff'][i%4]},g);S('circle',{cx:-14,cy:-3,r:6,fill:'#111'},g);S('circle',{cx:14,cy:-3,r:6,fill:'#111'},g);cars.push({g,o:i/12});}
/* anotasi */
function dimV(p,x,col){const g=S('g',{},p);const l=S('line',{x1:x,x2:x,stroke:col,'stroke-width':5},g);const a=S('line',{x1:x-18,x2:x+18,stroke:col,'stroke-width':5},g),b=S('line',{x1:x-18,x2:x+18,stroke:col,'stroke-width':5},g);const t=TXT(g,'',x+26,0,48,col,'start');
  return{g,set(y1,y2,s){l.setAttribute('y1',y1);l.setAttribute('y2',y2);a.setAttribute('y1',y1);a.setAttribute('y2',y1);b.setAttribute('y1',y2);b.setAttribute('y2',y2);t.setAttribute('y',(y1+y2)/2+16);t.textContent=s;}};}
const dLow=dimV(brCam,540,RED),dHigh=dimV(brCam,540,MNT);
const dW=S('g',{},brCam);S('path',{d:`M${540-210} ${WY+40} h420 M${540-210} ${WY+22} v36 M${540+210} ${WY+22} v36`,stroke:MNT,'stroke-width':5,fill:'none'},dW);TXT(dW,'60 m',540,WY+100,48,MNT);
const xMark=S('g',{},brCam);S('circle',{r:44,fill:RED},xMark);S('path',{d:'M-18 -18 L18 18 M18 -18 L-18 18',stroke:INK,'stroke-width':10,'stroke-linecap':'round'},xMark);
const heavy=S('g',{},brCam);[-150,0,150].forEach(x=>S('path',{d:`M${x} -110 v80 M${x-24} -54 L${x} -30 L${x+24} -54`,stroke:AMB,'stroke-width':12,fill:'none','stroke-linecap':'round'},heavy));
const motor=S('g',{},brCam);S('rect',{x:-50,y:-36,width:100,height:72,rx:10,fill:'#5d6b78',stroke:INK,'stroke-width':4},motor);const gear=S('g',{},motor);for(let a=0;a<8;a++)S('rect',{x:-6,y:-30,width:12,height:14,fill:INK,transform:`rotate(${a*45})`},gear);S('circle',{r:16,fill:INK},gear);
const sweat=S('g',{},motor);[[-60,-40],[62,-30]].forEach(([x,y])=>S('path',{d:`M${x} ${y} q-8 14 0 20 q8 -6 0 -20`,fill:'#8fd0ff'},sweat));
const eq=S('g',{},brCam);S('rect',{x:-110,y:-44,width:220,height:88,rx:18,fill:'#0b1622',stroke:MNT,'stroke-width':5},eq);TXT(eq,'≈ seimbang',0,16,44,MNT);
const clock=S('g',{},brCam);S('circle',{r:58,fill:'#0b1622',stroke:AMB,'stroke-width':8},clock);const hand=S('line',{x1:0,y1:0,x2:0,y2:-40,stroke:AMB,'stroke-width':8,'stroke-linecap':'round'},clock);const hand2=S('line',{x1:0,y1:0,x2:24,y2:0,stroke:AMB,'stroke-width':8,'stroke-linecap':'round'},clock);
const lock=S('g',{},brCam);S('rect',{x:-40,y:-10,width:80,height:64,rx:10,fill:MNT},lock);S('path',{d:'M-24 -10 v-22 a24 24 0 0 1 48 0 v22',fill:'none',stroke:MNT,'stroke-width':10},lock);
const yearTag=S('g',{},brCam);S('rect',{x:-90,y:-40,width:180,height:80,rx:16,fill:'#0b1622',stroke:AMB,'stroke-width':5},yearTag);const yearTx=TXT(yearTag,'',0,18,54,AMB);

function liftAt(t){
  if(t>=B.lift&&t<B.m3)return .5-.5*Math.cos((t-B.lift)*1.6);
  if(t>=B.lambat&&t<B.macet)return clamp((t-B.lambat)/(B.macet-B.lambat))*.75;
  return kf([[0,0],[B.naik,0],[B.naik+2,1],[B.m1,1],[B.m1+1.2,0],[B.bentang+.6,0],[B.bentang+2.6,1],[B.m2,1],[B.m2+1.2,0],[B.lift,0],
             [B.m3,0],[B.lambat,0],[B.macet,.75],[B.macet+1.5,1],[B.stop,1],[B.stop+1.6,0],[DUR,0]],t)[0];}

function renderBridge(t){
  let d='';for(let x=-600;x<=1700;x+=40)d+=(d?' L':'M')+`${x} ${WY+18+Math.sin(R*2+x*.03)*5}`;waves.setAttribute('d',d);
  const u=liftAt(t),dy=-u*LIFT,sy=DECK+dy;
  span.setAttribute('transform',`translate(0 ${sy})`);
  spanGlow.setAttribute('opacity',t>B.bentang&&t<B.m2?.5+.4*Math.sin(R*5):0);
  /* rig (bandul) tampil sejak solusi 2 sampai dibongkar */
  const rigO=t<B.bandul?0:t<B.dibongkar+.8?seg(t,B.bandul,B.bandul+.6):1-seg(t,B.dibongkar+.8,B.dibongkar+2);
  show(rig,rigO);
  [TX1,TX2].forEach((x,i)=>{const ex=i?TX2-40:TX1+40,cwx=i?x+0:x;const cwy=TTOP+60+u*LIFT;
    cabS[i].setAttribute('x1',x+(i?-14:14));cabS[i].setAttribute('y1',TTOP+10);cabS[i].setAttribute('x2',ex);cabS[i].setAttribute('y2',sy);
    cabW[i].setAttribute('x1',x);cabW[i].setAttribute('y1',TTOP+28);cabW[i].setAttribute('x2',x);cabW[i].setAttribute('y2',cwy);
    cw[i].setAttribute('transform',`translate(${cwx} ${cwy})`);pul[i].setAttribute('transform',`rotate(${u*360} ${x} ${TTOP+10})`);});
  /* kapal rendah: tertahan di masalah 1 */
  const sl=seg(t,B.musi,B.rendah+1);show(shipLow,t>B.musi-.2&&t<B.s1?1:0);shipLow.setAttribute('transform',`translate(${lerp(1400,930,eo(sl))} ${WY-14})`);
  const xb=bk(seg(t,B.rendah+1.4,B.rendah+1.9))*(1-seg(t,B.s1-.3,B.s1));show(xMark,xb>0?1:0);xMark.setAttribute('transform',`translate(930 ${DECK-70}) scale(${xb})`);
  dLow.set(DECK+24,WY,'9 m');show(dLow.g,t>B.rendah&&t<B.s1?1:0);
  /* kapal tinggi lewat saat terangkat */
  const pass=seg(t,B.lewat,B.m2-.2);show(shipTall,t>B.lewat-.2&&t<B.m2?1:0);shipTall.setAttribute('transform',`translate(${lerp(1400,-320,pass)} ${WY-14})`);
  dHigh.set(sy+24,WY,'44 m');show(dHigh.g,t>B.bentang+2.6&&t<B.m2?1:0);dHigh.g.setAttribute('transform','translate(-190 0)');
  show(dW,t>B.lewat+1.4&&t<B.m2?1:0);
  /* masalah 2: berat, mesin kewalahan */
  const hv=t>B.berat&&t<B.s2;show(heavy,hv?.6+.4*Math.sin(R*6):0);heavy.setAttribute('transform',`translate(540 ${sy-10+Math.sin(R*6)*6})`);
  const mo=seg(t,B.mesin,B.mesin+.4)*(1-seg(t,B.s2-.3,B.s2));show(motor,mo);motor.setAttribute("transform",`translate(400 ${DECK-150})`);
  gear.setAttribute('transform',`rotate(${t>B.mesin?Math.sin(R*3)*20:0})`);show(sweat,mo*(Math.sin(R*8)>0?1:.3));
  const eb=bk(seg(t,B.imbang,B.imbang+.5))*(1-seg(t,B.m3-.3,B.m3));show(eq,eb>0?1:0);eq.setAttribute('transform',`translate(540 ${TTOP+110}) scale(${eb})`);
  /* masalah 3: lambat & macet */
  const cl=t>B.lambat&&t<B.s3;show(clock,cl?1:0);clock.setAttribute('transform',`translate(540 ${WY+130})`);hand.setAttribute('transform',`rotate(${(t-B.lambat)*120})`);hand2.setAttribute('transform',`rotate(${(t-B.lambat)*10})`);
  /* mobil: jalan terus kalau dek tertutup; antre kalau terangkat */
  const blocked=u>.02;
  cars.forEach((c,i)=>{const dir=i%2?-1:1;let x;const lane=DECK;
    if(!blocked){x=mod(R*.08+c.o,1)*1900-400;if(dir<0)x=1500-x+0;}
    else{const k=Math.floor(i/2);x=dir>0?TX1-60-k*64:TX2+60+k*64;}
    c.g.setAttribute('transform',`translate(${x} ${lane}) scale(${dir} 1)`);
    const onSpan=x>TX1+30&&x<TX2-30;show(c.g,(t>B.m3-0.0&&t<B.m3+0)?1:(onSpan&&blocked?0:1));});
  /* solusi 3: dikunci */
  const lb=bk(seg(t,B.stop+1.6,B.stop+2.1))*(1-seg(t,B.recap-.3,B.recap));show(lock,lb>0?1:0);lock.setAttribute('transform',`translate(540 ${DECK-100}) scale(${lb})`);
  const yr=t>=B.sejak&&t<B.recap;yearTx.textContent=t<B.dibongkar?'1970':'1990';const yb=yr?bk(seg(t,t<B.dibongkar?B.sejak:B.dibongkar,(t<B.dibongkar?B.sejak:B.dibongkar)+.5)):0;
  show(yearTag,yb>0?1:0);yearTag.setAttribute('transform',`translate(540 ${WY+130}) scale(${yb})`);
  /* kamera */
  const z=1.15+.02*Math.sin(R*.4),cy=1230;
  cam(brCam,540,cy,z);}

Object.assign(RENDER,{bridge:renderBridge});

/* ================= teks ================= */
say('#tDulu',.1,B.naik-.2,.1);
say('#t44',B.naik,B.kenapa-.25);count('#n44',B.naik+.1,1.6,44);say('#tMusi',B.naik+.6,B.kenapa-.25);
slam('#tKenapa',B.kenapa,B.m1-.3);
tag(1,B.m1,B.s1,B.m2-.3);tag(2,B.m2,B.s2,B.m3-.3);tag(3,B.m3,B.s3,B.recap-.3);
say('#tJalur',B.musi,B.s1-.25);say('#t9',B.rendah,B.s1-.25);
say('#tBentang',B.bentang,B.lewat-.25);say('#tLewat',B.lewat,B.m2-.3);
say('#tBerat',B.berat,B.s2-.25);
say('#tBandul',B.bandul,B.lift-.25);say('#tLift',B.lift,B.imbang-.25);say('#tImbang',B.imbang,B.m3-.3);
say('#tLambat',B.lambat,B.macet-.25);say('#tMacet',B.macet,B.s3-.25);
pop('#tStop',B.stop,B.sejak-.25);say('#t1970',B.sejak,B.dibongkar-.25);say('#t1990',B.dibongkar,B.recap-.3);
tl.set('#tRecap',{opacity:1},B.recap);['#r1','#r2','#r3'].forEach((r,i)=>tl.fromTo(r,{opacity:0,x:-60},{opacity:1,x:0,duration:.45,ease:'power3.out'},B.recap+[0,1.35,2.6][i]));tl.to('#tRecap',{opacity:0,duration:.3},B.req-.25);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);
  S('rect',{x:-110,y:-90,width:16,height:90,fill:RD},g);S('rect',{x:94,y:-90,width:16,height:90,fill:RD},g);S('rect',{x:-120,y:-96,width:240,height:10,fill:RD},g);
  const sp=S('rect',{x:-94,y:-26,width:188,height:10,fill:RD},g);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-150,1250,p)} 1396)`);sp.setAttribute('y',-26-Math.max(0,Math.sin(p*Math.PI*3))*50);}};}});
