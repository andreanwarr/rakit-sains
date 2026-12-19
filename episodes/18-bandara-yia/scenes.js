/* ===== 18 Bandara YIA — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff5a4e',SEA='#14425f',SEA2='#1d5a7c',SAND='#c9a86a',LAND='#2f5a46';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill)=>TX(t,x,y,{'text-anchor':'middle','font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:12},glowF);
function plane(p,s=1,col=INK){const g=S('g',{transform:`scale(${s})`},p);
  S('path',{d:'M-80 0 Q-80 -12 -60 -12 L60 -12 Q90 -10 96 0 Q90 10 60 12 L-60 12 Q-80 12 -80 0Z',fill:col},g);
  S('path',{d:'M-10 -10 L-40 -62 L-22 -62 L26 -10Z M-10 10 L-40 62 L-22 62 L26 10Z M-70 -8 L-88 -36 L-76 -36 L-56 -8Z',fill:col},g);return g;}

/* ================= PETA: Jawa & zona megathrust ================= */
const mpCam=$('#mpCam');
S('rect',{x:-800,y:-400,width:2700,height:2800,fill:SEA,opacity:.55},mpCam);
S('path',{d:'M40 930 C200 880 380 905 540 895 C720 885 880 860 1040 905 L1040 1010 C880 1030 720 1060 560 1072 C400 1085 220 1065 40 1045 Z',fill:LAND,stroke:'#4f8a6c','stroke-width':6},mpCam);
TXT(mpCam,'JAWA',760,985,80,'#8cc4a6');
LBL(mpCam,'Samudra Hindia',820,1200,46,'#7fb2cc');
const fault=S('path',{d:'M-100 1285 C200 1260 500 1300 800 1270 C950 1255 1100 1270 1200 1265',fill:'none',stroke:RED,'stroke-width':10,'stroke-dasharray':'34 22','stroke-linecap':'round'},mpCam);
const faultLbl=LBL(mpCam,'zona megathrust',300,1345,40,RED);
const rip=S('g',{},mpCam);const RP=[];[[220,1275],[560,1290],[880,1265]].forEach(([x,y])=>{for(let k=0;k<2;k++)RP.push({c:S('circle',{cx:x,cy:y,fill:'none',stroke:RED,'stroke-width':6},rip),k});});
const pin=S('g',{transform:'translate(450 1068)'},mpCam);
const pinGlow=S('circle',{r:70,fill:AMB,filter:'url(#gl)',opacity:.5},pin);
S('circle',{r:42,fill:AMB},pin);plane(pin,.36,'#2a1c06').setAttribute('transform','rotate(-90) scale(.36)');
const pinLbl=S('g',{},mpCam);S('rect',{x:300,y:1100,width:300,height:64,rx:14,fill:'rgba(6,16,28,.85)',stroke:AMB,'stroke-width':4},pinLbl);LBL(pinLbl,'YIA, Kulon Progo',450,1144,36,AMB);
function renderMap(t){
  show(fault,t<B.zona?0:seg(t,B.zona,B.zona+.4)*(.65+.35*Math.sin(R*6)));show(faultLbl,seg(t,B.zona+.3,B.zona+.7));
  RP.forEach(({c,k})=>{const ph=mod(R*.7+k*.5,1);c.setAttribute('r',20+ph*160);show(c,t>B.zona?(1-ph)*.8:0);});
  const pb=bk(seg(t,.3,.8));pin.setAttribute('transform',`translate(450 1068) scale(${pb})`);pinGlow.setAttribute('opacity',.35+.25*Math.sin(R*4));
  show(pinLbl,seg(t,.8,1.2)*(1-seg(t,B.zona,B.zona+.3)));
  const z=lerp(1.02,1.9,sm(seg(t,B.berani,B.terburuk)));
  cam(mpCam,lerp(540,450,sm(seg(t,B.berani,B.terburuk))),lerp(1080,1120,sm(seg(t,B.berani,B.terburuk))),z);}

/* ================= SITUS: potongan melintang pantai → terminal ================= */
const PXM=20,GY=1340,TOP12=GY-12*PXM,UP=TOP12-230;      // dasar, batas tsunami 12 m, atap lantai atas
const BX1=430,BX2=1060;
const stCam=$('#stCam');
const world=S('g',{},stCam);
/* laut & pantai */
S('rect',{x:-700,y:GY+20,width:1100,height:900,fill:SEA},world);
const seaWave=S('path',{fill:'none',stroke:SEA2,'stroke-width':6},world);
S('path',{d:`M240 ${GY+20} Q330 ${GY+4} 400 ${GY} L1500 ${GY} L1500 2300 L240 2300 Z`,fill:SAND},world);
S('rect',{x:400,y:GY,width:1100,height:900,fill:'#3a3226'},world);S('rect',{x:400,y:GY,width:1100,height:14,fill:'#5c4c38'},world);
/* terminal */
const bld=S('g',{},world);
S('rect',{x:BX1,y:TOP12,width:BX2-BX1,height:GY-TOP12,fill:'#1b3348'},bld);
for(let x=BX1+30;x<BX2;x+=90)S('rect',{x:x,y:TOP12+16,width:56,height:GY-TOP12-16,fill:'#2b5677',opacity:.8},bld);
for(let x=BX1;x<=BX2;x+=90)S('rect',{x:x-8,y:TOP12,width:16,height:GY-TOP12,fill:'#c9d6e2'},bld);
const upFloor=S('rect',{x:BX1-20,y:UP,width:BX2-BX1+40,height:TOP12-UP,fill:'#24405a'},bld);
S('rect',{x:BX1-20,y:TOP12-20,width:BX2-BX1+40,height:22,fill:'#c9d6e2'},bld);
const upWin=[];for(let x=BX1+10;x<BX2-20;x+=70)upWin.push(S('rect',{x:x,y:UP+50,width:46,height:110,rx:6,fill:'#3f6f93'},bld));
S('path',{d:`M${BX1-60} ${UP+4} Q${(BX1+BX2)/2} ${UP-110} ${BX2+60} ${UP+4} Z`,fill:'#e7edf2'},bld);
const evac=S('rect',{x:BX1-20,y:UP,width:BX2-BX1+40,height:TOP12-UP,fill:'none',stroke:MNT,'stroke-width':10,filter:'url(#gl)'},bld);
const evacLbl=S('g',{},bld);S('rect',{x:BX1+90,y:TOP12+40,width:440,height:70,rx:16,fill:MNT},evacLbl);LBL(evacLbl,'zona evakuasi',BX1+310,TOP12+88,40,'#0c192a');
const siren=S('g',{transform:`translate(${(BX1+BX2)/2} ${UP-70})`},bld);S('rect',{x:-26,y:-46,width:52,height:46,rx:14,fill:AMB},siren);const sRay=S('g',{},siren);[-1,1].forEach(d=>[0,1].forEach(k=>S('path',{d:`M${d*(50+k*26)} -50 q${d*14} 24 0 48`,fill:'none',stroke:AMB,'stroke-width':8,'stroke-linecap':'round'},sRay)));
/* orang */
const ppl=S('g',{},world);const P=[];for(let i=0;i<24;i++){const g=S('g',{},ppl);S('circle',{cy:-38,r:9,fill:INK},g);S('rect',{x:-7,y:-28,width:14,height:28,rx:6,fill:i%3?INK:AMB},g);
  P.push({g,x0:120+rnd(i)*300+(i%2)*640,xe:BX1+30+(i%12)*48,ye:TOP12-4-(i<12?0:0)+(i>=12?0:0),d:i*.06});}
const crowd=S('g',{},world);const CR=[];for(let i=0;i<60;i++)CR.push(S('circle',{cx:BX1+20+(i%20)*30,cy:TOP12-24-Math.floor(i/20)*20,r:8,fill:i%4?INK:AMB},crowd));
/* tsunami */
const water=S('path',{fill:'#2a7db0',opacity:.88},world);const foam=S('path',{fill:'none',stroke:'#e6f6ff','stroke-width':10,'stroke-linecap':'round'},world);
const dim=S('g',{},world);S('path',{d:`M${BX1-50} ${GY} V${TOP12} M${BX1-72} ${GY} h44 M${BX1-72} ${TOP12} h44`,stroke:AMB,'stroke-width':7,fill:'none'},dim);TXT(dim,'12 m',BX1-90,(GY+TOP12)/2+20,60,AMB,'end');
/* gempa: gelombang seismik dari laut */
const quake=S('g',{},world);const QW=[];for(let k=0;k<4;k++)QW.push(S('path',{fill:'none',stroke:AMB,'stroke-width':7},quake));
const okRing=S('rect',{x:BX1-30,y:UP-120,width:BX2-BX1+60,height:GY-UP+120,rx:24,fill:'none',stroke:MNT,'stroke-width':8,opacity:0},world);
/* overlay di bawah subtitle: gauge magnitudo / jam / layar */
const hud=S('g',{},$('#v_site'));
const gauge=S('g',{transform:'translate(140 1690)'},hud);S('rect',{x:-30,y:-70,width:860,height:150,rx:22,fill:'rgba(6,16,28,.85)'},gauge);
const GW=800,gx=m=>(m-5)/4*GW;S('rect',{x:0,y:-14,width:GW,height:28,rx:14,fill:'#1d2e40'},gauge);const gFill=S('rect',{x:0,y:-14,height:28,rx:14,fill:AMB},gauge);
[5,6,7,8,9].forEach(m=>{S('rect',{x:gx(m)-3,y:20,width:6,height:18,fill:GREY},gauge);LBL(gauge,'M'+m,gx(m),66,30,GREY);});
const gNeedle=S('path',{d:'M0 -40 L-14 -62 L14 -62 Z',fill:INK},gauge);
const clk=S('g',{transform:'translate(540 1690)'},hud);S('circle',{r:130,fill:'rgba(6,16,28,.9)',stroke:INK,'stroke-width':8},clk);
const arc=S('path',{fill:AMB,opacity:.75},clk);const cHand=S('path',{d:'M0 0 L0 -105',stroke:INK,'stroke-width':10,'stroke-linecap':'round'},clk);
for(let i=0;i<12;i++)S('rect',{x:-3,y:-124,width:6,height:i%3?14:26,fill:INK,transform:`rotate(${i*30})`},clk);const cTx=TXT(clk,'',0,195,56,AMB);
const scr=S('g',{transform:'translate(540 1730) scale(.85)'},hud);S('rect',{x:-330,y:-170,width:660,height:340,rx:26,fill:'#0a121c',stroke:'#5d7286','stroke-width':10},scr);
const scrBg=S('rect',{x:-310,y:-150,width:620,height:300,rx:14,fill:'#3a0f0c'},scr);
S('path',{d:'M0 -120 L60 -16 L-60 -16 Z',fill:AMB},scr);TXT(scr,'!',0,-26,80,'#3a0f0c');
LBL(scr,'PERINGATAN DINI',0,50,52,INK);LBL(scr,'POTENSI TSUNAMI',0,112,52,AMB);
function renderSite(t){
  /* gempa */
  const qOn=t>B.m1&&t<B.m2;const amp=qOn?(t<B.m88?lerp(4,16,seg(t,B.m1,B.m88)):lerp(16,6,seg(t,B.m88,B.m2))):0;
  world.setAttribute('transform',`translate(${Math.sin(R*47)*amp} ${Math.cos(R*39)*amp*.4})`);
  QW.forEach((q,k)=>{const ph=mod(R*.9+k/4,1);const r=40+ph*1100;q.setAttribute('d',`M${-200+r*.0} ${GY+300} m${-r} 0 a${r} ${r*.55} 0 0 1 ${2*r} 0`);show(q,qOn?(1-ph)*.7:0);});
  okRing.setAttribute('opacity',t>B.m88+.8&&t<B.m2?.5+.4*Math.sin(R*5):0);
  show(gauge,seg(t,B.m1+.3,B.m1+.7)*(1-seg(t,B.m2-.3,B.m2)));
  const mag=t<B.m88?lerp(5,7.2,seg(t,B.m1+.3,B.m88))+Math.sin(R*20)*.05:lerp(7.2,8.8,eo(seg(t,B.m88+.2,B.m88+1.6)));
  gFill.setAttribute('width',gx(mag));gNeedle.setAttribute('transform',`translate(${gx(mag)} 0)`);gFill.setAttribute('fill',t>B.m88?MNT:AMB);
  /* tsunami 12 m: naik, tahan, surut */
  const lv=kf([[0,0],[B.dua12,0],[B.dua12+2.2,1],[B.atas+.2,1],[B.atas+1.8,0],[DUR,0]],t)[0];
  const front=lerp(260,1500,eo(seg(t,B.dua12,B.dua12+2.4)));const wy=lerp(GY+20,TOP12,lv);
  if(lv>0.001){let d=`M-700 ${GY+30} L-700 ${wy}`;for(let x=-700;x<=front;x+=40)d+=` L${x} ${wy+Math.sin(R*4+x*.02)*8}`;d+=` Q${front+60} ${wy+20} ${front+40} ${GY} L${front} ${GY+30} Z`;water.setAttribute('d',d);
    let f='';for(let x=-700;x<=front;x+=40)f+=(f?' L':'M')+`${x} ${wy+Math.sin(R*4+x*.02)*8}`;foam.setAttribute('d',f);show(water,1);show(foam,1);}else{show(water,0);show(foam,0);}
  show(dim,lv>.95&&t<B.atas+1?1:0);
  /* evakuasi */
  const ev=t>=B.atas&&t<B.m3+.2;show(evac,ev?.5+.4*Math.sin(R*5):0);
  const eb=bk(seg(t,B.atas+.4,B.atas+.9))*(1-seg(t,B.m3-.3,B.m3));show(evacLbl,eb>0?1:0);evacLbl.setAttribute('transform',`translate(${(BX1+BX2)/2*(1-eb)} ${(TOP12+75)*(1-eb)}) scale(${eb})`);
  P.forEach((p,i)=>{const u=sm(seg(t,B.atas+.6+p.d,B.atas+2.6+p.d));const stair=760;let x,y;
    if(u<.5){x=lerp(p.x0,stair,u*2);y=GY;}else{const v=(u-.5)*2;x=lerp(stair,p.xe,v);y=lerp(GY,TOP12-4,Math.min(1,v*2));}
    p.g.setAttribute('transform',`translate(${x} ${y})`);});
  show(ppl,t>B.atas+.3&&t<B.m3?1:0);
  const nc=Math.round(lerp(0,60,seg(t,B.nampung,B.nampung+1.8)));CR.forEach((c,i)=>show(c,t<B.m3&&i<nc?1:0));
  /* waktu & peringatan dini */
  show(clk,seg(t,B.menit,B.menit+.4)*(1-seg(t,B.ews-.3,B.ews)));
  const m=lerp(0,30,seg(t,B.menit+.3,B.ews-.4));const a=m/60*Math.PI*2;cHand.setAttribute('transform',`rotate(${m*6})`);
  arc.setAttribute('d',m>.1?`M0 0 L0 -115 A115 115 0 0 1 ${Math.sin(a)*115} ${-Math.cos(a)*115} Z`:'');cTx.textContent=m<20?Math.round(m)+' menit':'20–30 menit';
  show(scr,seg(t,B.ews+.3,B.ews+.7)*(1-seg(t,B.req-.3,B.req)));scrBg.setAttribute('fill',Math.sin(R*7)>0?'#5a1410':'#3a0f0c');
  const alarm=t>B.ews&&t<B.req;show(sRay,alarm&&Math.sin(R*9)>0?1:0);siren.setAttribute('transform',`translate(${(BX1+BX2)/2} ${UP-70}) scale(${t>B.ews?1:0})`);
  upWin.forEach((w,i)=>w.setAttribute('fill',t>B.layar+i*.08&&t<B.req?(Math.sin(R*7)>0?AMB:'#8a3a12'):'#3f6f93'));
  let s='';for(let x=-700;x<=400;x+=40)s+=(s?' L':'M')+`${x} ${GY+36+Math.sin(R*2+x*.03)*5}`;seaWave.setAttribute('d',s);
  /* kamera */
  const z=t<B.m1?lerp(1.25,1,sm(seg(t,B.terburuk,B.tiga+1))):t>=B.m2&&t<B.m3?lerp(1,.94,sm(seg(t,B.m2,B.dua12))):t>=B.req?1.04:1;
  cam(stCam,t>=B.m2&&t<B.m3?600:680,t<B.m1?lerp(960,1010,sm(seg(t,B.terburuk,B.tiga+1))):1010,z);}

Object.assign(RENDER,{map:renderMap,site:renderSite});

/* ================= teks ================= */
say('#tOpen',.1,B.zona-.25,.1);pop('#tSamudra',.9,B.zona-.25);
say('#tZona',B.zona,B.berani-.25);slam('#tBerani',B.berani,B.terburuk-.25);
say('#tTerburuk',B.terburuk,B.tiga-.25);slam('#tTiga',B.tiga,B.m1-.3);
tag(1,B.m1,B.m88,B.m2-.3);tag(2,B.m2,B.dua12,B.m3-.3);tag(3,B.m3,B.ews,B.req-.3);
say('#t88',B.m88,B.belum-.25);count('#n88',B.m88+.2,1.4,8.8,v=>v.toFixed(1).replace('.',','));
say('#tBelum',B.belum,B.m2-.3);
say('#tTsu',B.dua12,B.atas-.25);say('#tAtas',B.atas,B.nampung-.25);
say('#tNampung',B.nampung,B.m3-.3);count('#n10k',B.nampung+.1,1.6,10000,v=>Math.round(v).toLocaleString('id-ID'));pop('#tWarga',B.nampung+1.4,B.m3-.3);
say('#tMenit',B.menit,B.ews-.25);say('#tEws',B.ews,B.layar-.25);say('#tLayar',B.layar,B.req-.3);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=plane(layer,.9);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} ${1370-Math.sin(p*Math.PI)*40}) scale(.9)`);}};}});
