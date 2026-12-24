/* ===== 22 Cheetah vs Kuda — adegan. Waktu dari B. Mint = cheetah, amber = kuda ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);

/* hewan: titik (0,0) = tanah di bawah badan, menghadap kanan */
function leg(p,x,y,len,col,w){const g=S('g',{transform:`translate(${x} ${y})`},p);S('path',{d:`M0 0 L0 ${len*.55} L${-len*.12} ${len}`,stroke:col,'stroke-width':w,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},g);return g;}
function cheetah(p){const g=S('g',{},p);const C='#e2a43a';
  const tail=S('path',{d:'M-100 -78 Q-170 -70 -200 -20',stroke:C,'stroke-width':12,fill:'none','stroke-linecap':'round'},g);
  const L=[leg(g,-70,-80,80,C,14),leg(g,70,-82,80,C,14)];
  S('ellipse',{cx:0,cy:-95,rx:110,ry:30,fill:C},g);
  for(let i=0;i<14;i++)S('circle',{cx:-85+(i*37)%170,cy:-108+(i*13)%30,r:5,fill:'#3a2a12'},g);
  S('path',{d:'M90 -110 Q120 -135 150 -118 Q160 -100 140 -92 Q110 -88 92 -92 Z',fill:C},g);
  S('circle',{cx:138,cy:-114,r:4,fill:'#1a1208'},g);S('path',{d:'M138 -110 L136 -96',stroke:'#1a1208','stroke-width':3},g);
  const L2=[leg(g,-80,-82,80,'#c88c2a',12),leg(g,80,-84,80,'#c88c2a',12)];
  return{g,legs:[...L,...L2],tail,step(ph,amp=40){this.legs.forEach((l,i)=>{const m=l.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);l.setAttribute('transform',`translate(${m[1]} ${m[2]}) rotate(${Math.sin(ph+(i%2?Math.PI:0)+(i>1?.6:0))*amp})`);});}};}
function horse(p){const g=S('g',{},p);const C='#8a5a35',D='#5c3a20';
  S('path',{d:'M-120 -150 Q-170 -130 -175 -70',stroke:D,'stroke-width':18,fill:'none','stroke-linecap':'round'},g);
  const L=[leg(g,-85,-120,120,D,16),leg(g,80,-122,120,D,16)];
  S('ellipse',{cx:0,cy:-150,rx:125,ry:45,fill:C},g);
  S('path',{d:'M85 -175 L150 -250 L185 -235 L130 -150 Z',fill:C},g);
  S('path',{d:'M150 -255 Q200 -250 215 -215 L195 -205 Q175 -225 160 -225 Z',fill:C},g);
  S('path',{d:'M88 -180 L148 -258',stroke:D,'stroke-width':12},g);S('circle',{cx:170,cy:-238,r:4,fill:'#1a1208'},g);
  const L2=[leg(g,-95,-122,120,C,14),leg(g,95,-124,120,C,14)];
  return{g,legs:[...L,...L2],step(ph,amp=32){this.legs.forEach((l,i)=>{const m=l.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);l.setAttribute('transform',`translate(${m[1]} ${m[2]}) rotate(${Math.sin(ph+(i%2?Math.PI:0)+(i>1?.5:0))*amp})`);});}};}
function car(p){const g=S('g',{},p);S('path',{d:'M-150 -20 L-140 -60 L-60 -70 L-20 -105 L80 -105 L130 -65 L170 -55 L175 -20 Z',fill:'#c0392b'},g);S('path',{d:'M-10 -98 L70 -98 L105 -68 L-40 -68 Z',fill:'#9fd3f0'},g);[-95,110].forEach(x=>{S('circle',{cx:x,cy:-18,r:28,fill:'#111'},g);S('circle',{cx:x,cy:-18,r:12,fill:GREY},g);});return g;}
function place(a,x,y,s,flip=false){a.g.setAttribute('transform',`translate(${x} ${y}) scale(${flip?-s:s} ${s})`);}

const tkCam=$('#tkCam');
const GY=1290;
S('rect',{x:-600,y:GY-10,width:2400,height:900,fill:'#3b3224'},tkCam);S('rect',{x:-600,y:GY-10,width:2400,height:14,fill:'#7a6648'},tkCam);
const hills=S('path',{fill:'#1b3a4e',opacity:.8},tkCam);
const posts=S('g',{},tkCam);const PO=[];for(let i=0;i<10;i++){const g=S('g',{},posts);S('rect',{x:-6,y:-70,width:12,height:70,fill:INK},g);S('rect',{x:-40,y:-70,width:80,height:8,fill:INK},g);PO.push(g);}
const grass=S('g',{},tkCam);const GR=[];for(let i=0;i<16;i++)GR.push(S('path',{d:'M0 0 l6 -22 l6 22 l6 -16 l6 16',fill:'none',stroke:'#7aa36a','stroke-width':4},grass));
const startL=S('rect',{x:0,y:GY-6,width:16,height:120,fill:INK},tkCam);
const ch=cheetah(tkCam),ho=horse(tkCam),cr=car(tkCam);
const vs=TXT(tkCam,'VS',545,GY-300,150,MNT);
const tired=S('g',{},tkCam);for(let i=0;i<3;i++)S('path',{d:`M${i*26} 0 q8 -14 0 -28`,stroke:INK,'stroke-width':6,fill:'none','stroke-linecap':'round'},tired);
const hud=S('g',{},$('#v_track'));
function bar(y,lbl,col){const g=S('g',{transform:`translate(130 ${y})`},hud);LBL(g,lbl,0,-18,36,col,'start');S('rect',{x:0,y:0,width:820,height:36,rx:18,fill:'#1d2e40'},g);const f=S('rect',{x:0,y:0,height:36,rx:18,fill:col},g);const v=TXT(g,'',820,-12,52,col,'end');return{g,f,v};}
const bC=bar(1650,'cheetah',MNT),bK=bar(1770,'kuda',AMB);
const sw=S('g',{transform:'translate(540 1730)'},hud);S('circle',{r:110,fill:'rgba(6,16,28,.9)',stroke:INK,'stroke-width':8},sw);S('rect',{x:-16,y:-140,width:32,height:26,rx:6,fill:INK},sw);
const swA=S('path',{fill:MNT,opacity:.8},sw);const swT=TXT(sw,'0,0',0,24,72,INK);LBL(sw,'detik',0,72,30,GREY);
const dist=S('g',{transform:'translate(540 1680)'},hud);S('rect',{x:-380,y:-80,width:760,height:170,rx:24,fill:'rgba(6,16,28,.88)'},dist);
const dC=LBL(dist,'',-340,-20,38,MNT,'start'),dK=TXT(dist,'',0,60,84,AMB);
function badge(col,txt){const g=S('g',{},hud);S('rect',{x:-200,y:-50,width:400,height:100,rx:22,fill:col},g);TXT(g,txt,0,22,62,'#0c192a');return g;}
const p1=badge(MNT,'+1 CHEETAH'),p2=badge(MNT,'+1 CHEETAH');

function renderTrack(t){
  /* fase */
  const duel=t<B.r1||t>=B.q, R1=t>=B.r1&&t<B.r2, R2=t>=B.r2&&t<B.r3, R3=t>=B.r3&&t<B.q;
  let scroll=0,cx,hx,carX=-600,cRun=0,hRun=0,cFlip=false,hFlip=false;
  if(duel){cx=230;hx=860;hFlip=true;}
  else if(R1){const u=sm(seg(t,B.r1+1,B.p1));scroll=R*900;cx=lerp(120,720,u);hx=lerp(120,400,u);cRun=1;hRun=1;}
  else if(R2){const go=seg(t,B.detik+.2,B.detik+3.2);cx=lerp(200,1350,eo(go));carX=t>=B.sport?lerp(180,640,eo(seg(t,B.sport,B.sport+3))):-600;hx=-600;cRun=go>0&&go<1?1:0;scroll=0;}
  else{const u=seg(t,B.r3+.6,B.terus);scroll=R*420;cx=t<B.ratus+1?lerp(320,560,sm(u*2)):lerp(560,120,sm(seg(t,B.ratus+1,B.terus+.5)));hx=lerp(200,620,sm(u));cRun=t<B.ratus+1.4?1:0;hRun=1;}
  ch.step(R*22*cRun,cRun?44:0);ho.step(R*12*hRun,hRun?30:0);
  place(ch,cx,GY-6+(cRun?Math.abs(Math.sin(R*22))*-12:0),1.55,cFlip);place(ho,hx,GY+90+(hRun?Math.abs(Math.sin(R*12))*-14:0),1.45,hFlip);
  cr.setAttribute('transform',`translate(${carX} ${GY+70}) scale(1.05)`);show(cr,R2&&t>=B.sport?1:0);
  show(vs,duel?1:0);
  const lying=R3&&t>B.ratus+1.4;show(tired,lying?.5+.5*Math.sin(R*6):0);tired.setAttribute('transform',`translate(${cx+170} ${GY-230})`);
  /* latar bergerak */
  PO.forEach((p,i)=>p.setAttribute('transform',`translate(${mod(i*170-scroll,1700)-300} ${GY})`));
  GR.forEach((g,i)=>g.setAttribute('transform',`translate(${mod(i*107-scroll*1.3,1700)-300} ${GY+90+(i%3)*60})`));
  let d=`M-600 ${GY}`;for(let x=-600;x<=1700;x+=50)d+=` L${x} ${GY-120-Math.sin((x+scroll*.15)*.006)*60-Math.sin((x+scroll*.15)*.017)*25}`;hills.setAttribute('d',d+` L1700 ${GY} Z`);
  show(startL,R2?1:0);startL.setAttribute('x',150);
  /* HUD */
  show(bC.g,R1?seg(t,B.c110-.2,B.c110+.2):0);show(bK.g,R1?seg(t,B.k88-.2,B.k88+.2):0);
  const vc=lerp(0,110,eo(seg(t,B.c110,B.c110+1.4))),vk=lerp(0,88,eo(seg(t,B.k88,B.k88+1.4)));
  bC.f.setAttribute('width',820*vc/120);bK.f.setAttribute('width',820*vk/120);bC.v.textContent=Math.round(vc)+' km/jam';bK.v.textContent=Math.round(vk)+' km/jam';
  const s=clamp(seg(t,B.detik+.2,B.detik+3.2))*3;show(sw,R2?seg(t,B.detik,B.detik+.3):0);swT.textContent=s.toFixed(1).replace('.',',');
  const a=s/3*Math.PI*2;swA.setAttribute('d',s>.02?`M0 0 L0 -95 A95 95 0 ${a>Math.PI?1:0} 1 ${Math.sin(a)*95} ${-Math.cos(a)*95} Z`:'');
  show(dist,R3?seg(t,B.r3+.4,B.r3+.8):0);
  const cm=Math.round(lerp(0,460,seg(t,B.r3+.6,B.ratus+1.4)));dC.textContent='cheetah berhenti di ±'+cm+' m';
  const km=t<B.km160?lerp(0,30,seg(t,B.terus,B.km160)):lerp(30,160,eo(seg(t,B.km160,B.km160+1.6)));dK.textContent='kuda: '+Math.round(km)+' km';
  [[p1,B.p1,B.r2-.3],[p2,B.p2,B.r3-.3]].forEach(([b,a0,a1])=>{const k=bk(seg(t,a0+.2,a0+.7))*(1-seg(t,a1-.2,a1));show(b,k>0?1:0);b.setAttribute('transform',`translate(540 1180) scale(${k})`);});
  cam(tkCam,540,R2?1080:1060,1);}

Object.assign(RENDER,{track:renderTrack});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.balap-.25,.1);say('#tCepat',B.lawan+.4,B.balap-.25);
say('#tSiapa',B.balap,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);
slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.c110,B.r2-.3);ronde(2,B.r2,B.detik,B.r3-.3);ronde(3,B.r3,B.ratus,B.q-.3);
say('#tC110',B.c110,B.k88-.25);count('#n110',B.c110+.1,1.3,110);
say('#tK88',B.k88,B.p1-.25);count('#n88',B.k88+.1,1.3,88);pop('#tQh',B.k88+.8,B.p1-.25);
slam('#tP1',B.p1,B.r2-.3);
say('#tDetik',B.detik,B.sport-.25);say('#tSport',B.sport,B.p2-.25);slam('#tP2',B.p2,B.r3-.3);
say('#tRatus',B.ratus,B.terus-.25);say('#tTerus',B.terus,B.km160-.25);
say('#tKm',B.km160,B.q-.3);count('#n160',B.km160+.1,1.5,160);pop('#tLomba',B.km160+.9,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tJarak',B.jarak,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=cheetah(layer),b=horse(layer);
  return{update(p){const x=lerp(-300,1400,p);a.step(p*120,40);b.step(p*70,30);place(a,x,1395,.42);place(b,x-260,1400,.36);}};}});
