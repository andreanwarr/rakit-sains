/* ===== 30 HP dicas 100 atau 80 — kiri tim 100 (amber), kanan tim 80 (mint) ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',DK='#0c192a';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function phone(p,x,y,col){const g=S('g',{transform:`translate(${x} ${y})`},p);
  S('rect',{x:-150,y:-280,width:300,height:560,rx:44,fill:'#1b2a3a',stroke:'#5d7286','stroke-width':6},g);
  S('rect',{x:-128,y:-252,width:256,height:504,rx:28,fill:'#08121e'},g);S('rect',{x:-36,y:-266,width:72,height:10,rx:5,fill:'#5d7286'},g);
  const o={g};o.pct=TXT(g,'20%',0,-60,110,INK);
  S('rect',{x:-90,y:10,width:170,height:80,rx:14,fill:'none',stroke:INK,'stroke-width':6},g);S('rect',{x:82,y:34,width:14,height:32,rx:4,fill:INK},g);
  o.bar=S('rect',{x:-80,y:20,width:30,height:60,rx:8,fill:col},g);
  o.bolt=S('path',{d:'M8 -14 L-14 14 H2 L-6 40 L18 8 H2 Z',fill:INK,transform:'translate(0 160) scale(1.6)'},g);
  o.cap=S('path',{d:'M-90 50 H90',stroke:col,'stroke-width':8,'stroke-dasharray':'14 10'},g);o.lab=LBL(g,'',0,-185,34,col);return o;}
/* ---------- ph: dua hp ngecas ---------- */
const ph=$('#phCam');
const P=[{x:290,tgt:100,col:AMB,name:'TIM 100'},{x:790,tgt:80,col:MNT,name:'TIM 80'}];
P.forEach(o=>{Object.assign(o,phone(ph,o.x,1010,o.col));o.lab.textContent=o.name;o.cap.setAttribute('transform',`translate(${-80+160*o.tgt/100-90} 0)`);});
const plug=S('g',{},ph);P.forEach(o=>{S('path',{d:`M${o.x} 1290 V1360 Q${o.x} 1400 ${o.x+60} 1400 H1080`,stroke:'#5d7286','stroke-width':12,fill:'none'},plug);});
/* bar daya tahan (ronde 1) */
const life=S('g',{},ph);const LF=P.map((o,i)=>{const y=1640+i*110;LBL(life,o.name,120,y+12,34,o.col,'start');S('rect',{x:300,y:y-22,width:660,height:44,rx:22,fill:'rgba(255,255,255,.08)'},life);
  return{r:S('rect',{x:300,y:y-22,width:0,height:44,rx:22,fill:o.col},life),t:LBL(life,'',960,y-34,30,INK,'end'),max:660*o.tgt/100,lbl:o.tgt===100?'±1 hari penuh':'±80% hari'};});
const crown=S('g',{},ph);S('path',{d:'M-50 20 L-50 -20 L-25 5 L0 -30 L25 5 L50 -20 L50 20 Z',fill:AMB},crown);
function chg(t,o){if(t<B.atau-.2)return 20+60*seg(t,.2,B.atau-.2);return Math.min(o.tgt,80+20*seg(t,B.atau,B.ternyata));}
function renderPh(t){const end=t>=B.q;
  P.forEach((o,i)=>{let v=end?o.tgt:chg(t,o);if(t>=B.kap&&!end){v=o.tgt;}
    o.pct.textContent=Math.round(v)+'%';o.bar.setAttribute('width',150*v/100);o.bar.setAttribute('fill',v>=100?AMB:o.col);
    show(o.bolt,t<B.kap||end?.5+.5*Math.sin(R*6+i):0);show(o.cap,t>=B.atau&&o.tgt===80?1:0);
    const pick=end?(.5+.5*Math.sin(R*4+i*Math.PI)):1;o.g.setAttribute('transform',`translate(${o.x} ${1010+(end?Math.sin(R*3+i*2)*10:0)}) scale(${end?.92+.08*pick:1})`);});
  show(plug,t<B.kap?1:0);
  const L=seg(t,B.kap+.2,B.kap+1.6);show(life,seg(t,B.kap,B.kap+.3)*(1-seg(t,B.r2-.3,B.r2)));LF.forEach(l=>{l.r.setAttribute('width',Math.max(44,l.max*eo(L)));l.t.textContent=L>.95?l.lbl:'';});
  const c=bk(seg(t,B.p100,B.p100+.5))*(1-seg(t,B.r2-.3,B.r2));show(crown,c>0?1:0);crown.setAttribute('transform',`translate(290 690) scale(${c*1.3})`);
  ph.setAttribute('transform',`translate(540 960) scale(${t<B.adu?lerp(1.08,1,seg(t,0,B.adu)):1}) translate(-540 -960)`);}
/* ---------- cell: di dalam baterai ---------- */
const ce=$('#ceCam');
S('rect',{x:80,y:700,width:920,height:640,rx:30,fill:'#0f2234',stroke:'#2b4a66','stroke-width':6},ce);
LBL(ce,'katoda',250,750,32,GREY);LBL(ce,'anoda (grafit)',760,750,32,GREY);
S('rect',{x:520,y:780,width:8,height:520,fill:'#2b4a66'},ce);
const SL=[];for(let r=0;r<6;r++){S('rect',{x:600,y:800+r*84,width:340,height:10,rx:4,fill:'#3c556e'},ce);S('rect',{x:600,y:850+r*84,width:340,height:10,rx:4,fill:'#3c556e'},ce);
  for(let c=0;c<5;c++)SL.push({x:630+c*70,y:830+r*84,k:r*5+c});}
SL.sort((a,b)=>rnd(a.k+11)-rnd(b.k+11));
const IONS=SL.map((s,i)=>({...s,el:S('circle',{r:17,fill:MNT},ce),sx:180+rnd(i+3)*260,sy:820+rnd(i+7)*460}));
const plate=S('g',{},ce);const PL=[];for(let i=0;i<14;i++)PL.push(S('circle',{r:20,fill:'#b9c3cc',stroke:'#7d8a96','stroke-width':3},plate));
const hudC=S('g',{transform:'translate(540 1640)'},ce);S('rect',{x:-420,y:-110,width:840,height:220,rx:24,fill:'rgba(6,16,28,.88)'},hudC);
LBL(hudC,'terisi',-260,-40,32,GREY);const cFill=TXT(hudC,'60%',-260,50,96,INK);
LBL(hudC,'kapasitas maksimal',190,-40,32,GREY);const cCap=TXT(hudC,'100%',190,50,96,MNT);
function renderCell(t){const f=lerp(.6,1,seg(t,B.penuh,B.penuh+3.2));const n=Math.round(IONS.length*f);
  IONS.forEach((o,i)=>{const u=i<n?eo(seg(t,B.penuh-1+i*.06,B.penuh-.4+i*.06)):0;const wob=Math.sin(R*5+i)*(1-u)*6;
    o.el.setAttribute('cx',lerp(o.sx,o.x,u)+wob);o.el.setAttribute('cy',lerp(o.sy,o.y,u));o.el.setAttribute('fill',u>=1?'#5fb6a8':MNT);});
  const full=f>=1;S;$('#ceCam');
  const pp=seg(t,B.ion,B.ion+2.4);PL.forEach((c,i)=>{const u=eo(seg(pp,i/18,i/18+.3));c.setAttribute('cx',lerp(330,585+(i%2)*14,u));c.setAttribute('cy',lerp(1300-i*20,1290-i*36,u));show(c,u>0?1:0);});
  cFill.textContent=Math.round(f*100)+'%';cFill.setAttribute('fill',f>=1?AMB:INK);
  const cap=100-8*seg(t,B.ion+.8,B.p80);cCap.textContent=Math.round(cap)+'%';cCap.setAttribute('fill',cap<99.5?AMB:MNT);
  ce.setAttribute('transform',`translate(540 1020) scale(${lerp(1.15,1,eo(seg(t,B.r2,B.r2+1.2)))}) translate(-540 -1020)`);}
/* ---------- heat: hp + termometer ---------- */
const ht=$('#htCam');const HPH=phone(ht,380,1010,AMB);HPH.lab.textContent='';
const pad=S('g',{},ht);S('rect',{x:-110,y:-50,width:220,height:100,rx:50,fill:'#3a4d61'},pad);S('rect',{x:-70,y:-8,width:50,height:16,rx:4,fill:INK},pad);S('rect',{x:-53,y:-25,width:16,height:50,rx:4,fill:INK},pad);
S('circle',{cx:50,cy:-12,r:12,fill:RED},pad);S('circle',{cx:75,cy:12,r:12,fill:MNT},pad);
const car=S('g',{},ht);S('path',{d:'M-200 40 Q-180 -40 -80 -50 H80 Q180 -40 200 40 Z',fill:'#3a4d61'},car);S('rect',{x:-200,y:40,width:400,height:40,rx:10,fill:'#2b3b4c'},car);
const sun=S('g',{},car);S('circle',{cx:330,cy:-20,r:46,fill:AMB},sun);for(let k=0;k<8;k++)S('rect',{x:-4,y:-86,width:8,height:26,rx:4,fill:AMB,transform:`translate(330 -20) rotate(${k*45})`},sun);
const th=S('g',{transform:'translate(800 1000)'},ht);S('rect',{x:-30,y:-260,width:60,height:400,rx:30,fill:'#1b2a3a',stroke:INK,'stroke-width':6},th);S('circle',{cx:0,cy:170,r:58,fill:'#1b2a3a',stroke:INK,'stroke-width':6},th);
const thB=S('circle',{cx:0,cy:170,r:42,fill:MNT},th),thF=S('rect',{x:-16,y:0,width:32,height:160,rx:16,fill:MNT},th);const thT=TXT(th,'30°',0,300,70,INK);
const HW=[];for(let i=0;i<5;i++)HW.push(S('path',{d:'M0 0 q14 -20 0 -40 q-14 -20 0 -40',stroke:RED,'stroke-width':8,fill:'none','stroke-linecap':'round'},ht));
const tog=S('g',{transform:'translate(380 1165)'},ht);S('rect',{x:-128,y:-60,width:256,height:150,rx:16,fill:'#132538'},tog);LBL(tog,'Batas 80%',-100,-10,30,INK,'start');
const tgBg=S('rect',{x:40,y:20,width:80,height:44,rx:22,fill:'#3c556e'},tog),tgK=S('circle',{cx:62,cy:42,r:18,fill:INK},tog);LBL(tog,'pengisian',-100,52,26,GREY,'start');
function renderHeat(t){const hot=t<B.fitur;const T=hot?lerp(30,47,seg(t,B.r3,B.game+1.5)):lerp(47,32,seg(t,B.fitur,B.fitur+2));
  const v=hot?100:Math.max(80,100-20*seg(t,B.fitur+.5,B.fitur+1.6));HPH.pct.textContent=Math.round(v)+'%';HPH.bar.setAttribute('width',150*v/100);HPH.bar.setAttribute('fill',hot?AMB:MNT);show(HPH.bolt,t<B.fitur?.6+.4*Math.sin(R*6):0);show(HPH.cap,0);
  const h=(T-30)/17;thF.setAttribute('y',160-160*h-80*h);thF.setAttribute('height',160+240*h-80);const cl=T>40?RED:T>35?AMB:MNT;thF.setAttribute('fill',cl);thB.setAttribute('fill',cl);thT.textContent=Math.round(T)+'°C';
  HW.forEach((w,k)=>{const ph=mod(R*1.2+k/5,1);w.setAttribute('transform',`translate(${270+k*55} ${740-ph*60})`);show(w,hot?(1-ph)*clamp((T-34)/6):0);});
  const g1=seg(t,B.game,B.game+.4)*(1-seg(t,B.game+2.2,B.game+2.6)),g2=seg(t,B.game+2.2,B.game+2.6)*(1-seg(t,B.fitur-.3,B.fitur));
  show(pad,g1);pad.setAttribute('transform',`translate(380 1345) rotate(${Math.sin(R*14)*5}) scale(${.45+.25*g1})`);
  show(car,g2);car.setAttribute('transform',`translate(330 1345) scale(${.4+.15*g2})`);
  const on=seg(t,B.fitur+.2,B.fitur+.5);show(tog,seg(t,B.fitur-.1,B.fitur+.2));tgK.setAttribute('cx',62+40*on);tgBg.setAttribute('fill',on>.5?MNT:'#3c556e');
  HPH.pct.setAttribute('y',t>=B.fitur?-120:-60);
  ht.setAttribute('transform',`translate(${Math.sin(R*40)*(hot?clamp((T-40)/7)*4:0)} 0)`);}
Object.assign(RENDER,{ph:renderPh,cell:renderCell,heat:renderHeat});
/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tAB',.1,B.ternyata-.25,.1);say('#tDalam',B.ternyata,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.kap,B.r2-.3);ronde(2,B.r2,B.penuh,B.r3-.3);ronde(3,B.r3,B.rusak,B.q-.3);
say('#tKuat',B.kap,B.p100-.25);slam('#tP100',B.p100,B.r2-.3);
say('#tSempit',B.penuh,B.ion-.25);say('#tLogam',B.ion,B.p80-.25);slam('#tP80',B.p80,B.r3-.3);
say('#tPanas',B.rusak,B.game-.25);say('#tGame',B.game,B.fitur-.25);say('#tFitur',B.fitur,B.q-.3);
say('#tTim',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('rect',{x:-60,y:-100,width:120,height:200,rx:22,fill:'#1b2a3a',stroke:MNT,'stroke-width':5},g);S('rect',{x:-36,y:-20,width:72,height:40,rx:6,fill:'none',stroke:INK,'stroke-width':4},g);S('rect',{x:-30,y:-14,width:46,height:28,rx:4,fill:MNT},g);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1290)`);}};}});
