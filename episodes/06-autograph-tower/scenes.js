/* ===== 06 Autograph Tower — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d';
lg('twr',[[0,'#f3f7f9'],[1,'#b9c6d1']],1,0);lg('soil',[[0,'#5a4632'],[1,'#3a2c1f']]);lg('dense',[[0,'#3d4652'],[1,'#252c35']]);
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
/* gedung: base y, tinggi h, lebar w; bentuk meruncing + mahkota */
function tower(p,x,base,h,w){const g=S('g',{},p);const top=base-h;
  S('path',{d:`M${x-w/2} ${base} L${x-w/2} ${top+h*.12} L${x-w*.35} ${top+h*.06} L${x} ${top+h*.03} L${x+w*.3} ${top+h*.06} L${x+w/2} ${top+h*.1} L${x+w/2} ${base} Z`,fill:'url(#twr)'},g);
  S('path',{d:`M${x-4} ${top+h*.03} L${x} ${top} L${x+4} ${top+h*.03} Z`,fill:INK},g);
  for(let y=top+h*.14;y<base;y+=h/38)S('line',{x1:x-w/2,x2:x+w/2,y1:y,y2:y,stroke:'#9fb1c2','stroke-width':1.4,opacity:.7},g);
  return g;}

/* ================= TOWER (pembuka + recap) ================= */
const towerCam=$('#towerCam');
const AB=1500,AH=640,AX=540;
[[120,1180,120],[250,1300,90],[820,1250,130],[960,1350,100],[690,1380,80],[390,1400,70]].forEach(([x,y,w])=>S('rect',{x:x-w/2,y,width:w,height:AB-y,fill:'#16324d'},towerCam));
const TWR=tower(towerCam,AX,AB,AH,120);
S('rect',{x:-200,y:AB,width:1500,height:600,fill:'#0b1622'},towerCam);
const pool=S('rect',{x:AX-56,y:AB-AH*326/383-6,width:112,height:12,rx:4,fill:MNT,filter:'url(#gl)'},towerCam);
const hdim=S('g',{},towerCam);S('line',{x1:680,x2:680,y1:AB,y2:AB-AH,stroke:AMB,'stroke-width':5},hdim);[AB,AB-AH].forEach(y=>S('line',{x1:660,x2:700,y1:y,y2:y,stroke:AMB,'stroke-width':5},hdim));
const icons=S('g',{},towerCam);
const icSoil=S('path',{fill:'none',stroke:AMB,'stroke-width':8},icons);const icQ=S('path',{fill:'none',stroke:RED,'stroke-width':8},icons);const icW=[0,1,2].map(()=>S('path',{fill:'none',stroke:MNT,'stroke-width':8,'stroke-linecap':'round'},icons));
function renderTower(t){
  const rec=t>=B.recap;
  show(hdim,rec?0:seg(t,B.tinggi,B.tinggi+.6)*(1-seg(t,B.masalah0,B.masalah0+.3)));
  show(pool,rec?1:seg(t,B.kolam,B.kolam+.4));pool.setAttribute('opacity',(rec?1:seg(t,B.kolam,B.kolam+.4))*(.7+.3*Math.sin(R*5)));
  const ui=!rec&&t>B.lunak&&t<B.m1;show(icons,ui?1:0);
  let d='M300 1560';for(let x=300;x<780;x+=40)d+=` q20 ${t>B.lunak?14*Math.sin(R*6+x):0} 40 0`;icSoil.setAttribute('d',d);show(icSoil,seg(t,B.lunak,B.lunak+.3));
  const sh=t>B.gempa0&&t<B.m1?Math.sin(R*40)*8:0;TWR.setAttribute('transform',`translate(${sh} 0)`);
  icQ.setAttribute('d',`M200 1530 l20 -30 l20 60 l20 -60 l20 30`);show(icQ,seg(t,B.gempa0,B.gempa0+.3));
  icW.forEach((w,i)=>{const y=820+i*90,x=-100+mod(R*500+i*220,600);w.setAttribute('d',`M${x} ${y} h120 q26 0 26 -20`);show(w,seg(t,B.angin0,B.angin0+.3));});
  if(t>B.angin0&&t<B.m1)TWR.setAttribute('transform',`translate(${sh} 0) skewX(${Math.sin(R*2)*1.2})`);
  let z,cy;
  const pool0=AB-AH*326/383;
  if(!rec){z=kf([[0,.9],[B.kolam,.9],[B.kolam+.8,1.8],[B.masalah0,1.8],[B.masalah0+.8,.9]],t)[0];cy=kf([[0,1230],[B.kolam,1230],[B.kolam+.8,pool0-22],[B.masalah0,pool0-22],[B.masalah0+.8,1230]],t)[0];}
  else{z=.9;cy=1230;}
  const grow=rec?1:eo(seg(t,0,B.tinggi+1.4));TWR.setAttribute('transform',(TWR.getAttribute('transform')||'')+` translate(0 ${AB}) scale(1 ${Math.max(.001,grow)}) translate(0 ${-AB})`);
  cam(towerCam,AX,cy,z);}

/* ================= GROUND: fondasi ================= */
const groundCam=$('#groundCam');
const GS=980,GD=1280,GB=1760;
S('rect',{x:-300,y:GS,width:1700,height:GD-GS,fill:'url(#soil)'},groundCam);
S('rect',{x:-300,y:GD,width:1700,height:GB+400-GD,fill:'url(#dense)'},groundCam);
TXT(groundCam,'tanah lunak',90,GS+120,40,'#d9b88f','start');TXT(groundCam,'lapisan padat',90,GD+90,40,GREY,'start');
const gTower=tower(groundCam,540,GS,360,180);
const pit=S('rect',{x:420,y:GS,width:240,height:0,fill:'#2a3d52'},groundCam);
const piles=[];for(let i=0;i<7;i++){const x=440+i*33;piles.push(S('rect',{x:x-6,y:GS,width:12,height:0,fill:'#c9d5df'},groundCam));}
const sink=S('g',{},groundCam);
const pdim=S('g',{},groundCam);S('line',{x1:740,x2:740,y1:GS,y2:GB,stroke:AMB,'stroke-width':5},pdim);[GS,GB].forEach(y=>S('line',{x1:720,x2:760,y1:y,y2:y,stroke:AMB,'stroke-width':5},pdim));TXT(pdim,'±85 m',770,(GS+GB)/2,64,AMB,'start');
const dDim=S('g',{},groundCam);TXT(dDim,'20+ m',300,GS+90,54,MNT,'end');S('line',{x1:320,x2:410,y1:GS+70,y2:GS+70,stroke:MNT,'stroke-width':4},dDim);
const flows=[];for(let i=0;i<14;i++)flows.push(S('circle',{r:9,fill:AMB,filter:'url(#gl)'},groundCam));
function renderGround(t){
  /* masalah: tanpa fondasi dalam, gedung amblas sedikit */
  const sk=t<B.s1?seg(t,B.m1+1,B.m1+3.5)*40:lerp(40,0,eo(seg(t,B.s1,B.s1+1)));
  gTower.setAttribute('transform',`translate(0 ${sk})`);
  const pu=eo(seg(t,B.gali,B.gali+1));pit.setAttribute('height',pu*80);show(dDim,seg(t,B.gali+.6,B.gali+1));
  const lu=eo(seg(t,B.tiang,B.tiang+1.6));piles.forEach((p,i)=>p.setAttribute('height',lu*(GB-GS)*(0.96+(i%2)*.04)));
  show(pdim,seg(t,B.m85,B.m85+.5));
  const fu=t>B.beban&&t<B.m2;flows.forEach((c,i)=>{const x=440+(i%7)*33,u=mod(R*.6+i*.11,1);c.setAttribute('cx',x);c.setAttribute('cy',lerp(GS-100,GB,u));show(c,fu?.95:0);});
  const z=kf([[B.m1,.9],[B.gali,.9],[B.tiang,.7],[B.beban,.7]],t)[0];const cy=kf([[B.m1,1000],[B.gali,1000],[B.tiang,1063],[B.beban,1063]],t)[0];
  cam(groundCam,540,cy,z);}

/* ================= QUAKE: beton bertulang + simulasi ================= */
const quakeCam=$('#quakeCam');
S('rect',{x:-300,y:1500,width:1700,height:500,fill:'#2b2320'},quakeCam);
const qT=S('g',{},quakeCam);
S('rect',{x:420,y:780,width:240,height:720,fill:'#c9d5df'},qT);
const rebar=S('g',{},qT);for(let x=440;x<=640;x+=40)S('line',{x1:x,x2:x,y1:790,y2:1490,stroke:'#5d7186','stroke-width':6},rebar);for(let y=810;y<1500;y+=50)S('line',{x1:425,x2:655,y1:y,y2:y,stroke:'#5d7186','stroke-width':4},rebar);
const wave=S('path',{fill:'none',stroke:RED,'stroke-width':6},quakeCam);
const bars=S('g',{},quakeCam);const bA=S('rect',{x:760,width:80,fill:GREY},bars),bB=S('rect',{x:880,width:80,fill:MNT},bars);
TXT(bars,'aturan',800,1560,32,GREY);TXT(bars,'desain',920,1560,32,MNT);
function renderQuake(t){
  const shake=t<B.s2?Math.sin(R*38)*14*seg(t,B.m2,B.m2+.5):(t>B.simulasi&&t<B.minimum?Math.sin(R*30)*8:0);
  qT.setAttribute('transform',`translate(${shake} 0)`);
  show(rebar,seg(t,B.beton,B.beton+.6));
  let d='M60 1680';for(let x=60;x<1020;x+=12)d+=` L${x} ${1680+Math.sin(x*.05+R*14)*30*(t<B.s2||t>B.simulasi?1:0)}`;wave.setAttribute('d',d);show(wave,(t<B.s2||(t>B.simulasi&&t<B.minimum+1))?1:0);
  const bu=eo(seg(t,B.aturan,B.aturan+.8));show(bars,seg(t,B.aturan,B.aturan+.3));
  bA.setAttribute('y',1520-280*bu);bA.setAttribute('height',280*bu);bB.setAttribute('y',1520-420*bu);bB.setAttribute('height',420*bu);
  cam(quakeCam,540,1150,.95);}

/* ================= WIND: penggaris, bandul, belt truss ================= */
const windCam=$('#windCam');
S('rect',{x:-300,y:1500,width:1700,height:500,fill:'#0b1622'},windCam);
const ruler=S('path',{fill:'#e9d9a8',stroke:'#8a7448','stroke-width':4},windCam);
const gusts=[0,1,2,3].map(()=>S('path',{fill:'none',stroke:MNT,'stroke-width':8,'stroke-linecap':'round'},windCam));
const dmp=S('g',{},windCam);S('rect',{x:-110,y:-330,width:220,height:710,fill:'none',stroke:GREY,'stroke-width':8},dmp);
const pend=S('g',{transform:'translate(0 -300)'},dmp);S('line',{x1:0,y1:0,x2:0,y2:230,stroke:INK,'stroke-width':6},pend);S('circle',{cx:0,cy:260,r:44,fill:AMB},pend);
const dX=S('g',{},windCam);S('path',{d:'M-90 -90 L90 90 M90 -90 L-90 90',stroke:RED,'stroke-width':18,'stroke-linecap':'round'},dX);
const bt=S('g',{},windCam);const BX=540,BTOP=800,BBOT=1500,BW=300;
const cols=[];[-150,-75,0,75,150].forEach(dx=>cols.push(S('rect',{x:BX+dx-7,y:BTOP,width:14,height:BBOT-BTOP,fill:dx===0?'#5d7186':'#9fb1c2'},bt)));
const core=S('rect',{x:BX-40,y:BTOP,width:80,height:BBOT-BTOP,fill:'#5d7186',opacity:.6},bt);
const belts=[900,1200].map(y=>{const g=S('g',{},bt);S('rect',{x:BX-BW/2,y:y-30,width:BW,height:60,fill:'none',stroke:MNT,'stroke-width':6},g);
  let d='';for(let x=BX-BW/2;x<BX+BW/2;x+=30)d+=`M${x} ${y-30} L${x+30} ${y+30} M${x+30} ${y-30} L${x} ${y+30} `;S('path',{d,stroke:MNT,'stroke-width':3},g);return g;});
const ties=[1000,1280].map(y=>S('path',{d:`M${BX-150} ${y} L${BX-40} ${y} M${BX+150} ${y} L${BX+40} ${y}`,stroke:AMB,'stroke-width':10,'stroke-linecap':'round'},bt));
function renderWind(t){
  const phase=t<B.bandul?'ruler':t<B.s3?'damper':'belt';
  const w=t<B.s3?1:(t<B.kaku?.6:.18);
  gusts.forEach((g,i)=>{const y=760+i*190,x=-300+mod(R*520+i*260,1500);g.setAttribute('d',`M${x} ${y} h150 q30 0 30 -24`);show(g,.85);});
  /* penggaris melengkung */
  const bend=Math.sin(R*2.2)*60*w+60*w;
  const rx=540,rb=1500,rt=800;ruler.setAttribute('d',`M${rx-24} ${rb} Q${rx-24+bend*.4} ${(rb+rt)/2} ${rx-24+bend} ${rt} L${rx+24+bend} ${rt} Q${rx+24+bend*.4} ${(rb+rt)/2} ${rx+24} ${rb} Z`);
  show(ruler,phase==='ruler'?1:0);
  show(dmp,phase==='damper'?1:0);dmp.setAttribute('transform',`translate(540 1120)`);pend.setAttribute('transform',`translate(0 -300) rotate(${Math.sin(R*2.5)*16})`);
  const xu=bk(seg(t,B.nggak,B.nggak+.5))*(1-seg(t,B.s3-.2,B.s3+.2));show(dX,xu>0?1:0);dX.setAttribute('transform',`translate(540 1000) scale(${xu})`);
  show(bt,phase==='belt'?1:0);
  const sway=Math.sin(R*2.2)*(t<B.kaku?14:4);bt.setAttribute('transform',`skewX(${sway*.06})`);
  belts.forEach(b=>show(b,seg(t,B.belt,B.belt+.6)));ties.forEach(l=>show(l,seg(t,B.ikat,B.ikat+.5)));
  cols.forEach((c,i)=>c.setAttribute('fill',t>B.bareng?(i===2?'#5d7186':MNT):(i===2?'#5d7186':'#9fb1c2')));
  cam(windCam,540,1080,1);}

Object.assign(RENDER,{tower:renderTower,ground:renderGround,quake:renderQuake,wind:renderWind});

/* ================= teks ================= */
say('#tNama',.1,B.tertinggi-.25,.1);say('#tTinggi',B.tinggi,B.tertinggi-.25);count('#nT',B.tinggi,1.5,382.9,v=>v.toFixed(1).replace('.',','));
say('#tTertinggi',B.tertinggi,B.kolam-.25);tl.fromTo('#tSel',{opacity:0},{opacity:1,duration:.4},B.selatan);tl.set('#tSel',{opacity:0},0);
say('#tKolam',B.kolam,B.masalah0-.25);
tl.set('#tTiga',{opacity:1},B.lunak);['#w1','#w2','#w3'].forEach((w,i)=>{tl.set(w,{opacity:0},0);tl.fromTo(w,{opacity:0,y:30},{opacity:1,y:0,duration:.4,ease:'back.out(2)'},[B.lunak,B.gempa0,B.angin0][i]);});tl.to('#tTiga',{opacity:0,duration:.3},B.berdiri-.25);
slam('#tBerdiri',B.berdiri,B.m1-.3);
tag(1,B.m1,B.s1,B.m2-.3);tag(2,B.m2,B.s2,B.m3-.3);tag(3,B.m3,B.s3,B.recap-.3);
say('#tLunak',B.m1+.6,B.gali-.25);say('#tGali',B.gali,B.tiang-.25);say('#tTiang',B.tiang,B.m2-.3);say('#tDalam',B.terdalam,B.beban-.2);say('#tBeban',B.beban,B.m2-.3);
say('#tGempa',B.m2+.6,B.beton-.25);say('#tBeton',B.beton,B.simulasi-.25);say('#tSimul',B.simulasi,B.m3-.3);
say('#tPeng',B.penggaris,B.bandul-.25);say('#tBandul',B.bandul,B.s3-.25);tl.fromTo('#tNggak',{opacity:0},{opacity:1,duration:.3},B.nggak);
say('#tBelt',B.belt,B.kaku-.25);say('#tIkat',B.ikat,B.kaku-.25);slam('#tKaku',B.kaku,B.recap-.3);
tl.set('#tRecap',{opacity:1},B.recap);['#r1','#r2','#r3'].forEach((r,i)=>tl.fromTo(r,{opacity:0,x:-60},{opacity:1,x:0,duration:.45,ease:'power3.out'},B.recap+[0,2.2,3][i]));tl.to('#tRecap',{opacity:0,duration:.3},B.req-.25);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);tower(g,0,0,260,40);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-100,1180,p)} 1400)`);}};}});
