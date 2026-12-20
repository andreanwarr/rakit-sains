/* ===== 42 Air panas (amber) atau dingin (biru) lebih cepat beku ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',CLD='#6fb8ff',ICE='#dff3ff';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function cup(p,col){const g=S('g',{},p);const o={g};S('path',{d:'M-90 -150 L-70 60 H70 L90 -150 Z',fill:'rgba(255,255,255,.12)',stroke:INK,'stroke-width':6},g);
  o.w=S('path',{d:'M-84 -100 L-68 54 H68 L84 -100 Z',fill:col,opacity:.85},g);o.ice=S('path',{d:'M-84 -100 L-68 54 H68 L84 -100 Z',fill:ICE},g);o.t=TXT(g,'',0,140,64,col);return o;}
/* ---------- freezer ---------- */
const fz=$('#fzCam');S('rect',{x:120,y:700,width:840,height:680,rx:30,fill:'#0f2a44',stroke:'#3c6a8c','stroke-width':8},fz);for(let i=0;i<3;i++)S('rect',{x:140,y:1020+i*0,width:800,height:8,fill:'#3c6a8c'},fz);
const frost=[];for(let i=0;i<14;i++){const f=S('g',{},fz);for(let k=0;k<3;k++)S('rect',{x:-2,y:-12,width:4,height:24,fill:ICE,transform:`rotate(${k*60})`},f);f.setAttribute('transform',`translate(${150+rnd(i)*780} ${720+rnd(i+9)*40})`);frost.push(f);}
const HC=cup(fz,AMB),CC=cup(fz,CLD);const steam=[];for(let i=0;i<4;i++)steam.push(S('path',{d:'M0 0 q16 -24 0 -48 q-16 -24 0 -48',stroke:INK,'stroke-width':8,fill:'none'},fz));
const why=S('g',{},fz);const WHY=[['menguap',0],['arus',1],['gas terlarut',2]].map(([n,k])=>{const g=S('g',{transform:`translate(${220+k*320} 870)`},why);S('circle',{r:58,fill:'#0f2234',stroke:AMB,'stroke-width':4},g);
  if(k===0)for(let j=0;j<3;j++)S('path',{d:`M${-24+j*24} 20 v-36 m-10 10 l10 -10 l10 10`,stroke:AMB,'stroke-width':5,fill:'none'},g);
  if(k===1)S('path',{d:'M-26 0 a26 26 0 1 1 26 26',stroke:AMB,'stroke-width':6,fill:'none'},g);
  if(k===2)[[-14,10,9],[10,-6,12],[16,18,6]].forEach(([x,y,r])=>S('circle',{cx:x,cy:y,r,fill:'none',stroke:AMB,'stroke-width':4},g));
  LBL(g,n,0,96,30,AMB);return g;});
const icecream=S('g',{},fz);S('path',{d:'M-60 0 L0 140 L60 0 Z',fill:'#d9a25b'},icecream);S('circle',{cy:-20,r:66,fill:'#fff0d6'},icecream);
function renderFrz(t){const fin=t>=B.q;const r2=t>=B.r2&&t<B.r3;
  HC.g.setAttribute('transform',`translate(${fin?360:360} 1220)`);CC.g.setAttribute('transform','translate(720 1220)');
  const tH=t<B.adu?lerp(70,60,seg(t,0,B.adu)):70,tC=t<B.adu?lerp(20,15,seg(t,0,B.adu)):20;HC.t.textContent=Math.round(tH)+'°C';CC.t.textContent=Math.round(tC)+'°C';
  const frozen=(t>=B.mana&&t<B.adu)?seg(t,B.katanya,B.katanya+1.2):0;show(HC.ice,frozen);show(CC.ice,0);show(HC.w,1);
  steam.forEach((s,i)=>{const ph=mod(R*.8+i/4,1);s.setAttribute('transform',`translate(${320+i*28} ${1060-ph*120})`);show(s,(1-ph)*.7*(1-frozen));});
  show(why,r2&&t>=B.jelas?1:0);WHY.forEach((g,i)=>show(g,seg(t,B.jelas+.4+i*.6,B.jelas+.8+i*.6)));
  const ic=r2&&t>=B.mpemba&&t<B.jelas?1:0;show(icecream,ic);icecream.setAttribute('transform',`translate(540 ${880+Math.sin(R*2)*6})`);
  [HC.g,CC.g].forEach(g=>show(g,r2&&ic?0.25:1));
  fz.setAttribute('transform',`translate(540 1040) scale(${t<B.adu?lerp(1.08,1,seg(t,0,B.adu)):1}) translate(-540 -1040)`);}
/* ---------- graph ---------- */
const gr=$('#grCam');const gx0=170,gy0=1340,GW=780,GH=560;S('path',{d:`M${gx0} ${gy0-GH} V${gy0} H${gx0+GW}`,stroke:GREY,'stroke-width':4,fill:'none'},gr);
LBL(gr,'suhu',gx0-10,gy0-GH-20,30,GREY,'start');LBL(gr,'waktu →',gx0+GW,gy0+50,30,GREY,'end');const z=gy0-GH*.08;S('path',{d:`M${gx0} ${z} H${gx0+GW}`,stroke:ICE,'stroke-width':3,'stroke-dasharray':'12 10'},gr);LBL(gr,'0°C',gx0+GW,z-12,28,ICE,'end');
const cH=S('path',{stroke:AMB,'stroke-width':10,fill:'none'},gr),cC=S('path',{stroke:CLD,'stroke-width':10,fill:'none'},gr);
const mk=S('circle',{r:16,fill:'none',stroke:INK,'stroke-width':5},gr);const mkL=LBL(gr,'harus lewat suhu ini dulu',0,0,28,INK,'start');
const TF=(x,T0)=>gy0-GH*(.08+.86*(T0/80)*Math.exp(-x*2.2));
function renderGraph(t){const p=seg(t,B.logika+.2,B.harus+.4);let a='',b='';for(let i=0;i<=80;i++){const x=i/80;if(x>p)break;const X=gx0+x*GW;a+=(a?' L':'M')+`${X} ${TF(x,70)}`;b+=(b?' L':'M')+`${X} ${TF(x,20)}`;}
  cH.setAttribute('d',a);cC.setAttribute('d',b);const xm=Math.log(70/20)/2.2;show(mk,p>xm?1:0);show(mkL,p>xm?1:0);mk.setAttribute('cx',gx0+xm*GW);mk.setAttribute('cy',TF(0,20));mkL.setAttribute('x',gx0+xm*GW+26);mkL.setAttribute('y',TF(0,20)-20);}
/* ---------- lab ---------- */
const lb=$('#lbCam');const L1=cup(lb,AMB),L2=cup(lb,CLD);L1.g.setAttribute('transform','translate(360 1100) scale(.8)');L2.g.setAttribute('transform','translate(720 1100) scale(.8)');
const sens=[];[360,720].forEach(x=>{const g=S('g',{},lb);S('rect',{x:x-4,y:900,width:8,height:160,fill:GREY},g);S('circle',{cx:x,cy:1060,r:10,fill:RED},g);sens.push(g);});
const clip=S('g',{transform:'translate(540 1300)'},lb);S('rect',{x:-230,y:-40,width:460,height:80,rx:16,fill:'#0f2234',stroke:MNT,'stroke-width':4},clip);LBL(clip,'kondisi dijaga sama persis',0,10,30,MNT);
const stamp=S('g',{},lb);S('rect',{x:-260,y:-70,width:520,height:140,rx:16,fill:'none',stroke:MNT,'stroke-width':10},stamp);TXT(stamp,'TIDAK ADA BUKTI',0,22,74,MNT);
const qm=TXT(lb,'?',540,1000,260,AMB);
function renderLab(t){show(clip,seg(t,B.cam+.5,B.cam+.9));const st=t>=B.hasil?bk(seg(t,B.hasil+.3,B.hasil+.8)):0;show(stamp,st>0&&t<B.debat?1:0);stamp.setAttribute('transform',`translate(540 820) rotate(-8) scale(${st})`);
  const q=t>=B.debat?bk(seg(t,B.debat+.2,B.debat+.7)):0;show(qm,q>0?1:0);qm.setAttribute('transform',`translate(540 1000) scale(${q}) rotate(${Math.sin(R*3)*6}) translate(-540 -1000)`);
  [L1.g,L2.g].forEach(g=>show(g,t>=B.debat?.3:1));L1.t.textContent='';L2.t.textContent='';show(L1.ice,0);show(L2.ice,0);}
Object.assign(RENDER,{frz:renderFrz,graph:renderGraph,lab:renderLab});
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tOpen',.1,B.katanya-.25,.1);say('#tKata',B.katanya,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.logika,B.r2-.3);ronde(2,B.r2,B.mpemba,B.r3-.3);ronde(3,B.r3,B.cam,B.q-.3);
say('#tLog',B.logika,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);say('#tMp',B.mpemba,B.efek-.25);slam('#tEfek',B.efek,B.jelas-.25);say('#tJelas',B.jelas,B.p2-.25);slam('#tP2',B.p2,B.r3-.3);
say('#tCam',B.cam,B.hasil-.25);say('#tHasil',B.hasil,B.debat-.25);say('#tDebat',B.debat,B.q-.3);say('#tTim',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('rect',{x:-40,y:-40,width:80,height:80,rx:14,fill:ICE,stroke:CLD,'stroke-width':5},g);return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1360) rotate(${p*360})`);}};}});
