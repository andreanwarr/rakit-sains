/* ===== 08 Komodo vs Buaya — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d',VEN='#b48cff',WAT='#1d5f8a';
const KOM='#8c8a5a',KOMd='#5f5d3a',CRC='#4f7a4a',CRCd='#33532f';
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);

/* hewan tampak samping, hadap kanan, panjang 600 (ekor x=0, moncong x=600), tanah y=0 */
function komodo(p){const g=S('g',{},p);
  const legs=[240,420].map(x=>{const l=S('g',{},g);S('path',{d:`M${x-22} -60 L${x-30} -8 L${x+18} -2 L${x+22} -58 Z`,fill:KOMd},l);S('path',{d:`M${x-34} 0 h56`,stroke:KOMd,'stroke-width':12,'stroke-linecap':'round'},l);return{l,x};});
  S('path',{d:'M0 -28 C80 -40 160 -95 250 -100 C330 -104 400 -102 450 -96 C490 -92 515 -104 548 -102 C580 -100 600 -86 604 -72 C596 -60 560 -58 530 -56 C500 -54 470 -52 440 -46 C380 -38 300 -38 240 -42 C160 -40 80 -26 0 -24 Z',fill:KOM},g);
  for(let x=60;x<520;x+=26)S('circle',{cx:x,cy:-60-Math.min(30,x/8)*(x<450?1:.4)+(x>430?20:0),r:3,fill:KOMd,opacity:.6},g);
  S('circle',{cx:560,cy:-88,r:6,fill:'#111'},g);
  const tongue=S('path',{fill:'none',stroke:'#e86a6a','stroke-width':5,'stroke-linecap':'round'},g);
  return{g,legs,tongue,step(ph){legs.forEach((L,i)=>L.l.setAttribute('transform',`rotate(${Math.sin(ph+i*Math.PI)*12} ${L.x} -58)`));
    const k=Math.max(0,Math.sin(ph*.7));tongue.setAttribute('d',`M602 -72 l${30*k} 0 l${12*k} -8 M${602+30*k} -72 l${12*k} 8`);show(tongue,k>.1?1:0);}};}
function croc(p){const g=S('g',{},p);
  const legs=[230,400].map(x=>{const l=S('g',{},g);S('path',{d:`M${x-16} -30 L${x-34} -4 L${x+8} 0 L${x+18} -28 Z`,fill:CRCd},l);return{l,x};});
  S('path',{d:'M0 -12 C90 -22 170 -58 250 -64 C330 -68 400 -66 440 -58 C470 -54 480 -60 500 -62 C540 -60 580 -44 610 -36 L612 -24 C570 -20 520 -18 470 -16 C420 -12 340 -10 240 -14 C160 -12 80 -8 0 -8 Z',fill:CRC},g);
  for(let x=40;x<440;x+=24){const y=x<250?-16-x*.19:-64+(x-250)*.03;S('path',{d:`M${x-9} ${y+2} L${x} ${y-14} L${x+9} ${y+2}Z`,fill:CRCd},g);}
  S('circle',{cx:500,cy:-64,r:9,fill:CRCd},g);S('circle',{cx:502,cy:-66,r:4,fill:'#e3d36a'},g);
  for(let x=520;x<605;x+=14)S('path',{d:`M${x} -26 l4 8 l4 -8`,fill:INK},g);
  return{g,legs,step(ph){legs.forEach((L,i)=>L.l.setAttribute('transform',`rotate(${Math.sin(ph+i*Math.PI)*9} ${L.x} -30)`));}};}
function place(a,x,y,s,flip=false,rot=0){a.g.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${flip?-s:s} ${s})`);}

/* ================= DUEL ================= */
const duelCam=$('#duelCam');
const DG=1330;
S('rect',{x:-300,y:DG,width:860,height:700,fill:'#4a3b28'},duelCam);
const dWat=S('rect',{x:560,y:DG-10,width:900,height:700,fill:WAT},duelCam);
const dWave=S('path',{fill:'none',stroke:'#8fd0ff','stroke-width':5,opacity:.6},duelCam);
const dK=komodo(duelCam),dC=croc(duelCam);
const lK=TXT(duelCam,'KOMODO',270,DG+110,72,'#d9d39a'),lC=TXT(duelCam,'BUAYA',810,DG+110,72,'#a7d79a');
const vs=TXT(duelCam,'VS',540,DG-230,140,MNT);
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){
  const end=t>=B.q,T0=end?B.q:0;
  const iK=eo(seg(t,T0,T0+.7)),iC=eo(seg(t,T0+.15,T0+.85));
  dK.step(R*3);dC.step(R*2);
  place(dK,lerp(-700,0,iK),DG,.85);place(dC,lerp(1800,1110,iC),DG+12,.85,true);
  let d='';for(let x=560;x<1300;x+=40)d+=(d?' ':'M')+`${x} ${DG-10+Math.sin(R*2+x*.03)*6}`;dWave.setAttribute('d',d.replace(/ /g,' L'));
  const sw=end?Math.sin((t-B.q)*4):0;
  dK.g.style.filter=end&&sw>.3?'drop-shadow(0 0 18px rgba(255,181,71,.8))':'';dC.g.style.filter=end&&sw<-.3?'drop-shadow(0 0 18px rgba(255,181,71,.8))':'';
  show(vs,seg(t,T0+.5,T0+.9)*(end?1-seg(t,B.kb+1.2,B.kb+1.5):1));
  show(lK,seg(t,T0+.6,T0+1));show(lC,seg(t,T0+.7,T0+1.1));
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 ${DG-260}) scale(${b})`);
  cam(duelCam,540,1180,end?1:lerp(1.12,1,sm(seg(t,0,5))));}

/* ================= RONDE 1: ukuran ================= */
const sizeCam=$('#sizeCam');
const PX_M=150,LK=900,LC=1370,SX=90;
[LK,LC].forEach(y=>S('rect',{x:-200,y,width:1500,height:8,fill:'#22384f'},sizeCam));
function ruler(p,y,m){const g=S('g',{},p);S('line',{x1:SX,x2:SX+m*PX_M,y1:y+40,y2:y+40,stroke:GREY,'stroke-width':4},g);
  for(let i=0;i<=m;i++){S('line',{x1:SX+i*PX_M,x2:SX+i*PX_M,y1:y+28,y2:y+52,stroke:GREY,'stroke-width':4},g);TXT(g,i+'',SX+i*PX_M,y+92,34,GREY);}
  return g;}
const rK=ruler(sizeCam,LK,3),rC=ruler(sizeCam,LC,6);
const sK=komodo(sizeCam),sC=croc(sizeCam);
const lenK=TXT(sizeCam,'3 m',SX+3*PX_M+30,LK-40,70,MNT,'start');
function weight(p,x,y,c){const g=S('g',{},p);S('path',{d:'M-40 0 L40 0 L30 -66 L-30 -66 Z',fill:c},g);S('rect',{x:-16,y:-84,width:32,height:22,rx:8,fill:'none',stroke:c,'stroke-width':8},g);g.setAttribute('transform',`translate(${x} ${y})`);return g;}
const wK=weight(sizeCam,820,LK-10,MNT);const wC=[0,1,2,3,4,5].map(i=>weight(sizeCam,270+i*108,LC-150,AMB));
const x6=TXT(sizeCam,'×6',920,LC-170,80,AMB,'start'),x1=TXT(sizeCam,'×1',880,LK-30,64,MNT,'start');
function renderSize(t){
  sK.step(t>B.kom1&&t<B.kom1+1.5?R*6:0);sC.step(t>B.buaya1&&t<B.buaya1+1.5?R*5:0);
  const ik=eo(seg(t,B.kom1,B.kom1+1.2)),ic=eo(seg(t,B.buaya1,B.buaya1+1.4));
  place(sK,lerp(-600,SX,ik),LK,3*PX_M/604);place(sC,lerp(-1100,SX,ic),LC,6*PX_M/612);
  show(rK,seg(t,B.panjang,B.panjang+.5));show(rC,seg(t,B.buaya1+.8,B.buaya1+1.3));show(lenK,seg(t,B.panjang+.2,B.panjang+.6));
  const w=t>=B.enam;
  const bK=bk(seg(t,B.enam,B.enam+.4));show(wK,w?1:0);wK.setAttribute('transform',`translate(820 ${LK-10}) scale(${Math.max(.001,bK)})`);show(x1,seg(t,B.enam+.3,B.enam+.6));
  wC.forEach((g,i)=>{const b=bk(seg(t,B.enam+.3+i*.12,B.enam+.7+i*.12));show(g,w?1:0);g.setAttribute('transform',`translate(${250+i*112} ${LC-150}) scale(${Math.max(.001,b)})`);});
  show(x6,seg(t,B.enam+1.1,B.enam+1.4));
  cam(sizeCam,540,1080,1);}

/* ================= RONDE 2: senjata (kepala close-up) ================= */
const biteCam=$('#biteCam');
const KH=[560,930],CH=[560,1370];
function head(p,kind){const g=S('g',{},p),col=kind?CRC:KOM,dk=kind?CRCd:KOMd;
  const lo=S('g',{},g),up=S('g',{},g);
  if(!kind){
    S('path',{d:'M-300 -20 C-180 -120 40 -150 180 -110 C250 -92 300 -60 320 -20 L-300 -20 Z',fill:col},up);
    S('path',{d:'M-300 0 C-150 70 80 80 300 10 L300 -2 L-300 -2 Z',fill:dk},lo);
    for(let x=-120;x<300;x+=32){S('path',{d:`M${x} -20 l10 30 l6 -12 l6 12 l10 -30 Z`,fill:INK,class:'tu'},up);S('path',{d:`M${x+16} -2 l10 -26 l6 10 l6 -10 l10 26 Z`,fill:INK,class:'tl'},lo);}
    S('circle',{cx:40,cy:-84,r:13,fill:'#111'},up);
  }else{
    S('path',{d:'M-320 -16 C-200 -80 0 -96 140 -72 C240 -56 330 -42 380 -20 L-320 -16 Z',fill:col},up);
    S('circle',{cx:-20,cy:-92,r:26,fill:dk},up);S('circle',{cx:-18,cy:-96,r:10,fill:'#e3d36a'},up);
    S('path',{d:'M-320 0 C-160 40 120 40 380 0 L380 -4 L-320 -4 Z',fill:dk},lo);
    for(let x=-100;x<370;x+=30){S('path',{d:`M${x} -16 l12 34 l12 -34 Z`,fill:INK},up);S('path',{d:`M${x+15} -4 l12 -30 l12 30 Z`,fill:INK},lo);}
  }
  return{g,up,lo};}
const hK=head(biteCam,0),hC=head(biteCam,1);
hK.g.setAttribute('transform',`translate(${KH[0]} ${KH[1]})`);
function meter(p,x,y,c){const g=S('g',{transform:`translate(${x} ${y})`},p);S('rect',{x:-28,y:-220,width:56,height:220,rx:12,fill:'none',stroke:GREY,'stroke-width':5},g);
  const f=S('rect',{x:-22,width:44,rx:8,fill:c},g);TXT(g,'gigitan',0,44,30,GREY);return{g,set(u){f.setAttribute('y',-216*u);f.setAttribute('height',216*u);}};}
const mK=meter(biteCam,980,KH[1]+80,MNT),mC=meter(biteCam,980,CH[1]+100,RED);
const venom=[];for(let i=0;i<7;i++)venom.push(S('path',{d:'M0 -14 q-11 16 0 24 q11 -8 0 -24',fill:VEN},biteCam));
const blood=S('g',{},biteCam);S('path',{d:'M0 -60 C-44 0 -44 40 0 50 C44 40 44 0 0 -60 Z',fill:RED},blood);const bSw=S('path',{fill:'none',stroke:'#ffd0d0','stroke-width':5,'stroke-linecap':'round'},blood);TXT(blood,'darah',0,96,34,'#ffb3b3');
const noV=S('g',{},biteCam);S('path',{d:'M0 -40 q-34 48 0 72 q34 -24 0 -72',fill:VEN,opacity:.6},noV);S('circle',{r:56,fill:'none',stroke:RED,'stroke-width':10},noV);S('line',{x1:-40,y1:40,x2:40,y2:-40,stroke:RED,'stroke-width':10},noV);
const roll=S('g',{},biteCam);[0,1].forEach(i=>S('path',{d:'M0 -190 A190 190 0 0 1 160 100',fill:'none',stroke:AMB,'stroke-width':12,'stroke-linecap':'round',transform:`rotate(${i*180})`},roll));
[0,1].forEach(i=>S('path',{d:'M140 70 L172 116 L118 112 Z',fill:AMB,transform:`rotate(${i*180})`},roll));
const sawGlow=S('path',{d:'M-120 -10 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22 l16 22 l16 -22',fill:'none',stroke:MNT,'stroke-width':6,filter:'url(#gl)'},biteCam);
function renderBite(t){
  /* komodo: rahang buka-tutup pelan */
  const kOpen=t<B.balik?(14+10*Math.sin(R*2)):8;hK.up.setAttribute('transform',`rotate(${-kOpen*.6} -300 -10)`);hK.lo.setAttribute('transform',`rotate(${kOpen*.4} -300 -10)`);
  show(hK.g,1-seg(t,B.balik,B.balik+.4)*.6);
  mK.set(.28*eo(seg(t,B.lemah+.6,B.lemah+1.6)));show(mK.g,seg(t,B.lemah,B.lemah+.4));
  sawGlow.setAttribute('transform',`translate(${KH[0]} ${KH[1]-2})`);show(sawGlow,t>B.gergaji&&t<B.racun?.6+.4*Math.sin(R*8):0);
  venom.forEach((v,i)=>{const u=mod(R*.8+i/7,1);v.setAttribute('transform',`translate(${KH[0]-60+i*40} ${KH[1]+40+u*170})`);show(v,t>B.racun&&t<B.balik?(1-u):0);});
  const bl=seg(t,B.racun+1,B.racun+1.5)*(1-seg(t,B.balik-.3,B.balik));show(blood,bl);blood.setAttribute('transform',`translate(860 ${KH[1]+80})`);
  bSw.setAttribute('d',`M${-18*Math.cos(R*3)} ${-6} q18 ${20*Math.sin(R*3)} 0 30`);
  /* buaya */
  const cIn=eo(seg(t,B.balik-.2,B.balik+.6));
  let cOpen=22;if(t>B.kuat){const p=mod((t-B.kuat)/1.2,1);cOpen=p<.15?lerp(22,0,p/.15):lerp(0,22,(p-.15)/.85);}
  hC.up.setAttribute('transform',`rotate(${-cOpen*.7} -320 -8)`);hC.lo.setAttribute('transform',`rotate(${cOpen*.3} -320 -8)`);
  const rl=t>B.putar?(t-B.putar)*300:0;
  hC.g.setAttribute('transform',`translate(${lerp(1500,CH[0],cIn)} ${CH[1]}) rotate(${rl})`);
  mC.set(t>B.kuat?.98:0);show(mC.g,seg(t,B.kuat,B.kuat+.4));
  const nv=bk(seg(t,B.noracun,B.noracun+.5))*(1-seg(t,B.kuat+.6,B.kuat+1));show(noV,nv>0?1:0);noV.setAttribute('transform',`translate(880 ${CH[1]-210}) scale(${nv})`);
  show(roll,t>B.putar?1:0);roll.setAttribute('transform',`translate(${CH[0]} ${CH[1]}) rotate(${R*200})`);
  const shake=t>B.kuat&&t<B.putar&&mod((t-B.kuat)/1.2,1)<.15?Math.sin(R*80)*10:0;
  cam(biteCam,540+shake,1110,1);}

/* ================= RONDE 3: medan ================= */
const landCam=$('#landCam');
const LG=1250;
S('rect',{x:-400,y:LG,width:940,height:900,fill:'#4a3b28'},landCam);S('rect',{x:-400,y:LG,width:940,height:16,fill:'#6b8f4e'},landCam);
const lW=S('rect',{x:540,y:LG+30,width:1000,height:900,fill:WAT},landCam);
const lWave=S('path',{fill:'none',stroke:'#8fd0ff','stroke-width':5,opacity:.7},landCam);
const landHi=S('rect',{x:-400,y:LG-500,width:940,height:1400,fill:MNT,opacity:0},landCam),watHi=S('rect',{x:540,y:LG-500,width:1000,height:1400,fill:'#8fd0ff',opacity:0},landCam);
const mK3=komodo(landCam),mC3=croc(landCam);
const wMask=S('rect',{x:540,y:LG+34,width:1000,height:900,fill:WAT,opacity:.82},landCam);
/* kartu kulit: pelat tulang */
const card=S('g',{},landCam);
S('rect',{x:-330,y:-230,width:660,height:460,rx:30,fill:'#0b1622',stroke:AMB,'stroke-width':6},card);
const cardClip=S('clipPath',{id:'cc'},defs);S('rect',{x:-310,y:-210,width:620,height:420,rx:20},cardClip);
const plates=S('g',{'clip-path':'url(#cc)'},card);
for(let r=0;r<4;r++)for(let c=0;c<6;c++){const x=-300+c*104+(r%2)*52,y=-60+r*70;S('rect',{x,y,width:92,height:58,rx:18,fill:'#6f8c62',stroke:'#2d4a2a','stroke-width':5},plates);S('ellipse',{cx:x+46,cy:y+30,rx:26,ry:13,fill:'#d9d0b0',opacity:.85},plates);}
TXT(card,'pelat tulang (osteoderm)',0,-150,40,AMB);
const tooth=S('path',{d:'M-30 0 L30 0 L0 90 Z',fill:INK,stroke:GREY,'stroke-width':4},card);
const spark=S('g',{},card);[0,45,90,135,180,225,270,315].forEach(a=>S('line',{x1:0,y1:0,x2:Math.cos(a*Math.PI/180)*46,y2:Math.sin(a*Math.PI/180)*46,stroke:AMB,'stroke-width':6,'stroke-linecap':'round'},spark));
const pin=S('g',{},landCam);S('path',{d:'M0 0 C-50 -60 -50 -120 0 -120 C50 -120 50 -60 0 0 Z',fill:AMB},pin);S('circle',{cy:-80,r:18,fill:'#0b1622'},pin);
const qm=TXT(landCam,'?',0,0,120,AMB);
function renderLand(t){
  let d='';for(let x=540;x<1300;x+=40)d+=(d?' L':'M')+`${x} ${LG+30+Math.sin(R*2+x*.03)*7}`;lWave.setAttribute('d',d);
  mK3.step(R*6);mC3.step(R*3);
  const kx=lerp(110,190,(Math.sin(R*.6)+1)/2);place(mK3,kx,LG,.6);
  place(mC3,lerp(1300,900,eo(seg(t,B.r3,B.r3+1.4))),LG+56+Math.sin(R*1.5)*5,.62,true);
  landHi.setAttribute('opacity',t>B.darat&&t<B.air?.12+.06*Math.sin(R*4):0);watHi.setAttribute('opacity',t>B.air&&t<B.pelat?.12+.06*Math.sin(R*4):0);
  const cu=eo(seg(t,B.pelat,B.pelat+.5))*(1-seg(t,B.tempat-.3,B.tempat));show(card,cu);card.setAttribute('transform',`translate(540 ${1118+(1-cu)*60}) scale(${1/1.35})`);
  const p=t>B.nembus?mod((t-B.nembus)/1,1):0;const ty=p<.4?lerp(-240,-70,p/.4):lerp(-70,-200,(p-.4)/.6);
  tooth.setAttribute('transform',`translate(${t>B.nembus?0:0} ${t>B.nembus?ty:-260})`);show(tooth,t>B.nembus?1:0);
  const sp=t>B.nembus&&p>.38&&p<.6?1:0;show(spark,sp);spark.setAttribute('transform',`translate(0 -60) scale(${.6+p})`);
  const pu=t>=B.tempat;const px=540+Math.sin((t-B.tempat)*1.6)*260;
  show(pin,pu?seg(t,B.tempat,B.tempat+.4):0);pin.setAttribute('transform',`translate(${px} ${LG-10}) scale(.8)`);
  show(qm,pu?seg(t,B.tempat+.6,B.tempat+1):0);qm.setAttribute('transform',`translate(${px} ${LG-170})`);
  cam(landCam,540,LG-60,1.35);}

Object.assign(RENDER,{duel:renderDuel,size:renderSize,bite:renderBite,land:renderLand});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.ketemu-.25,.1);say('#tDua',B.dua,B.ketemu-.25);
say('#tSiapa',B.ketemu,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);
slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.kom1,B.r2-.3);ronde(2,B.r2,B.lemah,B.r3-.3);ronde(3,B.r3,B.darat,B.q-.3);
say('#tKom1',B.kom1,B.buaya1-.25);count('#nKg',B.berat+.1,1.2,166);
say('#tBuaya1',B.buaya1,B.enam-.25);slam('#tEnam',B.enam,B.r2-.3);
say('#tLemah',B.lemah,B.gergaji-.25);say('#tGergaji',B.gergaji,B.racun-.25);say('#tRacun',B.racun,B.balik-.25);
slam('#tBalik',B.balik,B.noracun+.9);say('#tKuat',B.noracun+1,B.putar-.25);say('#tPutar',B.putar,B.r3-.3);
say('#tDarat',B.darat,B.air-.25);say('#tAir',B.air,B.pelat-.25);say('#tPelat',B.pelat,B.tempat-.25);say('#tTempat',B.tempat,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

/* ending: komodo & buaya lewat di rel */
endcard({at:ENDCARD_AT,makeHero(layer){const a=komodo(layer),b=croc(layer);
  return{update(p){const x=lerp(-300,1350,p);a.step(p*60);b.step(p*50);place(a,x-260,1396,.3);place(b,x,1396,.3);}};}});
