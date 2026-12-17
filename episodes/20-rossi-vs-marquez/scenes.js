/* ===== 20 Rossi vs Márquez — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',YEL='#f2d34a';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);

/* motor balap + pembalap tampak samping, hadap kanan, roda di y=0 */
function bike(p,col,num){const g=S('g',{},p);
  const wheels=[[-150,0],[160,0]].map(([x])=>{const w=S('g',{transform:`translate(${x} -70)`},g);S('circle',{r:70,fill:'#111820'},w);S('circle',{r:44,fill:'#2c3946'},w);const sp=S('path',{d:'M-44 0 H44 M0 -44 V44',stroke:'#5a6b7a','stroke-width':6},w);return sp;});
  S('path',{d:'M-170 -120 L-40 -170 L120 -200 L220 -150 L200 -100 L-60 -90 Z',fill:col},g);
  S('path',{d:'M120 -200 L180 -250 L230 -230 L220 -150 Z',fill:col},g);
  S('path',{d:'M150 -225 L195 -255',stroke:'#bfe8f2','stroke-width':12},g);
  S('ellipse',{cx:40,cy:-140,rx:48,ry:36,fill:INK},g);TXT(g,num,40,-122,50,'#0c192a');
  /* pembalap menunduk */
  S('path',{d:'M-60 -175 Q20 -250 140 -235 L120 -195 Q20 -205 -40 -160 Z',fill:'#1d2a38'},g);
  S('path',{d:'M-40 -165 L-10 -110 L40 -100',stroke:'#1d2a38','stroke-width':34,fill:'none','stroke-linecap':'round'},g);
  S('circle',{cx:150,cy:-250,r:44,fill:col},g);S('path',{d:'M165 -262 h34 v22 h-34 z',fill:'#0c192a'},g);
  return{g,spin(a){wheels.forEach(w=>w.setAttribute('transform',`rotate(${a})`));}};}
function place(a,x,y,s,lean=0){a.g.setAttribute('transform',`translate(${x} ${y}) rotate(${lean}) scale(${s})`);}
function trophy(p,col){const g=S('g',{},p);S('path',{d:'M-40 -120 h80 v20 q0 60 -40 70 q-40 -10 -40 -70 z',fill:col},g);S('path',{d:'M-40 -110 q-30 0 -30 25 q0 25 30 30 M40 -110 q30 0 30 25 q0 25 -30 30',stroke:col,'stroke-width':8,fill:'none'},g);S('rect',{x:-8,y:-30,width:16,height:20,fill:col},g);S('rect',{x:-30,y:-12,width:60,height:12,rx:3,fill:col},g);return g;}

/* ================= DUEL: lintasan ================= */
const duelCam=$('#duelCam');
S('rect',{x:-300,y:1180,width:1680,height:900,fill:'#2b3440'},duelCam);
const kerb=S('g',{},duelCam);for(let i=0;i<30;i++)S('rect',{x:i*80-200,y:1180,width:40,height:26,fill:i%2?INK:'#d0383f'},kerb);
const lines=S('g',{},duelCam);for(let i=0;i<10;i++)S('rect',{y:1520,width:120,height:12,fill:'#5d6b78'},lines);
const bR=bike(duelCam,YEL,'46'),bM=bike(duelCam,RED,'93');
const lR=TXT(duelCam,'ROSSI',290,1720,84,YEL),lM=TXT(duelCam,'MÁRQUEZ',790,1720,84,RED);
const vs=TXT(duelCam,'VS',540,1360,100,MNT);
const bub=S('g',{opacity:0},duelCam);S('path',{d:'M-120 -70 h240 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-150 l-50 44 v-44 h-40 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z',fill:'rgba(6,16,28,.9)',stroke:MNT,'stroke-width':6},bub);[-60,0,60].forEach(x=>S('circle',{cx:x,cy:0,r:14,fill:MNT},bub));
function renderDuel(t){
  const end=t>=B.q,T0=end?B.q:0;
  [...kerb.children].forEach((r,i)=>r.setAttribute('x',((i*80-t*900)%2400+2400)%2400-200));
  [...lines.children].forEach((r,i)=>r.setAttribute('x',((i*260-t*1400)%2600+2600)%2600-300));
  bR.spin(t*900);bM.spin(t*900);
  const iM=eo(seg(t,T0,T0+.8)),iR=eo(seg(t,end?T0+.1:B.gelar10,(end?T0+.1:B.gelar10)+.8));
  const lead=end?Math.sin((t-B.q)*1.5)*60:0;
  place(bM,lerp(1500,780+lead,iM),1460,.8,-6+Math.sin(R*2)*2);
  place(bR,lerp(-700,300-lead,iR),1640,.8,-6+Math.sin(R*2+1)*2);show(bR.g,end?1:seg(t,B.gelar10-.1,B.gelar10+.2));
  show(vs,seg(t,end?T0+.6:B.gelar10+.6,(end?T0+.6:B.gelar10+.6)+.4)*(end?1-seg(t,B.kom,B.kom+.3):1));
  show(lR,seg(t,end?T0+.7:B.gelar10+.7,(end?T0+.7:B.gelar10+.7)+.4));show(lM,seg(t,T0+.6,T0+1));
  const b=end?bk(seg(t,B.kom,B.kom+.5)):0;show(bub,b>0?1:0);bub.setAttribute('transform',`translate(540 1290) scale(${b})`);
  cam(duelCam,540,1380,end?1:lerp(1.1,1,sm(seg(t,0,6))));}

/* ================= RONDE 1: trofi ================= */
const trCam=$('#trCam');
const rowR=S('g',{},trCam),rowM=S('g',{},trCam);
const TR=[],TM=[];
for(let i=0;i<9;i++){const g=trophy(rowR,YEL);TR.push(g);}
for(let i=0;i<10;i++){const g=trophy(rowM,RED);TM.push(g);}
const nR=TXT(trCam,'ROSSI',540,1110,64,YEL),nM=TXT(trCam,'MÁRQUEZ',540,1420,64,RED);
const keyBox=S('g',{},trCam);S('rect',{x:240,y:1530,width:600,height:150,rx:24,fill:'rgba(6,16,28,.85)',stroke:AMB,'stroke-width':5},keyBox);LBL(keyBox,'rekor kelas utama',540,1585,40,GREY);TXT(keyBox,'8 = AGOSTINI',540,1655,70,AMB);
function renderTroph(t){
  TR.forEach((g,i)=>{const a=bk(seg(t,B.rossi9+.2+i*.12,B.rossi9+.6+i*.12));const x=172+i*92;g.setAttribute('transform',`translate(${x} 1270) scale(${a*.82})`);show(g,a>0?(i<2?.45:1):0);});
  TM.forEach((g,i)=>{const a=bk(seg(t,B.marq10+.2+i*.12,B.marq10+.6+i*.12));const x=126+i*92;g.setAttribute('transform',`translate(${x} 1580) scale(${a*.82})`);show(g,a>0?(i<2?.45:1):0);
    g.style.filter=t>B.ago&&i>=2?`drop-shadow(0 0 ${10+6*Math.sin(R*6)}px rgba(255,181,71,.9))`:'';});
  show(nR,seg(t,B.rossi9,B.rossi9+.4));show(nM,seg(t,B.marq10,B.marq10+.4));
  show(keyBox,0);keyBox.setAttribute('transform',`translate(0 ${(1-eo(seg(t,B.ago+.3,B.ago+.8)))*80})`);
  cam(trCam,540,1300,1);}

/* ================= RONDE 2: 89 kemenangan ================= */
const wiCam=$('#wiCam');
const flags=S('g',{},wiCam);const FL=[];for(let i=0;i<89;i++){const g=S('g',{},flags);S('rect',{x:-2,y:-40,width:4,height:40,fill:GREY},g);for(let k=0;k<4;k++)S('rect',{x:2+(k%2)*10,y:-40+Math.floor(k/2)*10,width:10,height:10,fill:(k%2)^(Math.floor(k/2)%2)?'#111':INK},g);FL.push(g);}
const crown=S('g',{},wiCam);S('path',{d:'M-90 40 L-110 -50 L-50 -10 L0 -80 L50 -10 L110 -50 L90 40 Z',fill:AMB},crown);TXT(crown,'REKOR',0,110,70,AMB);
function renderWins(t){
  const n=Math.round(89*eo(seg(t,B.w89+.2,B.w89+2.4)));
  FL.forEach((g,i)=>{const c=i%10,r=Math.floor(i/10);g.setAttribute('transform',`translate(${160+c*82} ${990+r*58})`);show(g,i<n?1:0);});
  const c=bk(seg(t,B.belum,B.belum+.5));crown.setAttribute('transform',`translate(540 ${1590-(1-c)*100}) scale(${c})`);show(crown,c>0?1:0);
  cam(wiCam,540,1300,1);}

/* ================= RONDE 3: garis waktu ================= */
const tiCam=$('#tiCam');
const Y0=1996,Y1=2026,XL=110,XR=970;const X=y=>XL+(y-Y0)/(Y1-Y0)*(XR-XL);
const axis=S('g',{},tiCam);S('rect',{x:XL,y:1640,width:XR-XL,height:6,fill:GREY},axis);[1996,2006,2016,2026].forEach(y=>{S('rect',{x:X(y)-2,y:1630,width:4,height:26,fill:GREY},axis);TXT(axis,String(y),X(y),1700,44,GREY);});
const barR=S('rect',{x:X(1996),y:1230,height:60,rx:30,fill:YEL},tiCam);const lbR=TXT(tiCam,'ROSSI · 26 musim',X(1996),1200,54,YEL,'start');
const barM1=S('rect',{x:X(2008),y:1440,height:60,rx:30,fill:RED},tiCam);const lbM=TXT(tiCam,'MÁRQUEZ',X(2008),1410,54,RED,'start');
const gap=S('rect',{x:X(2020),y:1440,width:X(2025)-X(2020),height:60,fill:'none',stroke:RED,'stroke-width':5,'stroke-dasharray':'14 10'},tiCam);
const crash=S('g',{},tiCam);S('path',{d:'M-30 -30 L30 30 M30 -30 L-30 30',stroke:RED,'stroke-width':14,'stroke-linecap':'round'},crash);
const barM2=S('rect',{x:X(2025),y:1440,height:60,rx:30,fill:RED},tiCam);
const cups=[2025,2026].map(y=>{const g=trophy(tiCam,RED);return{g,y};});
const age=TXT(tiCam,'42',X(2021)+20,1310,70,YEL,'start');
function renderTime(t){
  const r=eo(seg(t,B.r26,B.r26+2));barR.setAttribute('width',(X(2021)-X(1996))*r);show(barR,r>0?1:0);show(lbR,seg(t,B.r26,B.r26+.4));show(age,seg(t,B.r26+2,B.r26+2.4));
  const m=eo(seg(t,B.jatuh-.4,B.jatuh+.8));barM1.setAttribute('width',(X(2020)-X(2008))*m);show(barM1,m>0?1:0);show(lbM,seg(t,B.jatuh-.4,B.jatuh));
  const cr=bk(seg(t,B.jatuh+.9,B.jatuh+1.3));crash.setAttribute('transform',`translate(${X(2020)} 1470) scale(${cr})`);show(crash,cr>0?1:0);
  show(gap,seg(t,B.jatuh+1.6,B.jatuh+2.2));
  const b=eo(seg(t,B.balik,B.balik+.8));barM2.setAttribute('width',(X(2026)-X(2025))*b+0.01);show(barM2,b>0?1:0);
  cups.forEach((c,i)=>{const a=bk(seg(t,B.balik+.8+i*.8,B.balik+1.3+i*.8));c.g.setAttribute('transform',`translate(${X(c.y)+(i?18:-10)} 1420) scale(${a*.8})`);show(c.g,a>0?1:0);});
  cam(tiCam,540,1300,1);}

Object.assign(RENDER,{duel:renderDuel,troph:renderTroph,wins:renderWins,time:renderTime});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tJuara',.1,B.gelar10-.25,.1);say('#tGelar',B.gelar10,B.siapa-.25);
say('#tSiapa',B.siapa,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);
slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.rossi9,B.r2-.3);ronde(2,B.r2,B.w89,B.r3-.3);ronde(3,B.r3,B.r26,B.q-.3);
say('#tR9',B.rossi9,B.marq10-.25);say('#tM10',B.marq10,B.ago-.25);say('#tAgo',B.ago,B.r2-.3);
say('#tW89',B.w89,B.belum-.25);count('#n89',B.w89+.2,2.2,89);say('#tKelas',B.w89+.4,B.belum-.25);slam('#tBelum',B.belum,B.r3-.3);
say('#tR26',B.r26,B.jatuh-.25);say('#tJatuh',B.jatuh,B.balik-.25);say('#tBalik',B.balik,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=bike(layer,YEL,'46'),b=bike(layer,RED,'93');
  return{update(p){const x=lerp(-300,1350,p);a.spin(p*3000);b.spin(p*3000);place(a,x-260,1396,.3);place(b,x,1396,.3);}};}});
