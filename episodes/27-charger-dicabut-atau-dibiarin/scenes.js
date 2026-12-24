/* ===== 27 Charger dicabut atau dibiarin — adegan. Mint = dibiarin, amber = dicabut ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const glowF=S('filter',{id:'gl',x:'-80%',y:'-80%',width:'260%',height:'260%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);

const wl=$('#wlCam');
S('rect',{x:-100,y:780,width:1300,height:540,fill:'#2a3f55'},wl);S('rect',{x:-100,y:1300,width:1300,height:40,fill:'#8a6a48'},wl);S('rect',{x:-100,y:1340,width:1300,height:700,fill:'#1e2f40'},wl);
/* stop kontak */
const SX=340,SY=930;
const sock=S('g',{transform:`translate(${SX} ${SY})`},wl);S('rect',{x:-110,y:-110,width:220,height:220,rx:30,fill:'#e6edf3'},sock);S('circle',{r:80,fill:'#cfd8e0'},sock);S('circle',{cx:-26,r:11,fill:'#3b4a58'},sock);S('circle',{cx:26,r:11,fill:'#3b4a58'},sock);
/* charger (kepala) */
const chg=S('g',{},wl);const chB=S('rect',{x:-70,y:-60,width:140,height:120,rx:22,fill:INK,stroke:'#3b4a58','stroke-width':6},chg);S('rect',{x:-22,y:52,width:44,height:20,rx:5,fill:'#cfd8e0'},chg);
const chGlow=S('rect',{x:-80,y:-70,width:160,height:140,rx:26,fill:RED,filter:'url(#gl)',opacity:0},chg);chg.insertBefore(chGlow,chB);
const shield=S('g',{},chg);S('path',{d:'M0 -40 L34 -26 Q34 20 0 40 Q-34 20 -34 -26 Z',fill:MNT},shield);S('path',{d:'M-14 0 l10 12 l20 -24',stroke:'#0c192a','stroke-width':8,fill:'none','stroke-linecap':'round'},shield);
const heat=S('g',{},chg);const HW=[];for(let i=0;i<3;i++)HW.push(S('path',{d:'M0 0 q14 -20 0 -40 q-14 -20 0 -40',stroke:RED,'stroke-width':8,fill:'none','stroke-linecap':'round'},heat));
/* kabel + hp */
const cable=S('path',{fill:'none',stroke:INK,'stroke-width':10,'stroke-linecap':'round'},wl);
const flow=S('path',{fill:'none',stroke:AMB,'stroke-width':10,'stroke-dasharray':'4 40','stroke-linecap':'round'},wl);
const phone=S('g',{},wl);S('rect',{x:-70,y:-130,width:140,height:260,rx:26,fill:'#111a24',stroke:'#5d7286','stroke-width':6},phone);
const batF=S('rect',{x:-30,y:-36,width:60,height:90,rx:6,fill:MNT},phone);S('rect',{x:-36,y:-44,width:72,height:104,rx:10,fill:'none',stroke:INK,'stroke-width':5},phone);S('rect',{x:-12,y:-54,width:24,height:10,rx:3,fill:INK},phone);
TXT(phone,'100%',0,102,34,MNT);
/* meteran colokan */
const hud=S('g',{},$('#v_wall'));
const meter=S('g',{transform:'translate(540 1700)'},hud);S('rect',{x:-380,y:-110,width:760,height:220,rx:26,fill:'rgba(6,16,28,.9)'},meter);
LBL(meter,'daya yang disedot charger',0,-60,32,GREY);const mW=TXT(meter,'',0,40,110,MNT);const mY=LBL(meter,'',0,90,34,INK);
/* alat siaga lain */
const dev=S('g',{},wl);const DV=[];
function device(x,w,h,lbl){const g=S('g',{transform:`translate(${x} 1300)`},dev);S('rect',{x:-w/2,y:-h,width:w,height:h,rx:10,fill:'#111a24',stroke:'#5d7286','stroke-width':5},g);const led=S('circle',{cx:w/2-20,cy:-18,r:9,fill:RED,filter:'url(#gl)'},g);S('circle',{cx:w/2-20,cy:-18,r:6,fill:RED},g);LBL(g,lbl,0,50,32,INK);DV.push({g,led});return g;}
device(200,300,190,'TV');device(500,180,60,'set top box');device(730,90,150,'speaker');device(900,120,90,'charger');
const stack=S('g',{transform:'translate(140 1630)'},hud);S('rect',{x:-30,y:-70,width:860,height:200,rx:24,fill:'rgba(6,16,28,.9)'},stack);LBL(stack,'siaga barengan di rumah',400,-24,32,GREY);
const SEGS=[[INK,.12],['#9fb1c2',.22],['#5d7286',.18],[AMB,.08]].map(([c,w],i)=>({r:S('rect',{x:0,y:10,height:70,fill:c},stack),w}));
const sumL=LBL(stack,'',400,120,30,AMB);
function badge(col,txt){const g=S('g',{},hud);S('rect',{x:-230,y:-50,width:460,height:100,rx:22,fill:col},g);TXT(g,txt,0,22,58,'#0c192a');return g;}
const p1=badge(MNT,'+1 TIM DIBIARIN'),p3=badge(AMB,'+1 TIM DICABUT');

function renderWall(t){
  const R2=t>=B.r2&&t<B.r3, R3=t>=B.r3&&t<B.q;
  /* posisi charger: nyolok kecuali dicabut di pembuka */
  const unplug=t>=B.pilih+.6&&t<B.cek?Math.sin(seg(t,B.pilih+.6,B.cek)*Math.PI):0;
  const loose=R3&&t>=B.abal?Math.sin(R*20)*6:0;
  const cx=SX+loose,cy=SY+lerp(0,0,1)+unplug*-90;chg.setAttribute('transform',`translate(${cx} ${cy}) rotate(${loose*.6})`);
  const endQ=t>=B.q;const phoneOn=t<B.r1+1.2||endQ;const px=780,py=1150;
  phone.setAttribute('transform',`translate(${px} ${py}) scale(1.1)`);show(phone,phoneOn?1:0);
  const endX=phoneOn?px:600,endY=phoneOn?py+143:1290;
  const d=`M${cx} ${cy+72} C${cx} ${cy+260} ${endX-140} ${endY+60} ${endX} ${endY}`;cable.setAttribute('d',d);flow.setAttribute('d',d);show(cable,R2?0:1);
  flow.setAttribute('stroke-dashoffset',-R*(phoneOn?160:40));show(flow,R2?0:(t>=B.siaga||phoneOn?(phoneOn?.9:.6):0));flow.setAttribute('stroke',phoneOn?MNT:AMB);
  /* meteran */
  const R1=t>=B.r1&&t<B.r2;show(meter,R1?seg(t,B.siaga,B.siaga+.4):0);
  const w=t<B.kecil?0.3:lerp(.1,.5,.5+.5*Math.sin(R*1.5));mW.textContent=w.toFixed(1).replace('.',',')+' W';
  mY.textContent=t>=B.setahun?'setahun: ±'+Math.round(lerp(1,4,eo(seg(t,B.setahun+.3,B.setahun+1.6))))+' kWh':'';
  /* ronde 2 */
  show(dev,R2?1:0);DV.forEach((d,i)=>{const k=bk(seg(t,B.banyak+.2+i*.3,B.banyak+.6+i*.3));d.g.setAttribute('transform',`translate(${[200,500,730,900][i]} 1300) scale(${i===3?1:k})`);d.led.setAttribute('opacity',.5+.5*Math.sin(R*4+i));});
  show(stack,R2?seg(t,B.satu,B.satu+.4):0);let x=0;SEGS.forEach((s,i)=>{const k=i===3?1:eo(seg(t,B.banyak+.4+i*.3,B.banyak+1+i*.3));const ww=800*s.w*k;s.r.setAttribute('x',i===3?0:x+800*.08);s.r.setAttribute('width',ww);if(i<3)x+=ww;});
  SEGS[3].r.setAttribute('x',0);sumL.textContent=t>=B.kerasa?'← yang kerasa itu totalnya':'charger sendirian cuma secuil';
  /* ronde 3 */
  show(shield,R3&&t>=B.asli&&t<B.abal?1:0);shield.setAttribute('transform',`translate(0 0) scale(${bk(seg(t,B.asli+.2,B.asli+.7))})`);
  const hot=R3&&t>=B.abal;chB.setAttribute('fill',hot?'#e8d2c8':INK);chGlow.setAttribute('opacity',hot?.5+.4*Math.sin(R*6):0);
  HW.forEach((h,i)=>{const ph=mod(R*1.2+i/3,1);h.setAttribute('transform',`translate(${-40+i*40} ${-70-ph*50})`);show(h,hot?(1-ph):0);});
  [[p1,B.p1,B.r2-.3],[p3,B.p3,B.q-.3]].forEach(([b,a0,a1])=>{const k=bk(seg(t,a0+.2,a0+.7))*(1-seg(t,a1-.2,a1));show(b,k>0?1:0);b.setAttribute('transform',`translate(540 1700) scale(${k})`);});
  wl.setAttribute('transform',R3?`translate(540 960) scale(1.4) translate(-460 -1060)`:(R2?'':`translate(540 960) scale(1.2) translate(-560 -1040)`));}

Object.assign(RENDER,{wall:renderWall});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tPenuh',.1,B.pilih-.25,.1);say('#tPilih',B.pilih,B.cek-.25);pop('#tBoros',B.boros,B.cek-.25);slam('#tCek',B.cek,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.siaga,B.r2-.3);ronde(2,B.r2,B.satu,B.r3-.3);ronde(3,B.r3,B.dialiri,B.q-.3);
say('#tSiaga',B.siaga,B.kecil-.25);say('#tKecil',B.kecil,B.setahun-.25);say('#tSetahun',B.setahun,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tSatu',B.satu,B.banyak-.25);say('#tBanyak',B.banyak,B.kerasa-.25);say('#tKerasa',B.kerasa,B.r3-.3);
say('#tDialiri',B.dialiri,B.asli-.25);say('#tAsli',B.asli,B.abal-.25);say('#tAbal',B.abal,B.p3-.25);slam('#tP3',B.p3,B.q-.3);
say('#tTim',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('rect',{x:-40,y:-34,width:80,height:68,rx:14,fill:INK},g);S('path',{d:'M40 0 C120 0 120 40 200 40',stroke:INK,'stroke-width':8,fill:'none'},g);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-300,1300,p)} 1380)`);}};}});
