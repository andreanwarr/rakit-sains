/* ===== 39 Ali (sarung mint, kiri) vs Tyson (sarung amber, kanan) — figur generik tanpa wajah ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKIN='#6b4a36';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
/* petinju menghadap kanan (dir=1) atau kiri (-1); (0,0)=kaki */
function boxer(p,glove,trunk,dir,h){const g=S('g',{},p);const o={g,dir,h};const s=h/360;
  const body=S('g',{transform:`scale(${dir*s} ${s})`},g);o.body=body;
  S('path',{d:'M-30 0 L-20 -150 H20 L30 0 H8 L0 -110 L-8 0 Z',fill:SKIN},body);
  S('path',{d:'M-34 -150 H34 L30 -200 H-30 Z',fill:trunk},body);
  S('path',{d:'M-30 -200 Q-44 -280 -20 -300 H20 Q44 -280 30 -200 Z',fill:SKIN},body);
  S('circle',{cy:-330,r:30,fill:SKIN},body);
  o.armB=S('g',{transform:'translate(-6 -280)'},body);S('path',{d:'M0 0 L40 40 L70 10',stroke:SKIN,'stroke-width':18,fill:'none','stroke-linecap':'round'},o.armB);S('circle',{cx:74,cy:8,r:22,fill:glove},o.armB);
  o.armF=S('g',{transform:'translate(14 -280)'},body);o.armFp=S('path',{stroke:SKIN,'stroke-width':18,fill:'none','stroke-linecap':'round'},o.armF);o.gl=S('circle',{r:24,fill:glove},o.armF);
  o.ext=0;o.set=function(e){const L=lerp(70,o.reach||140,e);const ex=L,ey=lerp(10,-6,e);o.armFp.setAttribute('d',`M0 0 L${lerp(36,L*.5,e)} ${lerp(46,-4,e)} L${ex} ${ey}`);o.gl.setAttribute('cx',ex);o.gl.setAttribute('cy',ey);};o.set(0);return o;}
const rg=$('#rgCam');
/* ring */
S('rect',{x:40,y:1300,width:1000,height:40,fill:'#2b4a66'},rg);S('rect',{x:40,y:1340,width:1000,height:90,fill:'#1b2a3a'},rg);
[60,1020].forEach(x=>S('rect',{x:x-10,y:900,width:20,height:400,fill:'#9fb1c2'},rg));
const ropes=[];[0,1,2].forEach(i=>ropes.push(S('path',{stroke:[RED,INK,'#6fb8ff'][i],'stroke-width':8,fill:'none'},rg)));
const A=boxer(rg,MNT,'#e7eef3',1,450),T=boxer(rg,AMB,'#111',-1,410);A.reach=170;T.reach=140;
const nA=TXT(rg,'ALI',0,0,60,MNT),nT=TXT(rg,'TYSON',0,0,60,AMB);
const G=boxer(rg,'#9fb1c2','#3c556e',-1,450);G.reach=150;LBL(G.g,'lawan',0,40,28,GREY);
/* ukuran jangkauan */
const ms=S('g',{},rg);const mA=S('path',{stroke:MNT,'stroke-width':6,fill:'none'},ms),mT=S('path',{stroke:AMB,'stroke-width':6,fill:'none'},ms);const tA=LBL(ms,'198 cm',0,0,34,MNT),tT=LBL(ms,'±180 cm',0,0,34,AMB);
/* KO counter + badge */
const hud=S('g',{transform:'translate(540 1620)'},rg);S('rect',{x:-420,y:-90,width:840,height:190,rx:24,fill:'rgba(6,16,28,.88)'},hud);
const koT=TXT(hud,'0',-200,40,110,AMB);LBL(hud,'menang KO',-200,80,28,GREY);const ageT=TXT(hud,'20',200,40,110,AMB);LBL(hud,'tahun, juara',200,80,28,GREY);
const bam=S('g',{},rg);for(let k=0;k<10;k++)S('path',{d:'M0 -30 L10 -80 L-10 -80 Z',fill:AMB,transform:`rotate(${k*36})`},bam);S('circle',{r:34,fill:AMB},bam);
/* stamina (ronde 3) */
const st=S('g',{transform:'translate(540 1620)'},rg);S('rect',{x:-420,y:-90,width:840,height:190,rx:24,fill:'rgba(6,16,28,.88)'},st);LBL(st,'tenaga lawan',-380,-40,30,GREY,'start');
S('rect',{x:-380,y:-10,width:760,height:44,rx:22,fill:'rgba(255,255,255,.08)'},st);const stB=S('rect',{x:-380,y:-10,width:760,height:44,rx:22,fill:RED},st);const yr=TXT(st,'1974',380,-34,50,MNT,'end');
function renderRing(t){const r1=t>=B.r1&&t<B.r2,r2=t>=B.r2&&t<B.r3,r3=t>=B.r3&&t<B.q,fin=t>=B.q;
  /* tali (melengkung saat disandari) */
  const lean=r3&&t>=B.rope?seg(t,B.rope,B.rope+.6):0;
  ropes.forEach((r,i)=>{const y=980+i*70;const sag=lean*30*(i===1?1:.7);r.setAttribute('d',`M60 ${y} Q240 ${y+sag} 540 ${y} T1020 ${y}`);});
  /* posisi */
  let ax=360,tx=720;if(t<B.adu){ax=lerp(-200,360,eo(seg(t,0,1)));tx=lerp(1300,720,eo(seg(t,.4,1.4)));}
  if(r1){ax=300;tx=lerp(720,560+170+40,0)}; if(r1)tx=640;
  const bob=k=>Math.sin(R*5+k)*6;
  show(A.g,r3&&t>=B.rope?1:(r2?0:1));show(T.g,r3?(t>=B.gaya?1:0):1);show(G.g,r3&&t<B.gaya?1:0);show(nA,A.g.getAttribute('opacity'));show(nT,T.g.getAttribute('opacity'));
  if(r2){tx=540;}
  if(r3){ax=lerp(360,210,lean);}
  if(r3&&t>=B.gaya){tx=720;}
  A.g.setAttribute('transform',`translate(${ax} ${1300+bob(0)}) rotate(${-lean*12})`);T.g.setAttribute('transform',`translate(${tx} ${1300+bob(2)})`);
  nA.setAttribute('x',ax);nA.setAttribute('y',1290-480);nT.setAttribute('x',tx);nT.setAttribute('y',1290-440);
  /* ronde 1: jab Ali sampai, Tyson tidak */
  const jA=r1?Math.max(0,Math.sin((t-B.jarak)*6))*(t>=B.jarak?1:0):(fin?Math.max(0,Math.sin(R*5)):0);
  const jT=r1?Math.max(0,Math.sin((t-B.jarak)*6+1.5))*(t>=B.jarak?1:0):0;
  A.set(r1?Math.max(seg(t,B.ali,B.ali+.6)*(t<B.jarak?1:0),jA):jA);T.set(r1?Math.max(seg(t,B.ty,B.ty+.6)*(t<B.jarak?1:0),jT):0);
  show(ms,r1&&t>=B.ali&&t<B.jarak?1:0);const sA=450/360,sT=410/360;
  const ay=1300-280*sA-6,ty=1300-280*sT-6;mA.setAttribute('d',`M${ax+14*sA} ${ay-40} H${ax+14*sA+170*sA}`);tA.setAttribute('x',ax+100*sA);tA.setAttribute('y',ay-56);
  mT.setAttribute('d',`M${tx-14*sT} ${ty+70} H${tx-14*sT-140*sT}`);tT.setAttribute('x',tx-80*sT);tT.setAttribute('y',ty+110);show(tT,t>=B.ty?1:0);show(mT,t>=B.ty?1:0);
  /* ronde 2: kombinasi Tyson */
  if(r2){const c=Math.max(0,Math.sin((t-B.r2)*9));T.set(c);}
  show(hud,r2?seg(t,B.muda,B.muda+.3):0);koT.textContent=Math.round(44*eo(seg(t,B.ko+.2,B.ko+1.6)));show(ageT,t>=B.muda?1:0);
  const b2=r2?Math.max(0,Math.sin((t-B.r2)*9)):0;show(bam,b2>.95?1:0);bam.setAttribute('transform',`translate(${tx-150} ${1300-300}) scale(${b2})`);
  /* ronde 3: lawan mukul, Ali bertahan, lalu balas */
  const gx=lerp(700,420,lean);G.g.setAttribute('transform',`translate(${gx} ${1300+bob(3)})`);
  const fp=r3&&t>=B.rope&&t<B.foreman+1.5?Math.max(0,Math.sin((t-B.rope)*7)):0;G.set(fp*(1-seg(t,B.foreman,B.foreman+1.5)*.7));
  const cnt=r3&&t>=B.foreman+1?Math.max(0,Math.sin((t-B.foreman)*6)):0;if(r3&&t<B.gaya)A.set(cnt);
  show(st,r3&&t<B.gaya?seg(t,B.rope,B.rope+.3):0);stB.setAttribute('width',Math.max(44,760*(1-.85*seg(t,B.rope+.5,B.foreman+1.5))));
  if(r3&&t>=B.gaya){const c=Math.max(0,Math.sin((t-B.gaya)*9));T.set(c);A.g.setAttribute('transform',`translate(330 ${1300+bob(0)})`);nA.setAttribute('x',330);}
  rg.setAttribute('transform',`translate(540 1150) scale(${t<B.adu?lerp(1.1,1,seg(t,0,B.adu)):1}) translate(-540 -1150)`);}
Object.assign(RENDER,{ring:renderRing});
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.siapa-.25,.1);pop('#tZaman',B.zaman,B.siapa-.25);slam('#tSiapa',B.siapa,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.ali,B.r2-.3);ronde(2,B.r2,B.muda,B.r3-.3);ronde(3,B.r3,B.rope,B.q-.3);
say('#tReach',B.ali,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);say('#tMuda',B.muda,B.ko-.25);say('#tKo',B.ko,B.p2-.25);slam('#tP2',B.p2,B.r3-.3);
slam('#tRope',B.rope,B.foreman-.25);say('#tFore',B.foreman,B.gaya-.25);say('#tGaya',B.gaya,B.q-.3);slam('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('circle',{r:40,fill:MNT},g);S('rect',{x:-30,y:30,width:60,height:30,rx:8,fill:MNT},g);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1350) rotate(${p*360})`);}};}});
