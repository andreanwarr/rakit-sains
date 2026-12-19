/* ===== 31 Kenapa jalan tol pakai beton ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',ASP='#3a4048',BET='#a7b0b8';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function carSide(p,col){const g=S('g',{},p);S('path',{d:'M-110 0 V-40 Q-100 -60 -60 -62 L-30 -100 H50 L90 -62 Q118 -58 120 -30 V0 Z',fill:col},g);S('path',{d:'M-22 -92 H44 L74 -64 H-48 Z',fill:'#bfe3ff',opacity:.7},g);
  const w=[];[-62,70].forEach(x=>{const wg=S('g',{transform:`translate(${x} 0)`},g);S('circle',{r:26,fill:'#111'},wg);S('circle',{r:11,fill:'#888'},wg);w.push(wg);});return{g,w};}
/* ---------- slab: pelat beton bersambung, mobil lewat ---------- */
const sl=$('#slCam');S('rect',{x:0,y:1180,width:1080,height:300,fill:'#3d3125'},sl);S('rect',{x:0,y:1180,width:1080,height:60,fill:'#6b5a48'},sl);
const SLW=270,slabs=S('g',{},sl);const JT=[];for(let i=-1;i<6;i++){S('rect',{x:i*SLW+4,y:1110,width:SLW-8,height:70,fill:BET},slabs);JT.push(S('rect',{x:i*SLW-4,y:1110,width:8,height:70,fill:'#1d2228'},slabs));}
const C1=carSide(sl,MNT);const dugs=[];for(let i=0;i<4;i++)dugs.push(TXT(sl,'DUG!',0,0,90,AMB));
/* zoom celah */
const zm=S('g',{},sl);S('rect',{x:140,y:680,width:800,height:400,rx:30,fill:'rgba(6,16,28,.92)',stroke:MNT,'stroke-width':4},zm);
const zL=S('rect',{x:180,y:860,width:350,height:110,fill:BET},zm),zR=S('rect',{x:550,y:860,width:350,height:110,fill:BET},zm);
const zGap=LBL(zm,'',540,1035,34,INK);const zT=TXT(zm,'',540,800,70,AMB);const zA=S('g',{},zm);
S('path',{d:'M-40 0 H40 M28 -12 L40 0 L28 12',stroke:AMB,'stroke-width':8,fill:'none',transform:'translate(330 915)'},zA);S('path',{d:'M40 0 H-40 M-28 -12 L-40 0 L-28 12',stroke:AMB,'stroke-width':8,fill:'none',transform:'translate(750 915)'},zA);
function renderSlab(t){const sp=190,X=mod(t*sp+300,1080+300)-150;C1.g.setAttribute('transform',`translate(${X} 1110)`);
  let bump=0;JT.forEach((j,i)=>{const jx=(i-1)*SLW;[-62,70].forEach(o=>{const d=X+o-jx;if(Math.abs(d)<20)bump=Math.max(bump,1-Math.abs(d)/20);});});
  C1.g.setAttribute('transform',`translate(${X} ${1110-bump*10})`);C1.w.forEach(w=>w.setAttribute('transform',`translate(${w.getAttribute('transform').match(/-?\d+/)[0]} 0) rotate(${t*400})`));
  dugs.forEach((d,i)=>{const jx=i*SLW+SLW;const tt=(jx-X+62)/sp;const age=mod(t-(t-tt),99);const a=(X+70)-jx;const u=a>0&&a<120?a/120:-1;
    show(d,u>=0?(1-u):0);d.setAttribute('x',jx);d.setAttribute('y',1060-u*60);d.setAttribute('font-size',70+u*30);});
  const zo=(t>=B.celah&&t<B.q)?seg(t,B.celah,B.celah+.4):0;show(zm,zo);
  const ph=Math.sin((t-B.celah)*2.2);const gap=20+ph*14;zL.setAttribute('x',180-(14-ph*14)/2);zL.setAttribute('width',350);zR.setAttribute('x',530+gap);
  zT.textContent=ph>0?'dingin → menyusut':'panas → memuai';zT.setAttribute('fill',ph>0?MNT:AMB);zGap.textContent='celah sambungan';show(zA,ph<0?-ph:0);
  sl.setAttribute('transform',`translate(540 1150) scale(${t<B.kenapa?lerp(1.25,1.05,seg(t,0,B.kenapa)):1.05}) translate(-540 -1150)`);}
/* ---------- gate: gerbang tol tampak atas ---------- */
const gt=$('#gtCam');const pv=S('rect',{x:120,y:640,width:840,height:740,fill:ASP},gt);
const conc=S('g',{},gt);const concR=S('rect',{x:120,y:640,width:840,height:740,fill:BET},conc);for(let y=640;y<1380;y+=90)S('rect',{x:120,y,width:840,height:3,fill:'#7f8992'},conc);for(let x=120;x<=960;x+=168)S('rect',{x,y:640,width:3,height:740,fill:'#7f8992'},conc);
const clip=S('clipPath',{id:'gclip'},defs);const clipR=S('rect',{x:120,y:640,width:840,height:0},clip);conc.setAttribute('clip-path','url(#gclip)');
for(let i=1;i<5;i++)S('rect',{x:120+i*168-3,y:640,width:6,height:740,fill:'#e7eef3',opacity:.5},gt);
const booths=S('g',{},gt);S('rect',{x:110,y:860,width:860,height:40,rx:8,fill:'#2b4a66'},booths);for(let i=0;i<5;i++){S('rect',{x:150+i*168,y:840,width:100,height:80,rx:10,fill:'#3c556e'},booths);S('rect',{x:180+i*168,y:900,width:40,height:10,fill:RED},booths);}
LBL(gt,'GERBANG TOL',540,830,30,INK);
const QC=[];for(let l=0;l<5;l++)for(let k=0;k<3;k++){const g=S('g',{},gt);S('rect',{x:-34,y:-60,width:68,height:120,rx:18,fill:[MNT,AMB,'#e7eef3','#6fb8ff'][(l+k)%4]},g);S('rect',{x:-26,y:-36,width:52,height:30,rx:6,fill:'#0c192a',opacity:.6},g);QC.push({g,l,k});}
const press=S('g',{},gt);const PRS=[];for(let l=0;l<5;l++)PRS.push(S('ellipse',{cx:204+l*168,cy:990,rx:60,ry:22,fill:RED},press));
function renderGate(t){const gx=l=>204+l*168;
  QC.forEach(c=>{const cyc=mod(t*.5+c.l*.23,1);const step=Math.floor(t*.5+c.l*.23);const mv=eo(seg(cyc,.75,1));
    const y=990+c.k*135-mv*135;c.g.setAttribute('transform',`translate(${gx(c.l)} ${y})`);show(c.g,c.k===0?1-seg(mv,.6,1)*0:1);});
  const hot=t<B.lentur?seg(t,B.gerbang+.5,B.gerbang+1.5):0;PRS.forEach((p,l)=>{show(p,hot*(.35+.25*Math.sin(R*6+l)));});
  const wipe=t>=B.makanya?eo(seg(t,B.makanya+.2,B.makanya+1.4)):0;clipR.setAttribute('y',1460-820*wipe*.55-120*wipe);clipR.setAttribute('height',820*wipe*.55+120*wipe+0);
  if(t>=B.makanya){clipR.setAttribute('y',700);clipR.setAttribute('height',480*wipe);}else clipR.setAttribute('height',0);}
/* ---------- sect: potongan lapisan jalan ---------- */
const sc=$('#scCam');const X0=100,X1=980,YS=1000;
const sub=S('path',{fill:'#4a3b2e'},sc),base=S('rect',{x:X0,y:YS+70,width:X1-X0,height:80,fill:'#6b5a48'},sc);
const surf=S('path',{fill:ASP},sc);const fan=S('path',{fill:AMB,opacity:.45},sc);
LBL(sc,'lapisan permukaan',X0+10,YS-90,28,GREY,'start');const lblS=TXT(sc,'ASPAL',X0+10,YS-40,56,GREY,'start');LBL(sc,'pondasi',X0+10,YS+120,26,INK,'start');const lblG=LBL(sc,'tanah dasar',X0+10,YS+230,26,INK,'start');
const wheel=S('g',{},sc);S('rect',{x:-70,y:-300,width:140,height:160,rx:20,fill:'#5d7286'},wheel);S('circle',{cy:-80,r:80,fill:'#141414'},wheel);S('circle',{cy:-80,r:34,fill:'#888'},wheel);
const arr=S('g',{},sc);for(let i=0;i<3;i++)S('path',{d:`M${-30+i*30} -360 v50 m-14 -14 l14 14 l14 -14`,stroke:AMB,'stroke-width':7,fill:'none'},arr);
const sun=S('g',{},sc);S('circle',{cx:880,cy:720,r:50,fill:AMB},sun);for(let k=0;k<8;k++)S('rect',{x:-4,y:-92,width:8,height:28,rx:4,fill:AMB,transform:`translate(880 720) rotate(${k*45})`},sun);
const HW=[];for(let i=0;i<5;i++)HW.push(S('path',{d:'M0 0 q12 -16 0 -32 q-12 -16 0 -32',stroke:RED,'stroke-width':6,fill:'none'},sc));
function renderSect(t){const isM2=t>=B.m2;const beton=isM2?t>=B.cocok:t>=B.sol1;const wx=540;
  const soft=isM2?seg(t,B.lemah,B.lemah+.8):0;const dep=beton?0:(isM2?lerp(10,46,seg(t,B.lemah,B.lemah+2.5)):lerp(0,42,seg(t,B.lentur+.3,B.lentur+2.6)));
  let d=`M${X0} ${YS}`;for(let x=X0;x<=X1;x+=10){const g=Math.exp(-Math.pow((x-wx)/70,2));const rip=beton?0:Math.sin((x-wx)/30)*Math.exp(-Math.pow((x-wx)/180,2))*dep*.25*(1-g);d+=` L${x} ${YS+g*dep-rip}`;}
  d+=` L${X1} ${YS+70} L${X0} ${YS+70} Z`;surf.setAttribute('d',d);surf.setAttribute('fill',beton?BET:(soft>0?'#3a2f26':ASP));
  let s=`M${X0} ${YS+150}`;for(let x=X0;x<=X1;x+=20)s+=` L${x} ${YS+150+Math.sin(x/40+R*2)*soft*8}`;s+=` L${X1} 1420 L${X0} 1420 Z`;sub.setAttribute('d',s);sub.setAttribute('fill',soft>0?'#3b2c21':'#4a3b2e');
  lblS.textContent=beton?'BETON':'ASPAL';lblS.setAttribute('fill',beton?MNT:GREY);lblG.textContent=soft>0?'tanah dasar lemah':'tanah dasar';
  wheel.setAttribute('transform',`translate(${wx} ${YS+dep})`);arr.setAttribute('transform',`translate(${wx} ${YS+dep+Math.sin(R*8)*6})`);
  const w=beton?lerp(80,330,eo(seg(t,isM2?B.cocok:B.sebar,(isM2?B.cocok:B.sebar)+1))):60;const top=YS+dep+4;
  fan.setAttribute('d',`M${wx-50} ${top} L${wx+50} ${top} L${wx+w} ${YS+300} L${wx-w} ${YS+300} Z`);fan.setAttribute('fill',beton?MNT:AMB);show(fan,t>=B.lentur+.2?(beton?.35:.55):0);
  show(sun,isM2&&!beton?seg(t,B.lemah,B.lemah+.5):isM2?.4:0);HW.forEach((h,k)=>{const ph=mod(R+k/5,1);h.setAttribute('transform',`translate(${250+k*140} ${YS-20-ph*50})`);show(h,isM2&&!beton?(1-ph)*soft:0);});}
/* ---------- cost: biaya sepanjang umur ---------- */
const co=$('#coCam');const gx0=170,gy0=1380,GW=780,GH=600;
S('path',{d:`M${gx0} ${gy0-GH} V${gy0} H${gx0+GW}`,stroke:GREY,'stroke-width':4,fill:'none'},co);
LBL(co,'umur jalan →',gx0+GW,gy0+50,30,GREY,'end');LBL(co,'total biaya',gx0-20,gy0-GH-20,30,GREY,'start');
const lA=S('path',{stroke:GREY,'stroke-width':10,fill:'none','stroke-linejoin':'round'},co),lB=S('path',{stroke:MNT,'stroke-width':10,fill:'none','stroke-linejoin':'round'},co);
const tA=LBL(co,'aspal',0,0,36,GREY,'start'),tB=LBL(co,'beton',0,0,36,MNT,'start');
const wr=[];for(let i=0;i<5;i++){const g=S('g',{},co);S('path',{d:'M-14 14 L8 -8 A16 16 0 1 1 18 2 Z',fill:AMB},g);wr.push(g);}
const fa=x=>{let y=.32+.06*x;for(let k=1;k<=5;k++)if(x>=k/6)y+=.12;return y;},fb=x=>.55+.08*x;
function renderCost(t){const pa=seg(t,B.mahal,B.rawat+2.4),pb=pa;const n=60;let a='',b='';
  for(let i=0;i<=n;i++){const x=i/n;if(x>pa)break;const X=gx0+x*GW;a+=(a?' L':'M')+`${X} ${gy0-fa(x)*GH*.95}`;b+=(b?' L':'M')+`${X} ${gy0-fb(x)*GH*.95}`;}
  lA.setAttribute('d',a);lB.setAttribute('d',b);const xe=gx0+pa*GW;tA.setAttribute('x',Math.min(xe+14,gx0+GW-80));tA.setAttribute('y',gy0-fa(pa)*GH*.95+12);tB.setAttribute('x',Math.min(xe+14,gx0+GW-80));tB.setAttribute('y',gy0-fb(pa)*GH*.95+44);
  wr.forEach((w,k)=>{const x=(k+1)/6;show(w,pa>=x?1:0);w.setAttribute('transform',`translate(${gx0+x*GW} ${gy0-fa(x)*GH*.95-40}) scale(${1+.4*bk(seg(pa,x,x+.05))})`);});}
Object.assign(RENDER,{slab:renderSlab,gate:renderGate,sect:renderSect,cost:renderCost});
/* ================= teks ================= */
say('#tDug',.1,B.beton-.25,.1);say('#tBeton',B.beton,B.kenapa-.25);slam('#tKenapa',B.kenapa,B.tiga-.25);slam('#tTiga',B.tiga,B.m1-.3);
tag(1,B.m1,B.sol1,B.m2-.3);tag(2,B.m2,B.cocok,B.m3-.3);tag(3,B.m3,B.rawat,B.q-.3);
say('#tAntre',B.gerbang,B.lentur-.25);say('#tLentur',B.lentur,B.sol1-.25);say('#tKaku',B.sol1,B.sebar-.25);say('#tSebar',B.sebar,B.makanya-.25);say('#tGerbang',B.makanya,B.m2-.3);
say('#tLemah',B.lemah,B.cocok-.25);say('#tCocok',B.cocok,B.m3-.3);
say('#tMahal',B.mahal,B.rawat-.25);say('#tRawat',B.rawat,B.dug-.25);say('#tSamb',B.dug,B.celah-.25);say('#tCelah',B.celah,B.q-.3);
say('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const c=carSide(layer,MNT);return{update(p){c.g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1370) scale(.8)`);}};}});
