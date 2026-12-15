/* ===== 07 Monas — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d',BRZ='#b9824f',PAT='#6f9c84';
lg('gld',[[0,'#ffe08a'],[.5,'#ffb547'],[1,'#c9892a']],1,0);lg('obl',[[0,'#e9eef2'],[1,'#b4c1cc']],1,0);lg('brz',[[0,'#d39a62'],[1,'#8c5d34']],1,0);
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function mix(a,b,u){const A=hx(a),Bc=hx(b);return'#'+A.map((v,i)=>Math.round(v+(Bc[i]-v)*clamp(u)).toString(16).padStart(2,'0')).join('');}
/* lidah api: alas (cx,base), tinggi h, lebar w */
function flameD(cx,base,h,w){const L=cx-w/2,Rr=cx+w/2;
  return`M${L} ${base} C${L} ${base-h*.42} ${cx-w*.05} ${base-h*.5} ${cx-w*.22} ${base-h*.78} C${cx-w*.02} ${base-h*.68} ${cx+w*.02} ${base-h*.86} ${cx} ${base-h} C${cx+w*.16} ${base-h*.82} ${cx+w*.38} ${base-h*.62} ${cx+w*.24} ${base-h*.44} C${cx+w*.42} ${base-h*.5} ${Rr} ${base-h*.3} ${Rr} ${base} Z`;}
/* Monas: alas tanah gy, skala k (1 = tugu 760 px) */
function monas(p,cx,gy,k){const g=S('g',{},p);
  const cw=520*k,chh=110*k,top=gy-chh,oh=760*k;
  S('path',{d:`M${cx-cw/2} ${gy} L${cx-cw*.42} ${top} L${cx+cw*.42} ${top} L${cx+cw/2} ${gy} Z`,fill:'#2b4a66'},g);
  S('rect',{x:cx-cw*.44,y:top-8*k,width:cw*.88,height:10*k,fill:'#3d6080'},g);
  S('path',{d:`M${cx-48*k} ${top} L${cx-30*k} ${top-oh} L${cx+30*k} ${top-oh} L${cx+48*k} ${top} Z`,fill:'url(#obl)'},g);
  S('rect',{x:cx-46*k,y:top-oh-16*k,width:92*k,height:16*k,fill:'#cfd9e1'},g);
  const fb=top-oh-16*k;
  const fl=S('path',{d:flameD(cx,fb,92*k,40*k),fill:'url(#gld)'},g);
  return{g,fl,fb,top,oh,fh:92*k};}

/* ================= HERO (pembuka + recap) ================= */
const heroCam=$('#heroCam');
const GY=1660;
S('rect',{x:-600,y:GY,width:2300,height:700,fill:'#0f2a22'},heroCam);
for(let i=0;i<14;i++){const x=-300+i*130;if(Math.abs(x-540)<330)continue;S('circle',{cx:x,cy:GY-18,r:26+(i%3)*8,fill:'#173d31'},heroCam);}
const MON=monas(heroCam,540,GY,1);
const fGlow=S('path',{d:flameD(540,MON.fb,92,40),fill:AMB,filter:'url(#gl)',opacity:.6},heroCam);heroCam.insertBefore(fGlow,MON.g);
const hDim=S('g',{},heroCam);S('line',{x1:660,x2:660,y1:MON.top,y2:MON.top-MON.oh,stroke:AMB,'stroke-width':5},hDim);[MON.top,MON.top-MON.oh].forEach(y=>S('line',{x1:640,x2:680,y1:y,y2:y,stroke:AMB,'stroke-width':5},hDim));TXT(hDim,'115 m',690,(MON.top*2-MON.oh)/2,64,AMB,'start');
const upA=S('path',{fill:'none',stroke:MNT,'stroke-width':8,'stroke-dasharray':'22 18','stroke-linecap':'round'},heroCam);
const upH=S('path',{d:'M-22 22 L0 0 L22 22',fill:'none',stroke:MNT,'stroke-width':8,'stroke-linecap':'round'},heroCam);
const fDim=S('g',{},heroCam);const ft=MON.fb-92;
S('line',{x1:572,x2:572,y1:MON.fb,y2:ft,stroke:MNT,'stroke-width':1.2},fDim);[MON.fb,ft].forEach(y=>S('line',{x1:567,x2:577,y1:y,y2:y,stroke:MNT,'stroke-width':1.2},fDim));TXT(fDim,'14 m',580,MON.fb-42,15,MNT,'start');
S('line',{x1:520,x2:560,y1:MON.fb+10,y2:MON.fb+10,stroke:AMB,'stroke-width':1.2},fDim);[520,560].forEach(x=>S('line',{x1:x,x2:x,y1:MON.fb+6,y2:MON.fb+14,stroke:AMB,'stroke-width':1.2},fDim));TXT(fDim,'6 m',540,MON.fb+28,13,AMB);
function renderHero(t){
  const rec=t>=B.recap;
  fGlow.setAttribute('opacity',.45+.25*Math.sin(R*3));
  show(hDim,rec?0:seg(t,B.tugu+.6,B.tugu+1.1)*(1-seg(t,B.lidah-.3,B.lidah)));
  const a=rec?0:seg(t,B.cara,B.cara+1.4),ao=rec?0:1-seg(t,B.lidah-.3,B.lidah);
  const y1=lerp(GY-130,MON.fb-110,eo(a));upA.setAttribute('d',`M420 ${GY-130} L420 ${y1}`);upA.setAttribute('stroke-dashoffset',-R*80);
  upH.setAttribute('transform',`translate(420 ${y1})`);show(upA,a>0?ao:0);show(upH,a>0?ao:0);
  show(fDim,rec?0:seg(t,B.dim,B.dim+.5)*(1-seg(t,B.m1-.3,B.m1)));
  let z,cy;
  if(rec){z=.65;cy=1060;}
  else{z=kf([[0,4.6],[B.tugu,4.6],[B.tugu+1.3,.65],[B.lidah,.65],[B.lidah+1.2,5.2]],t)[0];cy=kf([[0,MON.fb-30],[B.tugu,MON.fb-30],[B.tugu+1.3,1060],[B.lidah,1060],[B.lidah+1.2,MON.fb-40]],t)[0];}
  cam(heroCam,540,cy+Math.sin(R*.7)*4/z,z);}

/* ================= PUZZLE: 14,5 ton -> 77 bagian ================= */
const puzCam=$('#puzCam');
const PB=1640,PH=700,PW=300,PX=540;
S('rect',{x:-300,y:PB,width:1700,height:500,fill:'#13283c'},puzCam);
const cp=S('clipPath',{id:'fc'},defs);S('path',{d:flameD(PX,PB,PH,PW)},cp);
/* derek */
const crane=S('g',{},puzCam);
S('rect',{x:120,y:820,width:28,height:PB-820,fill:'#e0b23c'},crane);for(let y=840;y<PB;y+=60)S('path',{d:`M120 ${y} L148 ${y+60} M148 ${y} L120 ${y+60}`,stroke:'#a88320','stroke-width':4},crane);
const jib=S('g',{},crane);S('rect',{x:100,y:800,width:560,height:24,fill:'#e0b23c'},jib);S('rect',{x:60,y:780,width:80,height:60,fill:'#5d6b78'},jib);
const cable=S('line',{stroke:GREY,'stroke-width':5},jib);const hook=S('path',{d:'M0 0 v20 q0 22 -20 22',fill:'none',stroke:GREY,'stroke-width':8,'stroke-linecap':'round'},jib);
const xMark=S('g',{opacity:0},puzCam);S('circle',{r:58,fill:RED},xMark);S('path',{d:'M-24 -24 L24 24 M24 -24 L-24 24',stroke:INK,'stroke-width':12,'stroke-linecap':'round'},xMark);
const solid=S('path',{d:flameD(PX,PB,PH,PW),fill:'url(#brz)'},puzCam);
const COLS=7,ROWS=11,cw=PW/COLS,chh=PH/ROWS,x0=PX-PW/2,y0=PB-PH;
const pieces=[];
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const o=S('g',{},puzCam),i=S('g',{'clip-path':'url(#fc)'},o);
  S('rect',{x:x0+c*cw,y:y0+r*chh,width:cw,height:chh,fill:(r+c)%2?'#c48c56':'#a8723f',stroke:'#3a2714','stroke-width':3},i);
  pieces.push({o,cx:x0+(c+.5)*cw,cy:y0+(r+.5)*chh,k:pieces.length});}
/* urutan angkat: dari bawah ke atas */
const order=pieces.map(p=>p).sort((a,b)=>b.cy-a.cy||a.cx-b.cx);order.forEach((p,i)=>p.n=i);
const outline=S('path',{d:flameD(PX,PB,PH,PW),fill:'none',stroke:MNT,'stroke-width':10,opacity:0,filter:'url(#gl)'},puzCam);
const column=S('g',{},puzCam);S('path',{d:`M${PX-170} ${PB+16} L${PX-150} 2100 L${PX+150} 2100 L${PX+170} ${PB+16} Z`,fill:'url(#obl)'},column);S('rect',{x:PX-190,y:PB,width:380,height:24,fill:'#cfd9e1'},column);
function renderPuzzle(t){
  const split=t>=B.pecah;
  show(solid,split?0:1);
  /* derek mencoba mengangkat utuh */
  const tryU=seg(t,B.derek,B.derek+3),strain=t>B.derek&&t<B.s1?Math.sin(R*30)*1.6*tryU:0;
  jib.setAttribute('transform',`rotate(${strain+(t>B.derek&&t<B.s1?6*eo(tryU):0)} 134 812)`);
  const hx2=560,hy=split?lerp(1060,840,mod(R*.5,1)):lerp(840,y0+20,eo(seg(t,B.ton,B.ton+1)));
  cable.setAttribute('x1',hx2);cable.setAttribute('x2',hx2);cable.setAttribute('y1',824);cable.setAttribute('y2',hy);hook.setAttribute('transform',`translate(${hx2} ${hy})`);
  show(crane,1-seg(t,B.rakit-.4,B.rakit));
  const xb=bk(seg(t,B.derek+1.6,B.derek+2.1))*(1-seg(t,B.s1-.3,B.s1));show(xMark,xb>0?1:0);xMark.setAttribute('transform',`translate(${PX} 880) scale(${xb})`);
  /* pecah -> angkat -> rakit */
  const ex=eo(seg(t,B.pecah,B.pecah+1.2));
  pieces.forEach(p=>{const dx=(p.cx-PX)*.55*ex,dy=(p.cy-(PB-PH/2))*.35*ex;
    const up=seg(t,B.angkat+p.n*.022,B.angkat+p.n*.022+.6),back=seg(t,B.rakit+p.n*.016,B.rakit+p.n*.016+.55);
    let X=p.cx+dx,Y=p.cy+dy;
    if(back>0){X=lerp(p.cx+dx,p.cx,eo(back));Y=lerp(-400,p.cy,eo(back));}
    else if(up>0){Y=lerp(Y,-400,Math.pow(up,1.6));}
    p.o.setAttribute('transform',`translate(${X-p.cx} ${Y-p.cy})`);show(p.o,split?1:0);});
  const cu=eo(seg(t,B.rakit-.2,B.rakit+1));column.setAttribute('transform',`translate(0 ${lerp(500,0,cu)})`);show(column,cu);
  outline.setAttribute('opacity',t>B.puzzle?(.55+.35*Math.sin(R*6))*seg(t,B.puzzle,B.puzzle+.4):0);
  const z=t<B.rakit?1:lerp(1,.92,eo(seg(t,B.rakit,B.rakit+1)));
  cam(puzCam,540,lerp(1200,1240,seg(t,B.rakit,B.rakit+1)),z*.94);}

/* ================= GOLD: kusam -> lapisan emas ================= */
const goldCam=$('#goldCam');
const GB=1580,GH=640,GW=300;
S('rect',{x:-300,y:GB,width:1700,height:600,fill:'#13283c'},goldCam);
S('rect',{x:540-200,y:GB,width:400,height:26,fill:'#cfd9e1'},goldCam);
const cp2=S('clipPath',{id:'fc2'},defs);S('path',{d:flameD(540,GB,GH,GW)},cp2);
const gF=S('path',{d:flameD(540,GB,GH,GW)},goldCam);
const gHalo=S('path',{d:flameD(540,GB,GH,GW),fill:AMB,filter:'url(#gl)',opacity:0},goldCam);goldCam.insertBefore(gHalo,gF);
const gClip=S('g',{'clip-path':'url(#fc2)'},goldCam);
const spots=[];for(let i=0;i<26;i++)spots.push(S('circle',{cx:540+(rnd(i+40)-.5)*GW*.9,cy:GB-rnd(i+80)*GH*.85,r:14+rnd(i+120)*30,fill:'#5e8a73',opacity:0},gClip));
const gLayer=S('rect',{x:540-GW,width:GW*2,fill:'url(#gld)'},gClip);
const sheen=S('rect',{y:GB-GH,width:70,height:GH,fill:'#fff6d6',opacity:.55,transform:'skewX(-18)'},gClip);
const drops=[];for(let i=0;i<46;i++)drops.push({el:S('line',{stroke:'#8fd0ff','stroke-width':3,opacity:.5,'stroke-linecap':'round'},goldCam),x:20+((i*137.5)%1040),o:(i*.618)%1});
function molecule(p,o2){const g=S('g',{},p);
  if(o2){S('circle',{cx:-15,r:20,fill:RED},g);S('circle',{cx:15,r:20,fill:RED},g);TXT(g,'O₂',0,-30,26,INK);}
  else{S('circle',{r:22,fill:'#5aa9e6'},g);S('circle',{cx:-20,cy:16,r:12,fill:INK},g);S('circle',{cx:20,cy:16,r:12,fill:INK},g);TXT(g,'H₂O',0,-30,26,INK);}
  return g;}
const mols=[0,1,2,3,4,5].map(i=>({g:molecule(goldCam,i%2===0),s:i<3?-1:1,y:1020+(i%3)*170,ph:i*.29}));
const stars=[0,1,2,3,4].map(i=>{const g=S('path',{d:'M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z',fill:'#fff6d6'},goldCam);return{g,x:540+(rnd(i+7)-.5)*GW*.7,y:GB-80-rnd(i+9)*GH*.75,ph:i*.7};});
const ingots=[];for(let i=0;i<10;i++){const g=S('g',{},goldCam);S('path',{d:'M-56 0 L56 0 L44 -34 L-44 -34 Z',fill:'url(#gld)',stroke:'#9a6a1c','stroke-width':3},g);const c=i%3,r=Math.floor(i/3);g.setAttribute('transform',`translate(${150+c*118-(r%2)*0} ${GB-6-r*38})`);ingots.push(g);}

function renderGold(t){
  const pat=eo(seg(t,B.kusam+.6,B.kusam+3.6));gF.setAttribute('fill',mix('#c48c56','#6f9c84',pat*.85));
  spots.forEach((s,i)=>s.setAttribute('opacity',pat*(.5+.4*rnd(i+3))));
  const rainOn=t>B.kusam&&t<B.s2+.4;drops.forEach(d=>{const y=520+mod(R*1.1+d.o,1)*980;d.el.setAttribute('x1',d.x);d.el.setAttribute('x2',d.x-6);d.el.setAttribute('y1',y);d.el.setAttribute('y2',y+38);show(d.el,rainOn?.5:0);});
  const gu=eo(seg(t,B.lapis,B.lapis+1.3));gLayer.setAttribute('y',GB-GH*gu);gLayer.setAttribute('height',GH*gu+2);
  gHalo.setAttribute('opacity',gu*(.35+.2*Math.sin(R*3)));
  const sh=mod((t-B.kilap)/1.6,1);sheen.setAttribute('x',lerp(300,820,sh));show(sheen,t>B.kilap&&t<B.m3?.5:0);
  const mo=t>B.reaksi&&t<B.awal?1:0;
  mols.forEach(m=>{const p=mod(R*.55+m.ph,1),d=380*Math.abs(1-2*p)+30;m.g.setAttribute('transform',`translate(${540+m.s*(GW*.42+d)} ${m.y+Math.sin(R*2+m.ph*9)*20}) scale(1.5)`);show(m.g,mo*seg(t,B.reaksi,B.reaksi+.4));});
  stars.forEach(s=>{const k=Math.max(0,Math.sin(R*3+s.ph*5));s.g.setAttribute('transform',`translate(${s.x} ${s.y}) scale(${k})`);show(s.g,t>B.kilap?1:0);});
  const n=t<B.awal?0:t<B.th95+.6?7:10;
  ingots.forEach((g,i)=>{const at=i<7?B.awal+i*.08:B.th95+.6+(i-7)*.12;const b=bk(seg(t,at,at+.35));show(g,i<n&&b>0?1:0);
    g.setAttribute('transform',g.getAttribute('transform').replace(/ scale\([^)]*\)/,'')+` scale(${Math.max(.001,b)})`);});
  cam(goldCam,540,1160,1+.015*Math.sin(R*.6));}

/* ================= STORM: penangkal petir ================= */
const stormCam=$('#stormCam');
const SG=1500;
S('rect',{x:-900,y:SG,width:2900,height:900,fill:'#0f2a22'},stormCam);
for(let i=0;i<22;i++){const x=-700+i*120;if(Math.abs(x-540)<220)continue;S('circle',{cx:x,cy:SG-14,r:20+(i%3)*7,fill:'#173d31'},stormCam);}
const SM=monas(stormCam,540,SG,.55);
const topY=SM.fb-SM.fh;
const hiLine=S('line',{x1:-600,x2:1700,y1:topY,y2:topY,stroke:AMB,'stroke-width':4,'stroke-dasharray':'18 14'},stormCam);
const cloud=S('g',{},stormCam);[[400,720,120],[540,690,150],[690,730,120],[290,750,90],[800,755,90]].forEach(([x,y,r])=>S('ellipse',{cx:x,cy:y,rx:r,ry:r*.5,fill:'#3a4757'},cloud));
const boltD=`M590 760 L566 830 L596 830 L552 900 L578 900 L540 ${topY}`;
const bolt=S('path',{d:boltD,fill:'none',stroke:'#fff6b0','stroke-width':12,'stroke-linejoin':'round',filter:'url(#gl)'},stormCam);
const bolt2=S('path',{d:boltD,fill:'none',stroke:INK,'stroke-width':5,'stroke-linejoin':'round'},stormCam);
const flash=S('rect',{x:-900,y:-200,width:2900,height:2500,fill:'#dfe9ff',opacity:0},stormCam);
const cond=S('line',{x1:540,x2:540,y1:topY+10,y2:SG+60,stroke:MNT,'stroke-width':6,opacity:0},stormCam);
const sparks=[];for(let i=0;i<10;i++)sparks.push(S('circle',{r:9,fill:'#fff6b0',filter:'url(#gl)'},stormCam));
const rings=[0,1,2].map(()=>S('ellipse',{cx:540,cy:SG+60,fill:'none',stroke:MNT,'stroke-width':5},stormCam));
const ppl=[];[[300,1],[380,0],[700,1],[790,0],[230,0],[860,1]].forEach(([x,f])=>{const g=S('g',{transform:`translate(${540+(x-540)*.9} ${SG}) scale(.5)`},stormCam);S('circle',{cy:-58,r:13,fill:INK},g);S('path',{d:'M0 -44 L0 -16 M0 -16 L-10 0 M0 -16 L10 0 M0 -36 L-12 -22 M0 -36 L12 -22',stroke:INK,'stroke-width':7,'stroke-linecap':'round',fill:'none'},g);ppl.push(g);});
const chk=S('g',{},stormCam);S('circle',{r:34,fill:MNT},chk);S('path',{d:'M-15 2 L-4 13 L16 -11',fill:'none',stroke:'#0b1622','stroke-width':8,'stroke-linecap':'round'},chk);
const lift=S('g',{},stormCam);S('rect',{x:-14,y:-20,width:28,height:40,rx:4,fill:'#0b1622',stroke:MNT,'stroke-width':4},lift);
function strike(t,t0){const d=t-t0;return d>0&&d<.42?(d<.08||(d>.16&&d<.24)||(d>.3&&d<.36)?1:.25):0;}
function renderStorm(t){
  const sc=seg(t,B.sasaran,B.sasaran+.8);cloud.setAttribute('transform',`translate(0 ${lerp(-500,0,eo(sc))})`);show(cloud,sc);
  const times=[B.sasaran+1.1,B.sasaran+2.4,B.tangkal+.5,B.arus,B.arus+1.8,B.aman+.8];
  let s=0;times.forEach(x=>{s=Math.max(s,strike(t,x));});
  show(bolt,s);show(bolt2,s);flash.setAttribute('opacity',s*.18);
  const prot=t>=B.tangkal;
  SM.fl.style.filter=prot?`drop-shadow(0 0 ${10+6*Math.sin(R*6)}px #78d3c4)`:'';
  show(hiLine,seg(t,B.titik,B.titik+.5)*(1-seg(t,B.sasaran,B.sasaran+.4)));
  const ar=t>=B.arus;show(cond,ar?.85:0);
  sparks.forEach((p,i)=>{const u=mod(R*.9+i/sparks.length,1);p.setAttribute('cx',540);p.setAttribute('cy',lerp(topY,SG+60,u));show(p,ar?1:0);});
  rings.forEach((r,i)=>{const u=mod(R*.7+i/3,1);r.setAttribute('rx',40+u*420);r.setAttribute('ry',10+u*70);show(r,ar?(1-u)*.8:0);});
  const am=t>=B.aman;ppl.forEach(g=>g.querySelectorAll('circle,path').forEach(e=>{e.setAttribute(e.tagName==='circle'?'fill':'stroke',am?MNT:INK);}));
  const cb=bk(seg(t,B.aman+.3,B.aman+.8));show(chk,cb>0?1:0);chk.setAttribute('transform',`translate(540 ${SG+110}) scale(${cb})`);
  lift.setAttribute('transform',`translate(540 ${lerp(SG-90,topY+70,(Math.sin(R*.9)+1)/2)})`);show(lift,am?1:0);
  const z=kf([[0,1.4],[B.sendiri,1.4],[B.sendiri+1.6,.75],[B.sasaran,.75],[B.sasaran+1,1]],t)[0];
  const cy=kf([[0,1300],[B.sendiri,1300],[B.sendiri+1.6,1150],[B.sasaran,1150],[B.sasaran+1,1000]],t)[0];
  cam(stormCam,540,cy,z);}

Object.assign(RENDER,{hero:renderHero,puzzle:renderPuzzle,gold:renderGold,storm:renderStorm});

/* ================= teks ================= */
say('#tKg',.1,B.tugu-.25,.1);count('#nKg',.1,1.6,50);say('#tEmas',B.kg,B.tugu-.25);
say('#tTugu',B.tugu+.2,B.cara-.25);slam('#tCara',B.cara,B.lidah-.3);
say('#tBukan',B.lidah,B.m1-.3);
tag(1,B.m1,B.s1,B.m2-.3);tag(2,B.m2,B.s2,B.m3-.3);tag(3,B.m3,B.s3,B.recap-.3);
say('#tTon',B.ton,B.derek-.25);count('#nTon',B.ton+.1,1.3,14.5,v=>v.toFixed(1).replace('.',','));say('#tPerunggu',B.ton+.6,B.derek-.25);
slam('#tDerek',B.derek,B.s1-.3);
say('#t77',B.pecah,B.puzzle-.25);count('#n77',B.pecah+.1,1.2,77);say('#tRingan',B.angkat,B.puzzle-.25);
pop('#tPuzzle',B.puzzle,B.m2-.3);
say('#tKusam',B.kusam,B.s2-.25);
say('#tLapis',B.lapis,B.awal-.25);say('#tReaksi',B.reaksi,B.awal-.25);
say('#tAwal',B.awal,B.m3-.3);count('#nEmas',B.awal+.1,.9,35);
{const o={v:35};tl.fromTo(o,{v:35},{v:50,duration:.9,ease:'power2.out',onUpdate:()=>{$('#nEmas').textContent=Math.round(o.v);}},B.th95+.5);}
say('#t95',B.th95,B.m3-.3);
say('#tSendiri',B.sendiri,B.sasaran-.25);slam('#tSasaran',B.sasaran,B.s3-.25);
say('#tTangkal',B.tangkal,B.recap-.3);say('#tArus',B.arus,B.aman-.2);say('#tAman',B.aman,B.recap-.3);
tl.set('#tRecap',{opacity:1},B.recap);['#r1','#r2','#r3'].forEach((r,i)=>tl.fromTo(r,{opacity:0,x:-60},{opacity:1,x:0,duration:.45,ease:'power3.out'},B.recap+[0,1.5,2.8][i]));tl.to('#tRecap',{opacity:0,duration:.3},B.req-.25);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

/* ending: Monas mini lewat di rel */
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);const m=monas(g,0,0,.2);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-150,1250,p)} 1396)`);}};}});
