/* ===== 25 Kenapa sepak bola nomor 1 — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',GRASS='#2f6b45',SEA='#14425f';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const glowF=S('filter',{id:'gl',x:'-80%',y:'-80%',width:'260%',height:'260%'},defs);S('feGaussianBlur',{stdDeviation:8},glowF);
function ball(p,r=40,col=INK){const g=S('g',{},p);const cp='bc'+Math.round(Math.random()*1e6);const c=S('clipPath',{id:cp},defs);S('circle',{r:r-1},c);
  S('circle',{r,fill:col},g);const pat=S('g',{'clip-path':`url(#${cp})`},g);const spin=S('g',{},pat);
  S('polygon',{points:[0,1,2,3,4].map(k=>{const a=k*72*Math.PI/180-Math.PI/2;return`${Math.cos(a)*r*.36},${Math.sin(a)*r*.36}`}).join(' '),fill:'#0c192a'},spin);
  [0,1,2,3,4].forEach(k=>{const a=k*72*Math.PI/180-Math.PI/2;S('circle',{cx:Math.cos(a)*r*.95,cy:Math.sin(a)*r*.95,r:r*.26,fill:'#0c192a'},spin);});
  S('circle',{r,fill:'none',stroke:'#0c192a','stroke-width':Math.max(2,r*.06)},g);return{g,spin};}
function person(p,col){const g=S('g',{},p);S('circle',{cy:-112,r:26,fill:col},g);S('path',{d:'M-34 -78 Q0 -92 34 -78 L40 0 L-40 0 Z',fill:col},g);return g;}

/* ================= BUMI & PENONTON ================= */
const gl=$('#glCam');
const earth=S('g',{transform:'translate(540 1020)'},gl);
S('circle',{r:300,fill:'#1d4f74'},earth);const lat=S('g',{},earth);
for(let k=-2;k<=2;k++)S('ellipse',{rx:300,ry:Math.abs(k)*60+8,cy:0,fill:'none',stroke:'#2f6e98','stroke-width':3,transform:`translate(0 ${k*0})`},lat);
const merid=S('g',{},earth);const MER=[];for(let k=0;k<6;k++)MER.push(S('ellipse',{ry:300,fill:'none',stroke:'#2f6e98','stroke-width':3},merid));
const dots=S('g',{},earth);const DT=[];for(let i=0;i<120;i++){const a=rnd(i)*Math.PI*2,r=Math.sqrt(rnd(i+300))*285;DT.push({c:S('circle',{cx:Math.cos(a)*r,cy:Math.sin(a)*r,r:7,fill:AMB,filter:'url(#gl)'},dots),d:rnd(i+77)});}
S('circle',{r:300,fill:'none',stroke:MNT,'stroke-width':8},earth);
const crowd=S('g',{},gl);const PP=[];for(let i=0;i<5;i++){const p=person(crowd,i===2?AMB:'#5d7286');PP.push(p);}
const gBall=ball(gl,70);
function renderGlobe(t){
  const end=t>=B.q;
  MER.forEach((m,k)=>{const ph=mod(k/6+R*.04,1);m.setAttribute('rx',Math.abs(Math.cos(ph*Math.PI))*300);});
  DT.forEach(d=>show(d.c,end?.9:seg(t,B.miliar+d.d*1.6,B.miliar+d.d*1.6+.3)*(.6+.4*Math.sin(R*3+d.d*9))));
  const ppl=!end&&t>=B.seperlima;show(crowd,ppl?seg(t,B.seperlima,B.seperlima+.4):0);
  PP.forEach((p,i)=>{const k=bk(seg(t,B.seperlima+i*.12,B.seperlima+.4+i*.12));p.setAttribute('transform',`translate(${220+i*160} 1420) scale(${k})`);});
  const eb=end?1:lerp(.6,1,eo(seg(t,0,1.2)));earth.setAttribute('transform',`translate(540 ${ppl?980:1020}) scale(${ppl?.8*eb:eb})`);
  gBall.spin.setAttribute('transform',`rotate(${R*90})`);gBall.g.setAttribute('transform',`translate(${540+Math.cos(R*1.2)*360} ${1020+Math.sin(R*1.2)*120}) scale(${t<B.miliar||end?1:.0001})`);}

/* ================= LAPANGAN KAMPUNG ================= */
const fd=$('#fdCam');const FG=1240;
S('rect',{x:-200,y:FG,width:1500,height:900,fill:'#6b5a3a'},fd);S('rect',{x:-200,y:FG,width:1500,height:30,fill:'#8a7a52'},fd);
for(let i=0;i<20;i++)S('path',{d:'M0 0 l6 -18 l6 18',transform:`translate(${rnd(i)*1080} ${FG+60+rnd(i+9)*260})`,stroke:'#5f8a4a','stroke-width':4,fill:'none'},fd);
const sand=S('g',{},fd);[[620,FG+20],[780,FG+20]].forEach(([x,y])=>{const g=S('g',{transform:`translate(${x} ${y})`},sand);S('ellipse',{rx:48,ry:16,fill:'#3c8fd6'},g);S('path',{d:'M-20 -6 L0 -18 L20 -6',stroke:INK,'stroke-width':6,fill:'none'},g);});
const goalLine=S('path',{d:`M620 ${FG+10} L780 ${FG+10}`,stroke:INK,'stroke-width':4,'stroke-dasharray':'10 10'},fd);
const fBall=ball(fd,48,'#ff8a3d');
const kid=S('g',{},fd);person(kid,MNT);
const rules=S('g',{},$('#v_field'));
const rFoot=S('g',{transform:'translate(330 860)'},rules);S('circle',{r:80,fill:MNT},rFoot);S('path',{d:'M-30 0 l22 24 l40 -46',stroke:'#0c192a','stroke-width':14,fill:'none','stroke-linecap':'round'},rFoot);LBL(rFoot,'kaki',0,130,40,MNT);
const rHand=S('g',{transform:'translate(750 860)'},rules);S('circle',{r:80,fill:RED},rHand);S('path',{d:'M-28 -28 L28 28 M28 -28 L-28 28',stroke:INK,'stroke-width':14,'stroke-linecap':'round'},rHand);LBL(rHand,'tangan',0,130,40,RED);
function renderField(t){
  const kickT=B.aturan+.6;let bx,by;
  if(t<kickT){bx=300+Math.sin(R*2)*30;by=FG-48-Math.abs(Math.sin(R*5))*120;}
  else{const u=eo(seg(t,kickT,kickT+1));bx=lerp(330,700,u);by=FG-48-Math.sin(u*Math.PI)*260;}
  fBall.g.setAttribute('transform',`translate(${bx} ${by})`);fBall.spin.setAttribute('transform',`rotate(${R*200})`);
  kid.setAttribute('transform',`translate(${t<kickT?200+Math.sin(R*2)*30:230} ${FG})`);
  show(sand,seg(t,B.sandal,B.sandal+.4));show(goalLine,t>=B.sandal?seg(t,B.sandal+.4,B.sandal+.8)*.6:0);
  const rb=bk(seg(t,B.aturan+1.6,B.aturan+2.1));show(rules,rb>0?1:0);rFoot.setAttribute('transform',`translate(330 1660) scale(${rb})`);rHand.setAttribute('transform',`translate(750 1660) scale(${bk(seg(t,B.aturan+2,B.aturan+2.5))})`);
  cam(fd,470,lerp(1150,1110,sm(seg(t,B.a1,B.a1+3))),1.6);}

/* ================= KAPAL: London → Brasil ================= */
const sh=$('#shCam');const WY=1200;
S('rect',{x:-200,y:WY,width:1500,height:900,fill:SEA},sh);const wv=S('path',{fill:'none',stroke:'#2a6f98','stroke-width':6},sh);
const lon=S('g',{transform:`translate(210 ${WY})`},sh);S('rect',{x:-120,y:-10,width:240,height:40,fill:'#3b4a58'},lon);S('rect',{x:-60,y:-230,width:70,height:220,fill:'#8a7a62'},lon);S('path',{d:'M-60 -230 L-25 -290 L10 -230 Z',fill:'#6d5f4c'},lon);S('circle',{cx:-25,cy:-190,r:22,fill:INK},lon);S('rect',{x:20,y:-120,width:90,height:110,fill:'#6d7f90'},lon);
const lonL=S('g',{},sh);S('rect',{x:95,y:WY+50,width:230,height:110,rx:16,fill:'rgba(6,16,28,.85)',stroke:MNT,'stroke-width':4},lonL);TXT(lonL,'London',210,WY+100,48,MNT);LBL(lonL,'1863',210,WY+142,34,INK);
const bra=S('g',{transform:`translate(880 ${WY})`},sh);S('rect',{x:-130,y:-10,width:260,height:40,fill:'#3b4a58'},bra);
S('rect',{x:-110,y:-150,width:30,height:140,fill:'#7d8a96'},bra);S('rect',{x:-70,y:-90,width:80,height:80,fill:'#5d7286'},bra);S('path',{d:'M-75 -90 L-30 -125 L15 -90 Z',fill:'#4b5d70'},bra);S('rect',{x:30,y:-60,width:90,height:46,rx:8,fill:AMB},bra);S('circle',{cx:50,cy:-10,r:10,fill:'#111'},bra);S('circle',{cx:100,cy:-10,r:10,fill:'#111'},bra);
const smoke=S('g',{},bra);const SM=[];for(let i=0;i<4;i++)SM.push(S('circle',{r:16,fill:'#9fb1c2'},smoke));
const braL=S('g',{},sh);S('rect',{x:765,y:WY+50,width:230,height:110,rx:16,fill:'rgba(6,16,28,.85)',stroke:AMB,'stroke-width':4},braL);TXT(braL,'Brasil',880,WY+100,48,AMB);LBL(braL,'1895',880,WY+142,34,INK);
const icons=S('g',{},sh);[['gas',-110],['bank',-30],['kereta',75]].forEach(([s,x])=>LBL(icons,s,880+x,WY-170,26,GREY));
const ship=S('g',{},sh);S('path',{d:'M-130 0 L130 0 L100 50 L-100 50 Z',fill:'#c0392b'},ship);S('rect',{x:-90,y:-50,width:160,height:50,fill:INK},ship);S('rect',{x:-50,y:-110,width:36,height:60,fill:'#333'},ship);S('rect',{x:10,y:-100,width:36,height:50,fill:'#333'},ship);
const sBall=ball(ship,26);sBall.g.setAttribute('transform','translate(0 -140)');
const trail=S('path',{fill:'none',stroke:INK,'stroke-width':5,'stroke-dasharray':'16 14',opacity:.6},sh);
function renderShip(t){
  let d='';for(let x=-200;x<=1300;x+=40)d+=(d?' L':'M')+`${x} ${WY+18+Math.sin(R*2+x*.03)*6}`;wv.setAttribute('d',d);
  show(lonL,seg(t,B.london+.3,B.london+.7));
  const u=sm(seg(t,B.pelaut+.3,B.brasil+.4));const x=lerp(370,700,u);
  ship.setAttribute('transform',`translate(${x} ${WY-20+Math.sin(R*2)*6}) rotate(${Math.sin(R*1.6)*2})`);show(ship,t>=B.pelaut?seg(t,B.pelaut,B.pelaut+.3):0);
  trail.setAttribute('d',`M370 ${WY+40} L${x-130} ${WY+40}`);show(trail,t>=B.pelaut?.6:0);
  sBall.spin.setAttribute('transform',`rotate(${R*90})`);
  show(braL,seg(t,B.brasil+.3,B.brasil+.7));show(icons,seg(t,B.brasil+1.4,B.brasil+1.8));show(bra,seg(t,B.pelaut+1,B.pelaut+1.6));
  SM.forEach((s,i)=>{const ph=mod(R*.4+i/4,1);s.setAttribute('cx',-95+ph*20);s.setAttribute('cy',-160-ph*120);s.setAttribute('r',12+ph*20);show(s,(1-ph)*.6);});
  cam(sh,555,lerp(1120,1080,sm(seg(t,B.a2,B.a2+3))),1.2);}

/* ================= PAPAN SKOR & GRAFIK ================= */
const mt=$('#mtCam');
const sb=S('g',{transform:'translate(540 900)'},mt);S('rect',{x:-330,y:-110,width:660,height:220,rx:26,fill:'#0b1420',stroke:'#2b4157','stroke-width':6},sb);
LBL(sb,'UNGGULAN',-170,-60,32,GREY);LBL(sb,'NONUNGGULAN',170,-60,32,GREY);const sA=TXT(sb,'0',-170,70,150,INK),sBb=TXT(sb,'1',170,70,150,AMB);TXT(sb,'–',0,60,120,GREY);
const chart=S('g',{transform:'translate(120 820)'},mt);LBL(chart,'seberapa sering tim lemah menang',0,-30,34,GREY,'start');
const SP=[['sepak bola (Inggris)',1,MNT],['baseball',.9,'#5d7286'],['hoki es',.78,'#5d7286'],['basket',.7,'#5d7286'],['American football',.66,'#5d7286']];
const BARS=SP.map(([n,v,c],i)=>{const g=S('g',{transform:`translate(0 ${i*110})`},chart);LBL(g,n,0,30,34,i?INK:MNT,'start');S('rect',{x:0,y:48,width:840,height:34,rx:17,fill:'#1d2e40'},g);const f=S('rect',{x:0,y:48,height:34,rx:17,fill:c},g);return{f,v};});
LBL(chart,'urutan dari studi Ben-Naim dkk. (Los Alamos), >300 ribu laga',0,600,26,GREY,'start');
const mBall=ball(mt,44);
function renderMatch(t){
  const sbOn=t<B.los;show(sb,sbOn?seg(t,B.a3+.8,B.a3+1.2):0);sBb.setAttribute('opacity',t>B.jarang+1?1:0);
  const gb=seg(t,B.jarang+.2,B.jarang+1);mBall.g.setAttribute('transform',`translate(${lerp(-80,710,eo(gb))} ${1180-Math.sin(gb*Math.PI)*120})`);mBall.spin.setAttribute('transform',`rotate(${R*300})`);show(mBall.g,sbOn&&t>B.jarang?1:0);
  show(chart,t>=B.los?seg(t,B.los,B.los+.4):0);
  BARS.forEach((b,i)=>b.f.setAttribute('width',840*b.v*eo(seg(t,B.hasil+.2+i*.15,B.hasil+1.2+i*.15))));
  cam(mt,540,1040,1);}

Object.assign(RENDER,{globe:renderGlobe,field:renderField,ship:renderShip,match:renderMatch});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.5,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tOpen',.05,B.miliar-.25,.08);say('#tMiliar',B.miliar,B.seperlima-.25);count('#n15',B.miliar+.3,1.4,1.5,v=>v.toFixed(1).replace('.',','));
say('#tSeper',B.seperlima,B.tiga-.25);slam('#tTiga',B.tiga,B.a1-.3);
ronde(1,B.a1,B.bola,B.a2-.3);ronde(2,B.a2,B.london,B.a3-.3);ronde(3,B.a3,B.jarang,B.q-.3);
say('#tBola',B.bola,B.sandal-.25);say('#tSandal',B.sandal,B.aturan-.25);say('#tAturan',B.aturan,B.a2-.3);
say('#tLondon',B.london,B.pelaut-.25);say('#tPelaut',B.pelaut,B.brasil-.25);say('#tBrasil',B.brasil,B.a3-.3);
say('#tJarang',B.jarang,B.los-.25);say('#tLos',B.los,B.hasil-.25);count('#n300',B.los+.3,1.3,300);
say('#tHasil',B.hasil,B.seru-.25);slam('#tSeru',B.seru,B.q-.3);
say('#tQ',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const b=ball(layer,40);
  return{update(p){b.spin.setAttribute('transform',`rotate(${p*900})`);b.g.setAttribute('transform',`translate(${lerp(-100,1200,p)} ${1395-Math.abs(Math.sin(p*Math.PI*4))*80})`);}};}});
