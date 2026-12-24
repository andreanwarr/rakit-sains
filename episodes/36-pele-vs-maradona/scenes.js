/* ===== 36 Pele (kuning #10, kiri) vs Maradona (garis biru muda #10, kanan) ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',SKY='#8fd0ff',GOLD='#f2c94c',YEL='#f6d23c',GRN='#2f8f4e';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
let JC=0;function jersey(p,base,stripe,num,numCol,trim){const g=S('g',{},p);const d='M-90 -150 L-40 -175 Q0 -150 40 -175 L90 -150 L140 -95 L100 -60 L80 -80 L80 30 L-80 30 L-80 -80 L-100 -60 L-140 -95 Z';
  S('path',{d,fill:base},g);if(stripe){const cp='jc36_'+(JC++);const c=S('clipPath',{id:cp},defs);S('path',{d},c);const st=S('g',{'clip-path':`url(#${cp})`},g);[-60,0,60].forEach(x=>S('rect',{x:x-14,y:-180,width:28,height:220,fill:stripe},st));}
  if(trim)S('path',{d:'M-40 -175 Q0 -150 40 -175',stroke:trim,'stroke-width':10,fill:'none'},g);
  S('path',{d,fill:'none',stroke:'#0c192a','stroke-width':5},g);TXT(g,String(num),0,0,110,numCol);return g;}
function cup(p,col){const g=S('g',{},p);S('path',{d:'M-30 -80 Q-50 -40 -14 -14 L-10 10 L10 10 L14 -14 Q50 -40 30 -80 Z',fill:col},g);S('rect',{x:-26,y:10,width:52,height:14,rx:4,fill:col},g);return g;}
const PJ=p=>jersey(p,YEL,null,10,GRN,GRN),MJ=p=>jersey(p,INK,SKY,10,'#0c192a');
/* ---------- pitch ---------- */
const pt=$('#ptCam');S('rect',{x:-100,y:1310,width:1300,height:700,fill:'#2f6b45'},pt);for(let i=0;i<8;i++)S('rect',{x:i*160-80,y:1310,width:80,height:700,fill:'#2a6140'},pt);
const jP=PJ(pt),jM=MJ(pt);const nP=TXT(pt,'PELÉ',0,0,64,AMB),nM=TXT(pt,'MARADONA',0,0,64,SKY);const vsT=TXT(pt,'VS',540,1060,140,AMB);
const ball=S('g',{},pt);S('circle',{r:34,fill:INK},ball);S('path',{d:'M0 -14 L13 -4 L8 12 L-8 12 L-13 -4 Z',fill:'#0c192a'},ball);
function renderPitch(t){const fin=t>=B.q;const u=fin?1:eo(seg(t,0,.9));const xP=lerp(-200,290,u),xM=lerp(1280,790,eo(seg(t,.3,1.2)));
  jP.setAttribute('transform',`translate(${xP} ${1120+Math.sin(R*2)*8}) rotate(${-4+Math.sin(R*1.5)*2})`);jM.setAttribute('transform',`translate(${fin?790:xM} ${1120+Math.sin(R*2+1)*8}) rotate(${4+Math.sin(R*1.5+1)*2})`);
  nP.setAttribute('x',xP);nP.setAttribute('y',1240);nM.setAttribute('x',fin?790:xM);nM.setAttribute('y',1240);
  show(vsT,seg(t,.9,1.2));vsT.setAttribute('transform',`translate(540 1060) scale(${1+.08*Math.sin(R*7)}) translate(-540 -1060)`);
  const bx=540+Math.sin(R*1.6)*250;ball.setAttribute('transform',`translate(${bx} ${1290-Math.abs(Math.sin(R*3.2))*120}) rotate(${R*200})`);}
/* ---------- cups (ronde 1) ---------- */
const cu=$('#cuCam');const CL=S('g',{},cu),CR=S('g',{},cu);
const jP1=PJ(CL),jM1=MJ(CR);jP1.setAttribute('transform','translate(290 900) scale(.7)');jM1.setAttribute('transform','translate(790 900) scale(.7)');
const cupsP=[1958,1962,1970].map((y,i)=>{const g=S('g',{},cu);cup(g,GOLD);LBL(g,String(y),0,62,30,INK);return g;});
const cupM=(()=>{const g=S('g',{},cu);cup(g,GOLD);LBL(g,'1986',0,62,30,INK);return g;})();
const shine=S('g',{},cu);for(let k=0;k<10;k++)S('rect',{x:-3,y:-200,width:6,height:60,rx:3,fill:GOLD,transform:`rotate(${k*36})`},shine);
const crown=S('g',{},cu);S('path',{d:'M-50 20 L-50 -20 L-25 5 L0 -30 L25 5 L50 -20 L50 20 Z',fill:AMB},crown);
function renderCups(t){cupsP.forEach((c,i)=>{const u=bk(seg(t,B.pele3+.2+i*.35,B.pele3+.7+i*.35));c.setAttribute('transform',`translate(${170+i*120} 1250) scale(${u*1.2})`);show(c,u>0?1:0);});
  const um=bk(seg(t,B.mara1+.3,B.mara1+.8));cupM.setAttribute('transform',`translate(790 1250) scale(${um*1.2})`);show(cupM,um>0?1:0);
  const s=t>=B.rekor&&t<B.mara1?1:0;show(shine,s*.6);shine.setAttribute('transform',`translate(290 1200) rotate(${R*30})`);
  const c=bk(seg(t,B.p1,B.p1+.5));show(crown,c>0?1:0);crown.setAttribute('transform',`translate(290 690) scale(${c*1.3})`);}
/* ---------- goals (ronde 2) ---------- */
const go=$('#goCam');const ROW=[{y:800,nm:'Pelé',col:AMB,g:77,m:92,at:()=>B.g77},{y:1100,nm:'Maradona',col:SKY,g:34,m:91,at:()=>B.g34}];
ROW.forEach(r=>{r.grp=S('g',{},go);LBL(r.grp,r.nm,120,r.y-40,40,r.col,'start');r.dots=[];for(let i=0;i<92;i++){const c=S('circle',{cx:130+(i%23)*36,cy:r.y+Math.floor(i/23)*36,r:13,fill:'#24384c'},r.grp);r.dots.push(c);}
  r.tg=TXT(r.grp,'',960,r.y-34,64,r.col,'end');});
LBL(go,'● gol   ○ laga',540,1330,28,GREY);
const roleP=S('g',{},go),roleM=S('g',{},go);
function renderGoals(t){const pos=t>=B.posisi;ROW.forEach(r=>{const u=seg(t,r.at(),r.at()+1.6);const ng=Math.round(r.g*eo(u)),nm=r.m;
  r.dots.forEach((c,i)=>{c.setAttribute('fill',i<ng?r.col:(i<nm?'#24384c':'none'));c.setAttribute('r',i<ng?14:11);});r.tg.textContent=u>0?`${ng} gol / ${nm} laga`:'';});
  go.setAttribute('opacity',1);[ROW[0].grp,ROW[1].grp].forEach(g=>g.style.opacity=pos&&t<B.p2?.12:1);
  /* peran: penyerang (panah ke gawang) vs pengatur (garis umpan) */
  roleP.innerHTML='';roleM.innerHTML='';if(pos&&t<B.r3){const p=seg(t,B.posisi+.2,B.posisi+1.4);
    S('path',{d:`M180 ${880} L${180+700*p} 880`,stroke:AMB,'stroke-width':14,'stroke-linecap':'round'},roleP);if(p>.95)S('path',{d:'M860 858 L904 880 L860 902 Z',fill:AMB},roleP);LBL(roleP,'penyerang → gol',540,830,40,AMB);
    const pts=[[180,1230],[380,1150],[560,1250],[760,1160],[900,1230]];let d='';pts.forEach((q,i)=>{if(i/(pts.length-1)<=p+.01)d+=(i?' L':'M')+q.join(' ');});S('path',{d,stroke:SKY,'stroke-width':8,fill:'none','stroke-dasharray':'16 10'},roleM);
    pts.forEach((q,i)=>{if(i/(pts.length-1)<=p+.01)S('circle',{cx:q[0],cy:q[1],r:14,fill:SKY},roleM);});LBL(roleM,'pengatur serangan → umpan',540,1320,40,SKY);}}
/* ---------- award (ronde 3) ---------- */
const aw=$('#awCam');const tro=S('g',{},aw);const half1=S('g',{},tro),half2=S('g',{},tro);
const cpL=S('clipPath',{id:'awL'},defs);S('rect',{x:-200,y:-300,width:200,height:600},cpL);const cpR=S('clipPath',{id:'awR'},defs);S('rect',{x:0,y:-300,width:200,height:600},cpR);
half1.setAttribute('clip-path','url(#awL)');half2.setAttribute('clip-path','url(#awR)');[half1,half2].forEach(h=>{const c=cup(h,GOLD);c.setAttribute('transform','scale(2.1)');});
LBL(tro,'abad ke-20',0,110,30,INK);
const vP=S('g',{},aw),vM=S('g',{},aw);
const panel=[];for(let i=0;i<5;i++){const g=S('g',{},vP);S('circle',{cy:-30,r:20,fill:AMB},g);S('rect',{x:-24,y:-8,width:48,height:46,rx:14,fill:AMB},g);panel.push(g);}LBL(vP,'pakar',0,90,32,AMB);
const vbar=S('rect',{x:-130,y:-20,width:0,height:40,rx:20,fill:SKY},vM);S('rect',{x:-130,y:-20,width:260,height:40,rx:20,fill:'none',stroke:SKY,'stroke-width':3},vM);LBL(vM,'voting internet',0,60,32,SKY);
function renderAward(t){const sp=t>=B.dua?eo(seg(t,B.dua,B.dua+.6)):0;tro.setAttribute('transform',`translate(540 1060) scale(${eo(seg(t,B.fifa,B.fifa+.6))})`);
  half1.setAttribute('transform',`translate(${-sp*150} ${sp*20}) rotate(${-sp*8})`);half2.setAttribute('transform',`translate(${sp*150} ${sp*20}) rotate(${sp*8})`);
  const jL=t>=B.dua?1:0;show(vP,t>=B.vote?seg(t,B.vote+.8,B.vote+1.2):0);show(vM,t>=B.vote?seg(t,B.vote,B.vote+.4):0);
  vP.setAttribute('transform','translate(230 1330)');vM.setAttribute('transform','translate(850 1330)');panel.forEach((g,i)=>g.setAttribute('transform',`translate(${(i-2)*55} 0)`));
  vbar.setAttribute('width',260*eo(seg(t,B.vote+.2,B.vote+1)));}
const hP=S('g',{},aw),hM=S('g',{},aw);const jP3=PJ(hP),jM3=MJ(hM);
function renderAward2(t){renderAward(t);const sp=t>=B.dua?eo(seg(t,B.dua,B.dua+.6)):0;jP3.setAttribute('transform',`translate(${lerp(540,230,sp)} ${lerp(1400,1090,sp)}) scale(${.55*sp})`);jM3.setAttribute('transform',`translate(${lerp(540,850,sp)} ${lerp(1400,1090,sp)}) scale(${.55*sp})`);show(hP,sp);show(hM,sp);}
Object.assign(RENDER,{pitch:renderPitch,cups:renderCups,goals:renderGoals,award:renderAward2});
/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.debat-.25,.1);say('#tDebat',B.debat,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.pele3,B.r2-.3);ronde(2,B.r2,B.g77,B.r3-.3);ronde(3,B.r3,B.fifa,B.q-.3);
say('#tCup',B.pele3,B.mara1-.25);say('#tCup2',B.mara1,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tGol',B.g77,B.posisi-.25);say('#tPos',B.posisi,B.p2-.25);slam('#tP2',B.p2,B.r3-.3);
say('#tFifa',B.fifa,B.dua-.25);slam('#tDua',B.dua,B.vote-.25);say('#tVote',B.vote,B.q-.3);
slam('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('circle',{r:34,fill:INK},g);S('path',{d:'M0 -14 L13 -4 L8 12 L-8 12 L-13 -4 Z',fill:'#0c192a'},g);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} ${1360-Math.abs(Math.sin(p*9))*90}) rotate(${p*900})`);}};}});
