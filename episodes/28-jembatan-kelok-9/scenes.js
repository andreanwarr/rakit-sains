/* ===== 28 Jembatan Kelok 9 — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',ROAD='#d7dee5';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const glowF=S('filter',{id:'gl',x:'-30%',y:'-30%',width:'160%',height:'160%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);

/* ================= TAMPAK ATAS: bukit, jalan zig-zag, jembatan meliuk ================= */
const tp=$('#tpCam');
S('rect',{x:-400,y:680,width:1900,height:1200,fill:'#2f5a3c'},tp);
for(let k=0;k<9;k++){let d='';for(let x=-400;x<=1500;x+=40)d+=(d?' L':'M')+`${x} ${760+k*72+Math.sin(x*.008+k)*30}`;S('path',{d,fill:'none',stroke:'#3e7050','stroke-width':4},tp);}
/* jalan lama: 9 tikungan */
const Y0=800,STEP=60;let od=`M120 ${Y0}`;
for(let i=0;i<9;i++){const y=Y0+i*STEP,l=i%2===0;od+=l?` L860 ${y} A35 35 0 0 1 860 ${y+STEP}`:` L220 ${y} A35 35 0 0 0 220 ${y+STEP}`;}
od+=` L960 ${Y0+9*STEP}`;
const oldR=S('path',{d:od,fill:'none',stroke:'#8a7a62','stroke-width':22,'stroke-linejoin':'round'},tp);
const oldHi=S('path',{d:od,fill:'none',stroke:RED,'stroke-width':30,opacity:0,'stroke-linejoin':'round'},tp);
const turns=S('g',{},tp);for(let i=0;i<9;i++){const y=Y0+i*STEP+STEP/2,l=i%2===0;const g=S('g',{transform:`translate(${l?915:165} ${y})`},turns);S('circle',{r:24,fill:AMB},g);TXT(g,String(i+1),0,12,32,'#0c192a');}
/* jembatan baru: S halus */
const nd=`M60 ${Y0-60} C 600 ${Y0-80} 1000 880 760 1000 C 520 1120 80 1080 300 1220 C 460 1320 900 1290 1020 ${Y0+9*STEP+30}`;
const brGlow=S('path',{d:nd,fill:'none',stroke:MNT,'stroke-width':70,filter:'url(#gl)',opacity:.4,pathLength:1},tp);
const br=S('path',{d:nd,fill:'none',stroke:ROAD,'stroke-width':44,'stroke-linecap':'round',pathLength:1},tp);
const segs=S('g',{},tp);const SEG=[];for(let i=0;i<6;i++){const a=.04+i*.16,l=.1;SEG.push(S('path',{d:nd,fill:'none',stroke:MNT,'stroke-width':46,pathLength:1,'stroke-dasharray':`${l} 2`,'stroke-dashoffset':-a},segs));}
const trucks=S('g',{},tp);const TK=[];for(let i=0;i<6;i++){const g=S('g',{},trucks);S('rect',{x:-26,y:-14,width:52,height:28,rx:5,fill:i%2?AMB:INK},g);S('rect',{x:16,y:-12,width:14,height:24,rx:3,fill:'#0c192a'},g);TK.push({g,o:i/6});}
const cars=S('g',{},tp);const CR=[];for(let i=0;i<6;i++){const g=S('g',{},cars);S('rect',{x:-20,y:-11,width:40,height:22,rx:6,fill:[MNT,INK,AMB][i%3]},g);CR.push({g,o:i/6});}
const wTag=S('g',{},tp);S('rect',{x:-150,y:-44,width:300,height:88,rx:18,fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':4},wTag);TXT(wTag,'↔ 13,5 m',0,18,56,MNT);
function ptOn(path,u){const L=path.getTotalLength();const p=path.getPointAtLength(L*clamp(u));const q=path.getPointAtLength(Math.min(L,L*clamp(u)+2));return[p.x,p.y,Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI];}
function renderTop(t){
  const end=t>=B.req;
  const bp=end?1:t<B.m1?eo(seg(t,B.skrg+.2,B.skrg+2.2)):t<B.solusi1?0:eo(seg(t,B.solusi1+.2,B.solusi1+2.2));
  [br,brGlow].forEach(e=>{e.setAttribute('stroke-dasharray','1 1');e.setAttribute('stroke-dashoffset',1-bp);});
  show(turns,!end&&t>=.4&&t<B.skrg?1:(t>=B.belanda&&t<B.solusi1?1:0));
  [...turns.children].forEach((g,i)=>{const k=bk(seg(t,(t<B.skrg?.4:B.belanda)+i*.12,(t<B.skrg?.8:B.belanda+.4)+i*.12));g.setAttribute('transform',g.getAttribute('transform').replace(/ scale\([^)]*\)/,'')+` scale(${k})`);});
  oldHi.setAttribute('opacity',t>=B.belanda&&t<B.solusi1?.35+.25*Math.sin(R*5):0);
  /* truk merayap di jalan lama, mobil lancar di jembatan */
  const slow=t>=B.utama&&t<B.solusi1?.012:.02;
  TK.forEach(k=>{const [x,y,a]=ptOn(oldR,mod(R*slow+k.o,1));k.g.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`);});show(trucks,end||t<B.solusi1+2||t<B.m2?1:.4);
  CR.forEach(c=>{const [x,y,a]=ptOn(br,mod(R*.06+c.o,1));c.g.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`);});show(cars,bp>.98&&(t<B.m1||t>B.solusi1+2.2||end)?1:0);
  SEG.forEach((s,i)=>show(s,!end&&t>=B.kontur&&t<B.m3?seg(t,B.kontur+.3+i*.3,B.kontur+.5+i*.3)*(.6+.4*Math.sin(R*4+i)):0));
  const wb=bk(seg(t,B.lebar+.2,B.lebar+.7))*(1-seg(t,B.m3-.3,B.m3));show(wTag,wb>0?1:0);wTag.setAttribute('transform',`translate(760 1000) scale(${wb})`);
  let cx=540,cy=1010,z=1;
  if(!end&&t>=B.m1&&t<B.solusi1){const u=sm(seg(t,B.m1,B.belanda+1));z=lerp(1,1.12,u);cy=lerp(1010,1050,u);}
  if(!end&&t>=B.lebar&&t<B.m3){const u=sm(seg(t,B.lebar,B.lebar+1));z=lerp(1,1.7,u);cx=lerp(540,760,u);cy=lerp(1010,1000,u);}
  cam(tp,cx,cy,z);}

/* ================= SAMPING: sungai, pilar, gerusan, groundsill ================= */
const sd=$('#sdCam');const BED=1330,WTR=1200,PX=420;
S('rect',{x:-300,y:600,width:1700,height:1400,fill:'#1b3346',opacity:0},sd);
const water=S('path',{fill:'#2a7db0',opacity:.85},sd);
const bed=S('path',{fill:'#6b5a3a'},sd);
const gsW=S('rect',{x:790,width:90,rx:6,fill:'#9fa8b0'},sd);
const pil=S('g',{},sd);S('rect',{x:PX-40,y:820,width:80,height:BED-820+20,fill:'#c9d3dc'},pil);S('rect',{x:PX-90,y:BED+10,width:180,height:40,fill:'#aab6c2'},pil);
S('rect',{x:-200,y:790,width:1500,height:36,rx:6,fill:ROAD},sd);S('rect',{x:-200,y:826,width:1500,height:14,fill:'#9fb3c6'},sd);
const arr=S('g',{},sd);const AR=[];for(let i=0;i<8;i++)AR.push(S('path',{d:'M-30 0 H30 M14 -14 L30 0 L14 14',stroke:INK,'stroke-width':6,fill:'none','stroke-linecap':'round'},arr));
const grains=S('g',{},sd);const GR=[];for(let i=0;i<14;i++)GR.push(S('circle',{r:6,fill:'#c9a86a'},grains));
const gsLbl=S('g',{},sd);S('rect',{x:720,y:BED+60,width:220,height:64,rx:14,fill:MNT},gsLbl);LBL(gsLbl,'groundsill',830,BED+104,34,'#0c192a');
const hole=S('g',{},sd);LBL(hole,'tergerus!',PX,BED+120,40,RED);
function renderSide(t){
  const scour=t<B.gs?eo(seg(t,B.arus+.3,B.gs)):lerp(1,0,eo(seg(t,B.gs+1.6,B.resmi+1)));
  const gsH=eo(seg(t,B.gs+.3,B.gs+1.4))*100;
  let b=`M-300 ${BED}`;for(let x=-300;x<=1400;x+=20){let y=BED;const dx=x-PX;if(Math.abs(dx)<170&&Math.abs(dx)>40)y+=scour*70*Math.cos(dx/170*Math.PI/2);b+=` L${x} ${y}`;}bed.setAttribute('d',b+' L1400 2100 L-300 2100 Z');
  gsW.setAttribute('y',BED-gsH);gsW.setAttribute('height',gsH+10);show(gsW,gsH>1?1:0);
  const lvl=WTR-gsH*.5;let w=`M-300 ${BED} L-300 ${lvl}`;for(let x=-300;x<=1400;x+=30)w+=` L${x} ${(x<830?lvl:WTR)+Math.sin(R*3+x*.03)*5}`;water.setAttribute('d',w+` L1400 ${BED} Z`);
  const sp=t<B.gs?1:lerp(1,.35,seg(t,B.gs+.3,B.gs+1.6));
  AR.forEach((a,i)=>{const x=mod(i*190+R*260*sp,1500)-200;a.setAttribute('transform',`translate(${x} ${WTR+60+(i%2)*40}) scale(${.7+.5*sp})`);show(a,.8);});
  GR.forEach((g,i)=>{const ph=mod(R*.8+i/14,1);g.setAttribute('cx',PX+60+ph*500+(i%3)*20);g.setAttribute('cy',BED+10-Math.sin(ph*Math.PI)*60);show(g,scour>.1&&t<B.gs+1.6?(1-ph):0);});
  show(gsLbl,seg(t,B.gs+1,B.gs+1.4));show(hole,scour>.6&&t<B.gs?1:0);
  cam(sd,540,1080,1);}

Object.assign(RENDER,{top:renderTop,side:renderSide});

/* ================= teks ================= */
say('#tOpen',.1,B.skrg-.25,.1);say('#tNama',B.skrg,B.lurus-.25);pop('#tSumbar',B.skrg+1.2,B.lurus-.25);
slam('#tLurus',B.lurus,B.tiga-.25);slam('#tTiga',B.tiga,B.m1-.3);
tag(1,B.m1,B.solusi1,B.m2-.3);tag(2,B.m2,B.kontur,B.m3-.3);tag(3,B.m3,B.gs,B.req-.3);
say('#tBelanda',B.belanda,B.utama-.25);say('#tUtama',B.utama,B.solusi1-.25);count('#n10k',B.utama+.6,1.4,10000,v=>Math.round(v).toLocaleString('id-ID'));say('#tSol1',B.solusi1,B.m2-.3);
say('#tMedan',B.medan,B.kontur-.25);say('#tKontur',B.kontur,B.lebar-.25);count('#n6',B.kontur+.3,1.8,6);say('#tLebar',B.lebar,B.m3-.3);
say('#tArus',B.arus,B.gs-.25);say('#tGs',B.gs,B.resmi-.25);say('#tResmi',B.resmi,B.req-.3);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('path',{d:'M-160 0 Q-80 -30 0 0 Q80 30 160 0',stroke:ROAD,'stroke-width':18,fill:'none'},g);[-100,0,100].forEach(x=>S('rect',{x:x-6,y:4,width:12,height:60,fill:GREY},g));
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1380)`);}};}});
