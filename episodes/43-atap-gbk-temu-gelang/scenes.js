/* ===== 43 Atap GBK temu gelang ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',ROOF='#c9d3dc',GRS='#2f8f4e',TRK='#b5523b',SOL='#1e3a6e';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
/* ---------- top: stadion tampak atas ---------- */
const tp=$('#tpCam');const CX=540,CY=1040,RX=430,RY=330;
const trib=S('ellipse',{cx:CX,cy:CY,rx:RX,ry:RY,fill:'#5d7286'},tp);const seats=S('g',{},tp);const SE=[];
for(let r=0;r<5;r++)for(let k=0;k<60;k++){const a=k/60*6.283;const rx=RX-30-r*22,ry=RY-30-r*22;SE.push(S('circle',{cx:CX+Math.cos(a)*rx,cy:CY+Math.sin(a)*ry,r:6,fill:[MNT,AMB,RED,INK][(k+r)%4]},seats));}
S('ellipse',{cx:CX,cy:CY,rx:RX-140,ry:RY-140,fill:TRK},tp);S('rect',{x:CX-200,y:CY-110,width:400,height:220,fill:GRS},tp);S('rect',{x:CX-200,y:CY-110,width:400,height:220,fill:'none',stroke:INK,'stroke-width':3},tp);S('path',{d:`M${CX} ${CY-110} V${CY+110}`,stroke:INK,'stroke-width':3},tp);
const roof=S('path',{fill:'none',stroke:ROOF,'stroke-width':70,'stroke-linecap':'butt',opacity:.92},tp);
const sol=S('g',{},tp);const SP=[];for(let k=0;k<40;k++){const a=k/40*6.283;SP.push(S('rect',{x:-14,y:-10,width:28,height:20,fill:SOL,stroke:'#6fb8ff','stroke-width':2,transform:`translate(${CX+Math.cos(a)*(RX-35)} ${CY+Math.sin(a)*(RY-35)}) rotate(${a*57.3+90})`},sol));}
const crane=S('g',{},tp);for(let i=0;i<3;i++){const g=S('g',{},crane);S('rect',{x:-6,y:-80,width:12,height:80,fill:AMB},g);S('rect',{x:-6,y:-86,width:110,height:10,fill:AMB},g);g.setAttribute('transform',`translate(${300+i*240} ${CY+(i%2?-260:280)})`);}
const tlg=S('g',{},tp);const TL=[['1958','ditunjuk'],['Feb 1960','mulai'],['Jul 1962','selesai'],['Agu 1962','Asian Games']];TL.forEach(([y,n],i)=>{const g=S('g',{transform:`translate(${170+i*247} 1650)`},tlg);S('circle',{r:14,fill:i===3?MNT:AMB},g);TXT(g,y,0,-30,40,INK);LBL(g,n,0,46,26,GREY);});
const tline=S("rect",{x:170,y:1646,width:0,height:8,fill:AMB},tlg);
const capT=TXT(tp,'',CX,CY+20,110,INK);const capL=LBL(tp,'kursi',CX,CY+64,30,INK);
function arc(p){if(p<=0)return'';if(p>=.999)return `M${CX+RX-35} ${CY} A${RX-35} ${RY-35} 0 1 1 ${CX-RX+35} ${CY} A${RX-35} ${RY-35} 0 1 1 ${CX+RX-35} ${CY}`;const a=p*6.283;const x=CX+Math.cos(a)*(RX-35),y=CY+Math.sin(a)*(RY-35);return `M${CX+RX-35} ${CY} A${RX-35} ${RY-35} 0 ${p>.5?1:0} 1 ${x} ${y}`;}
function renderTop(t){const m1=t>=B.m1&&t<B.m2;const build=m1?seg(t,B.ngebut,B.ngebut+2.5):1;
  const r=t<B.m1?1:(m1?0:(t>=B.cincin?eo(seg(t,B.cincin+1.2,B.temu+.6)):1));roof.setAttribute('d',arc(m1?build:r));
  SE.forEach((s,i)=>show(s,m1?(i/SE.length<build?1:.1):1));show(crane,m1&&build<1?1:0);
  show(tlg,m1&&t>=B.tuan?1:0);tline.setAttribute('width',740*seg(t,B.tuan+.3,B.ngebut+2.5));
  const m3=t>=B.m3&&t<B.q;const cap=t>=B.reno?Math.round(lerp(110000,77193,seg(t,B.reno+.3,B.reno+1.5))):110000;
  show(capT,m3&&t>=B.awal?1:0);show(capL,m3&&t>=B.awal?1:0);capT.textContent=cap.toLocaleString('id-ID');
  if(m3&&t>=B.reno){const keep=lerp(1,.7,seg(t,B.reno+.3,B.reno+1.5));SE.forEach((s,i)=>show(s,(rnd(i)<keep)?1:0));}
  show(sol,t>=B.surya&&t<B.q?1:0);SP.forEach((s,i)=>show(s,seg(t,B.surya+.2+i*.04,B.surya+.4+i*.04)));
  const tol=t>=B.tolak&&t<B.m3;tp.setAttribute('transform',`translate(540 1040) scale(${t<B.tiga?lerp(1.12,1,seg(t,0,B.tiga)):1}) rotate(${t<B.tiga?lerp(-6,0,seg(t,0,B.tiga)):0}) translate(-540 -1040)`);}
/* ---------- side: potongan tribun ---------- */
const sd=$('#sdCam');S('rect',{x:0,y:1350,width:1080,height:200,fill:'#3d3125'},sd);S('path',{d:'M120 1350 L620 1350 L620 900 Z',fill:'#7d8a96'},sd);
const ppl=[];for(let i=0;i<14;i++){const u=i/14;const x=170+u*420,y=1330-u*400;const g=S('g',{transform:`translate(${x} ${y})`},sd);S('circle',{cy:-28,r:12,fill:[MNT,AMB,RED,INK][i%4]},g);S('rect',{x:-10,y:-16,width:20,height:24,rx:6,fill:[MNT,AMB,RED,INK][i%4]},g);ppl.push(g);}
S('rect',{x:640,y:1330,width:440,height:20,fill:GRS},sd);
const can=S('path',{fill:ROOF},sd);const col=S('rect',{x:600,y:820,width:30,height:530,fill:'#9fb1c2'},sd);
const sun=S('g',{transform:'translate(220 700)'},sd);S('circle',{r:56,fill:AMB},sun);for(let k=0;k<8;k++)S('rect',{x:-4,y:-100,width:8,height:30,rx:4,fill:AMB,transform:`rotate(${k*45})`},sun);
const rays=[];for(let i=0;i<5;i++)rays.push(S('path',{stroke:AMB,'stroke-width':6,'stroke-dasharray':'20 14',fill:'none'},sd));
const drops=[];for(let i=0;i<24;i++)drops.push(S('rect',{width:5,height:26,rx:2,fill:'#6fb8ff'},sd));
function renderSide(t){const c=eo(seg(t,B.cincin,B.cincin+1.2));can.setAttribute('d',`M640 820 L${lerp(640,120,c)} ${lerp(820,780,c)} L${lerp(640,120,c)} ${lerp(840,800,c)} L640 846 Z`);
  rays.forEach((r,i)=>{const x2=200+i*90;r.setAttribute('d',`M${260+i*20} 760 L${x2} ${c>.9&&x2<620?800:1240-i*60}`);r.setAttribute('stroke-dashoffset',-R*80);show(r,t<B.cincin+1.2?1:.15);});
  drops.forEach((d,i)=>{const ph=mod(R*1.6+rnd(i),1);const x=120+rnd(i+5)*520;const stop=c>.5&&x>lerp(640,120,c)?810:1350;d.setAttribute('x',x);d.setAttribute('y',Math.min(stop,600+ph*800));show(d,t<B.cincin+1.2?(600+ph*800<stop?1:0):0);});
  ppl.forEach((g,i)=>{const hot=t<B.cincin+.8;g.setAttribute('transform',`translate(${170+i/14*420} ${1330-i/14*400+(hot?Math.sin(R*8+i)*3:0)})`);});}
Object.assign(RENDER,{top:renderTop,side:renderSide});
say('#tOpen',.1,B.nama-.25,.1);say('#tNama',B.nama,B.kenapa-.25);say('#tKenapa',B.kenapa,B.m1-.3);
tag(1,B.m1,B.ngebut,B.m2-.3);tag(2,B.m2,B.cincin,B.m3-.3);tag(3,B.m3,B.reno,B.q-.3);
say('#tTuan',B.tuan,B.ngebut-.25);say('#tNgebut',B.ngebut,B.m2-.3);say('#tMau',B.mau,B.cincin-.25);say('#tCincin',B.cincin,B.temu-.25);slam('#tTemu',B.temu,B.tolak-.25);say('#tTolak',B.tolak,B.m3-.3);
say('#tAwal',B.awal,B.reno-.25);say('#tReno',B.reno,B.surya-.25);say('#tSurya',B.surya,B.q-.3);say('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('ellipse',{rx:80,ry:50,fill:'none',stroke:ROOF,'stroke-width':18},g);S('rect',{x:-30,y:-18,width:60,height:36,fill:GRS},g);return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1360)`);}};}});
