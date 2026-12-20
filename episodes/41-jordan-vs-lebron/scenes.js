/* ===== 41 Jordan (merah #23, kiri) vs LeBron (ungu-emas #23, kanan) — jersey generik ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',JR='#c8102e',LB='#5a2d82',GOLD='#f2c94c',ORG='#e8772e';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function jersey(p,base,num,numCol,trim){const g=S('g',{},p);const d='M-80 -170 Q-70 -110 -40 -100 Q0 -60 40 -100 Q70 -110 80 -170 L120 -160 Q100 -80 100 -40 L100 60 L-100 60 L-100 -40 Q-100 -80 -120 -160 Z';
  S('path',{d,fill:base},g);S('path',{d:'M-80 -170 Q-70 -110 -40 -100 Q0 -60 40 -100 Q70 -110 80 -170',stroke:trim,'stroke-width':10,fill:'none'},g);S('path',{d,fill:'none',stroke:trim,'stroke-width':6},g);
  TXT(g,String(num),0,30,120,numCol);return g;}
function ball(p){const g=S('g',{},p);S('circle',{r:40,fill:ORG},g);S('path',{d:'M-40 0 H40 M0 -40 V40 M-28 -28 Q0 0 -28 28 M28 -28 Q0 0 28 28',stroke:'#3a1d0b','stroke-width':4,fill:'none'},g);return g;}
const JJ=p=>jersey(p,JR,23,INK,INK),LJ=p=>jersey(p,LB,23,GOLD,GOLD);
/* ---------- court ---------- */
const ct=$('#ctCam');S('rect',{x:-50,y:1300,width:1200,height:500,fill:'#b5763d'},ct);for(let i=0;i<10;i++)S('rect',{x:i*120-50,y:1300,width:4,height:500,fill:'#9a6230'},ct);
S('path',{d:'M340 1300 Q540 1420 740 1300',stroke:INK,'stroke-width':6,fill:'none'},ct);
const jA=JJ(ct),jB=LJ(ct);const nA=TXT(ct,'JORDAN',0,0,60,RED),nB=TXT(ct,'LEBRON',0,0,60,AMB);const vsT=TXT(ct,'VS',540,1060,140,AMB);const bl=ball(ct);
function renderCourt(t){const fin=t>=B.q;const u=fin?1:eo(seg(t,0,.9)),xA=lerp(-200,290,u),xB=fin?790:lerp(1280,790,eo(seg(t,.3,1.2)));
  jA.setAttribute('transform',`translate(${xA} ${1120+Math.sin(R*2)*8}) rotate(${-4+Math.sin(R*1.5)*2})`);jB.setAttribute('transform',`translate(${xB} ${1120+Math.sin(R*2+1)*8}) rotate(${4+Math.sin(R*1.5+1)*2})`);
  nA.setAttribute('x',xA);nA.setAttribute('y',1260);nB.setAttribute('x',xB);nB.setAttribute('y',1260);show(vsT,seg(t,.9,1.2));
  const ph=mod(R*.8,1);bl.setAttribute('transform',`translate(${lerp(290,790,ph<.5?ph*2:2-ph*2)} ${1290-Math.abs(Math.sin(R*6))*160}) rotate(${R*300})`);}
/* ---------- rings ---------- */
const ri=$('#riCam');const rJ=JJ(ri),rL=LJ(ri);rJ.setAttribute('transform','translate(290 860) scale(.6)');rL.setAttribute('transform','translate(790 860) scale(.6)');
function ring(p){const g=S('g',{},p);S('circle',{r:34,fill:'none',stroke:GOLD,'stroke-width':12},g);S('path',{d:'M-20 -40 L0 -62 L20 -40 Z',fill:'#bfe3ff'},g);return g;}
const RJ=[...Array(6)].map((_,i)=>ring(ri)),RL=[...Array(4)].map((_,i)=>ring(ri));
const fin6=S('g',{transform:'translate(290 1330)'},ri);S('rect',{x:-150,y:-46,width:300,height:92,rx:46,fill:'#0f2234',stroke:RED,'stroke-width':5},fin6);TXT(fin6,'FINAL 6–0',0,20,60,RED);
const crown=S('g',{},ri);S('path',{d:'M-50 20 L-50 -20 L-25 5 L0 -30 L25 5 L50 -20 L50 20 Z',fill:AMB},crown);
function renderRings(t){RJ.forEach((r,i)=>{const u=bk(seg(t,B.jor6+.2+i*.2,B.jor6+.6+i*.2));r.setAttribute('transform',`translate(${190+(i%3)*100} ${1080+Math.floor(i/3)*110}) scale(${u})`);show(r,u>0?1:0);});
  RL.forEach((r,i)=>{const u=bk(seg(t,B.leb4+.2+i*.2,B.leb4+.6+i*.2));r.setAttribute('transform',`translate(${740+(i%2)*100} ${1080+Math.floor(i/2)*110}) scale(${u})`);show(r,u>0?1:0);});
  const f=t>=B.final?bk(seg(t,B.final+.2,B.final+.7)):0;show(fin6,f>0?1:0);fin6.setAttribute('transform',`translate(290 1330) scale(${f})`);
  const c=bk(seg(t,B.p1,B.p1+.5));show(crown,c>0?1:0);crown.setAttribute('transform',`translate(290 650) scale(${c*1.3})`);}
/* ---------- pts ---------- */
const pt=$('#ptCam');const counter=TXT(pt,'0',540,900,190,AMB);const cLab=LBL(pt,'poin musim reguler, terbanyak sepanjang sejarah NBA',540,960,30,GREY);
const B3=['poin','rebound','assist'].map((n,i)=>{const g=S('g',{transform:`translate(${200+i*340} 1320)`},pt);S('rect',{x:-90,y:-300,width:180,height:300,rx:14,fill:'rgba(255,255,255,.06)'},g);
  const r=S('rect',{x:-90,y:0,width:180,height:0,rx:14,fill:[AMB,GOLD,'#d9b3ff'][i]},g);const line=S('path',{d:'M-110 -200 H110',stroke:INK,'stroke-width':4,'stroke-dasharray':'12 8'},g);LBL(g,'10.000',-100,-212,26,INK,'start');LBL(g,n,0,50,36,INK);return{g,r};});
function renderPts(t){const u=eo(seg(t,B.skor+.3,B.skor+2.4));counter.textContent=Math.round(43000*u).toLocaleString('id-ID')+(u>=1?'+':'');
  const tr=t>=B.triple?1:0;const cy=lerp(1050,840,seg(t,B.triple,B.triple+.6));counter.setAttribute('y',cy);cLab.setAttribute('y',cy+55);
  B3.forEach((b,i)=>{show(b.g,tr?seg(t,B.triple,B.triple+.4):0);const h=[300,230,230][i]*eo(seg(t,B.triple+.4+i*.4,B.triple+1.4+i*.4));b.r.setAttribute('y',-h);b.r.setAttribute('height',h);});}
/* ---------- years ---------- */
const yr=$('#yrCam');const COLS=[{x:290,n:15,c:RED,nm:'Jordan'},{x:790,n:24,c:AMB,nm:'LeBron'}];
COLS.forEach(o=>{o.g=S('g',{},yr);o.blocks=[...Array(o.n)].map((_,i)=>S('rect',{x:o.x-110,y:1380-(i+1)*24,width:220,height:20,rx:4,fill:o.c},o.g));o.t=TXT(yr,'',o.x,0,90,o.c);LBL(yr,o.nm,o.x,1430,40,o.c);});
const crowns=[];for(let i=0;i<10;i++){const g=S('g',{},yr);S('path',{d:'M-18 8 L-18 -8 L-9 2 L0 -12 L9 2 L18 -8 L18 8 Z',fill:AMB},g);crowns.push(g);}
function renderYears(t){COLS.forEach((o,k)=>{const u=seg(t,k?B.musim+.2:B.pensiun+.2,(k?B.musim:B.pensiun)+1.8);const n=Math.round(o.n*u);o.blocks.forEach((b,i)=>show(b,i<n?1:0));o.t.textContent=n?n+' musim':'';o.t.setAttribute('y',1380-n*24-30);});
  crowns.forEach((c,i)=>{const u=bk(seg(t,B.pensiun+1.6+i*.12,B.pensiun+1.9+i*.12));c.setAttribute('transform',`translate(${150+(i%5)*70} ${700+Math.floor(i/5)*60}) scale(${u*1.6})`);show(c,u>0?1:0);});}
Object.assign(RENDER,{court:renderCourt,rings:renderRings,pts:renderPts,years:renderYears});
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.debat-.25,.1);say('#tDebat',B.debat,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.jor6,B.r2-.3);ronde(2,B.r2,B.skor,B.r3-.3);ronde(3,B.r3,B.musim,B.q-.3);
say('#tJ6',B.jor6,B.final-.25);slam('#tFinal',B.final,B.leb4-.25);say('#tL4',B.leb4,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tSkor',B.skor,B.triple-.25);say('#tTriple',B.triple,B.p2-.25);slam('#tP2',B.p2,B.r3-.3);
say('#tMusim',B.musim,B.pensiun-.25);say('#tPens',B.pensiun,B.q-.3);slam('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=ball(layer);return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} ${1360-Math.abs(Math.sin(p*9))*90}) rotate(${p*900})`);}};}});
