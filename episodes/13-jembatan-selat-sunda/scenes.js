/* ===== 13 Jembatan Selat Sunda — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SEA='#0f3a52',SEA2='#2b6a85',LAND='#2f5a35',LAND2='#3c7a45';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
function sea(p,y,h=700){S('rect',{x:-400,y,width:1880,height:h,fill:SEA},p);const w=S('g',{},p);for(let i=0;i<4;i++)S('path',{d:`M-400 ${y+40+i*55} `+Array.from({length:16},()=>'q60 -12 120 0').join(' '),fill:'none',stroke:SEA2,'stroke-width':4,opacity:.6},w);return w;}
function ferry(p,s=1,col=AMB){const g=S('g',{},p);S('path',{d:'M-110 0 L110 0 L88 36 L-92 36 Z',fill:INK},g);S('rect',{x:-80,y:-38,width:146,height:38,fill:col},g);S('rect',{x:-48,y:-70,width:84,height:32,fill:INK},g);S('rect',{x:14,y:-104,width:18,height:34,fill:'#c8282e'},g);for(let i=0;i<5;i++)S('rect',{x:-70+i*26,y:-28,width:14,height:14,fill:'#0c192a'},g);return g;}
function truck(p){const g=S('g',{},p);S('rect',{x:-44,y:-40,width:62,height:40,fill:'#c9d4de'},g);S('rect',{x:20,y:-30,width:26,height:30,fill:AMB},g);[-30,4,34].forEach(x=>S('circle',{cx:x,cy:2,r:8,fill:'#111'},g));return g;}
/* jembatan gantung: deck dari x1 ke x2 di y, menara di a & b */
function suspension(p,x1,x2,y,a,b,h,col=RED){const g=S('g',{},p);
  const deck=S('rect',{x:x1,y:y-10,width:x2-x1,height:20,fill:col},g);
  [a,b].forEach(x=>S('rect',{x:x-9,y:y-h,width:18,height:h+60,fill:col},g));
  const sag=h*.85,mid=(a+b)/2;
  S('path',{d:`M${x1} ${y-h*.35} Q${(x1+a)/2} ${y-h*.2} ${a} ${y-h} Q${mid} ${y-h+2*sag} ${b} ${y-h} Q${(b+x2)/2} ${y-h*.2} ${x2} ${y-h*.35}`,fill:'none',stroke:col,'stroke-width':6},g);
  for(let x=a+20;x<b;x+=(b-a)/14){const u=(x-a)/(b-a),cy=y-h+sag*4*u*(1-u)*.5*2;S('line',{x1:x,y1:cy,x2:x,y2:y,stroke:col,'stroke-width':2.5,opacity:.8},g);}
  return g;}

/* ================= SELAT (pembuka + penutup) ================= */
const stCam=$('#stCam');
const SY=1280;
sea(stCam,SY);
const jawa=S('path',{d:`M-400 ${SY} L-400 ${SY-60} L180 ${SY-60} Q230 ${SY-50} 250 ${SY} Z`,fill:LAND},stCam);
const sum=S('path',{d:`M1480 ${SY} L1480 ${SY-70} L900 ${SY-70} Q850 ${SY-60} 830 ${SY} Z`,fill:LAND2},stCam);
TXT(stCam,'JAWA',150,SY+110,80,INK);TXT(stCam,'SUMATRA',930,SY+110,80,INK);
const rul=S('g',{},stCam);S('path',{d:`M250 ${SY+180} H830 M250 ${SY+150} v60 M830 ${SY+150} v60`,stroke:MNT,'stroke-width':6},rul);TXT(rul,'±30 km',540,SY+260,70,MNT);
const trucks=[];for(let i=0;i<7;i++){const t=truck(stCam);trucks.push(t);}
const fr=ferry(stCam,1);
const bridge=suspension(stCam,180,900,SY-100,330,750,200);
const clip=S('clipPath',{id:'bclip'},defs);const clipR=S('rect',{x:0,y:0,width:0,height:1920},clip);bridge.setAttribute('clip-path','url(#bclip)');
const lb=S('g',{},stCam);
function renderStrait(t){
  const end=t>=B.q;
  trucks.forEach((k,i)=>{const x=170-i*85+((t-B.truk)>0&&!end?Math.min(0,0):0);k.setAttribute('transform',`translate(${x} ${SY-60})`);show(k,end?0:seg(t,B.truk+i*.12,B.truk+i*.12+.3));});
  const fx=lerp(300,780,(Math.sin(R*.6)+1)/2);fr.setAttribute('transform',`translate(${fx} ${SY+10}) scale(.7)`);show(fr,end?1:seg(t,B.truk,B.truk+.5));
  show(rul,(end?0:seg(t,.4,1))*(1-seg(t,B.rencana,B.rencana+.4)));
  const bp=end?1:eo(seg(t,B.nama,B.p29+1.6));clipR.setAttribute('width',180+bp*740);show(bridge,end?1:seg(t,B.nama,B.nama+.2));
  show(lb,end?0:seg(t,B.p29,B.p29+.4));
  const sw=end?Math.sin((t-B.q)*4):0;
  bridge.style.filter=end&&sw>.3?'drop-shadow(0 0 16px rgba(255,107,90,.9))':'';fr.style.filter=end&&sw<-.3?'drop-shadow(0 0 16px rgba(255,181,71,.9))':'';
  cam(stCam,540,1180,end?1:lerp(1.08,1,sm(seg(t,0,5))));}

/* ================= MASALAH 1: kapal besar & bentang ================= */
const spCam=$('#spCam');
const DY=1060;
sea(spCam,1260);
const spB=suspension(spCam,-300,1380,DY,90,990,330);
const ship=S('g',{},spCam);S('path',{d:'M-330 0 L330 0 L280 80 L-300 80 Z',fill:'#1f2d3a'},ship);
const cols=['#e5484d',AMB,MNT,'#5b8def','#c9d4de'];for(let r=0;r<3;r++)for(let c=0;c<9;c++)S('rect',{x:-280+c*58,y:-40-r*40,width:54,height:36,fill:cols[(r*3+c)%5]},ship);
S('rect',{x:220,y:-200,width:70,height:200,fill:INK},ship);
const arr=S('g',{},spCam);S('path',{d:`M90 ${DY+110} H990 M90 ${DY+80} v60 M990 ${DY+80} v60`,stroke:AMB,'stroke-width':7},arr);TXT(arr,'3,3 km',540,DY+90,80,AMB);
const bars=S('g',{},spCam);const barA=S('rect',{x:140,y:1330,width:0,height:70,rx:10,fill:AMB},bars),barR=S('rect',{x:140,y:1450,width:0,height:70,rx:10,fill:RED},bars);
const blA=TXT(bars,'rencana JSS · 3.300 m',140,1315,48,AMB,'start'),blR=TXT(bars,'rekor dunia · 2.023 m',140,1435,48,RED,'start');
function renderSpan(t){
  const sx=lerp(1500,-500,seg(t,B.pelayaran,B.bentang+2));ship.setAttribute('transform',`translate(${sx} 1270) scale(.75)`);
  show(arr,seg(t,B.bentang,B.bentang+.5));
  const bp=t>=B.padahal;show(bars,bp?1:0);barA.setAttribute('width',800*eo(seg(t,B.padahal,B.padahal+.8)));barR.setAttribute('width',800*2023/3300*eo(seg(t,B.dua,B.dua+.8)));
  show(blR,seg(t,B.dua,B.dua+.4));
  cam(spCam,540,1100,1);}

/* ================= MASALAH 2: gempa + Krakatau ================= */
const qkCam=$('#qkCam');
const QY=1240;
const qSea=sea(qkCam,QY);
const qB=suspension(qkCam,-200,700,QY-120,60,560,240);
const volc=S('g',{},qkCam);S('path',{d:`M720 ${QY} L860 ${QY-230} L900 ${QY-230} L1040 ${QY} Z`,fill:'#4a3a33'},volc);S('path',{d:`M860 ${QY-230} L880 ${QY-180} L900 ${QY-230}`,fill:RED},volc);
const smoke=[0,1,2,3].map(i=>S('circle',{cx:880,cy:QY-260,r:30,fill:'#6b7480',opacity:.6},qkCam));
TXT(qkCam,'ANAK KRAKATAU',860,QY+80,48,INK);
const dist=S('g',{},qkCam);S('path',{d:`M570 ${QY-160} H830`,stroke:MNT,'stroke-width':6,'stroke-dasharray':'18 12'},dist);TXT(dist,'±40 km',700,QY-180,56,MNT);
const rings=[0,1,2].map(()=>S('circle',{cx:400,cy:QY+260,r:10,fill:'none',stroke:RED,'stroke-width':6},qkCam));
const wave=S('path',{d:'',fill:SEA2,opacity:.9},qkCam);
const icons=S('g',{},qkCam);[['GEMPA',220,RED],['TSUNAMI',540,MNT],['GUNUNG API',860,AMB]].forEach(([s,x,c],i)=>{const g=S('g',{id:'qi'+i},icons);S('rect',{x:x-150,y:1530,width:300,height:90,rx:16,fill:'rgba(5,12,22,.6)',stroke:c,'stroke-width':5},g);TXT(g,s,x,1595,56,c);});
function renderQuake(t){
  const shake=t>=B.gempa&&t<B.r3?Math.sin(R*55)*6*seg(t,B.gempa,B.gempa+.3):0;
  qB.setAttribute('transform',`translate(${shake} ${Math.cos(R*47)*shake*.5})`);
  rings.forEach((r,i)=>{const ph=((t-B.gempa)*.9+i/3)%1;r.setAttribute('r',20+ph*420);show(r,t>=B.gempa?(1-ph)*.8:0);});
  smoke.forEach((s,i)=>{const ph=(R*.4+i/4)%1;s.setAttribute('cy',QY-260-ph*300);s.setAttribute('cx',880+ph*80);s.setAttribute('r',30+ph*50);show(s,(1-ph)*.7*seg(t,B.krakatau,B.krakatau+.6));});
  show(volc,seg(t,B.krakatau,B.krakatau+.6));show(dist,seg(t,B.krakatau+1.4,B.krakatau+1.9));
  const wv=eo(seg(t,B.tsunami,B.tsunami+1.2))*(1-seg(t,B.r3-.6,B.r3));
  wave.setAttribute('d',`M-400 ${QY+40} Q100 ${QY-40-200*wv} 600 ${QY+40-60*wv} T1480 ${QY+40} V${QY+200} H-400 Z`);
  [0,1,2].forEach(i=>show($('#qi'+i),seg(t,B.kuat+i*.6,B.kuat+i*.6+.3)));
  cam(qkCam,540,1150,1);}

/* ================= MASALAH 3: biaya → kapal ================= */
const mnCam=$('#mnCam');
const coins=S('g',{},mnCam);const COIN=[];for(let c=0;c<5;c++)for(let r=0;r<12;r++){const g=S('g',{},coins);S('ellipse',{cx:230+c*155,cy:1440-r*34,rx:62,ry:20,fill:r%2?'#e0a43a':AMB,stroke:'#8a5a12','stroke-width':3},g);COIN.push({g,c,r});}
const stamp=S('g',{},mnCam);S('rect',{x:220,y:1060,width:640,height:200,rx:20,fill:'none',stroke:RED,'stroke-width':14},stamp);TXT(stamp,'BATAL',540,1205,140,RED);
const mSea=S('g',{},mnCam);sea(mSea,1260);S('rect',{x:-400,y:1200,width:560,height:70,fill:LAND},mSea);S('rect',{x:920,y:1200,width:560,height:70,fill:LAND2},mSea);TXT(mSea,'MERAK',130,1350,56,INK);TXT(mSea,'BAKAUHENI',920,1350,56,INK);
const fleet=[0,1,2,3,4].map(i=>ferry(mnCam));
const clock=S('g',{},mnCam);S('circle',{cx:540,cy:1060,r:110,fill:'rgba(5,12,22,.6)',stroke:MNT,'stroke-width':10},clock);const hand=S('line',{x1:540,y1:1060,x2:540,y2:970,stroke:AMB,'stroke-width':12,'stroke-linecap':'round'},clock);S('circle',{cx:540,cy:1060,r:12,fill:INK},clock);
function renderMoney(t){
  const lvl=t<B.triliun?0:(t<B.triliun+1.8?lerp(0,100/225,eo(seg(t,B.triliun,B.triliun+.8))):lerp(100/225,1,eo(seg(t,B.triliun+1.8,B.triliun+2.8))));
  const n=Math.round(lvl*60),fade=1-seg(t,B.pilihan,B.pilihan+.5);
  COIN.forEach((k,i)=>show(k.g,(k.r*5+k.c<n?1:0)*fade));
  const sb=bk(seg(t,B.batal+.3,B.batal+.8));stamp.setAttribute('transform',`translate(540 1160) rotate(-12) scale(${sb}) translate(-540 -1160)`);show(stamp,sb>0?fade:0);
  const sp=seg(t,B.pilihan,B.pilihan+.6);show(mSea,sp);
  fleet.forEach((f,i)=>{const on=seg(t,B.kapal+i*.25,B.kapal+i*.25+.4)*(i<2||t>B.menit?1:0),ph=((t-B.kapal)*.12+i/5)%1,dir=i%2;const x=dir?lerp(160,920,ph):lerp(920,160,ph);
    f.setAttribute('transform',`translate(${x} ${1250+(i%3)*40}) scale(${.55} ${.55})`);show(f,on*sp);});
  show(clock,seg(t,B.menit,B.menit+.4));hand.setAttribute('transform',`rotate(${(t-B.menit)*120} 540 1060)`);
  cam(mnCam,540,1180,1);}

Object.assign(RENDER,{strait:renderStrait,span:renderSpan,quake:renderQuake,money:renderMoney});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#t30',.1,B.kenapa-.25,.1);say('#tTruk',B.truk,B.kenapa-.25);
say('#tKenapa',B.kenapa,B.rencana-.25);
say('#tJSS',B.nama,B.tiga-.25);pop('#t29',B.p29,B.tiga-.25);count('#n29',B.p29,1.4,29);
slam('#tTiga',B.tiga,B.r1-.3);
ronde(1,B.r1,B.pelayaran,B.r2-.3);ronde(2,B.r2,B.gempa,B.r3-.3);ronde(3,B.r3,B.naik,B.q-.3);
say('#tJalur',B.pelayaran,B.bentang-.25);say('#tBentang',B.bentang,B.padahal-.25);say('#tRekor',B.padahal,B.r2-.3);
say('#tGempa',B.gempa,B.kuat-.25);say('#tKrak',B.krakatau,B.kuat-.25);say('#tTiga2',B.kuat,B.r3-.3);
say('#tBiaya',B.naik,B.batal-.25);say('#tBiaya2',B.naik+.4,B.batal-.25);
count('#nBiaya',B.triliun,.8,100);tl.add(()=>{},B.triliun+1.8);
{const o={v:100};tl.fromTo(o,{v:100},{v:225,duration:1,ease:'power2.out',onUpdate:()=>{$('#nBiaya').textContent=Math.round(o.v);}},B.triliun+1.8);}
slam('#tBatal',B.batal,B.pilihan-.25);say('#tPilih',B.pilihan,B.menit-.25);
say('#tMenit',B.menit,B.q-.3);pop('#tDuaJam',B.nyebrang,B.q-.3);
say('#tPilihan',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const f=ferry(layer);
  return{update(p){f.setAttribute('transform',`translate(${lerp(-300,1380,p)} 1390) scale(.6)`);}};}});
