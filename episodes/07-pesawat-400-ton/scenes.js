/* ===== Episode 07 — Pesawat 400 ton vs gravitasi: rig & adegan ===== */
lg('gAsph',[[0,'#3b4753'],[1,'#1e2731']]);
lg('gFlame',[[0,'#fff6d8'],[.4,'#ffb547'],[1,'rgba(229,72,77,0)']],1,0);
lg('gCourt',[[0,'#c9743a'],[1,'#a95a26']]);
const cam=(el,cx,cy,z,rot=0,ox=540,oy=1000)=>el.setAttribute('transform',`translate(${ox} ${oy}) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`);
const vis=(e,o)=>e.setAttribute('opacity',typeof o==='number'?clamp(o):(o?1:0));
const shake=(t,a,b,amp)=>{const u=seg(t,a,b);if(u<=0||u>=1)return [0,0];const k=amp*(1-u);return [Math.sin(t*93)*k,Math.cos(t*71)*k];};
function arrow(p,col,w=16){const g=S('g',{},p);const l=S('rect',{x:0,y:-w/2,width:0,height:w,rx:w/2,fill:col},g);const h=S('path',{d:`M0 ${-w*1.7} L${w*2.5} 0 L0 ${w*1.7} Z`,fill:col},g);
  return {g,set(x,y,len,ang,o=1){g.setAttribute('transform',`translate(${x} ${y}) rotate(${ang})`);l.setAttribute('width',Math.max(0,len));h.setAttribute('transform',`translate(${Math.max(0,len)} 0)`);g.setAttribute('opacity',clamp(o));}};}
const lbl=(p,txt,x,y,sz=38,col='#f3f7f9',anchor='middle',fam='Plus Jakarta Sans',wt=700)=>TX(txt,x,y,{fill:col,'font-size':sz,'font-family':fam,'font-weight':wt,'text-anchor':anchor},p);

/* ---------- pesawat tampak samping (moncong kanan), (0,0) = tengah badan; panjang ±900 ---------- */
function makePlaneSide(p){const g=S('g',{},p);const o={g};
  o.fin=S('path',{d:'M-330 -44 L-428 -215 L-378 -215 L-240 -44 Z',fill:'url(#gBody)'},g);
  S('path',{d:'M-404 -205 L-376 -205 L-300 -80 L-322 -80 Z',fill:'#78d3c4',opacity:.9},g);
  o.flames=[];o.engines=S('g',{},g);
  const body='M-442 -16 L-332 -46 L150 -46 C205 -46 222 -84 292 -84 C372 -84 432 -52 456 -6 C462 10 448 30 418 42 L-262 46 C-336 44 -404 22 -442 -16 Z';
  S('path',{d:body,fill:'url(#gBody)'},g);
  S('path',{d:'M-440 -6 L456 -6 L452 4 L-436 4 Z',fill:'#78d3c4',opacity:.85},g);
  S('path',{d:'M-300 40 L400 40 C420 34 440 26 448 18 L448 30 C430 40 420 44 400 46 L-260 47 Z',fill:'#9fb1c2',opacity:.6},g);
  for(let x=-320;x<380;x+=26)S('rect',{x,y:-27,width:11,height:13,rx:4,fill:'#1d3a55'},g);
  for(let x=228;x<340;x+=24)S('rect',{x,y:-68,width:10,height:12,rx:4,fill:'#1d3a55'},g);
  S('path',{d:'M396 -54 L432 -40 L440 -28 L402 -32 Z',fill:'#0f2337'},g);
  S('ellipse',{cx:-372,cy:-6,rx:74,ry:11,fill:'#b9c7d3'},g);
  o.gear=S('g',{},g);[[-70,62],[-40,62],[320,56]].forEach(([x,y])=>{S('rect',{x:x-3,y:40,width:6,height:y-48,fill:'#5d6c7b'},o.gear);S('circle',{cx:x,cy:y,r:13,fill:'#121b25'},o.gear);S('circle',{cx:x,cy:y,r:5,fill:'#8b98a6'},o.gear);});
  o.wing=S('path',{d:'M90 14 L-150 56 L-182 52 L40 8 Z',fill:'#c9d7e3'},g);
  o.wingGlow=S('path',{d:'M90 14 L-150 56 L-182 52 L40 8 Z',fill:'none',stroke:'#78d3c4','stroke-width':8,opacity:0,filter:'url(#glowF)'},g);
  [[-10,40],[-110,58]].forEach(([x,y])=>{const e=S('g',{transform:`translate(${x} ${y})`},o.engines);
    const fl=S('path',{d:'M-46 -10 L-210 0 L-46 10 Z',fill:'url(#gFlame)',opacity:0},e);o.flames.push(fl);
    S('rect',{x:-48,y:-17,width:98,height:34,rx:16,fill:'#dfe7ee'},e);S('rect',{x:40,y:-15,width:10,height:30,rx:4,fill:'#1d2c3d'},e);S('rect',{x:-48,y:-4,width:70,height:5,fill:'#78d3c4',opacity:.7},e);});
  g.insertBefore(o.engines,o.wing.nextSibling);
  return o;}
/* ---------- pesawat tampak atas (moncong atas), satuan meter x k px ---------- */
function makePlaneTop(p,k,col='#e9eff3'){const g=S('g',{},p);const P=a=>a.map(([x,y])=>`${(x*k).toFixed(1)},${(y*k).toFixed(1)}`).join(' ');
  const wingPts=[[3,-6],[32,15.5],[32,19.5],[12,11],[3,8]];const L=wingPts.map(([x,y])=>[-x,y]);
  const o={g};o.wingR=S('polygon',{points:P(wingPts),fill:col},g);o.wingL=S('polygon',{points:P(L),fill:col},g);
  [[12,1.8],[21,8.2]].forEach(([x,y])=>[x,-x].forEach(xx=>S('rect',{x:(xx-1.5)*k,y:(y-4)*k,width:3*k,height:7*k,rx:1.4*k,fill:'#b9c7d3'},g)));
  [[1,26],[-1,26]].forEach(([s])=>S('polygon',{points:P([[1.5*s,25],[11*s,33],[11*s,35.5],[1.5*s,32]]),fill:col},g));
  S('rect',{x:-3.25*k,y:-35*k,width:6.5*k,height:70*k,rx:3.25*k,fill:col},g);
  S('ellipse',{cx:0,cy:-24*k,rx:2.6*k,ry:9*k,fill:'#ffffff',opacity:.8},g);
  S('rect',{x:-.5*k,y:-36*k+3*k,width:1*k,height:66*k,fill:'#78d3c4',opacity:.6},g);
  S('path',{d:`M${-1.6*k} ${-33.2*k} L${1.6*k} ${-33.2*k} L${1.2*k} ${-31.6*k} L${-1.2*k} ${-31.6*k} Z`,fill:'#0f2337'},g);
  o.wingPts=wingPts;return o;}
function makeElephant(p,x,y,k=1,col='#9fb1c2'){const g=S('g',{transform:`translate(${x} ${y}) scale(${k})`},p);
  S('ellipse',{cx:0,cy:-22,rx:20,ry:14,fill:col},g);S('circle',{cx:18,cy:-28,r:10,fill:col},g);
  S('path',{d:'M25 -26 C32 -18 30 -6 27 -2 L23 -3 C25 -8 25 -16 20 -22 Z',fill:col},g);S('ellipse',{cx:12,cy:-27,rx:6,ry:8,fill:'#7d8ea0'},g);
  [-14,-6,6,13].forEach(lx=>S('rect',{x:lx-3,y:-14,width:7,height:14,rx:2,fill:col},g));return g;}
function person(p,x,y,k=1,col='#f3f7f9'){const g=S('g',{transform:`translate(${x} ${y}) scale(${k})`},p);S('circle',{cx:0,cy:-44,r:8,fill:col},g);S('rect',{x:-8,y:-34,width:16,height:34,rx:7,fill:col},g);return g;}

/* ===================== HOOK: 400 ton di landasan, dan di akhir lepas landas ===================== */
const hookCam=$('#hookCam');
const hSky=S('g',{},hookCam);
for(let i=0;i<18;i++){const c=S('ellipse',{cx:rnd(i+3)*1400-160,cy:420+rnd(i+11)*480,rx:90+rnd(i)*120,ry:18+rnd(i+2)*16,fill:'#78d3c4',opacity:.05+rnd(i+5)*.05},hSky);}
const hRun=S('g',{},hookCam);S('rect',{x:-800,y:1180,width:2700,height:120,fill:'url(#gAsph)'},hRun);
const hDash=[];for(let i=0;i<14;i++)hDash.push(S('rect',{x:0,y:1232,width:90,height:10,rx:3,fill:'#f3f7f9',opacity:.7},hRun));
S('rect',{x:-800,y:1180,width:2700,height:5,fill:'#9fb1c2'},hRun);
const hPlaneW=S('g',{},hookCam);const hPlane=makePlaneSide(hPlaneW);
const hG=arrow(hookCam,'#ffb547',26),hL=arrow(hookCam,'#78d3c4',26);
const hGl=lbl(hookCam,'gravitasi',0,0,40,'#ffb547'),hLl=lbl(hookCam,'gaya angkat',0,0,40,'#78d3c4');
function renderHook(t){const end=t>50;
  if(!end){const z=lerp(1.12,1,eo(seg(t,0,1.6)))+.02*Math.sin(R*.7);cam(hookCam,540,1060+lerp(0,-20,seg(t,2.6,4)),z,0,540,1000);
    hPlaneW.setAttribute('transform',`translate(${540+Math.sin(R*.6)*6} 1118)`);hRun.setAttribute('transform','');
    hDash.forEach((d,i)=>d.setAttribute('x',mod(i*190-R*60,2660)-800));
    const gu=eo(seg(t,1.25,1.9));hG.set(540,1170,gu*200,90,gu);hGl.setAttribute('x',640);hGl.setAttribute('y',1330);vis(hGl,gu);
    hL.set(0,0,0,0,0);vis(hLl,0);hPlane.gear.setAttribute('opacity',1);}
  else{const u=seg(t,57.7,60.6),e=sm(u);cam(hookCam,540,1000,lerp(1.05,.95,u),0,540,1000);
    hDash.forEach((d,i)=>d.setAttribute('x',mod(i*190-R*900,2660)-800));
    const climb=sm(seg(t,57.9,60.5));hRun.setAttribute('transform',`translate(0 ${climb*420})`);
    hPlaneW.setAttribute('transform',`translate(${540+climb*60} ${1118-climb*170}) rotate(${-11*sm(seg(t,57.8,58.8))})`);hPlane.gear.setAttribute('opacity',1-seg(t,59,59.8));
    const py=1118-climb*170;const gu=eo(seg(t,57.8,58.3)),lu=eo(seg(t,58.0,59.2));
    hG.set(560,py+60,200*gu,90,gu);hL.set(560,py-40,lu*230,-90,lu);
    hGl.setAttribute('x',680);hGl.setAttribute('y',py+250);vis(hGl,gu);hLl.setAttribute('x',700);hLl.setAttribute('y',py-220);vis(hLl,lu);}
  }

/* ===================== SCALE: timbangan pesawat vs 60 gajah ===================== */
const scaleCam=$('#scaleCam');
S('path',{d:'M540 1215 L470 1330 L610 1330 Z',fill:'#5d84a6'},scaleCam);S('rect',{x:400,y:1326,width:280,height:16,rx:8,fill:'#3c5d7c'},scaleCam);
const beam=S('g',{},scaleCam);S('rect',{x:-440,y:-10,width:880,height:20,rx:10,fill:'#c9d7e3'},beam);S('circle',{cx:0,cy:0,r:18,fill:'#78d3c4'},beam);
const panL=S('g',{},scaleCam),panR=S('g',{},scaleCam);
[panL,panR].forEach(pn=>{S('line',{x1:-150,y1:0,x2:0,y2:-120,stroke:'#9fb1c2','stroke-width':4},pn);S('line',{x1:150,y1:0,x2:0,y2:-120,stroke:'#9fb1c2','stroke-width':4},pn);S('rect',{x:-170,y:0,width:340,height:14,rx:7,fill:'#dfe7ee'},pn);});
const sPlaneW=S('g',{},scaleCam);const sPlane=makePlaneSide(sPlaneW);
const eles=[];for(let r=0;r<6;r++)for(let c=0;c<10;c++)eles.push(makeElephant(panR,-148+c*32+(r%2)*8,-2-r*24,.62,r%2?'#9fb1c2':'#b9c7d3'));
const s60=lbl(scaleCam,'',0,0,0);
function renderScale(t){const n=Math.round(lerp(0,60,eo(seg(t,4.25,5.55))));eles.forEach((e,i)=>vis(e,i<n));
  const fly=sm(seg(t,6.0,7.4));const ang=lerp(-13,0,n/60)+fly*15;
  const z=lerp(1.08,1,eo(seg(t,4.1,5)));cam(scaleCam,540,1150,z,0,540,1050);
  const rad=ang*Math.PI/180;beam.setAttribute('transform',`translate(540 1215) rotate(${ang})`);
  const lx=540-400*Math.cos(rad),ly=1215-400*Math.sin(rad),rx=540+400*Math.cos(rad),ry=1215+400*Math.sin(rad);
  panL.setAttribute('transform',`translate(${lx} ${ly+130})`);panR.setAttribute('transform',`translate(${rx} ${ry+130})`);
  const px=lx+fly*260,py=ly+130-30-fly*620;sPlaneW.setAttribute('transform',`translate(${px} ${py}) rotate(${-14*sm(seg(t,6.0,6.6))}) scale(.33)`);
  sPlane.gear.setAttribute('opacity',1-seg(t,6.5,7));}

/* ===================== FLOW: penampang sayap, aliran udara (mini, solusi 2, solusi 3) ===================== */
const flowCam=$('#flowCam');const FX=540,FY=1020,CH=640;
function foilPath(c){const m=.045,p=.4,th=.13,N=44,up=[],lo=[];
  for(let i=0;i<=N;i++){const x=(1-Math.cos(Math.PI*i/N))/2;const yt=5*th*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4);
    const yc=x<p?m/(p*p)*(2*p*x-x*x):m/((1-p)**2)*((1-2*p)+2*p*x-x*x);up.push([(x-.5)*c,-(yc+yt)*c]);lo.push([(x-.5)*c,-(yc-yt)*c]);}
  return 'M'+up.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join(' L')+' L'+lo.reverse().map(q=>q.map(v=>v.toFixed(1)).join(' ')).join(' L')+' Z';}
const fLines=S('g',{},flowCam),fDots=S('g',{},flowCam);
const LINES=[];for(let y0=700;y0<=1400;y0+=34){const d=y0-FY;if(Math.abs(d)<92)continue;
  const ln={y0,d,above:d<0,p:S('path',{fill:'none',stroke:'#78d3c4','stroke-width':3,'stroke-opacity':.28,'stroke-linecap':'round'},fLines),dots:[]};
  for(let j=0;j<12;j++)ln.dots.push(S('circle',{r:5.5,fill:'#78d3c4'},fDots));LINES.push(ln);}
const foilG=S('g',{},flowCam);const foilD=foilPath(CH);S('path',{d:foilD,fill:'url(#gSteel)',stroke:'#e6eef4','stroke-width':3},foilG);
const foilGlow=S('path',{d:foilD,fill:'none',stroke:'#78d3c4','stroke-width':9,opacity:0,filter:'url(#glowF)'},foilG);
const fAng=S('g',{},flowCam);const fAngArc=S('path',{fill:'none',stroke:'#ffb547','stroke-width':5},fAng);const fAngL=S('line',{stroke:'#ffb547','stroke-width':3,'stroke-dasharray':'12 10'},fAng);const fAngT=lbl(fAng,'',0,0,40,'#ffb547');
const fLift=arrow(flowCam,'#78d3c4',28),fG=arrow(flowCam,'#ffb547',24),fDown=arrow(flowCam,'#ffb547',24);
const fLiftT=lbl(flowCam,'sayap ↑',0,0,44,'#78d3c4'),fDownT=lbl(flowCam,'udara ↓',0,0,44,'#ffb547');
const fBars=S('g',{},flowCam);const barA=S('rect',{x:170,y:1290,height:44,rx:12,fill:'#78d3c4'},fBars),barB=S('rect',{x:170,y:1360,height:44,rx:12,fill:'#5d84a6'},fBars);
const barGap=S('rect',{y:1284,height:56,rx:8,fill:'none',stroke:'#ffb547','stroke-width':5},fBars);
lbl(fBars,'atas',150,1324,36,'#78d3c4','end');lbl(fBars,'bawah',150,1394,36,'#9fb1c2','end');
const fCnt=lbl(flowCam,'',0,0,0);
function flowState(t){/* aoa (deg), kuat downwash, mode tekanan */
  if(t<20)return {a:7,k:eo(seg(t,7.5,8.6)),press:0,lift:eo(seg(t,8.9,9.8))};
  if(t<44){const a=lerp(0,8,sm(seg(t,30.6,31.8)));return {a,k:lerp(.12,1,sm(seg(t,33.3,34.6))),press:0,lift:eo(seg(t,37.6,38.4)),act:eo(seg(t,36.96,37.5))};}
  return {a:8,k:1,press:sm(seg(t,47.0,48.2)),lift:eo(seg(t,46.3,47)),bars:eo(seg(t,50.5,51.2))};}
function renderFlow(t){const st=flowState(t);const ar=st.a*Math.PI/180;
  const z=t<20?lerp(1.12,1,eo(seg(t,7.45,8.6))):t<44?lerp(1.08,1,eo(seg(t,29.6,30.8)))+.06*sm(seg(t,35.3,36.9))-.06*sm(seg(t,36.9,37.6)):lerp(1.06,1,eo(seg(t,46.05,47)));
  cam(flowCam,540,1050,z,0,540,1050);
  foilG.setAttribute('transform',`translate(${FX} ${FY}) rotate(${-st.a})`);foilGlow.setAttribute('opacity',(t>30.5&&t<33.3?.6+.4*Math.sin(R*6):0));
  const F=(ln,x)=>{const w=Math.exp(-Math.abs(ln.d)/260);const bump=(ln.above?-1:.25)*55*w*Math.exp(-(((x-FX)/300)**2));
    const tilt=ln.above?-Math.sin(ar)*.0:0;const up=-st.k*36*w*Math.exp(-(((x-260)/150)**2));const dn=st.k*165*w*sm((x-430)/620);
    return ln.y0+bump+up+dn+tilt;};
  LINES.forEach(ln=>{let d='';for(let x=-60;x<=1140;x+=30)d+=(x===-60?'M':'L')+x+' '+F(ln,x).toFixed(1)+' ';ln.p.setAttribute('d',d);
    const v=(ln.above?380+170*st.press:380)*(.6+.4*st.k);
    ln.dots.forEach((dt,j)=>{const x=mod(j*112+rnd(ln.y0)*112+v*R,1344)-130;dt.setAttribute('cx',x);dt.setAttribute('cy',F(ln,x));
      const hide=st.press>0&&ln.above&&j%2===1;dt.setAttribute('opacity',(hide?1-st.press:1)*(.55+.45*st.k)*(ln.above?1:1));
      dt.setAttribute('r',ln.above?5.5:5.5+st.press*1.5);dt.setAttribute('fill',st.press>.5&&!ln.above?'#9fc3ff':'#78d3c4');});});
  /* sudut serang */
  const aon=t>30.3&&t<33.6?1:0;vis(fAng,aon*eo(seg(t,30.5,31)));const L=380;fAngL.setAttribute('x1',FX-L);fAngL.setAttribute('y1',FY);fAngL.setAttribute('x2',FX+L);fAngL.setAttribute('y2',FY);
  const ax=FX-330,ay=FY;fAngArc.setAttribute('d',`M${FX-L+40} ${FY} A 300 300 0 0 1 ${FX-L+40+0} ${FY-Math.max(.1,Math.tan(ar)*10)}`);
  fAngArc.setAttribute('d',`M${FX+300} ${FY} L${FX+300*Math.cos(ar)} ${FY-300*Math.sin(ar)}`);fAngT.textContent=`${st.a.toFixed(0)}°`;fAngT.setAttribute('x',FX+340);fAngT.setAttribute('y',FY-20);
  /* panah */
  const lu=st.lift;fLift.set(FX,FY-70,lu*180,-90,lu);fG.set(FX,FY+70,(t<20?eo(seg(t,9.6,10.3)):0)*120,90,t<20?eo(seg(t,9.6,10.3)):0);
  const act=st.act||0;fDown.set(905,1110,act*190,90,act);vis(fDownT,act);fDownT.setAttribute('x',905);fDownT.setAttribute('y',1370);vis(fLiftT,0);fLiftT.setAttribute('x',FX);fLiftT.setAttribute('y',FY-370);
  /* bar tekanan */
  const b=st.bars||0;vis(fBars,b);barB.setAttribute('width',740*b);barA.setAttribute('width',740*.927*b);barGap.setAttribute('x',170+740*.927-4);barGap.setAttribute('width',740*.073+8);
  barGap.setAttribute('opacity',seg(t,51.3,51.8)*(.6+.4*Math.sin(R*7)));}

/* ===================== THRUST: diarahkan lurus ke atas, mesin nggak cukup ===================== */
const thrustCam=$('#thrustCam');
const tGround=S('rect',{x:-400,y:1225,width:1900,height:16,rx:8,fill:'#5b3a46'},thrustCam);
const tPlaneW=S('g',{},thrustCam);const tPlane=makePlaneSide(tPlaneW);tPlane.gear.setAttribute('opacity',0);
const tBars=S('g',{},thrustCam);
S('rect',{x:140,y:1290,width:800,height:46,rx:12,fill:'#4b2130',stroke:'#ffb547','stroke-width':3},tBars);const tW=S('rect',{x:140,y:1290,height:46,rx:12,fill:'#ffb547'},tBars);
S('rect',{x:140,y:1372,width:800,height:46,rx:12,fill:'#4b2130',stroke:'#78d3c4','stroke-width':3},tBars);const tT=S('rect',{x:140,y:1372,height:46,rx:12,fill:'#78d3c4'},tBars);
lbl(tBars,'berat',150,1278,34,'#ffb547','start');lbl(tBars,'dorongan 4 mesin',150,1360,34,'#78d3c4','start');const tPct=lbl(tBars,'',0,1407,34,'#0c192a','end');
function renderThrust(t){const ign=seg(t,12.5,12.9);const sh=shake(t,12.6,16.5,6);
  cam(thrustCam,540,1040,lerp(1.1,1,eo(seg(t,11.45,12.6))),0,540,1040);
  tPlaneW.setAttribute('transform',`translate(${540+sh[0]} ${1000+sh[1]-Math.sin(R*30)*2*ign}) rotate(-90) scale(.55)`);
  tPlane.flames.forEach((f,i)=>{f.setAttribute('opacity',ign*(.75+.25*Math.sin(R*40+i)));f.setAttribute('transform',`scale(${.8+.25*ign+.08*Math.sin(R*33+i*2)} 1)`);});
  const b=eo(seg(t,14.0,14.6));vis(tBars,b);tW.setAttribute('width',800*b);const th=eo(seg(t,14.5,16.2));tT.setAttribute('width',800*.28*th);
  tW.setAttribute('opacity',t>16.8?.7+.3*Math.sin(R*9):1);tPct.textContent=th>.05?Math.round(28*th)+'%':'';tPct.setAttribute('x',140+800*.28*th-12);}

/* ===================== RUNWAY: ngebut sampai ~300 km/jam, lalu sorot sayap ===================== */
const runwayCam=$('#runwayCam');
const rFar=S('g',{},runwayCam);for(let i=0;i<10;i++){S('rect',{x:i*260,y:1010-rnd(i)*140,width:120+rnd(i+3)*90,height:260,fill:'#123049'},rFar);}
S('rect',{x:-1200,y:1205,width:4000,height:150,fill:'url(#gAsph)'},runwayCam);
const rDash=[];for(let i=0;i<16;i++)rDash.push(S('rect',{x:0,y:1262,width:110,height:12,rx:3,fill:'#f3f7f9',opacity:.75},runwayCam));
const rLight=[];for(let i=0;i<22;i++)rLight.push(S('circle',{r:6,cy:1212,fill:'#ffb547'},runwayCam));
const rStreak=[];for(let i=0;i<16;i++)rStreak.push(S('rect',{height:4,rx:2,fill:'#78d3c4'},runwayCam));
const rPlaneW=S('g',{},runwayCam);const rPlane=makePlaneSide(rPlaneW);
const rUps=[];for(let i=0;i<5;i++)rUps.push(arrow(runwayCam,'#78d3c4',10));
function renderRunway(t){const sp=sm(seg(t,18.6,22.3));const X=lerp(0,1,sp);
  const D=(tt)=>{/* jarak tempuh px, kecepatan naik */const u=seg(tt,18.6,22.3);return 2600*u*u*u/3*3;};const dist=R*80+D(t);
  rDash.forEach((d,i)=>d.setAttribute('x',mod(i*260-dist,4160)-600));rLight.forEach((c,i)=>c.setAttribute('cx',mod(i*180-dist,3960)-600));
  rFar.setAttribute('transform',`translate(${-mod(dist*.15,260)} 0)`);
  rStreak.forEach((s,i)=>{const L=40+sp*320;s.setAttribute('width',L);s.setAttribute('x',mod(1200-i*170-dist*1.6,1700)-300);s.setAttribute('y',700+rnd(i+4)*620);s.setAttribute('opacity',sp*.5);});
  rPlane.flames.forEach((f,i)=>{f.setAttribute('opacity',.85+.15*Math.sin(R*40+i));f.setAttribute('transform',`scale(${.9+.5*sp} 1)`);});
  const rot=-4*sm(seg(t,23.0,23.8));rPlaneW.setAttribute('transform',`translate(540 1150) rotate(${rot}) scale(.8)`);
  const zu=sm(seg(t,22.5,23.4));const cx=lerp(540,500,zu),cy=lerp(1080,1180,zu);cam(runwayCam,cx,cy,lerp(1+.02*Math.sin(R*1.4),2.1,zu)+(sp>0?Math.sin(R*47)*.004*sp:0),0,540,1050);
  const gl=seg(t,22.7,23.2);rPlane.wingGlow.setAttribute('opacity',gl*(.65+.35*Math.sin(R*7)));
  rUps.forEach((a,i)=>{const u=eo(seg(t,22.9+i*.12,23.5+i*.12));const x=540+(-120+i*45)*.8,y=1150+(50-i*8)*.8;a.set(x,y-20,u*(60+i*6),-90,u*(1-seg(t,23.9,24.1)));});}

/* ===================== CUBE: 1 m³ udara cuma 1,2 kg ===================== */
const cubeCam=$('#cubeCam');
const iso=(x,y,z)=>[540+(x-z)*.866*300,1220-(y)*300-(x+z)*.5*300];
const cuP=a=>a.map(q=>iso(...q).map(v=>v.toFixed(1)).join(',')).join(' ');
const scl=S('g',{},cubeCam);
S('polygon',{points:cuP([[-.15,-.12,-.15],[1.15,-.12,-.15],[1.15,-.12,1.15],[-.15,-.12,1.15]]),fill:'#3c5d7c'},scl);
S('polygon',{points:cuP([[-.15,-.12,1.15],[1.15,-.12,1.15],[1.15,-.32,1.15],[-.15,-.32,1.15]]),fill:'#2b4a66'},scl);
S('polygon',{points:cuP([[1.15,-.12,-.15],[1.15,-.12,1.15],[1.15,-.32,1.15],[1.15,-.32,-.15]]),fill:'#1d3a55'},scl);
S('polygon',{points:cuP([[-.15,0,-.15],[1.15,0,-.15],[1.15,0,1.15],[-.15,0,1.15]]),fill:'#9fb1c2'},scl);
const lcdP=iso(.5,-.22,1.15);const lcd=S('g',{transform:`translate(${lcdP[0]} ${lcdP[1]+8}) skewY(-30)`},scl);
S('rect',{x:-120,y:-38,width:240,height:70,rx:10,fill:'#06111d',stroke:'#78d3c4','stroke-width':3},lcd);const lcdT=lbl(lcd,'0,0 kg',0,16,50,'#78d3c4','middle','Big Shoulders Display',800);
const cubeG=S('g',{},cubeCam);const cubeIn=S('g',{},cubeG);const pts3=[];for(let i=0;i<46;i++)pts3.push({x:rnd(i+1),y:rnd(i+7),z:rnd(i+13),e:S('circle',{r:4+rnd(i)*4,fill:'#78d3c4',opacity:.55},cubeIn)});
const edges=[[[0,0,0],[1,0,0]],[[0,0,0],[0,1,0]],[[0,0,0],[0,0,1]],[[1,0,0],[1,1,0]],[[1,0,0],[1,0,1]],[[0,1,0],[1,1,0]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]],[[1,1,0],[1,1,1]],[[1,0,1],[1,1,1]],[[0,1,1],[1,1,1]]];
S('polygon',{points:cuP([[0,1,0],[1,1,0],[1,1,1],[0,1,1]]),fill:'#78d3c4',opacity:.08},cubeG);S('polygon',{points:cuP([[0,0,1],[1,0,1],[1,1,1],[0,1,1]]),fill:'#78d3c4',opacity:.06},cubeG);S('polygon',{points:cuP([[1,0,0],[1,0,1],[1,1,1],[1,1,0]]),fill:'#78d3c4',opacity:.1},cubeG);
const edgeEls=edges.map(([a,b])=>{const A=iso(...a),B=iso(...b);return S('line',{x1:A[0],y1:A[1],x2:B[0],y2:B[1],stroke:'#78d3c4','stroke-width':5,'stroke-linecap':'round','stroke-dasharray':'560','stroke-dashoffset':560},cubeG);});
const dimA=iso(1.08,0,1.08),dimB=iso(1.08,1,1.08);const dimG=S('g',{},cubeCam);S('line',{x1:dimA[0]+40,y1:dimA[1],x2:dimB[0]+40,y2:dimB[1],stroke:'#f3f7f9','stroke-width':3},dimG);lbl(dimG,'1 m',dimA[0]+110,(dimA[1]+dimB[1])/2,44);
const cBottle=S('g',{},cubeCam);
function renderCube(t){const u=eo(seg(t,24.3,25.4));edgeEls.forEach((e,i)=>e.setAttribute('stroke-dashoffset',560*(1-eo(seg(t,24.3+i*.04,25.0+i*.04)))));
  vis(cubeIn,seg(t,25.0,25.6));vis(dimG,seg(t,26.4,26.9));
  const bob=t<26.4?Math.sin(R*2.2)*14*seg(t,25.2,25.6):0;cubeG.setAttribute('transform',`translate(0 ${bob-lerp(0,0,u)})`);
  pts3.forEach((p,i)=>{const x=mod(p.x+R*.05*(rnd(i+3)-.5),1),y=mod(p.y+R*.04*(rnd(i+5)-.5),1),z=mod(p.z+R*.05*(rnd(i+9)-.5),1);const q=iso(x,y,z);p.e.setAttribute('cx',q[0]);p.e.setAttribute('cy',q[1]);});
  const w=eo(seg(t,27.7,28.8));lcdT.textContent=(1.2*w).toFixed(1).replace('.',',')+' kg';
  cam(cubeCam,540,1050,lerp(1.15,1,eo(seg(t,24.1,25.4)))+.05*sm(seg(t,27.5,29.4)),0,540,1050);}

/* ===================== LOAD: tiap m² sayap nahan ±750 kg ===================== */
const loadCam=$('#loadCam');const LK=12;
const lPlaneW=S('g',{transform:'translate(540 1000)'},loadCam);const lPlane=makePlaneTop(lPlaneW,LK);
const gridCP=S('clipPath',{id:'wingClip'},defs);S('polygon',{points:lPlane.wingPts.map(([x,y])=>`${x*LK},${y*LK}`).join(' ')},gridCP);S('polygon',{points:lPlane.wingPts.map(([x,y])=>`${-x*LK},${y*LK}`).join(' ')},gridCP);
const lGrid=S('g',{'clip-path':'url(#wingClip)',opacity:0},lPlaneW);for(let x=-34;x<=34;x++)S('line',{x1:x*LK,y1:-10*LK,x2:x*LK,y2:25*LK,stroke:'#3c5d7c','stroke-width':1.2},lGrid);for(let y=-10;y<=25;y++)S('line',{x1:-34*LK,y1:y*LK,x2:34*LK,y2:y*LK,stroke:'#3c5d7c','stroke-width':1.2},lGrid);
const SQ=[20,8];const lSq=S('rect',{x:SQ[0]*LK,y:SQ[1]*LK,width:LK,height:LK,fill:'#ffb547',opacity:0},lPlaneW);
const lens=S('g',{opacity:0},loadCam.parentNode);const LX=400,LY=1150,LR=230;
const lensLine=S('line',{stroke:'#ffb547','stroke-width':4,'stroke-dasharray':'10 8'},loadCam.parentNode);loadCam.parentNode.appendChild(lens);
S('circle',{cx:LX,cy:LY,r:LR,fill:'#12080f',stroke:'#ffb547','stroke-width':8},lens);
const lensIn=S('g',{},lens);S('polygon',{points:`${LX-200},${LY+120} ${LX+200},${LY+120} ${LX+130},${LY+40} ${LX-130},${LY+40}`,fill:'#c9d7e3'},lensIn);
lbl(lensIn,'1 m²',LX,LY+175,40,'#ffb547');
const ppl=[];for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5;ppl.push(person(lensIn,LX-104+c*52+(r?26:0),LY+72+(r?-6:34)-0,r?1.05:1.15,r?'#d9c7a8':'#f3f7f9'));}
const lDown=arrow(lens,'#ffb547',18);
function renderLoad(t){const zIn=sm(seg(t,42.2,43.4));const sx=540+(SQ[0]+.5)*LK,sy=1000+(SQ[1]+.5)*LK;
  cam(loadCam,lerp(540,sx,zIn),lerp(1000,sy,zIn),lerp(lerp(1.06,1,eo(seg(t,40.05,41.2))),3.2,zIn),0,lerp(540,700,zIn),lerp(1000,820,zIn));
  const dim=1-.6*seg(t,43.0,43.6);lPlane.g.setAttribute('opacity',dim);lGrid.style.opacity=seg(t,41.2,41.9)*dim;
  lSq.setAttribute('opacity',seg(t,42.6,43)*(.7+.3*Math.sin(R*6)));
  const lu=eo(seg(t,43.1,43.7));vis(lens,lu);lens.setAttribute('transform',`translate(${LX} ${LY}) scale(${.7+.3*lu}) translate(${-LX} ${-LY})`);
  const scr=[lerp(540,700,zIn)+(sx-lerp(540,sx,zIn))*lerp(1,3.2,zIn),lerp(1000,820,zIn)+(sy-lerp(1000,sy,zIn))*lerp(1,3.2,zIn)];
  lensLine.setAttribute('x1',scr[0]);lensLine.setAttribute('y1',scr[1]+20);lensLine.setAttribute('x2',LX);lensLine.setAttribute('y2',LY-LR);vis(lensLine,lu);
  ppl.forEach((p,i)=>{const u=eo(seg(t,43.6+i*.12,44.0+i*.12));p.setAttribute('opacity',u);});
  lDown.set(LX,LY-210,eo(seg(t,44.1,44.6))*90,90,seg(t,44.1,44.4));
  const press=t>44.5?Math.sin(R*5)*2:0;lensIn.setAttribute('transform',`translate(0 ${press})`);}

/* ===================== COURT: sayap lebih luas dari lapangan basket, lalu terangkat ===================== */
const courtCam=$('#courtCam');const CK=14;
const court=S('g',{transform:'translate(540 1080)'},courtCam);S('rect',{x:-14*CK,y:-7.5*CK,width:28*CK,height:15*CK,fill:'url(#gCourt)'},court);
const cl={fill:'none',stroke:'#f3f7f9','stroke-width':3};S('rect',{x:-14*CK,y:-7.5*CK,width:28*CK,height:15*CK,...cl},court);S('line',{x1:0,y1:-7.5*CK,x2:0,y2:7.5*CK,...cl},court);S('circle',{cx:0,cy:0,r:1.8*CK,...cl},court);
[-1,1].forEach(s=>{S('path',{d:`M${s*14*CK} ${-6.6*CK} L${s*(14-1.6)*CK} ${-6.6*CK} A ${6.75*CK} ${6.75*CK} 0 0 ${s<0?1:0} ${s*(14-1.6)*CK} ${6.6*CK} L${s*14*CK} ${6.6*CK}`,...cl},court);S('rect',{x:s<0?-14*CK:(14-5.8)*CK,y:-2.45*CK,width:5.8*CK,height:4.9*CK,...cl},court);});
const cLbl=lbl(courtCam,'lapangan basket 28 × 15 m',540,1080+7.5*CK+60,36,'#ff9a4d');
const cShadowW=S('g',{},courtCam);const cShadow=makePlaneTop(cShadowW,CK,'#02060c');cShadowW.setAttribute('opacity',.45);
const cPlaneW=S('g',{},courtCam);const cPlane=makePlaneTop(cPlaneW,CK);
[cPlane.wingL,cPlane.wingR].forEach(w=>{w.setAttribute('fill-opacity',.78);});
const cWingT=lbl(courtCam,'sayap ±525 m²',0,0,40,'#78d3c4');
function renderCourt(t){courtCam.insertBefore(court,t>55.6?cShadowW:cWingT);const pin=eo(seg(t,53.3,54.4));const lift=sm(seg(t,55.6,57.6));
  cam(courtCam,540,1060,.68*lerp(1.1,1,eo(seg(t,52.8,53.8))),0,540,1050);
  vis(court,.8*eo(seg(t,52.9,53.4)));vis(cLbl,eo(seg(t,53.0,53.5))*(1-pin));
  cPlaneW.setAttribute('transform',`translate(540 ${lerp(1900,1040,pin)-lift*30}) scale(${1+lift*.1})`);
  cShadowW.setAttribute('transform',`translate(${540+lift*90} ${lerp(1900,1040,pin)+lift*140}) scale(${1-lift*.15})`);cShadowW.setAttribute('opacity',.45*(1-lift*.6)*pin);
  vis(cWingT,seg(t,54.3,54.8)*(1-seg(t,55.6,56)));cWingT.setAttribute('x',540+20*CK);cWingT.setAttribute('y',1040+28*CK);}

Object.assign(RENDER,{hook:renderHook,scale:renderScale,flow:renderFlow,thrust:renderThrust,runway:renderRunway,cube:renderCube,load:renderLoad,court:renderCourt});

/* ===================== ketukan teks (waktu VO) ===================== */
tl.fromTo('#tTon .disp:first-child',{scale:1.12},{scale:1,duration:.9,ease:'expo.out'},0);
say('#tVs',1.3,null);tl.to('#tTon',{opacity:0,y:-60,filter:'blur(12px)',duration:.32,ease:'power2.in'},2.62);
slam('#tBoeing',2.74,4.02,1);
pop('#t60',4.18,5.82);count('#n60',4.25,1.3,60);
say('#tMenang',5.93,7.35);
slam('#tKunci',7.56,11.3,-1);
tag(1,11.53,17.79,23.95);
say('#tKurang',12.55,13.95);pop('#tSepertiga',14.04,17.6);
say('#tNgebut',18.69,19.88);pop('#tKmh',19.97,22.5);count('#nKmh',20.0,1.9,300);
slam('#tSayap',22.6,23.98,1);
tag(2,24.2,29.69,39.95);
say('#tRingan',25.18,26.35);pop('#t12',26.43,29.55);count('#n12',27.7,1.1,1.2,v=>v.toFixed(1).replace('.',','));
say('#tMendongak',30.56,33.2);say('#tBelok',33.32,35.25);slam('#tTonDetik',35.37,36.85,-1);pop('#tAksi',36.96,39.9);
tag(3,40.16,46.14,57.6);
pop('#t750',42.9,45.95);count('#n750',43.0,1.4,750);
say('#tRenggang',47.03,50.4);pop('#t7',50.49,52.75);count('#n7',51.3,.9,7);
say('#tBasket',52.89,55.45);slam('#t400b',55.55,57.6,1);
say('#tUdara',57.78,60.25);
endcard({at:ENDCARD_AT,makeHero:layer=>{const w=S('g',{},layer);const pl=makePlaneSide(w);return {update(p){const x=lerp(-200,1300,p);const y=1360-Math.max(0,x-520)*.32;
  w.setAttribute('transform',`translate(${x} ${y}) rotate(${x>520?-14:0}) scale(.26)`);pl.gear.setAttribute('opacity',x>640?0:1);pl.flames.forEach(f=>f.setAttribute('opacity',.8));w.setAttribute('opacity',p>0&&p<1?1:0);}};}});
