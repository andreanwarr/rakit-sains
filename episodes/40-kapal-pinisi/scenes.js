/* ===== 40 Kapal Pinisi ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',WD='#8a5a34',WD2='#6e4526',SAIL='#efe6d6',RUST='#a0522d';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function pinisi(p){const g=S('g',{},p);
  S('path',{d:'M-330 -40 Q-300 60 -200 80 H220 Q330 60 380 -70 L300 -60 H-260 Z',fill:WD},g);
  for(let i=0;i<4;i++)S('path',{d:`M${-310+i*6} ${-30+i*24} Q-200 ${70} 0 ${74-i*0} `,stroke:WD2,'stroke-width':3,fill:'none',opacity:.6},g);
  for(let i=0;i<3;i++)S('rect',{x:-280,y:-40+i*30,width:600,height:3,fill:WD2,opacity:.5},g);
  S('rect',{x:-260,y:-80,width:140,height:40,rx:6,fill:WD2},g);
  [[-60,-480],[150,-420]].forEach(([x,h])=>{S('rect',{x:x-6,y:h,width:12,height:-h-60,fill:'#5a3a22'},g);
    S('path',{d:`M${x} ${h+20} L${x-150} ${-90} H${x-10} Z`,fill:SAIL},g);S('path',{d:`M${x+8} ${h+40} L${x+120} ${-100} H${x+8} Z`,fill:SAIL,opacity:.9},g);});
  S('path',{d:'M300 -60 L470 -260 L480 -240 L330 -60 Z',fill:'#5a3a22'},g);S('path',{d:'M160 -400 L460 -250 L170 -110 Z',fill:SAIL,opacity:.85},g);
  return g;}
/* ---------- sea ---------- */
const se=$('#seCam');const ship=pinisi(se);const waves=[];for(let i=0;i<3;i++)waves.push(S('path',{fill:['#16466e','#1b5683','#123a5c'][i],opacity:.95},se));
const spl=[];for(let i=0;i<10;i++)spl.push(S('circle',{r:10,fill:INK},se));
const tagN=S('g',{},se);S('circle',{cx:0,cy:0,r:10,fill:MNT},tagN);LBL(tagN,'Bulukumba, Sulawesi Selatan',24,10,30,MNT,'start');
function wave(i,t){let d=`M-20 1920 L-20 ${1240+i*60}`;for(let x=-20;x<=1100;x+=20){d+=` L${x} ${1240+i*60+Math.sin(x/90+R*(1.4+i*.3)+i)*(18+12*Math.sin(R*.5))}`;}return d+' L1100 1920 Z';}
function renderSea(t){const storm=t>=B.kok&&t<B.m1?1:0;const roll=Math.sin(R*1.2)*(3+storm*5);ship.setAttribute('transform',`translate(${540+Math.sin(R*.4)*20} ${1210+Math.sin(R*1.4)*10}) rotate(${roll}) scale(.95)`);
  waves.forEach((w,i)=>w.setAttribute('d',wave(i,t)));spl.forEach((s,i)=>{const ph=mod(R*1.2+i/10,1);s.setAttribute('cx',250+i*60);s.setAttribute('cy',1230-Math.sin(ph*Math.PI)*120*storm);show(s,storm*(1-ph));});
  show(tagN,t>=B.nama&&t<B.kok?1:0);tagN.setAttribute('transform','translate(160 760)');
  se.setAttribute('transform',`translate(540 1100) scale(${t<B.tiga?lerp(1.15,1,seg(t,0,B.tiga)):1}) translate(-540 -1100)`);}
/* ---------- wood: kayu & sambungan ---------- */
const wd=$('#wdCam');
/* papan kiri: kayu biasa (lapuk), kanan: kayu besi */
const PL=[{x:120,nm:'kayu biasa',col:'#b98a5e'},{x:580,nm:'kayu besi / ulin',col:'#6b3e1f'}];
PL.forEach((p,i)=>{p.g=S('g',{},wd);S('rect',{x:p.x,y:720,width:380,height:300,rx:14,fill:p.col},p.g);for(let k=0;k<7;k++)S('path',{d:`M${p.x+10} ${740+k*40} Q${p.x+190} ${730+k*40+(i?4:14)} ${p.x+370} ${745+k*40}`,stroke:'rgba(0,0,0,.25)','stroke-width':i?5:3,fill:'none'},p.g);
  p.lab=LBL(p.g,p.nm,p.x+190,1060,34,i?MNT:AMB);});
const holes=[];for(let i=0;i<9;i++)holes.push(S('ellipse',{rx:16,ry:11,fill:'#2a1a0e'},PL[0].g));
const worms=[];for(let i=0;i<4;i++)worms.push(S('path',{stroke:'#e8d2b0','stroke-width':8,fill:'none','stroke-linecap':'round'},PL[0].g));
const names=S('g',{},wd);['kayu besi/ulin','kayu bitti','jati'].forEach((n,i)=>{const g=S('g',{transform:`translate(${200+i*340} 1200)`},names);S('rect',{x:-140,y:-36,width:280,height:72,rx:36,fill:'#0f2234',stroke:MNT,'stroke-width':4},g);LBL(g,n,0,10,30,MNT);});
/* sambungan */
const jn=S('g',{},wd);const pA=S('rect',{x:140,y:780,width:400,height:90,rx:10,fill:'#6b3e1f'},jn),pB=S('rect',{x:540,y:780,width:400,height:90,rx:10,fill:'#7a4a28'},jn);
const pC=S('rect',{x:340,y:870,width:400,height:90,rx:10,fill:'#6b3e1f'},jn);
const nail=S('g',{},jn);S('rect',{x:-8,y:-130,width:16,height:180,fill:'#9aa5ae'},nail);S('rect',{x:-26,y:-140,width:52,height:16,rx:4,fill:'#b9c3cc'},nail);const rust=[];for(let i=0;i<7;i++)rust.push(S('circle',{r:9,fill:RUST},nail));
const pegs=[];[380,540,700].forEach(x=>{const g=S('g',{},jn);S('rect',{x:-14,y:-30,width:28,height:220,rx:10,fill:'#c89a62',stroke:'#8a5a34','stroke-width':4},g);pegs.push({g,x});});
const clamp1=S('g',{},jn);LBL(clamp1,'lambung menyatu',540,1090,36,MNT);
function renderWood(t){const m2=t>=B.m2;show(PL[0].g,!m2?1:0);show(PL[1].g,!m2&&t>=B.sol1?seg(t,B.sol1,B.sol1+.4):0);show(names,!m2&&t>=B.sol1+1?seg(t,B.sol1+1,B.sol1+1.5):0);
  PL[0].g.setAttribute('transform',`translate(${t>=B.sol1?0:230} 0)`);
  const rot=seg(t,B.lapuk+.3,B.lapuk+2.6);holes.forEach((h,i)=>{h.setAttribute('cx',PL[0].x+40+rnd(i)*300);h.setAttribute('cy',750+rnd(i+20)*240);h.setAttribute('transform',`scale(1)`);show(h,rot*9>i?1:0);});
  worms.forEach((w,i)=>{const x=PL[0].x+60+i*80,y=800+(i%2)*120,ph=R*3+i;w.setAttribute('d',`M${x} ${y} q12 ${Math.sin(ph)*14} 24 0 t24 0 t24 0`);show(w,rot>.3?1:0);});
  show(jn,m2?1:0);const karat=t>=B.karat&&t<B.sol2;show(nail,karat?1:0);nail.setAttribute('transform','translate(540 900)');
  rust.forEach((r,i)=>{r.setAttribute('cx',(rnd(i)-.5)*16);r.setAttribute('cy',-110+i*24);r.setAttribute('r',4+12*seg(t,B.karat+.3+i*.2,B.karat+1+i*.2));});
  pegs.forEach((p,i)=>{const u=eo(seg(t,B.sol2+.4+i*.4,B.sol2+.9+i*.4));p.g.setAttribute('transform',`translate(${p.x} ${lerp(560,790,u)})`);show(p.g,t>=B.sol2?1:0);});
  const lk=t>=B.kunci?eo(seg(t,B.kunci,B.kunci+1)):0;pB.setAttribute('y',780);pC.setAttribute('x',lerp(340,340,lk));show(clamp1,lk);
  jn.setAttribute('transform',`translate(0 ${Math.sin(R*2)*(t>=B.kunci?0:4)})`);wd.setAttribute('transform','translate(540 960) scale(1.3) translate(-540 -960)');}
/* ---------- yard: dibangun tanpa gambar ---------- */
const yd=$('#ydCam');S('rect',{x:0,y:1300,width:1080,height:200,fill:'#3d3125'},yd);
const keel=S('rect',{x:220,y:1180,width:660,height:24,rx:8,fill:WD2},yd);
const PLK=[];for(let i=0;i<8;i++)PLK.push(S('path',{stroke:WD,'stroke-width':26,fill:'none','stroke-linecap':'round'},yd));
const bp=S('g',{transform:'translate(860 780)'},yd);S('rect',{x:-90,y:-70,width:180,height:140,rx:8,fill:'#2f6fa8'},bp);for(let i=0;i<4;i++)S('rect',{x:-70,y:-50+i*28,width:140,height:4,fill:'#bfe3ff'},bp);S('path',{d:'M-100 -80 L100 80 M100 -80 L-100 80',stroke:RED,'stroke-width':14},bp);
const vil=S('g',{},yd);['Tana Beru','Bira','Ara'].forEach((n,i)=>{const g=S('g',{transform:`translate(${220+i*320} 1390)`},vil);S('circle',{cy:-30,r:10,fill:MNT},g);LBL(g,n,0,10,40,MNT);});
const badge=S('g',{transform:'translate(540 800)'},yd);S('circle',{r:110,fill:'#0f2234',stroke:MNT,'stroke-width':8},badge);TXT(badge,'2017',0,10,80,MNT);LBL(badge,'warisan budaya takbenda',0,60,20,INK);
function renderYard(t){const u=seg(t,B.m3+.3,B.unesco);PLK.forEach((p,i)=>{const k=i/8;const y=1180-i*34;const w=330-i*12;const vis=clamp((u*8-i));
  p.setAttribute('d',`M${540-w*vis} ${y-Math.pow(i/8,2)*60} Q540 ${y+20} ${540+w*vis} ${y-Math.pow(i/8,2)*90}`);show(p,vis>0?1:0);});
  show(bp,t>=B.ingatan&&t<B.unesco?seg(t,B.ingatan,B.ingatan+.4):0);show(vil,t>=B.ingatan+1.5?1:0);
  const b=t>=B.unesco?bk(seg(t,B.unesco+.2,B.unesco+.8)):0;show(badge,b>0?1:0);badge.setAttribute('transform',`translate(540 760) scale(${b*1.35})`);}
Object.assign(RENDER,{sea:renderSea,wood:renderWood,yard:renderYard});
say('#tOpen',.1,B.nama-.25,.1);say('#tNama',B.nama,B.kok-.25);say('#tKok',B.kok,B.m1-.3);
tag(1,B.m1,B.sol1,B.m2-.3);tag(2,B.m2,B.sol2,B.m3-.3);tag(3,B.m3,B.ingatan,B.q-.3);
say('#tLapuk',B.lapuk,B.sol1-.25);say('#tKayu',B.sol1,B.m2-.3);say('#tKarat',B.karat,B.sol2-.25);say('#tPasak',B.sol2,B.kunci-.25);say('#tKunci',B.kunci,B.m3-.3);
say('#tIngat',B.ingatan,B.unesco-.25);say('#tUnesco',B.unesco,B.q-.3);say('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=pinisi(layer);return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1380) scale(.3)`);}};}});
