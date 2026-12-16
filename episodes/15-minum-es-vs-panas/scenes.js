/* ===== 15 Minum Es vs Minum Panas — adegan. Mint = es, amber = panas. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',RED='#ff6b5a',GREY='#9fb1c2',SKIN='#c98d5f',ICE='#cfeff2';
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:18},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
function glass(p){const g=S('g',{},p);const halo=S('ellipse',{cx:0,cy:-180,rx:200,ry:260,fill:MNT,opacity:.25,filter:'url(#gl)'},g);
  S('path',{d:'M-120 -380 L120 -380 L95 0 L-95 0 Z',fill:MNT,opacity:.35},g);S('path',{d:'M-120 -380 L120 -380 L95 0 L-95 0 Z',fill:'none',stroke:ICE,'stroke-width':10},g);
  [[-50,-270],[40,-220],[-20,-140],[50,-110],[-60,-70]].forEach(([x,y],i)=>S('rect',{x:x-32,y:y-32,width:64,height:64,rx:10,fill:'#eafcff',opacity:.85,transform:`rotate(${i*17} ${x} ${y})`},g));
  S('rect',{x:30,y:-500,width:18,height:260,fill:RED,transform:'rotate(12 39 -370)'},g);return{g,halo};}
function cup(p){const g=S('g',{},p);const halo=S('ellipse',{cx:0,cy:-180,rx:220,ry:260,fill:AMB,opacity:.25,filter:'url(#gl)'},g);
  S('path',{d:'M-140 -230 L140 -230 L115 0 Q0 40 -115 0 Z',fill:INK},g);S('ellipse',{cy:-230,rx:140,ry:28,fill:'#8a4f1d'},g);
  S('path',{d:'M135 -190 q90 0 80 80 q-10 60 -95 60',fill:'none',stroke:INK,'stroke-width':22},g);
  const st=[-60,0,60].map(x=>S('path',{d:`M${x} -280 q-30 -50 0 -100 q30 -50 0 -100`,fill:'none',stroke:AMB,'stroke-width':12,'stroke-linecap':'round',opacity:.8},g));
  return{g,halo,st};}
function steam(c,t){c.st.forEach((s,i)=>s.setAttribute('transform',`translate(0 ${-((R*40+i*30)%60)})`));}
function thermo(p,x,y,h){const g=S('g',{transform:`translate(${x} ${y})`},p);S('rect',{x:-26,y:-h,width:52,height:h,rx:26,fill:'rgba(6,16,28,.7)',stroke:INK,'stroke-width':6},g);S('circle',{cy:20,r:44,fill:RED,stroke:INK,'stroke-width':6},g);
  const lvl=S('rect',{x:-14,width:28,rx:14,fill:RED},g);return{g,set(f){const hh=(h-30)*f+30;lvl.setAttribute('y',-hh+10);lvl.setAttribute('height',hh);}};}
function score(p,y){const g=S('g',{},p);const box=(x,c,lab)=>{const b=S('g',{},g);S('rect',{x:x-150,y:y,width:300,height:130,rx:18,fill:'rgba(6,16,28,.75)',stroke:c,'stroke-width':6},b);TXT(b,lab,x-40,y+86,56,c);const n=TXT(b,'0',x+90,y+96,90,INK);return n;};
  return{g,nE:box(330,MNT,'ES'),nP:box(750,AMB,'PANAS')};}

/* ================= DUEL ================= */
const duelCam=$('#duelCam');
const sun=S('g',{},duelCam);S('circle',{cx:540,cy:880,r:110,fill:AMB,opacity:.9},sun);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;S('line',{x1:540+Math.cos(a)*140,y1:880+Math.sin(a)*140,x2:540+Math.cos(a)*190,y2:880+Math.sin(a)*190,stroke:AMB,'stroke-width':12,'stroke-linecap':'round'},sun);}
const haze=[0,1,2,3].map(i=>S('path',{d:'',fill:'none',stroke:RED,'stroke-width':6,opacity:.5},duelCam));
S('rect',{x:-200,y:1380,width:1480,height:30,rx:12,fill:'#3d5a74'},duelCam);
const dG=glass(duelCam),dC=cup(duelCam);
const lE=TXT(duelCam,'TIM ES',290,1480,72,MNT),lP=TXT(duelCam,'TIM PANAS',790,1480,72,AMB);
const vs=TXT(duelCam,'VS',540,1240,140,INK);
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){
  const end=t>=B.q,T0=end?B.q:B.pilih;
  const iG=eo(seg(t,T0,T0+.6)),iC=eo(seg(t,T0+.12,T0+.72));
  const sw=end?Math.sin((t-B.q)*4):(t>B.tim?Math.sin((t-B.tim)*3.2):0);
  dG.g.setAttribute('transform',`translate(${lerp(-300,290,iG)} 1380) scale(${.85*(1+.06*Math.max(0,sw))})`);dC.g.setAttribute('transform',`translate(${lerp(1380,790,iC)} 1380) scale(${.85*(1+.06*Math.max(0,-sw))})`);
  dG.halo.setAttribute('opacity',.2+.4*Math.max(0,sw));dC.halo.setAttribute('opacity',.2+.4*Math.max(0,-sw));steam(dC,t);
  const sn=end?0:1-seg(t,B.pilih,B.pilih+.5);show(sun,sn);sun.setAttribute('transform',`rotate(${R*10} 540 880)`);
  haze.forEach((h,i)=>{const y=1300-i*60-((R*80)%60);h.setAttribute('d',`M140 ${y} q60 -20 120 0 t120 0 t120 0 t120 0 t120 0 t120 0`);show(h,sn*.6);});
  show(vs,seg(t,T0+.5,T0+.9));show(lE,seg(t,T0+.6,T0+1));show(lP,seg(t,T0+.7,T0+1.1));
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 920) scale(${b})`);
  cam(duelCam,540,1140,end?1:lerp(1.08,1,sm(seg(t,0,4))));}

/* ================= RONDE 1: rasa ================= */
const taCam=$('#taCam');
const body=S('g',{},taCam);
S('path',{d:'M380 1560 Q380 1180 540 1160 Q700 1180 700 1560 Z',fill:SKIN},body);S('rect',{x:505,y:1080,width:70,height:100,fill:SKIN},body);S('circle',{cx:540,cy:980,r:120,fill:SKIN},body);
const throat=S('path',{d:'M540 1040 L540 1300 Q540 1360 580 1380',fill:'none',stroke:'#2b6a85','stroke-width':26,'stroke-linecap':'round',opacity:.35},body);
const flow=S('path',{d:'M540 1040 L540 1300 Q540 1360 580 1380',fill:'none',stroke:MNT,'stroke-width':26,'stroke-linecap':'round','stroke-dasharray':'400','stroke-dashoffset':'400'},body);
const belly=S('ellipse',{cx:590,cy:1400,rx:90,ry:60,fill:MNT,opacity:0},body);
const tG=glass(taCam);
const th1=thermo(taCam,860,1380,360);
const sc1=score(taCam,1540);
const coldArrows=[0,1,2].map(i=>S('path',{d:'M0 0 l40 -20 M0 0 l40 20 M0 0 h90',stroke:MNT,'stroke-width':10,fill:'none','stroke-linecap':'round'},taCam));
function renderTaste(t){
  const gIn=eo(seg(t,B.r1+.3,B.r1+1));tG.g.setAttribute('transform',`translate(${lerp(-200,230,gIn)} ${1250}) scale(.55) rotate(${lerp(0,-35,seg(t,B.dingin,B.dingin+.6))})`);
  const fl=seg(t,B.dingin+.3,B.dingin+1.6);flow.setAttribute('stroke-dashoffset',400*(1-fl));belly.setAttribute('opacity',.8*seg(t,B.dingin+1.3,B.dingin+1.8));
  belly.style.filter=t>B.serap?`drop-shadow(0 0 ${14+6*Math.sin(R*5)}px rgba(120,211,196,.9))`:'';
  th1.set(lerp(.8,.5,eo(seg(t,B.serap,B.serap+1.5))));
  coldArrows.forEach((a,i)=>{const ph=((R*.8)+i/3)%1;a.setAttribute('transform',`translate(${700+ph*60} ${1300+i*60}) scale(-1 1)`);show(a,seg(t,B.serap,B.serap+.4)*(1-ph));});
  show(sc1.g,seg(t,B.p1,B.p1+.3));sc1.nE.textContent=t>=B.p1+.2?'1':'0';sc1.nP.textContent='0';
  cam(taCam,540,1220,1);}

/* ================= RONDE 2: keringat (sepeda) ================= */
const swCam=$('#swCam');
const bike=S('g',{},swCam);
const wheels=[[330,1430],[750,1430]].map(([x,y])=>{const w=S('g',{transform:`translate(${x} ${y})`},bike);S('circle',{r:120,fill:'none',stroke:INK,'stroke-width':14},w);const sp=S('g',{},w);for(let i=0;i<6;i++)S('line',{x1:0,y1:0,x2:Math.cos(i*Math.PI/3)*115,y2:Math.sin(i*Math.PI/3)*115,stroke:GREY,'stroke-width':4},sp);return sp;});
S('path',{d:'M330 1430 L480 1300 L700 1300 L750 1430 M480 1300 L540 1430 L700 1300 M470 1270 L500 1270',fill:'none',stroke:MNT,'stroke-width':14,'stroke-linejoin':'round'},bike);
S('path',{d:'M700 1300 L720 1230 L760 1220',fill:'none',stroke:INK,'stroke-width':12,'stroke-linecap':'round'},bike);
const rider=S('g',{},bike);S('path',{d:'M490 1260 L600 1080',stroke:SKIN,'stroke-width':54,'stroke-linecap':'round'},rider);S('circle',{cx:635,cy:1010,r:56,fill:SKIN},rider);S('path',{d:'M590 1110 L740 1220',stroke:SKIN,'stroke-width':30,'stroke-linecap':'round'},rider);
const leg=S('path',{d:'',stroke:'#2a3d52','stroke-width':34,'stroke-linecap':'round',fill:'none'},rider);
const drops=[0,1,2,3,4,5].map(i=>S('path',{d:'M0 -16 Q12 4 0 12 Q-12 4 0 -16 Z',fill:'#bfe9ff'},swCam));
const vapor=[0,1,2,3,4,5].map(i=>S('path',{d:'M0 0 q-14 -20 0 -40 q14 -20 0 -40',fill:'none',stroke:AMB,'stroke-width':8,'stroke-linecap':'round'},swCam));
const sCup=cup(swCam);const deg=TXT(swCam,'50 °C',200,960,70,AMB);
const th2=thermo(swCam,960,1350,330);
const sc2=score(swCam,1540);
const jLab=TXT(swCam,'±2.400 J',820,900,64,AMB);
function renderSweat(t){
  const ph=R*6;wheels.forEach(w=>w.setAttribute('transform',`rotate(${R*240})`));
  const px=540+Math.cos(ph)*50,py=1430+Math.sin(ph)*50;leg.setAttribute('d',`M490 1260 L${(490+px)/2+30} ${(1260+py)/2-20} L${px} ${py}`);
  show(bike,seg(t,B.y12+.3,B.y12+.9));
  sCup.g.setAttribute('transform',`translate(200 1180) scale(.45)`);steam(sCup,t);show(sCup.g,seg(t,B.lima,B.lima+.5));show(deg,seg(t,B.lima+.3,B.lima+.7));
  const sweaty=seg(t,B.lima+1,B.lima+2);
  drops.forEach((d,i)=>{const p=((R*.7)+i/6)%1,x=560+(i%3)*50,y=1060+Math.floor(i/3)*70;d.setAttribute('transform',`translate(${x} ${y+p*30})`);show(d,sweaty*(t<B.gram?1:1-p));});
  vapor.forEach((v,i)=>{const p=((R*.6)+i/6)%1,x=560+(i%3)*50,y=1040+Math.floor(i/3)*70;v.setAttribute('transform',`translate(${x+p*40} ${y-p*120})`);show(v,seg(t,B.gram,B.gram+.5)*(1-p));});
  show(jLab,seg(t,B.joule,B.joule+.5));
  th2.set(t<B.hasil?.7:lerp(.7,.4,eo(seg(t,B.sedikit,B.sedikit+1.5))));show(th2.g,seg(t,B.hasil,B.hasil+.4));
  show(sc2.g,seg(t,B.p2,B.p2+.3));sc2.nE.textContent='1';sc2.nP.textContent=t>=B.p2+.2?'1':'0';
  cam(swCam,540,1220,1);}

/* ================= RONDE 3: udara ================= */
const aiCam=$('#aiCam');
const pan=(x,c,lab)=>{const g=S('g',{},aiCam);S('rect',{x:x-230,y:900,width:460,height:640,rx:24,fill:'rgba(6,16,28,.55)',stroke:c,'stroke-width':6},g);TXT(g,lab,x,1610,60,c);return g;};
const pDry=pan(290,MNT,'KERING'),pWet=pan(790,RED,'LEMBAP');
const arm=(p,x)=>{S('rect',{x:x-160,y:1200,width:320,height:110,rx:50,fill:SKIN},p);};arm(pDry,290);arm(pWet,790);
const dD=[0,1,2,3].map(()=>S('path',{d:'M0 -16 Q12 4 0 12 Q-12 4 0 -16 Z',fill:'#bfe9ff'},pDry));
const vD=[0,1,2,3].map(()=>S('path',{d:'M0 0 q-14 -20 0 -40 q14 -20 0 -40',fill:'none',stroke:AMB,'stroke-width':8,'stroke-linecap':'round'},pDry));
const dW=[0,1,2,3,4].map(()=>S('path',{d:'M0 -16 Q12 4 0 12 Q-12 4 0 -16 Z',fill:'#bfe9ff'},pWet));
const fog=[];for(let i=0;i<40;i++)fog.push(S('circle',{cx:580+(i*53)%420,cy:940+((i*97)%240),r:6+(i%4)*3,fill:'#9fc6d8',opacity:.5},pWet));
const ok=TXT(pDry,'✓',290,1020,120,MNT),no=TXT(pWet,'✗',790,1020,120,RED);
const indo=S('g',{},aiCam);S('rect',{x:60,y:880,width:960,height:680,rx:30,fill:'rgba(159,198,216,.12)'},indo);for(let i=0;i<70;i++)S('circle',{cx:90+(i*131)%900,cy:910+((i*71)%600),r:5+(i%5)*3,fill:'#9fc6d8',opacity:.45},indo);
const iCup=cup(aiCam);const th3=thermo(aiCam,860,1420,330);
function renderAir(t){
  const ph=seg(t,B.syarat,B.syarat+.5),fin=seg(t,B.indo,B.indo+.6);
  show(pDry,ph*(1-fin));show(pWet,seg(t,B.lembap,B.lembap+.5)*(1-fin));
  dD.forEach((d,i)=>{const p=((R*.7)+i/4)%1;d.setAttribute('transform',`translate(${200+i*60} ${1190})`);show(d,1-p);});
  vD.forEach((v,i)=>{const p=((R*.7)+i/4)%1;v.setAttribute('transform',`translate(${200+i*60+p*30} ${1170-p*160})`);show(v,1-p);});
  dW.forEach((d,i)=>{const p=((R*.5)+i/5)%1;d.setAttribute('transform',`translate(${680+i*55} ${1320+p*200})`);show(d,seg(t,B.netes,B.netes+.4)*(1-p*.6));});
  fog.forEach((f,i)=>f.setAttribute('cx',580+((i*53+R*20)%420)));
  show(ok,seg(t,B.syarat+.8,B.syarat+1.2));show(no,seg(t,B.netes+.6,B.netes+1));
  show(indo,fin);iCup.g.setAttribute('transform',`translate(400 1420) scale(.6)`);steam(iCup,t);show(iCup.g,Math.max(fin,0));
  th3.set(lerp(.5,.85,eo(seg(t,B.indo+.4,B.indo+2))));show(th3.g,fin);
  cam(aiCam,540,1220,1);}

Object.assign(RENDER,{duel:renderDuel,taste:renderTaste,sweat:renderSweat,air:renderAir});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
slam('#tGerah',.05,B.pilih-.2);say('#tPilih',B.pilih,B.tim-.25);say('#tOrtu',B.ortu,B.tim-.25);
say('#tTim',B.tim,B.tiga-.25);pop('#tTahan',B.tahan,B.tiga-.25);slam('#tAdu',B.tiga,B.r1-.3);
ronde(1,B.r1,B.dingin,B.r2-.3);ronde(2,B.r2,B.y12,B.r3-.3);ronde(3,B.r3,B.syarat,B.q-.3);
say('#tDingin',B.dingin,B.p1-.25);say('#tSerap',B.serap,B.p1-.25);pop('#tP1',B.p1,B.r2-.3);
say('#tOttawa',B.y12,B.ternyata-.25);say('#tLima',B.ternyata,B.gram-.25);
say('#tJoule',B.gram,B.hasil-.25);count('#nJ',B.joule,1.4,2400,v=>Math.round(v).toLocaleString('id-ID'));
say('#tSedikit',B.hasil,B.p2-.25);pop('#tP2',B.p2,B.r3-.3);
say('#tSyarat',B.syarat,B.lembap-.25);say('#tLembap',B.lembap,B.indo-.25);say('#tNambah',B.nambah,B.indo-.25);
say('#tIndo',B.indo,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=glass(layer),b=cup(layer);a.halo.setAttribute('opacity',0);b.halo.setAttribute('opacity',0);
  return{update(p){const x=lerp(-300,1350,p);a.g.setAttribute('transform',`translate(${x-170} 1396) scale(.25)`);b.g.setAttribute('transform',`translate(${x} 1396) scale(.25)`);}};}});
