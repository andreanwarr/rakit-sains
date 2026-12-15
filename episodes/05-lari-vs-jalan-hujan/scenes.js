/* ===== 05 Lari vs Jalan di Hujan — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',DROP='#8fd0ff';
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
/* orang: lari=true condong ke depan, kaki melangkah lebar */
function person(p,c){const g=S('g',{},p);const head=S('circle',{r:30,fill:c},g);
  const body=S('path',{fill:'none',stroke:c,'stroke-width':22,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  const hiTop=S('ellipse',{rx:46,ry:16,fill:MNT,opacity:0,filter:'url(#gl)'},g),hiFront=S('ellipse',{rx:16,ry:60,fill:AMB,opacity:0,filter:'url(#gl)'},g),hiBack=S('ellipse',{rx:16,ry:60,fill:AMB,opacity:0,filter:'url(#gl)'},g);
  return{g,hiTop,hiFront,hiBack,pose(run,ph){const lean=run?16:3,st=run?58:30,sw=Math.sin(ph);
    const hx=lean,hy=-200;head.setAttribute('cx',hx);head.setAttribute('cy',hy);
    const hip=[0,-90],sh=[lean*.8,-160];
    const k1=[hip[0]+sw*st*.6,hip[1]+45],f1=[hip[0]+sw*st,0],k2=[hip[0]-sw*st*.6,hip[1]+45],f2=[hip[0]-sw*st,0];
    const a1=[sh[0]-sw*st*.7,sh[1]+55],a2=[sh[0]+sw*st*.7,sh[1]+55];
    body.setAttribute('d',`M${sh} L${hip} M${hip} L${k1} L${f1} M${hip} L${k2} L${f2} M${sh} L${a1} M${sh} L${a2}`);
    hiTop.setAttribute('cx',hx);hiTop.setAttribute('cy',hy-34);hiFront.setAttribute('cx',sh[0]+34);hiFront.setAttribute('cy',-130);hiBack.setAttribute('cx',-34);hiBack.setAttribute('cy',-130);}};}
function rain(p,n,x0,x1,y0,y1,slant=0){const ls=[];for(let i=0;i<n;i++)ls.push({el:S('line',{stroke:DROP,'stroke-width':3,opacity:.55,'stroke-linecap':'round'},p),x:x0+((i*137.5)%(x1-x0)),o:(i*0.618)%1});
  return{update(sp=1,sl=slant){ls.forEach(d=>{const y=y0+mod(R*.9*sp+d.o,1)*(y1-y0),x=d.x+sl*(y-y0);d.el.setAttribute('x1',x);d.el.setAttribute('y1',y);d.el.setAttribute('x2',x-sl*40);d.el.setAttribute('y2',y+40);});}};}
const arrow=(p,c)=>S('path',{fill:'none',stroke:c,'stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'},p);

/* ================= DUEL ================= */
const duelCam=$('#duelCam');
S('rect',{x:-200,y:1380,width:1500,height:30,fill:'#22384f'},duelCam);
const dRain=rain(duelCam,70,-100,1180,520,1400);
const pW=person(duelCam,INK),pR=person(duelCam,AMB);
const lW=TXT(duelCam,'JALAN',300,1480,80,INK),lR=TXT(duelCam,'LARI',780,1480,80,AMB);
const vs=TXT(duelCam,'VS',540,1200,130,MNT);
const topA=[0,1].map(()=>arrow(duelCam,MNT)),frA=[0,1].map(()=>arrow(duelCam,AMB));
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){
  dRain.update(1.2);const end=t>=B.q,T0=end?B.q:0;
  const iW=eo(seg(t,T0,T0+.5)),iR=eo(seg(t,T0+.1,T0+.6));
  pW.pose(false,R*4);pR.pose(true,R*9);
  pW.g.setAttribute('transform',`translate(${lerp(-200,300,iW)} 1380) scale(1.25)`);pR.g.setAttribute('transform',`translate(${lerp(1300,780,iR)} 1380) scale(1.25)`);
  const sw=end?Math.sin((t-B.q)*4):0;
  [pW,pR].forEach((p,i)=>{const on=end?Math.max(0,i?-sw:sw):0;p.g.style.filter=on>.3?'drop-shadow(0 0 18px rgba(255,181,71,.8))':'';});
  const a=!end&&t>B.atas0&&t<B.r1,f=!end&&t>B.depan0&&t<B.r1;
  topA.forEach((e,i)=>{const x=i?790:300;e.setAttribute('d',`M${x} ${1020-mod(R*1.2,1)*40} v70 m-24 -24 l24 24 l24 -24`);show(e,a?1:0);});
  frA.forEach((e,i)=>{const x=i?880:420;e.setAttribute('d',`M${x+60-mod(R*1.2,1)*30} 1210 h-70 m24 -24 l-24 24 l24 24`);show(e,f?1:0);});
  show(vs,seg(t,T0+.4,T0+.8)*(end?1-seg(t,B.tl,B.tl+.3):1));
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 1010) scale(${b})`);
  cam(duelCam,540,1110,end?1:lerp(1.1,1,sm(seg(t,0,4))));}

/* ================= RONDE 1: air dari atas ~ waktu ================= */
const topCam=$('#topCam');
const LANE=[1020,1380],X0=150,X1=930;
LANE.forEach(y=>{S('rect',{x:80,y,width:920,height:14,rx:7,fill:'#22384f'},topCam);});
[X0,X1].forEach(x=>LANE.forEach(y=>S('rect',{x:x-3,y:y-30,width:6,height:44,fill:GREY},topCam)));
TXT(topCam,'MULAI',X0,LANE[1]+70,36,GREY);TXT(topCam,'SAMPAI',X1,LANE[1]+70,36,GREY);
const tRain=rain(topCam,80,40,1040,560,1400);
const qW=person(topCam,INK),qR=person(topCam,AMB);
function meter(p,x,y,c){const g=S('g',{transform:`translate(${x} ${y})`},p);S('rect',{x:-26,y:-170,width:52,height:170,rx:10,fill:'none',stroke:GREY,'stroke-width':4},g);
  const f=S('rect',{x:-22,width:44,rx:7,fill:c},g);TXT(g,'air atas',0,36,28,GREY);return{g,set(u){f.setAttribute('y',-166*u-0);f.setAttribute('height',166*u);}};}
const mW=meter(topCam,1000,LANE[0]-60,MNT),mR=meter(topCam,1000,LANE[1]-60,MNT);
const p1b=S('g',{},topCam);S('rect',{x:-110,y:-50,width:220,height:90,rx:20,fill:AMB},p1b);TXT(p1b,'+1 LARI',0,22,58,'#0b1622');
function renderTop(t){
  tRain.update(1.2);
  const go=B.jatuh,uW=seg(t,go,go+6.5),uR=seg(t,go,go+2.6);
  qW.pose(false,t>go&&uW<1?R*4:0);qR.pose(true,t>go&&uR<1?R*9:0);
  qW.g.setAttribute('transform',`translate(${lerp(X0,X1,uW)} ${LANE[0]})`);qR.g.setAttribute('transform',`translate(${lerp(X0,X1,uR)} ${LANE[1]})`);
  qW.hiTop.setAttribute('opacity',t>go&&uW<1?.7+.3*Math.sin(R*8):0);qR.hiTop.setAttribute('opacity',t>go&&uR<1?.7+.3*Math.sin(R*8):0);
  mW.set(uW*.92);mR.set(uR*.92*2.6/6.5);
  const b=bk(seg(t,B.p1,B.p1+.5));show(p1b,b>0?1:0);p1b.setAttribute('transform',`translate(${X1} ${LANE[1]-330}) scale(${b})`);
  cam(topCam,540,1180,1+.02*Math.sin(R*.6));}

/* ================= RONDE 2: air dari depan ~ jarak ================= */
const frontCam=$('#frontCam');
const FL=[1000,1380],FX0=170,FX1=880,ND=26;
FL.forEach(y=>S('rect',{x:80,y,width:920,height:14,rx:7,fill:'#22384f'},frontCam));
const fields=FL.map(y=>{const ds=[];for(let i=0;i<ND;i++){const x=FX0+60+i*(FX1-FX0-60)/(ND-1);
  ds.push({x,el:S('path',{d:`M${x} ${y-150} q-8 16 0 24 q8 -8 0 -24`,fill:DROP},frontCam)});}return ds;});
const fW=person(frontCam,INK),fR=person(frontCam,AMB);
const cW=TXT(frontCam,'0',990,FL[0]-110,90,INK),cR=TXT(frontCam,'0',990,FL[1]-110,90,AMB);
TXT(frontCam,'tetes',990,FL[0]-70,30,GREY);TXT(frontCam,'tetes',990,FL[1]-70,30,GREY);
const eq=TXT(frontCam,'=',990,FL[0]+170,110,MNT);
function renderFront(t){
  const uW=seg(t,B.jalan2,B.sama+1.5),uR=seg(t,B.lari2,B.lari2+2.4);
  const xs=[lerp(FX0,FX1,uW),lerp(FX0,FX1,uR)];
  fW.pose(false,uW>0&&uW<1?R*4:0);fR.pose(true,uR>0&&uR<1?R*9:0);
  fW.g.setAttribute('transform',`translate(${xs[0]} ${FL[0]})`);fR.g.setAttribute('transform',`translate(${xs[1]} ${FL[1]})`);
  [fW,fR].forEach((p,i)=>{const mv=[uW,uR][i];p.hiFront.setAttribute('opacity',mv>0&&mv<1?.6+.4*Math.sin(R*10):0);});
  fields.forEach((ds,i)=>{let n=0;ds.forEach(d=>{const hit=xs[i]+40>d.x;if(hit)n++;show(d.el,hit?0:1);});(i?cR:cW).textContent=n;});
  show(eq,seg(t,B.sama+1.6,B.sama+2.1));
  cam(frontCam,540,1180,1);}

/* ================= RONDE 3: angin dari belakang ================= */
const windCam=$('#windCam');
const WL=[1000,1200,1400],SPD=[.45,1,1.7],LBL=['pelan','secepat angin','ngebut'];
WL.forEach(y=>S('rect',{x:-200,y,width:1500,height:12,rx:6,fill:'#22384f'},windCam));
const wRain=WL.map(y=>rain(windCam,26,-100,1180,y-330,y,.0));
const wP=WL.map((y,i)=>person(windCam,i===1?MNT:INK));
const wTag=WL.map((y,i)=>TXT(windCam,LBL[i],120,y-30,44,i===1?MNT:GREY,'start'));
const chk=S('g',{},windCam);S('circle',{r:44,fill:MNT},chk);S('path',{d:'M-20 2 L-6 18 L22 -16',fill:'none',stroke:'#0b1622','stroke-width':10,'stroke-linecap':'round'},chk);
const gusts=[0,1,2,3].map(()=>S('path',{fill:'none',stroke:GREY,'stroke-width':6,'stroke-linecap':'round',opacity:.6},windCam));
const paper=S('g',{},windCam);S('rect',{x:-90,y:-120,width:180,height:240,rx:10,fill:INK},paper);for(let i=0;i<7;i++)S('rect',{x:-66,y:-90+i*30,width:i%3?132:90,height:10,rx:5,fill:'#9fb1c2'},paper);
TXT(paper,'Eur. J. Phys.',0,-140,32,MNT);
function renderWind(t){
  const wOn=t>=B.belakang;const sl=wOn?.55:0;
  wRain.forEach(r=>r.update(1.1,sl));
  gusts.forEach((g,i)=>{const y=880+i*170,x=-300+mod(R*520+i*300,1600);g.setAttribute('d',`M${x} ${y} h140 q30 0 30 -22`);show(g,wOn?.6:0);});
  wP.forEach((p,i)=>{const run=i>0;p.pose(run,R*(4+i*3));
    const x=540+(wOn?Math.sin(R*.8+i)*14:0);p.g.setAttribute('transform',`translate(${x} ${WL[i]}) scale(.72)`);
    const back=wOn&&i===0,front=wOn&&i===2&&t>B.kencang;p.hiBack.setAttribute('opacity',back?.6+.4*Math.sin(R*9):0);p.hiFront.setAttribute('opacity',front?.6+.4*Math.sin(R*9):0);});
  wTag.forEach((e,i)=>show(e,wOn?seg(t,B.belakang+.5+i*.3,B.belakang+.9+i*.3):0));
  const c=bk(seg(t,B.pas,B.pas+.5));show(chk,c>0?1:0);chk.setAttribute('transform',`translate(720 ${WL[1]-90}) scale(${c})`);
  const pu=eo(seg(t,B.bocci,B.bocci+.6))*(1-seg(t,B.belakang-.3,B.belakang+.2));show(paper,pu);paper.setAttribute('transform',`translate(540 ${1180+(1-pu)*200}) rotate(${-4+Math.sin(R)*2})`);
  wP.forEach(p=>show(p.g,t<B.belakang?0:1));wTag.forEach(()=>{});
  cam(windCam,540,1160,1);}

Object.assign(RENDER,{duel:renderDuel,top:renderTop,front:renderFront,wind:renderWind});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tQ',.1,B.tim-.25,.1);slam('#tTim',B.tim,B.fis-.3);say('#tFis',B.fis,B.kunci-.25);
tl.set('#tDua',{opacity:1},B.kunci);tl.fromTo('#tDua',{y:30},{y:0,duration:.4},B.kunci);tl.fromTo('#dA',{opacity:0},{opacity:1,duration:.3},B.atas0);tl.fromTo('#dD',{opacity:0},{opacity:1,duration:.3},B.depan0);tl.set('#dA',{opacity:0},0);tl.set('#dD',{opacity:0},0);tl.to('#tDua',{opacity:0,duration:.3},B.r1-.3);
ronde(1,B.r1,B.jatuh,B.r2-.3);ronde(2,B.r2,B.jalan2,B.r3-.3);ronde(3,B.r3,B.bocci,B.q-.3);
say('#tLama',B.lama,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tSama',B.sama,B.seri-.25);slam('#tSeri',B.seri,B.r3-.3);
say('#tBocci',B.bocci,B.belakang-.25);say('#tPas',B.belakang,B.p3-.25);slam('#tP3',B.p3,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

/* ending: dua orang lewat di rel, hujan */
endcard({at:ENDCARD_AT,makeHero(layer){const a=person(layer,INK),b=person(layer,AMB);
  return{update(p){const x=lerp(-150,1250,p);a.pose(false,p*40);b.pose(true,p*80);
    a.g.setAttribute('transform',`translate(${x-150} 1396) scale(.42)`);b.g.setAttribute('transform',`translate(${x} 1396) scale(.42)`);}};}});
