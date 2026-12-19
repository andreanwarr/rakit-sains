/* ===== 34 Kenapa ban pesawat diisi nitrogen ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',N2C='#6fb8ff',O2C='#ff6b5a',H2O='#b8e1ff';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function plane(p,sc=1){const g=S('g',{},p);S('path',{d:'M-300 0 Q-320 -40 -260 -50 H220 Q300 -50 330 -10 Q300 20 220 20 H-260 Q-300 20 -300 0 Z',fill:'#e6edf3'},g);
  S('path',{d:'M-40 -10 L-160 110 H-110 L60 -10 Z',fill:'#b9c6d2'},g);S('path',{d:'M-250 -45 L-300 -150 H-250 L-180 -45 Z',fill:MNT},g);
  for(let i=0;i<10;i++)S('rect',{x:-180+i*38,y:-32,width:16,height:14,rx:4,fill:'#4a6a85'},g);S('path',{d:'M270 -40 Q300 -36 312 -18 H270 Z',fill:'#4a6a85'},g);g.setAttribute('transform',`scale(${sc})`);return g;}
/* ---------- land: roda pendaratan menyentuh landasan ---------- */
const ld=$('#ldCam');S('rect',{x:0,y:1330,width:1080,height:200,fill:'#2b3036'},ld);const dash=S('g',{},ld);for(let i=0;i<8;i++)S('rect',{x:i*180,y:1420,width:100,height:14,fill:'#e7eef3'},dash);
const strut=S('g',{},ld);S('rect',{x:-30,y:-420,width:60,height:300,fill:'#9fb1c2'},strut);S('rect',{x:-180,y:-140,width:360,height:40,rx:14,fill:'#7d8a96'},strut);
const WH=[-100,100].map(x=>{const g=S('g',{transform:`translate(${x} 0)`},strut);const sp=S('g',{},g);S('circle',{r:110,fill:'#141414'},sp);S('circle',{r:60,fill:'#8b98a5'},sp);
  for(let k=0;k<6;k++)S('rect',{x:-6,y:-58,width:12,height:30,fill:'#5d6a76',transform:`rotate(${k*60})`},sp);const br=S('circle',{r:45,fill:RED,opacity:0},g);return{g,sp,br};});
const smoke=[];for(let i=0;i<8;i++)smoke.push(S('circle',{r:30,fill:'#b9c3cc'},ld));
const tempT=TXT(ld,'',880,1100,90,AMB);const tempL=LBL(ld,'suhu rem',880,1140,30,GREY);
const big=plane(ld,1.2);
const flame=S('g',{},ld);const FL=[];for(let i=0;i<6;i++)FL.push(S('path',{d:'M0 0 Q-20 -40 0 -90 Q20 -40 0 0 Z',fill:i%2?AMB:RED},flame));
function renderLand(t){const fin=t>=B.q;const land=t<B.isi?seg(t,.2,B.isi-.3):1;const y=fin?1220:lerp(1080,1220,eo(land));
  strut.setAttribute('transform',`translate(540 ${y})`);big.setAttribute('transform',`translate(540 ${y-400}) scale(1.05)`);
  const roll=t>=B.isi-.4||t>=B.darat;WH.forEach(w=>{w.sp.setAttribute('transform',`rotate(${roll?R*720:0})`);});
  dash.setAttribute('transform',`translate(${-mod(R*(fin?300:900),180)} 0)`);
  const heat=t>=B.darat&&t<B.sol1?seg(t,B.darat,B.darat+1.5):(t>=B.rem&&t<B.q?1:0);WH.forEach(w=>show(w.br,heat*(.5+.3*Math.sin(R*9))));
  smoke.forEach((s,i)=>{const ph=mod(R*.9+i/8,1);s.setAttribute('cx',540+(i%2?100:-100)-ph*300);s.setAttribute('cy',y+90-ph*80);s.setAttribute('r',20+ph*50);show(s,(t<B.isi+1||t>=B.darat&&t<B.sol1)?(1-ph)*.5:0);});
  const T=t>=B.rem?lerp(300,900,seg(t,B.rem,B.ledak)):lerp(30,300,seg(t,B.darat,B.darat+1.8));tempT.textContent=T>500?'PANAS!!':'PANAS';tempT.setAttribute('font-size',70+T/30);show(tempT,heat);show(tempL,heat);
  show(flame,t>=B.rem+1.2&&t<B.q?seg(t,B.rem+1.2,B.rem+1.6):0);FL.forEach((f,i)=>{f.setAttribute('transform',`translate(${540+(i-2.5)*40} ${y+40}) scale(${.8+.4*Math.abs(Math.sin(R*7+i))})`);});
  ld.setAttribute('transform',`translate(${t>=B.rem&&t<B.q?Math.sin(R*45)*4*seg(t,B.rem+1,B.ledak):0} 0)`);}
/* ---------- tire: potongan ban + molekul ---------- */
const tr=$('#trCam');const CX=540,CY=1030;
S('circle',{cx:CX,cy:CY,r:330,fill:'#141414'},tr);const inner=S('circle',{cx:CX,cy:CY,r:270,fill:'#0f2234'},tr);S('circle',{cx:CX,cy:CY,r:110,fill:'#8b98a5'},tr);S('circle',{cx:CX,cy:CY,r:40,fill:'#5d6a76'},tr);
for(let k=0;k<24;k++)S('rect',{x:CX-10,y:CY-340,width:20,height:24,fill:'#2a2a2a',transform:`rotate(${k*15} ${CX} ${CY})`},tr);
const MOL=[];for(let i=0;i<34;i++){const g=S('g',{},tr);const a=S('circle',{cx:-11,r:12},g),b=S('circle',{cx:11,r:12},g);MOL.push({g,a,b,r0:140+rnd(i)*110,th:rnd(i+5)*6.283,sp:.3+rnd(i+9)*.5,kind:i<26?'N':i<33?'O':'W'});}
const legend=S('g',{transform:'translate(540 1405)'},tr);[['nitrogen',N2C,-300],['oksigen',O2C,-40],['uap air',H2O,200]].forEach(([n,c,x])=>{S('circle',{cx:x,cy:-10,r:12,fill:c},legend);LBL(legend,n,x+22,0,28,c,'start');});
const bar=S('g',{transform:'translate(140 1610)'},tr);const BW=800;const bN=S('rect',{x:0,y:0,width:0,height:46,fill:N2C},bar),bO=S('rect',{x:0,y:0,width:0,height:46,fill:O2C},bar),bA=S('rect',{x:0,y:0,width:0,height:46,fill:GREY},bar);
const tN=LBL(bar,'nitrogen 78%',0,90,30,N2C,'start'),tO=LBL(bar,'oksigen 21%',BW*.78,90,30,O2C,'start');
const gauge=S('g',{transform:'translate(140 1610)'},tr);const gCar=S('rect',{x:0,y:0,width:0,height:46,rx:23,fill:GREY},gauge),gPl=S('rect',{x:0,y:70,width:0,height:46,rx:23,fill:AMB},gauge);
const gT1=LBL(gauge,'ban mobil ±32 PSI',0,-14,32,GREY,'start'),gT2=LBL(gauge,'ban pesawat ±200 PSI',0,150,32,AMB,'start');
const vap=[];for(let i=0;i<10;i++)vap.push(S('circle',{r:16,fill:'#c38bff'},tr));
const boom=S('g',{},tr);for(let k=0;k<12;k++)S('path',{d:'M0 -60 L14 -150 L-14 -150 Z',fill:k%2?AMB:RED,transform:`rotate(${k*30})`},boom);S('circle',{r:70,fill:AMB},boom);
const chk=S('g',{},tr);S('circle',{r:60,fill:MNT},chk);S('path',{d:'M-28 0 l18 22 l38 -44',stroke:'#0c192a','stroke-width':13,fill:'none','stroke-linecap':'round'},chk);
const ice=S('g',{},tr);const ICE=[];for(let i=0;i<7;i++){const f=S('g',{},ice);for(let k=0;k<3;k++)S('rect',{x:-3,y:-18,width:6,height:36,fill:H2O,transform:`rotate(${k*60})`},f);ICE.push(f);}
function renderTire(t){const pureN=(t>=B.isi&&t<B.padahal)||(t>=B.sol1&&t<B.m2)||t>=B.kering||(t>=B.aturan&&t<B.m3);const mix=!pureN;
  const wet=t>=B.m3&&t<B.kering;const hot=t>=B.sol1&&t<B.m2?1.6:1;
  MOL.forEach((m,i)=>{let k=m.kind;if(pureN)k='N';const isW=k==='W'||(wet&&i>=30);const th=m.th+R*m.sp*hot,rr=m.r0+Math.sin(R*1.3+i)*14;
    m.g.setAttribute('transform',`translate(${CX+Math.cos(th)*rr} ${CY+Math.sin(th)*rr}) rotate(${R*80+i*20}) scale(${isW?.6:1})`);
    const c=isW?H2O:k==='N'?N2C:O2C;m.a.setAttribute('fill',c);m.b.setAttribute('fill',isW?'#e8f4ff':c);show(m.g,1);});
  /* bar komposisi udara */
  const bu=t>=B.padahal&&t<B.tiga?eo(seg(t,B.padahal,B.padahal+1)):0;show(bar,bu>0?1:0);bN.setAttribute('width',BW*.78*bu);bO.setAttribute('x',BW*.78*bu);bO.setAttribute('width',BW*.21*bu);bA.setAttribute('x',BW*.99*bu);bA.setAttribute('width',BW*.01*bu);
  /* psi */
  const gu=t>=B.psi&&t<B.darat+1?eo(seg(t,B.psi+.3,B.psi+1.6)):0;show(gauge,t>=B.psi&&t<B.darat+.3?1:0);gCar.setAttribute('width',Math.max(46,BW*.16*gu));gPl.setAttribute('width',Math.max(46,BW*gu));
  /* uap + ledak */
  const vv=t>=B.ledak-.2&&t<B.ledak+.6?1:0;vap.forEach((v,i)=>{const a=i/10*6.283+R;v.setAttribute('cx',CX+Math.cos(a)*240);v.setAttribute('cy',CY+Math.sin(a)*240);show(v,vv*.8);});
  const bo=t>=B.ledak+.6&&t<B.aturan?eo(seg(t,B.ledak+.6,B.ledak+1.1)):0;show(boom,bo>0?1-seg(t,B.aturan-.4,B.aturan):0);boom.setAttribute('transform',`translate(${CX} ${CY}) scale(${bo*2.4}) rotate(${R*30})`);
  const ck=(t>=B.aturan&&t<B.m3)||t>=B.kering?bk(seg(t,t>=B.kering?B.kering+.3:B.aturan+.3,(t>=B.kering?B.kering:B.aturan)+.8)):0;show(chk,ck>0?1:0);chk.setAttribute('transform',`translate(${CX+300} ${CY-300}) scale(${ck})`);
  show(ice,0);inner.setAttribute('fill',wet?'#16304a':'#0f2234');}
/* ---------- sky: ketinggian jelajah ---------- */
const sk=$('#skCam');const cl=[];for(let i=0;i<6;i++)cl.push(S('ellipse',{rx:140,ry:40,fill:'#dde6ee',opacity:.25},sk));const pl=plane(sk,.9);
const th=S('g',{transform:'translate(965 1050) scale(.85)'},sk);S('rect',{x:-30,y:-260,width:60,height:380,rx:30,fill:'#1b2a3a',stroke:INK,'stroke-width':6},th);S('circle',{cx:0,cy:150,r:56,fill:N2C,stroke:INK,'stroke-width':6},th);
const thF=S('rect',{x:-16,y:-200,width:32,height:340,rx:16,fill:N2C},th);const thT=TXT(th,'',0,290,70,N2C);
const alt=TXT(sk,'',300,1300,80,INK);LBL(sk,'ketinggian',300,1340,28,GREY);
const drops=[];for(let i=0;i<8;i++){const g=S('g',{},sk);S('path',{d:'M0 -20 Q14 0 0 14 Q-14 0 0 -20 Z',fill:H2O},g);const f=S('g',{},g);for(let k=0;k<3;k++)S('rect',{x:-3,y:-20,width:6,height:40,fill:INK,transform:`rotate(${k*60})`},f);drops.push({g,f});}
function renderSky(t){const u=seg(t,B.m3,B.beku+1.2);pl.setAttribute('transform',`translate(${lerp(500,560,u)} ${lerp(1250,850,eo(u))}) rotate(${lerp(-12,0,u)}) scale(.9)`);
  cl.forEach((c,i)=>{c.setAttribute('cx',mod(i*230-R*120,1400)-160);c.setAttribute('cy',700+(i%3)*260+u*200);});
  const T=lerp(30,-50,seg(t,B.beku,B.beku+1.5));thT.textContent=Math.round(T)+'°C';const h=(T+50)/80;thF.setAttribute('y',140-340*(.15+.85*h));thF.setAttribute('height',340*(.15+.85*h));
  alt.textContent=Math.round(lerp(0,11000,eo(u))).toLocaleString('id-ID')+' m';
  const fz=seg(t,B.beku+.8,B.beku+1.8);drops.forEach((d,i)=>{d.g.setAttribute('transform',`translate(${180+i*70} ${1150+Math.sin(R*2+i)*10})`);show(d.g,seg(t,B.air,B.air+.5));d.g.firstChild.setAttribute('opacity',1-fz);show(d.f,fz);});}
Object.assign(RENDER,{land:renderLand,tire:renderTire,sky:renderSky});
/* ================= teks ================= */
say('#tOpen',.1,B.isi-.25,.1);slam('#tIsi',B.isi,B.padahal-.25);say('#tUdara',B.padahal,B.repot-.25);slam('#tRepot',B.repot,B.tiga-.25);slam('#tTiga',B.tiga,B.m1-.3);
tag(1,B.m1,B.sol1,B.m2-.3);tag(2,B.m2,B.aturan,B.m3-.3);tag(3,B.m3,B.kering,B.q-.3);
say('#tPsi',B.psi,B.darat-.25);say('#tDarat',B.darat,B.sol1-.25);say('#tKalem',B.sol1,B.m2-.3);
say('#tOks',B.oks,B.rem-.25);say('#tRem',B.rem,B.ledak-.25);slam('#tLedak',B.ledak,B.aturan-.25);say('#tAturan',B.aturan,B.m3-.3);
say('#tAir',B.air,B.beku-.25);say('#tBeku',B.beku,B.kering-.25);say('#tKering',B.kering,B.q-.3);
say('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=plane(layer,.35);return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} ${1330-p*60}) rotate(-6) scale(.35)`);}};}});
