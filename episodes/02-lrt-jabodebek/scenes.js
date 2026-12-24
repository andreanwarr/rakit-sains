/* ===== Episode 02 — LRT Jabodebek tanpa masinis: rig, adegan, ketukan teks ===== */
const FD='Big Shoulders Display',FT='Plus Jakarta Sans';
const lab=(txt,x,y,o={},p)=>TX(txt,x,y,{'font-family':FT,'font-weight':700,'font-size':46,fill:'#f3f7f9','text-anchor':'middle',stroke:'#071321','stroke-width':12,'paint-order':'stroke','stroke-linejoin':'round',...o},p);
const cam=(el,z,cx,cy,ox=540,oy=960)=>el.setAttribute('transform',`translate(${ox} ${oy}) scale(${z*(1+Math.sin(R*.9)*.006)}) translate(${-cx} ${-cy})`);
lg('gWin',[[0,'#1a3550'],[1,'#07121f']]);
lg('gDeck',[[0,'#9fb0bf'],[1,'#5f7285']]);

/* ================= LRT tampak samping — moncong di x=0, kepala rel di y=0 ================= */
function makeLRT(parent,cars=2,L=560){const g=S('g',{},parent);const wheels=[];
  for(let c=0;c<cars;c++){const x0=-L*(c+1)-c*14,cg=S('g',{},g);
    const front=c===0;
    const d=front?`M${x0} -168 L-70 -168 C-30 -168 -6 -150 0 -110 L4 -40 C4 -26 -6 -18 -20 -18 L${x0} -18 Z`:`M${x0} -168 L${x0+L} -168 L${x0+L} -18 L${x0} -18 Z`;
    S('path',{d,fill:'url(#gBody)'},cg);
    S('rect',{x:x0+20,y:-142,width:L-(front?120:40),height:46,rx:10,fill:'#0f2337'},cg);
    for(let x=x0+40;x<x0+L-(front?150:60);x+=86)S('rect',{x,y:-137,width:62,height:36,rx:8,fill:'#1d3a55'},cg);
    [x0+L*.3,x0+L*.68].forEach(x=>{S('rect',{x:x-28,y:-134,width:56,height:104,rx:5,fill:'#cfd9e2',stroke:'#7d8ea0','stroke-width':3},cg);S('path',{d:`M${x} -134 V-30`,stroke:'#7d8ea0','stroke-width':3},cg);});
    S('rect',{x:x0,y:-80,width:front?L-6:L,height:12,fill:'#e5484d'},cg);
    S('rect',{x:x0,y:-30,width:front?L-14:L,height:12,fill:'#5d6f82'},cg);
    if(front){S('path',{d:'M-112 -150 L-62 -150 C-34 -146 -18 -128 -12 -98 L-112 -98 Z',fill:'url(#gWin)'},cg);
      S('ellipse',{cx:-8,cy:-56,rx:7,ry:10,fill:'#fffbe6',filter:'url(#glowF)'},cg);}
    [x0+L*.17,x0+L*.83].forEach(bx=>{S('rect',{x:bx-62,y:-26,width:124,height:16,rx:5,fill:'#2b3b4e'},cg);
      [-34,34].forEach(dx=>{const w=S('g',{},cg);S('circle',{r:17,fill:'#1d2c3d',stroke:'#8ea2b5','stroke-width':4},w);S('rect',{x:-2,y:-13,width:4,height:26,fill:'#8ea2b5'},w);wheels.push({el:w,x:bx+dx});});});
  }
  const brake=S('g',{opacity:0},g);wheels.forEach(w=>S('circle',{cx:w.x,cy:-17,r:24,fill:'#e5484d',opacity:.55,filter:'url(#glowF)'},brake));
  const ant=S('g',{},g);S('rect',{x:-200,y:-186,width:8,height:18,fill:'#7d8ea0'},ant);S('circle',{cx:-196,cy:-190,r:7,fill:'#78d3c4'},ant);
  return {g,wheels,brake,len:L*cars+14*(cars-1),
    spin(d){wheels.forEach(w=>w.el.setAttribute('transform',`translate(${w.x} -17) rotate(${(d/17*57.3)%360})`));}};}
/* jalur layang: gelagar U + rel ketiga, tiang tiap P */
function viaduct(parent,x0,x1,P=420,deckY=0,ground=520){const g=S('g',{},parent);
  for(let x=Math.ceil(x0/P)*P;x<x1;x+=P){S('rect',{x:x-26,y:deckY+60,width:52,height:ground-60,fill:'#3b5068'},g);S('rect',{x:x-60,y:deckY+46,width:120,height:26,rx:6,fill:'#4b6178'},g);}
  S('rect',{x:x0,y:deckY+8,width:x1-x0,height:44,fill:'url(#gDeck)'},g);S('rect',{x:x0,y:deckY-34,width:x1-x0,height:20,fill:'#8ea0b2',opacity:.9},g);
  S('rect',{x:x0,y:deckY,width:x1-x0,height:8,fill:'#c3ced8'},g);S('rect',{x:x0,y:deckY-12,width:x1-x0,height:5,fill:'#ffb547',opacity:.65},g);
  for(let x=x0;x<x1;x+=60)S('rect',{x,y:deckY+8,width:30,height:6,fill:'#2b3b4e'},g);
  return g;}
function city(parent,y,n,seed,col='#13293f'){const g=S('g',{},parent);let x=-900;for(let i=0;i<n;i++){const w=90+rnd(seed+i)*150,h=180+rnd(seed+i*3)*520;S('rect',{x,y:y-h,width:w,height:h,fill:col},g);
  for(let wy=y-h+30;wy<y-30;wy+=46)for(let wx=x+18;wx<x+w-24;wx+=34)if(rnd(seed+wx*.3+wy)>.62)S('rect',{x:wx,y:wy,width:14,height:20,fill:'#2a4a68',opacity:.8},g);x+=w+10+rnd(seed+i+40)*30;}return g;}

/* =====================================================================
   VIEW A — KABIN: wajah depan LRT, kursi masinis kosong
   ===================================================================== */
const cabCam=$('#cabCam');
{const g=cabCam;
  S('rect',{x:-400,y:1420,width:1900,height:40,fill:'#8ea0b2'},g);S('rect',{x:-400,y:1460,width:1900,height:120,fill:'#4b6178'},g);
  S('rect',{x:-400,y:1430,width:1900,height:10,fill:'#ffb547',opacity:.6},g);}
const cabFace=S('g',{},cabCam);
S('path',{d:'M200 1420 L200 760 C200 640 300 560 420 560 L660 560 C780 560 880 640 880 760 L880 1420 Z',fill:'url(#gBody)'},cabFace);
const wsClip=S('clipPath',{id:'wsClip'},defs);S('path',{d:'M250 980 L250 790 C250 680 330 620 430 620 L650 620 C750 620 830 680 830 790 L830 980 Z'},wsClip);
const cabIn=S('g',{'clip-path':'url(#wsClip)'},cabFace);
S('rect',{x:240,y:600,width:600,height:400,fill:'url(#gWin)'},cabIn);
/* isi kabin: meja kendali + kursi kosong + petugas jauh di belakang */
const attend=S('g',{opacity:0},cabIn);S('circle',{cx:690,cy:800,r:22,fill:'#2f4a66'},attend);S('rect',{x:668,y:824,width:44,height:90,rx:14,fill:'#2f4a66'},attend);
S('rect',{x:300,y:900,width:480,height:90,rx:10,fill:'#26405b'},cabIn);for(let i=0;i<5;i++)S('rect',{x:330+i*90,y:915,width:60,height:22,rx:4,fill:i===2?'#78d3c4':'#3e5c7a',opacity:.9},cabIn);
const seat=S('g',{},cabIn);S('rect',{x:470,y:760,width:140,height:150,rx:24,fill:'#3a5674'},seat);S('rect',{x:460,y:880,width:160,height:40,rx:12,fill:'#33506c'},seat);
const seatGlow=S('rect',{x:458,y:748,width:164,height:180,rx:30,fill:'none',stroke:'#ffb547','stroke-width':6,opacity:0},cabIn);
S('path',{d:'M250 980 L250 790 C250 680 330 620 430 620 L650 620 C750 620 830 680 830 790 L830 980 Z',fill:'none',stroke:'#0b1622','stroke-width':14},cabFace);
S('path',{d:'M300 640 C360 630 420 628 470 630',stroke:'#fff',opacity:.18,'stroke-width':10,fill:'none','stroke-linecap':'round'},cabFace);
S('rect',{x:200,y:1080,width:680,height:26,fill:'#e5484d'},cabFace);
[300,780].forEach(x=>{S('rect',{x:x-60,y:1150,width:120,height:44,rx:18,fill:'#0f2337'},cabFace);S('ellipse',{cx:x,cy:1172,rx:44,ry:14,fill:'#fffbe6',filter:'url(#glowF)'},cabFace);});
S('rect',{x:470,y:1010,width:140,height:46,rx:8,fill:'#0f2337'},cabFace);const destTx=TX('JABODEBEK',540,1043,{'font-family':FD,'font-weight':800,'font-size':34,fill:'#ffb547','text-anchor':'middle'},cabFace);
S('rect',{x:220,y:1300,width:640,height:120,rx:12,fill:'#2b3b4e'},cabFace);
const qMark=S('g',{opacity:0},cabCam);TX('?',540,740,{'font-family':FD,'font-weight':800,'font-size':200,fill:'#ffb547','text-anchor':'middle'},qMark);
const lbAtt=S('g',{opacity:0},cabCam);S('path',{d:'M684 776 L650 726',stroke:'#f3f7f9','stroke-width':4},lbAtt);lab('petugas: cuma buat darurat',600,712,{'font-size':38},lbAtt);
function renderCab(t){
  seatGlow.setAttribute('opacity',seg(t,4.2,4.6)*(.6+.4*Math.sin(R*6))*(1-seg(t,7.2,7.6)));
  qMark.setAttribute('opacity',seg(t,4.3,4.6)*(1-seg(t,5.3,5.6)));qMark.setAttribute('transform',`translate(0 ${Math.sin(R*3)*8})`);
  attend.setAttribute('opacity',seg(t,5.35,5.8));lbAtt.setAttribute('opacity',seg(t,5.6,6.0));
  cabFace.setAttribute('transform',`translate(0 ${Math.sin(R*7)*1.5})`);
  const [z,cx,cy]=kf([[0,.86,540,880],[3.1,1.0,540,900],[4.0,1.7,540,820],[5.3,1.7,560,830],[6.0,1.55,620,860],[7.7,1.62,620,860]],t);
  cam(cabCam,z,cx,cy);}

/* =====================================================================
   VIEW B — RADIO: LRT di jalur layang, ngobrol dengan pusat kendali (juga latar rekap)
   ===================================================================== */
const radioCam=$('#radioCam');const rdL={};['sky','city','occ','via','hero','waves','front'].forEach(k=>rdL[k]=S('g',{},radioCam));
const RCity=S('g',{},rdL.city);city(RCity,1350,40,11);city(RCity,1350,40,11).setAttribute('transform','translate(4200 0)');
const RVia=S('g',{},rdL.via);viaduct(RVia,-900,5200,420,1150,600);
const occ=S('g',{},rdL.occ);S('rect',{x:700,y:560,width:260,height:420,rx:8,fill:'#1b3550',stroke:'#78d3c4','stroke-width':3,'stroke-opacity':.5},occ);
for(let y=600;y<960;y+=54)for(let x=724;x<940;x+=52)S('rect',{x,y,width:32,height:28,rx:4,fill:'#2d5a7a'},occ);
S('rect',{x:822,y:440,width:12,height:120,fill:'#9fb1c2'},occ);S('circle',{cx:828,cy:436,r:14,fill:'#78d3c4',filter:'url(#glowF)'},occ);
lab('pusat kendali',830,400,{'font-size':44,fill:'#78d3c4'},occ);
const rTrain=makeLRT(rdL.hero,3,520);
const waves=[];for(let i=0;i<4;i++)waves.push(S('path',{fill:'none',stroke:'#78d3c4','stroke-width':7,'stroke-linecap':'round'},rdL.waves));
const pkts=[];for(let i=0;i<3;i++)pkts.push(S('circle',{r:10,fill:'#bff0e6',filter:'url(#glowF)'},rdL.waves));
const D_R=makeD([[7.7,520],[12,520],[91.9,420],[97,420]]);
function renderRadio(t){const d=D_R(R),rec=t>91;
  RCity.setAttribute('transform',`translate(${-mod(d*.25,4200)} 0)`);RVia.setAttribute('transform',`translate(${-mod(d,420)} 0)`);
  const tx=rec?760:470;rTrain.g.setAttribute('transform',`translate(${tx} 1150) scale(.9)`);rTrain.spin(d/.9);
  const ax=tx-196*.9,ay=1150-190*.9,on=rec?0:seg(t,9.0,9.3);
  waves.forEach((w,i)=>{const ph=mod(R*1.4+i/4,1),r=40+ph*240;w.setAttribute('d',`M${ax-r*.7} ${ay-r*.7} A${r} ${r} 0 0 1 ${ax+r*.7} ${ay-r*.7}`);w.setAttribute('opacity',on*(1-ph)*.9);});
  pkts.forEach((p,i)=>{const u=mod(R*.9+i/3,1);const x=lerp(ax,828,u),y=lerp(ay,604,u)-Math.sin(u*Math.PI)*160;p.setAttribute('cx',x);p.setAttribute('cy',y);p.setAttribute('opacity',on*Math.sin(u*Math.PI));});
  occ.setAttribute('opacity',rec?0:seg(t,8.9,9.4));occ.setAttribute('transform',`translate(0 ${170+(1-eo(seg(t,8.9,9.6)))*120})`);
  const [z,cx,cy]=rec?kf([[91.9,.82,600,1000],[97,.86,600,1000]],t):kf([[7.7,1.35,330,1060],[8.9,1.2,380,1040],[9.6,.86,560,900],[11.9,.82,560,900]],t);
  cam(radioCam,z,cx,cy);}

/* =====================================================================
   VIEW C — PERTANYAAN: peta jalur LRT digambar di belakang tiga pertanyaan
   ===================================================================== */
const questCam=$('#questCam');
const QL=[['M120 520 L540 860 L540 1700','#78d3c4'],['M540 860 L960 1240','#ffb547']];
const qPaths=QL.map(([d,c])=>{S('path',{d,fill:'none',stroke:'#24405c','stroke-width':26,'stroke-linecap':'round','stroke-linejoin':'round'},questCam);const p=S('path',{d,fill:'none',stroke:c,'stroke-width':16,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.55},questCam);const L=p.getTotalLength();p.setAttribute('stroke-dasharray',L);return {p,L};});
const qSt=[[120,520],[330,690],[540,860],[540,1150],[540,1430],[540,1700],[750,1050],[960,1240]].map(([x,y])=>S('circle',{cx:x,cy:y,r:18,fill:'#0c192a',stroke:'#f3f7f9','stroke-width':6,opacity:.6},questCam));
function renderQuest(t){qPaths.forEach((q,i)=>q.p.setAttribute('stroke-dashoffset',q.L*(1-eo(seg(t,11.95+i*.4,13.6+i*.4)))));
  qSt.forEach((s,i)=>s.setAttribute('opacity',.6*seg(t,12.2+i*.15,12.5+i*.15)));
  cam(questCam,lerp(1.15,1.0,eo(seg(t,11.9,13.5))),540,1050);}

/* =====================================================================
   VIEW D — JALUR: banyak kereta di satu rel, CBTC, zona aman
   ===================================================================== */
const trackCam=$('#trackCam');const tk={};['city','occ','via','zone','trains','fx','lbl'].forEach(k=>tk[k]=S('g',{},trackCam));
const TCity=S('g',{},tk.city);city(TCity,1350,70,77);
viaduct(tk.via,-2000,9000,420,1150,600);
const D_F=makeD([[18,300],[37,300],[38.3,80],[41.8,80],[43.2,300],[46.5,300]]);
const D_B=makeD([[18,300],[39.7,300],[40.9,70],[42.4,70],[44,300],[46.5,300]]);
const D_C3=makeD([[18,300],[46.5,300]]);
const tF=makeLRT(tk.trains,2,320),tB=makeLRT(tk.trains,2,320),tC=makeLRT(tk.trains,2,320);
const X0F=1250,X0B=-400,X0C=-1500;
/* zona aman milik kereta belakang */
const zone=S('rect',{y:1150-150,height:150,rx:14,fill:'rgba(120,211,196,.18)',stroke:'#78d3c4','stroke-width':5,'stroke-dasharray':'22 12'},tk.zone);
const zoneLbl=lab('zona aman',0,1150-176,{fill:'#78d3c4','font-size':44},tk.zone);
const gapLbl=S('g',{},tk.lbl);const gapTx=lab('',0,0,{'font-family':FD,'font-weight':800,'font-size':64,fill:'#f3f7f9'},gapLbl);
/* "mata" dicoret di atas kabin */
const eye=S('g',{opacity:0},tk.lbl);S('path',{d:'M-70 0 C-30 -46 30 -46 70 0 C30 46 -30 46 -70 0 Z',fill:'none',stroke:'#ffb547','stroke-width':9},eye);S('circle',{r:20,fill:'#ffb547'},eye);S('path',{d:'M-70 50 L70 -50',stroke:'#e5484d','stroke-width':12,'stroke-linecap':'round'},eye);
/* pusat kendali + gelombang data */
const tOcc=S('g',{},tk.occ);S('rect',{x:-120,y:-300,width:240,height:300,rx:8,fill:'#1b3550',stroke:'#78d3c4','stroke-width':3},tOcc);S('rect',{x:-6,y:-400,width:12,height:100,fill:'#9fb1c2'},tOcc);S('circle',{cx:0,cy:-404,r:13,fill:'#78d3c4',filter:'url(#glowF)'},tOcc);
for(let y=-270;y<-30;y+=50)for(let x=-96;x<96;x+=48)S('rect',{x,y,width:30,height:26,rx:4,fill:'#2d5a7a'},tOcc);lab('pusat kendali',0,50,{fill:'#78d3c4','font-size':40},tOcc);
const links=[0,1,2].map(()=>({p:S('path',{fill:'none',stroke:'#78d3c4','stroke-width':5,'stroke-dasharray':'4 18','stroke-linecap':'round'},tk.fx),dot:S('circle',{r:11,fill:'#bff0e6',filter:'url(#glowF)'},tk.fx)}));
const danger=S('rect',{x:-3000,y:0,width:12000,height:1920,fill:'#e5484d',opacity:0},tk.fx);
const dataTags=[0,1,2].map(()=>{const g=S('g',{},tk.lbl);S('rect',{x:-110,y:-60,width:220,height:84,rx:14,fill:'rgba(4,10,18,.85)',stroke:'#78d3c4','stroke-width':3},g);const a=TX('',0,-26,{'font-family':FT,'font-weight':700,'font-size':30,fill:'#9fb1c2','text-anchor':'middle'},g);const b=TX('',0,12,{'font-family':FD,'font-weight':800,'font-size':38,fill:'#f3f7f9','text-anchor':'middle'},g);return {g,a,b};});
function renderTrack(t){
  const xF=X0F+D_F(R),xB=X0B+D_B(R),xC=X0C+D_C3(R);
  [[tF,xF,D_F(R)],[tB,xB,D_B(R)],[tC,xC,D_C3(R)]].forEach(([tr,x,d])=>{tr.g.setAttribute('transform',`translate(${x} 1150)`);tr.spin(d);});
  const brakeOn=seg(t,39.7,40.0)*(1-seg(t,42.6,43.2));tB.brake.setAttribute('opacity',brakeOn*(.7+.3*Math.sin(R*14)));
  tF.brake.setAttribute('opacity',seg(t,37.0,37.3)*(1-seg(t,41.6,42.0))*(.7+.3*Math.sin(R*14)));
  /* kamera mengikuti kereta belakang */
  const [z,ox,oy,dx]=kf([[18.15,1.35,0,1060,-150],[19.3,1.25,0,1060,-150],[21.6,1.25,0,1060,-150],[22.6,.6,0,960,420],[24.3,.6,0,960,420],[25.4,.66,0,900,420],[32.6,.66,0,900,420],[33.6,.74,0,980,560],[46.5,.74,0,980,560]],t);
  const cx=xB+dx;trackCam.setAttribute('transform',`translate(540 ${oy===0?960:960}) scale(${z*(1+Math.sin(R*.9)*.006)}) translate(${-cx} ${oy})`.replace(`translate(${-cx} ${oy})`,`translate(${-cx} ${-oy})`));
  TCity.setAttribute('transform',`translate(${cx*.75} 0)`);
  /* mata dicoret */
  eye.setAttribute('opacity',seg(t,19.4,19.8)*(1-seg(t,21.5,21.8)));eye.setAttribute('transform',`translate(${xB-80} 760) scale(${bk(seg(t,19.4,19.8))})`);
  /* bahaya: satu rel banyak kereta */
  danger.setAttribute('opacity',(t>22.6&&t<24.3?.06+.05*Math.sin(R*9):0));
  /* OCC + link radio */
  const occOn=eo(seg(t,25.3,26.0));const ocx=xB+460,ocy=820;tOcc.setAttribute('transform',`translate(${ocx} ${ocy+(1-occOn)*300})`);tOcc.setAttribute('opacity',occOn);
  const lk=seg(t,27.3,27.8);[[xC,tC],[xB,tB],[xF,tF]].forEach(([x,tr],i)=>{const ax=x-200,ay=1150-190;const mx=(ax+ocx)/2,my=Math.min(ay,ocy-404)-160;
    links[i].p.setAttribute('d',`M${ax} ${ay} Q${mx} ${my} ${ocx} ${ocy-404}`);links[i].p.setAttribute('stroke-dashoffset',-R*90);links[i].p.setAttribute('opacity',lk*.9);
    const u=mod(R*.8+i*.33,1);const bx=(1-u)*(1-u)*ax+2*(1-u)*u*mx+u*u*ocx,by=(1-u)*(1-u)*ay+2*(1-u)*u*my+u*u*(ocy-404);links[i].dot.setAttribute('cx',bx);links[i].dot.setAttribute('cy',by);links[i].dot.setAttribute('opacity',lk*Math.sin(u*Math.PI));
    const dt=dataTags[i];const v=[D_C3,D_B,D_F][i].v(R)/300*60;dt.a.textContent='posisi '+(Math.round((x+5000)/10)/100).toFixed(2)+' km';dt.b.textContent=Math.round(v)+' km/jam';
    dt.g.setAttribute('transform',`translate(${x-260} ${1150-260})`);dt.g.setAttribute('opacity',seg(t,28.9+i*.35,29.3+i*.35)*(1-seg(t,32.6,32.9)));});
  /* zona aman: dari moncong kereta belakang sampai ekor kereta depan dikurangi jarak cadangan */
  const tailF=xF-tF.len,zEnd=tailF-90,zw=Math.max(0,zEnd-xB);const zOn=seg(t,33.0,33.6);
  zone.setAttribute('x',xB+10);zone.setAttribute('width',Math.max(0,(zw-10)*eo(seg(t,33.0,34.0))));zone.setAttribute('opacity',zOn);
  zone.setAttribute('fill',zw<420?'rgba(255,181,71,.22)':'rgba(120,211,196,.18)');zone.setAttribute('stroke',zw<420?'#ffb547':'#78d3c4');
  zoneLbl.setAttribute('x',xB+Math.max(120,zw/2));zoneLbl.setAttribute('opacity',zOn);
  const gm=Math.max(0,(tailF-xB)/10);gapTx.textContent=Math.round(gm)+' m';gapLbl.setAttribute('transform',`translate(${(xB+tailF)/2} 1290)`);gapLbl.setAttribute('opacity',seg(t,41.7,42.1)*(1-seg(t,45.9,46.3)));}

/* =====================================================================
   VIEW E — PERON: pintu kaca peron (PSD) & berhenti presisi
   ===================================================================== */
const platCam=$('#platCam');const pl={};['back','train','psd','floor','fx','lbl'].forEach(k=>pl[k]=S('g',{},platCam));
S('rect',{x:-900,y:700,width:3000,height:560,fill:'#132a40'},pl.back);for(let x=-900;x<2100;x+=300){S('rect',{x,y:700,width:16,height:560,fill:'#1d3a55'},pl.back);}
S('rect',{x:-900,y:690,width:3000,height:20,fill:'#2d5a7a'},pl.back);
for(let x=-860;x<2100;x+=300){S('rect',{x:x+60,y:760,width:170,height:60,rx:8,fill:'#1b3550'},pl.back);TX('LRT',x+145,802,{'font-family':FD,'font-weight':800,'font-size':34,fill:'#78d3c4','text-anchor':'middle',opacity:.7},pl.back);}
S('rect',{x:-900,y:1150,width:3000,height:16,fill:'#c3ced8'},pl.floor);S('rect',{x:-900,y:1166,width:3000,height:260,fill:'#2e4660'},pl.floor);S('rect',{x:-900,y:1166,width:3000,height:10,fill:'#ffb547',opacity:.7},pl.floor);
for(let x=-900;x<2100;x+=40)S('rect',{x,y:1190,width:20,height:6,fill:'#3f5a75'},pl.floor);
const PSDX=[140,440,740,1040];const psd=PSDX.map(x=>{const g=S('g',{},pl.psd);const L=S('rect',{x:x-62,y:930,width:62,height:220,fill:'rgba(120,211,196,.22)',stroke:'#9fd9cf','stroke-width':4},g);const Rr=S('rect',{x,y:930,width:62,height:220,fill:'rgba(120,211,196,.22)',stroke:'#9fd9cf','stroke-width':4},g);
  S('rect',{x:x-150,y:930,width:84,height:220,fill:'rgba(159,177,194,.12)',stroke:'#6d8399','stroke-width':3},g);S('rect',{x:x+66,y:930,width:84,height:220,fill:'rgba(159,177,194,.12)',stroke:'#6d8399','stroke-width':3},g);
  S('rect',{x:x-150,y:910,width:300,height:20,fill:'#5c7690'},g);const ind=S('rect',{x:x-40,y:914,width:80,height:12,rx:6,fill:'#5c7690'},g);return {L,R:Rr,ind,x};});
/* kereta: pintu di offset relatif moncong supaya pas dengan PSDX saat x = STOPX */
const STOPX=1180;const pTrain=makeLRT(pl.train,2,560);pTrain.g.setAttribute('transform',`translate(${STOPX} 1150)`);
const tDoors=[];PSDX.forEach(px=>{const rel=px-STOPX;const g=S('g',{},pTrain.g);const a=S('rect',{x:rel-28,y:-134,width:28,height:104,fill:'#cfd9e2',stroke:'#7d8ea0','stroke-width':3},g),b=S('rect',{x:rel,y:-134,width:28,height:104,fill:'#cfd9e2',stroke:'#7d8ea0','stroke-width':3},g);tDoors.push({a,b,rel});});
const misX=psd.map(p=>{const g=S('g',{opacity:0},pl.fx);S('path',{d:`M${p.x-40} 980 L${p.x+40} 1060 M${p.x+40} 980 L${p.x-40} 1060`,stroke:'#e5484d','stroke-width':14,'stroke-linecap':'round'},g);return g;});
const okGlow=psd.map(p=>S('rect',{x:p.x-70,y:924,width:140,height:232,rx:10,fill:'none',stroke:'#78d3c4','stroke-width':8,filter:'url(#glowF)',opacity:0},pl.fx));
/* penanda posisi di rel + pembacaan jarak */
const marks=S('g',{opacity:0},pl.floor);for(let x=-600;x<=STOPX;x+=180)S('rect',{x:x-6,y:1152,width:12,height:12,rx:3,fill:'#78d3c4'},marks);
const stopFlag=S('g',{opacity:0},pl.lbl);S('rect',{x:STOPX-4,y:1060,width:8,height:110,fill:'#ffb547'},stopFlag);S('path',{d:`M${STOPX+4} 1060 l70 22 l-70 22 Z`,fill:'#ffb547'},stopFlag);lab('titik henti',STOPX,1040,{fill:'#ffb547','font-size':40},stopFlag);
const readG=S('g',{opacity:0},pl.lbl);S('rect',{x:-160,y:-56,width:320,height:92,rx:16,fill:'rgba(4,10,18,.85)',stroke:'#78d3c4','stroke-width':3},readG);const readTx=TX('',0,6,{'font-family':FD,'font-weight':800,'font-size':54,fill:'#f3f7f9','text-anchor':'middle'},readG);TX('ke titik henti',0,-22,{'font-family':FT,'font-weight':700,'font-size':26,fill:'#9fb1c2','text-anchor':'middle'},readG);
const plMis=lab('meleset!',0,0,{fill:'#ffb547','font-size':50},pl.lbl);
const decel=(t,t0,t1,x0,x1)=>{const u=seg(t,t0,t1);return x1-(x1-x0)*(1-u)*(1-u);};
function platX(t){if(t<53.5)return decel(t,47.4,50.9,-1700,STOPX+150);return decel(t,54.0,59.7,-900,STOPX);}
function renderPlat(t){const x=platX(t);pTrain.g.setAttribute('transform',`translate(${x} 1150)`);pTrain.spin(x);
  const brk=(t>49.6&&t<50.9)||(t>57.2&&t<59.7);pTrain.brake.setAttribute('opacity',brk?.6+.3*Math.sin(R*14):0);
  const mis=seg(t,51.6,51.9)*(1-seg(t,53.0,53.3));misX.forEach((m,i)=>{m.setAttribute('opacity',mis);m.setAttribute('transform',`translate(0 ${Math.sin(R*20+i)*3*mis})`);});
  plMis.setAttribute('x',STOPX+150-560);plMis.setAttribute('y',880);plMis.setAttribute('opacity',0);
  marks.setAttribute('opacity',seg(t,55.0,55.5)*(1-seg(t,62.8,63.2)));stopFlag.setAttribute('opacity',seg(t,57.6,58.0)*(1-seg(t,62.8,63.2)));
  const rem=Math.max(0,(STOPX-x)/10);readTx.textContent=rem.toFixed(1).replace('.',',')+' m';readG.setAttribute('transform',`translate(${x-200} 820)`);readG.setAttribute('opacity',seg(t,55.2,55.6)*(1-seg(t,60.4,60.8)));
  const al=seg(t,60.0,60.3)*(1-seg(t,63.0,63.3));okGlow.forEach(g=>g.setAttribute('opacity',al*(.7+.3*Math.sin(R*6))));
  const op=eo(seg(t,61.0,61.9));psd.forEach(p=>{p.L.setAttribute('x',p.x-62-56*op);p.R.setAttribute('x',p.x+56*op);p.ind.setAttribute('fill',t>60?'#78d3c4':t>51.6&&t<53.2?'#e5484d':'#5c7690');});
  tDoors.forEach(d=>{d.a.setAttribute('x',d.rel-28-26*op);d.b.setAttribute('x',d.rel+26*op);});
  const [z,cx,cy]=kf([[46.45,.95,640,900],[50.5,.95,640,900],[51.6,1.2,600,900],[53.2,1.2,600,900],[54.2,.9,620,880],[58.9,.9,620,880],[59.9,1.25,600,900],[63.3,1.3,600,900]],t);cam(platCam,z,cx,cy);}

/* =====================================================================
   VIEW F — TIKUNGAN KUNINGAN tampak atas (dan kereta lewat 35 km/jam)
   ===================================================================== */
const curveCam=$('#curveCam');const cv={};['ground','roads','curve','fx','train','lbl'].forEach(k=>cv[k]=S('g',{},curveCam));
const CC={x:370,y:760},CR=460;
const arcPt=ph=>[CC.x+CR*Math.cos(ph),CC.y+CR*Math.sin(ph)];
{const g=cv.ground;S('rect',{x:-800,y:-400,width:2700,height:2800,fill:'#0f2236'},g);
  for(let i=0;i<26;i++){const x=-700+rnd(i+3)*2400,y=-300+rnd(i+9)*2500,w=120+rnd(i)*160,h=110+rnd(i+1)*150;S('rect',{x,y,width:w,height:h,rx:8,fill:'#162f48'},g);}}
{const g=cv.roads;S('rect',{x:-800,y:1150,width:2700,height:220,fill:'#2b3d50'},g);S('rect',{x:770,y:-400,width:130,height:1560,fill:'#2b3d50'},g);
  for(let x=-800;x<1900;x+=80)S('rect',{x,y:1330,width:44,height:6,fill:'#9fb1c2',opacity:.5},g);for(let y=-400;y<1150;y+=80)S('rect',{x:832,y,width:6,height:44,fill:'#9fb1c2',opacity:.5},g);
  S('rect',{x:-800,y:1172,width:2700,height:110,fill:'#3d556d',stroke:'#5c7690','stroke-width':4},g);for(let x=-800;x<1900;x+=90)S('rect',{x,y:1224,width:50,height:6,fill:'#c3ced8',opacity:.6},g);}
const flyLbl=lab('flyover tol',1180,1240,{'font-size':40,fill:'#c3ced8'},cv.lbl);
const gsLbl=lab('Jl. Gatot Subroto',1180,1400,{'font-size':36,fill:'#9fb1c2'},cv.lbl),rsLbl=lab('Jl. Rasuna Said',985,300,{'font-size':36,fill:'#9fb1c2','text-anchor':'start'},cv.lbl);
let cvD=`M-800 ${CC.y+CR} L${CC.x} ${CC.y+CR} A${CR} ${CR} 0 0 0 ${CC.x+CR} ${CC.y} L${CC.x+CR} -400`;
const pathBg=S('path',{d:cvD,fill:'none',stroke:'#78d3c4','stroke-width':10,'stroke-dasharray':'26 18','stroke-linecap':'round'},cv.curve);
const pathMeas=S('path',{d:cvD,fill:'none',stroke:'none'},cv.curve);const PL=pathMeas.getTotalLength();
const spanD=`M${arcPt(Math.PI*.5)[0]} ${arcPt(Math.PI*.5)[1]} A${CR} ${CR} 0 0 0 ${arcPt(Math.PI*.04)[0]} ${arcPt(Math.PI*.04)[1]}`;
const spanShadow=S('path',{d:spanD,fill:'none',stroke:'#050c15','stroke-width':96,opacity:.5,transform:'translate(26 34)'},cv.curve);
const span=S('path',{d:spanD,fill:'none',stroke:'#a9b8c6','stroke-width':84,'stroke-linecap':'butt'},cv.curve);
const spanRail=S('path',{d:spanD,fill:'none',stroke:'#5f7285','stroke-width':30},cv.curve);const SL=span.getTotalLength();
[span,spanRail,spanShadow].forEach(p=>p.setAttribute('stroke-dasharray',SL));
const piers=[Math.PI*.5,Math.PI*.04].map(ph=>{const [x,y]=arcPt(ph);const g=S('g',{opacity:0},cv.fx);S('rect',{x:x-46,y:y-46,width:92,height:92,rx:10,fill:'#4b6178',stroke:'#c3ced8','stroke-width':5},g);return g;});
const noPole=[Math.PI*.33,Math.PI*.18].map(ph=>{const [x,y]=arcPt(ph);const g=S('g',{opacity:0},cv.fx);S('circle',{cx:x,cy:y,r:46,fill:'rgba(229,72,77,.25)',stroke:'#e5484d','stroke-width':7},g);S('path',{d:`M${x-30} ${y-30} L${x+30} ${y+30} M${x+30} ${y-30} L${x-30} ${y+30}`,stroke:'#e5484d','stroke-width':10,'stroke-linecap':'round'},g);return g;});
const radLine=S('path',{fill:'none',stroke:'#ffb547','stroke-width':6,'stroke-dasharray':'18 12'},cv.fx);const radDot=S('circle',{cx:CC.x,cy:CC.y,r:14,fill:'#ffb547'},cv.fx);
const radLbl=lab('R = 115 m',0,0,{fill:'#ffb547','font-family':FD,'font-weight':800,'font-size':64},cv.fx);
const spanLbl=lab('148 m tanpa tiang',0,0,{fill:'#78d3c4','font-family':FD,'font-weight':800,'font-size':58},cv.fx);
/* kereta tampak atas */
const topTrain=[0,1].map(i=>{const g=S('g',{},cv.train);S('rect',{x:-150,y:-34,width:300,height:68,rx:i?14:34,fill:'#eef3f6',stroke:'#7d8ea0','stroke-width':4},g);S('rect',{x:-130,y:-10,width:260,height:20,rx:6,fill:'#9fb1c2'},g);if(!i)S('rect',{x:110,y:-26,width:28,height:52,rx:10,fill:'#0f2337'},g);return g;});
function renderCurve(t){const P3=t>86;
  pathBg.setAttribute('stroke-dashoffset',P3?-R*60:-R*40);pathBg.setAttribute('opacity',P3?0:seg(t,65.2,65.7)*(1-seg(t,70.4,71.0)));
  const sp=eo(seg(t,70.2,71.8));[span,spanRail,spanShadow].forEach(p=>p.setAttribute('stroke-dashoffset',SL*(1-(P3?1:sp))));
  piers.forEach(p=>p.setAttribute('opacity',P3?1:seg(t,71.0,71.4)));
  noPole.forEach((n,i)=>{const u=seg(t,67.7+i*.25,68.1+i*.25)*(1-seg(t,70.1,70.5));n.setAttribute('opacity',u);n.setAttribute('transform',`translate(0 ${Math.sin(R*14+i)*2*u})`);});
  flyLbl.setAttribute('opacity',seg(t,66.4,66.8)*(1-seg(t,70,70.4)));gsLbl.setAttribute('opacity',P3?0:seg(t,64.6,65));rsLbl.setAttribute('opacity',P3?0:seg(t,64.6,65));
  const ra=seg(t,75.9,76.6)*(1-seg(t,78.6,78.8));const [rx,ry]=arcPt(Math.PI*.27);radLine.setAttribute('d',`M${CC.x} ${CC.y} L${lerp(CC.x,rx,eo(ra))} ${lerp(CC.y,ry,eo(ra))}`);radLine.setAttribute('opacity',P3?0:ra);radDot.setAttribute('opacity',P3?0:ra);
  radLbl.setAttribute('x',CC.x+120);radLbl.setAttribute('y',CC.y+40);radLbl.setAttribute('opacity',P3?0:seg(t,76.4,76.8)*(1-seg(t,78.6,78.8)));
  const [lx,ly]=arcPt(Math.PI*.3);spanLbl.setAttribute('x',lx+140);spanLbl.setAttribute('y',ly+170);spanLbl.setAttribute('opacity',P3?0:seg(t,72.0,72.4)*(1-seg(t,75.6,75.9)));
  /* kereta di tikungan */
  const tv=P3?seg(t,86.9,92.2):0;topTrain.forEach((g,i)=>{if(!P3){g.setAttribute('opacity',0);return;}const s=lerp(PL*.22,PL*.62,tv)-i*312;const p=pathMeas.getPointAtLength(s),q=pathMeas.getPointAtLength(s+2);const a=Math.atan2(q.y-p.y,q.x-p.x)*57.3;g.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${a})`);g.setAttribute('opacity',1);});
  const [z,cx,cy]=P3?kf([[86.9,1.15,560,940],[92,1.05,600,900]],t):kf([[63.35,.62,560,860],[64.6,.62,560,860],[66.3,.75,600,980],[69.8,.75,600,980],[70.6,.82,580,920],[75.5,.82,580,920],[76.2,.9,520,850],[78.7,.92,520,850]],t);
  cam(curveCam,z,cx,cy,540,1000);}

/* =====================================================================
   VIEW G — PENAMPANG GELAGAR: dipuntir, lalu ditahan kabel prategang
   ===================================================================== */
const girderCam=$('#girderCam');const gd={};['pier','box','tend','fx','lbl'].forEach(k=>gd[k]=S('g',{},girderCam));
S('path',{d:'M470 1080 L610 1080 L640 1700 L440 1700 Z',fill:'#4b6178'},gd.pier);S('rect',{x:330,y:1040,width:420,height:70,rx:10,fill:'#5c7690'},gd.pier);S('rect',{x:-400,y:1700,width:1900,height:300,fill:'#0b1a29'},gd.pier);
const box=S('g',{},gd.box);
S('path',{d:'M220 760 L860 760 L860 790 L770 790 L720 1030 L360 1030 L310 790 L220 790 Z',fill:'url(#gConc)',stroke:'#c3ced8','stroke-width':5},box);S('path',{d:'M400 800 L680 800 L650 990 L430 990 Z',fill:'#0f2236'},box);
S('rect',{x:300,y:742,width:480,height:18,fill:'#8ea0b2'},box);
/* kereta tampak depan kecil di sisi luar tikungan */
const gTrain=S('g',{},box);S('path',{d:'M560 742 L560 560 C560 520 590 500 630 500 L740 500 C780 500 810 520 810 560 L810 742 Z',fill:'url(#gBody)'},gTrain);S('rect',{x:585,y:540,width:200,height:80,rx:16,fill:'url(#gWin)'},gTrain);S('rect',{x:560,y:660,width:250,height:14,fill:'#e5484d'},gTrain);
const twArr=S('g',{opacity:0},gd.fx);[[1,'#ffb547']].forEach(()=>{S('path',{d:'M260 640 A330 330 0 0 1 820 640',fill:'none',stroke:'#ffb547','stroke-width':12,'stroke-linecap':'round'},twArr);S('path',{d:'M820 640 l-6 -54 l46 34 Z',fill:'#ffb547'},twArr);});
const tendons=[[-120,0],[-60,0],[0,0],[60,0],[120,0]].map(([dx])=>{const p=S('path',{d:`M${540+dx} 1640 L${540+dx*.6} 1060 L${540+dx*1.6} 800`,fill:'none',stroke:'#78d3c4','stroke-width':9,'stroke-linecap':'round'},gd.tend);const L=p.getTotalLength();p.setAttribute('stroke-dasharray',L);return {p,L};});
const anchors=S('g',{opacity:0},gd.tend);[-120,-60,0,60,120].forEach(dx=>S('rect',{x:540+dx*1.6-14,y:776,width:28,height:28,rx:5,fill:'#78d3c4'},anchors));
const pullArr=S('g',{opacity:0},gd.fx);[380,700].forEach((x,i)=>S('path',{d:`M${x} 1500 L${x} 1600 M${x-24} 1572 L${x} 1604 L${x+24} 1572`,stroke:'#78d3c4','stroke-width':10,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},pullArr));
const kaku=lab('tetap kaku',870,1330,{fill:'#78d3c4','font-family':FD,'font-weight':800,'font-size':72},gd.lbl);
function renderGirder(t){const twist=kf([[78.7,0],[79.4,7],[82.0,7],[83.6,1.2],[84.6,0]],t)[0]*Math.sin(R*5.2);
  box.setAttribute('transform',`rotate(${twist} 540 1040)`);twArr.setAttribute('opacity',seg(t,79.2,79.5)*(1-seg(t,82.0,82.3)));twArr.setAttribute('transform',`rotate(${twist*1.5} 540 1040)`);
  const td=eo(seg(t,83.3,84.6));tendons.forEach((x,i)=>{x.p.setAttribute('stroke-dashoffset',x.L*(1-eo(seg(t,83.3+i*.08,84.4+i*.08))));x.p.setAttribute('opacity',.95);});
  anchors.setAttribute('opacity',seg(t,84.4,84.7));anchors.setAttribute('transform',`rotate(${twist} 540 1040)`);pullArr.setAttribute('opacity',seg(t,84.6,84.9)*(.6+.4*Math.sin(R*5)));pullArr.setAttribute('transform',`translate(0 ${mod(R*50,30)})`);
  kaku.setAttribute('opacity',seg(t,85.6,86.0));
  const [z,cx,cy]=kf([[78.7,.85,540,860],[81.8,.92,540,830],[83.0,.74,540,880],[86.9,.76,540,880]],t);cam(girderCam,z,cx,cy);}

Object.assign(RENDER,{cab:renderCab,radio:renderRadio,quest:renderQuest,track:renderTrack,plat:renderPlat,curve:renderCurve,girder:renderGirder});

/* ================= ketukan teks (waktu VO) ================= */
/* A */
say('#tLRT',0,3.05,.05);slam('#tMasinis',1.75,3.05,1);
say('#tNyetir',4.17,5.25);
/* B */
pop('#tKomputer',9.05,11.8);say('#tRadio',10.15,11.8,.06);
/* C */
['#q1','#q2','#q3'].forEach((s,i)=>{const at=[12.4,14.7,16.1][i];tl.fromTo(s,{opacity:0,x:i%2?160:-160,filter:'blur(10px)'},{opacity:1,x:0,filter:'blur(0px)',duration:.45,ease:'power3.out'},at);});
tl.to(['#q1','#q2','#q3'],{opacity:0,y:-60,filter:'blur(10px)',duration:.3,stagger:.05,ease:'power2.in'},17.85);
/* D */
tag(1,18.3,24.45,45.95);
say('#tMata',19.45,21.55);say('#tSatuRel',21.75,24.25,.07);
slam('#tCBTC',25.2,27.15,1);say('#tPosisi',28.95,32.6,.07);
say('#tZona',33.4,36.8);slam('#tLambat',37.7,39.55,-1);pop('#tRem',40.7,43.5);say('#tCegah',43.7,45.9);
/* E */
tag(2,46.6,53.25,62.95);
say('#tPSD',47.7,50.2);slam('#tMeleset',50.35,53.0,1);tl.to('#tMeleset',{x:'+=10',duration:.05,repeat:16,yoyo:true,ease:'none'},51.0);
say('#tTahu',55.2,57.45);say('#tHenti',57.6,59.9,.06);pop('#tSejajar',60.05,62.95);
/* F */
tag(3,63.5,70.2,91.7);
say('#tKuningan',64.6,66.5);say('#tTiang',67.6,70.0,.06);
tl.fromTo('#t148',{opacity:0,y:50,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.4,ease:'power3.out'},71.7);count('#n148',71.7,1.6,148);tl.to('#t148',{opacity:0,y:-50,filter:'blur(12px)',duration:.3},75.5);
tl.fromTo('#t115',{opacity:0,y:50,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.4,ease:'power3.out'},76.0);count('#n115',76.0,1.3,115);tl.to('#t115',{opacity:0,y:-50,filter:'blur(12px)',duration:.3},78.55);
slam('#tPuntir',79.3,81.9,1);tl.to('#tPuntir',{rotation:3,duration:.18,repeat:12,yoyo:true,ease:'sine.inOut'},79.8);
say('#tTendon',83.3,86.7,.08);
tl.fromTo('#t35',{opacity:0,scale:.8,filter:'blur(10px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.45,ease:'back.out(1.6)'},89.3);count('#n35',89.3,1.2,35);tl.to('#t35',{opacity:0,y:-50,filter:'blur(12px)',duration:.3},91.6);
/* G: rekap */
['#r1','#r2','#r3'].forEach((s,i)=>{const at=[92.1,93.3,95.05][i];tl.fromTo(s,{opacity:0,y:80,rotation:i%2?4:-4,scale:.85,filter:'blur(10px)'},{opacity:1,y:0,rotation:0,scale:1,filter:'blur(0px)',duration:.5,ease:'back.out(1.6)'},at);});
tl.to(['#r1','#r2','#r3'],{opacity:0,y:760,scale:.25,filter:'blur(8px)',duration:.5,stagger:.05,ease:'power3.in'},96.35);
/* H: ending — LRT lewat di rel bawah slogan */
endcard({at:ENDCARD_AT,makeHero:layer=>{const tr=makeLRT(layer,2,520);return {update(p){const nx=lerp(-80,2300,p);tr.g.setAttribute('transform',`translate(${nx} 1398) scale(.42)`);tr.spin(nx/.42);}};}});
