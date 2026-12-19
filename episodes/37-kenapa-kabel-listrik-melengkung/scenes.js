/* ===== 37 Kenapa kabel listrik melengkung ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',COLD='#6fb8ff',STL='#8b98a5';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const ln=$('#lnCam');const XA=150,XB=930,YA=780,GND=1360;
S('rect',{x:-100,y:GND,width:1300,height:400,fill:'#1f2b20'},ln);
function tower(x){const g=S('g',{},ln);const d=`M${x-70} ${GND} L${x-18} ${YA-60} L${x+18} ${YA-60} L${x+70} ${GND}`;S('path',{d,fill:'none',stroke:STL,'stroke-width':8},g);
  for(let i=0;i<9;i++){const y1=GND-i*(GND-YA+60)/9,y2=GND-(i+1)*(GND-YA+60)/9;const w1=70-i*52/9,w2=70-(i+1)*52/9;S('path',{d:`M${x-w1} ${y1} L${x+w2} ${y2} M${x+w1} ${y1} L${x-w2} ${y2}`,stroke:STL,'stroke-width':4},g);}
  S('rect',{x:x-90,y:YA-14,width:180,height:12,fill:STL},g);S('rect',{x:x-6,y:YA-2,width:12,height:30,fill:'#c9d3dc'},g);return g;}
tower(XA);tower(XB);
const tree=S('g',{},ln);S('rect',{x:-14,y:-120,width:28,height:120,fill:'#5e3e25'},tree);S('circle',{cy:-170,r:90,fill:'#2f6b45'},tree);S('circle',{cx:-60,cy:-130,r:60,fill:'#2a6140'},tree);S('circle',{cx:60,cy:-130,r:60,fill:'#2a6140'},tree);tree.setAttribute('transform',`translate(540 ${GND})`);
const safe=S('path',{d:`M${XA} 1160 H${XB}`,stroke:MNT,'stroke-width':4,'stroke-dasharray':'16 12'},ln);const safeL=LBL(ln,'batas jarak aman',XB-10,1150,28,MNT,'end');
const cabL=S('path',{stroke:'#c9d3dc','stroke-width':9,fill:'none','stroke-linecap':'round'},ln),cabR=S('path',{stroke:'#c9d3dc','stroke-width':9,fill:'none','stroke-linecap':'round'},ln);
const dim=S('g',{},ln);const dimL=S('path',{stroke:AMB,'stroke-width':5,fill:'none'},dim);const dimT=LBL(dim,'andongan',0,0,32,AMB,'start');
const spark=S('g',{},ln);for(let k=0;k<10;k++)S('rect',{x:-3,y:-50,width:6,height:30,rx:3,fill:AMB,transform:`rotate(${k*36})`},spark);
const sun=S('g',{},ln);S('circle',{r:50,fill:AMB},sun);for(let k=0;k<8;k++)S('rect',{x:-4,y:-90,width:8,height:26,rx:4,fill:AMB,transform:`rotate(${k*45})`},sun);
const snow=[];for(let i=0;i<12;i++){const f=S('g',{},ln);for(let k=0;k<3;k++)S('rect',{x:-2,y:-14,width:4,height:28,fill:COLD,transform:`rotate(${k*60})`},f);snow.push(f);}
const icons=S('g',{},ln);[['suhu',-260],['angin',0],['beban',260]].forEach(([n,x],k)=>{const g=S('g',{transform:`translate(${x} 0)`},icons);S('circle',{r:56,fill:'#0f2234',stroke:MNT,'stroke-width':4},g);
  if(k===0){S('rect',{x:-8,y:-34,width:16,height:48,rx:8,fill:'none',stroke:INK,'stroke-width':5},g);S('circle',{cy:22,r:14,fill:AMB},g);S('rect',{x:-3,y:-10,width:6,height:30,fill:AMB},g);}
  if(k===1)[-16,0,16].forEach((y,i)=>S('path',{d:`M-30 ${y} H${18-i*8} q14 0 14 -10`,stroke:INK,'stroke-width':6,fill:'none','stroke-linecap':'round'},g));
  if(k===2){S('path',{d:'M-28 26 L-18 -14 H18 L28 26 Z',fill:INK},g);S('circle',{cy:-22,r:9,fill:'none',stroke:INK,'stroke-width':5},g);}
  LBL(g,n,0,92,30,MNT);});
const hud=S('g',{transform:'translate(540 1640)'},ln);S('rect',{x:-420,y:-80,width:840,height:170,rx:24,fill:'rgba(6,16,28,.88)'},hud);LBL(hud,'tarikan di kabel',-380,-30,30,GREY,'start');
S('rect',{x:-380,y:0,width:760,height:44,rx:22,fill:'rgba(255,255,255,.08)'},hud);const tb=S('rect',{x:-380,y:0,width:100,height:44,rx:22,fill:MNT},hud);const tT=TXT(hud,'',380,-24,50,INK,'end');
const ok=S('g',{},ln);S('circle',{r:56,fill:MNT},ok);S('path',{d:'M-26 0 l18 20 l34 -40',stroke:'#0c192a','stroke-width':12,fill:'none','stroke-linecap':'round'},ok);
function sagAt(t){let s=170;
  if(t>=B.lurus&&t<B.gantung)s=lerp(170,14,eo(seg(t,B.lurus,B.lurus+1.2)));else if(t>=B.gantung&&t<B.m2)s=lerp(14,170,eo(seg(t,B.gantung,B.gantung+1.2)));
  else if(t>=B.panas&&t<B.dingin)s=lerp(170,250,eo(seg(t,B.panas+.4,B.panjang+.8)));else if(t>=B.dingin&&t<B.kencang)s=lerp(250,110,eo(seg(t,B.dingin,B.dingin+1.2)));
  else if(t>=B.kencang&&t<B.m3)s=lerp(110,50,eo(seg(t,B.kencang,B.kencang+1)));
  else if(t>=B.dalam&&t<B.hitung)s=lerp(170,420,eo(seg(t,B.dalam,B.dalam+1.4)));else if(t>=B.hitung&&t<B.q)s=lerp(420,250,eo(seg(t,B.hitung,B.hitung+1.2)));
  return s;}
function breakT(t){if(t>=B.lurus+1.6&&t<B.gantung)return seg(t,B.lurus+1.6,B.lurus+2.4);if(t>=B.kencang+1.4&&t<B.m3)return seg(t,B.kencang+1.4,B.kencang+2.2);return 0;}
function renderLine(t){const s=sagAt(t),br=breakT(t);const sw=Math.sin(R*1.3)*(s/170)*6;
  const pts=[];for(let i=0;i<=40;i++){const u=i/40;const x=lerp(XA,XB,u);const y=YA+28+4*s*u*(1-u)+sw*Math.sin(u*Math.PI);pts.push([x,y]);}
  const half=20;let a='',b='';const E=eo(br);
  pts.forEach((p,i)=>{if(i<=half){const k=i/half;const hx=XA+20+k*90,hy=YA+28+k*400;a+=(a?' L':'M')+`${lerp(p[0],hx,E)} ${lerp(p[1],hy,E)}`;}
    if(i>=half){const k=(40-i)/half;const hx=XB-20-k*90,hy=YA+28+k*400;b+=(b?' L':'M')+`${lerp(p[0],hx,E)} ${lerp(p[1],hy,E)}`;}});
  if(!br){b='';a='M'+pts.map(p=>p.join(' ')).join(' L');}cabL.setAttribute('d',a);cabR.setAttribute('d',b);
  const hot=t>=B.panas&&t<B.dingin,cold=t>=B.dingin&&t<B.m3;const col=hot?AMB:cold?COLD:'#c9d3dc';cabL.setAttribute('stroke',col);cabR.setAttribute('stroke',col);
  const sp=br>0&&br<.6?1-br/.6:0;show(spark,sp);spark.setAttribute('transform',`translate(540 ${YA+28+s}) scale(${1+br*2})`);
  const dm=(t>=B.andongan&&t<B.m2)||(t>=B.m3&&t<B.q)?1:0;show(dim,dm);dimL.setAttribute('d',`M600 ${YA+28} V${YA+28+s} M580 ${YA+28} H620 M580 ${YA+28+s} H620`);dimT.setAttribute('x',630);dimT.setAttribute('y',YA+28+s/2+10);
  show(sun,hot?seg(t,B.panas,B.panas+.4):0);sun.setAttribute('transform',`translate(880 640) rotate(${R*20})`);
  snow.forEach((f,i)=>{const ph=mod(R*.3+i/12,1);f.setAttribute('transform',`translate(${100+i*80} ${640+ph*700}) rotate(${R*50+i*30})`);show(f,cold?.9:0);});
  const m3=t>=B.m3&&t<B.q;show(tree,t>=B.m3?1:.0);show(safe,m3?1:0);show(safeL,m3?1:0);
  const danger=t>=B.dalam&&t<B.hitung&&s>300;safe.setAttribute('stroke',danger?RED:MNT);safeL.setAttribute('fill',danger?RED:MNT);
  const ic=t>=B.hitung&&t<B.q?seg(t,B.hitung+.5,B.hitung+1):0;show(icons,ic);icons.setAttribute('transform',`translate(540 ${690+(1-ic)*40})`);
  const okk=t>=B.hitung+1.5&&t<B.q?bk(seg(t,B.hitung+1.5,B.hitung+2)):0;show(ok,okk>0?1:0);ok.setAttribute('transform',`translate(860 1080) scale(${okk})`);
  const ten=br?0:clamp(1-(s-14)/400,0,1);const T2=Math.pow(ten,2.2);tb.setAttribute('width',Math.max(44,760*T2));tb.setAttribute('fill',T2>.75?RED:T2>.45?AMB:MNT);tT.textContent=br?'PUTUS':T2>.75?'bahaya':T2>.45?'tinggi':'aman';
  ln.setAttribute('transform',`translate(540 1060) scale(${t<B.tiga?lerp(1.1,1,seg(t,0,B.tiga)):1}) translate(-540 -1060)`);}
Object.assign(RENDER,{line:renderLine});
/* ================= teks ================= */
say('#tOpen',.1,B.sengaja-.25,.1);slam('#tSengaja',B.sengaja,B.tiga-.25);slam('#tTiga',B.tiga,B.m1-.3);
tag(1,B.m1,B.andongan,B.m2-.3);tag(2,B.m2,B.kencang,B.m3-.3);tag(3,B.m3,B.hitung,B.q-.3);
say('#tLurus',B.lurus,B.gantung-.25);say('#tCat',B.gantung,B.andongan-.25);say('#tAnd',B.andongan,B.m2-.3);
say('#tPanas',B.panas,B.dingin-.25);say('#tDingin',B.dingin,B.kencang-.25);say('#tKencang',B.kencang,B.m3-.3);
say('#tDalam',B.dalam,B.hitung-.25);say('#tHitung',B.hitung,B.q-.3);say('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('path',{d:'M-60 0 Q0 40 60 0',stroke:MNT,'stroke-width':8,fill:'none'},g);S('rect',{x:-70,y:-70,width:12,height:80,fill:STL},g);S('rect',{x:58,y:-70,width:12,height:80,fill:STL},g);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1350) scale(1.4)`);}};}});
