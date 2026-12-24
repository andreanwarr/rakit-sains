/* ===== 16 Makanan panas ke kulkas — adegan. Waktu dari B. Mint = langsung kulkas, amber = tunggu ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',COLD='#6fb8ff';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const glowF=S('filter',{id:'gl',x:'-80%',y:'-80%',width:'260%',height:'260%'},defs);S('feGaussianBlur',{stdDeviation:16},glowF);
const hex=(a,b,u)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),Bc=p(b);return'#'+A.map((v,i)=>Math.round(lerp(v,Bc[i],clamp(u))).toString(16).padStart(2,'0')).join('');};
const tcol=T=>T>50?hex(AMB,RED,(T-50)/40):T>20?hex(MNT,AMB,(T-20)/30):hex(COLD,MNT,T/20);
/* panci: pusat dasar (0,0) */
function pot(p,w=300,h=200){const g=S('g',{},p);
  S('rect',{x:-w/2-40,y:-h+30,width:44,height:22,rx:10,fill:'#8fa2b3'},g);S('rect',{x:w/2-4,y:-h+30,width:44,height:22,rx:10,fill:'#8fa2b3'},g);
  const body=S('path',{d:`M${-w/2} ${-h} L${w/2} ${-h} L${w/2-14} 0 L${-w/2+14} 0 Z`,fill:'#c3cfda'},g);
  const soup=S('ellipse',{cy:-h,rx:w/2-6,ry:24,fill:AMB},g);
  const steam=S('g',{},g);const ST=[];for(let i=0;i<4;i++)ST.push(S('path',{d:'M0 0 q-22 -40 0 -80 q22 -40 0 -80',fill:'none',stroke:INK,'stroke-width':12,'stroke-linecap':'round'},steam));
  return{g,soup,set(T,tt){soup.setAttribute('fill',tcol(T));ST.forEach((s,i)=>{const ph=mod(tt*.6+i/4,1);s.setAttribute('transform',`translate(${(i-1.5)*w/5} ${-h-20-ph*120})`);show(s,T>45?(1-ph)*.7*clamp((T-45)/30):0);});}};}
function fridge(p,w=420,h=760){const g=S('g',{},p);
  S('rect',{x:-w/2,y:-h,width:w,height:h,rx:30,fill:'#dfe7ee'},g);S('rect',{x:-w/2,y:-h*.62,width:w,height:8,fill:'#9fb3c6'},g);
  S('rect',{x:w/2-50,y:-h+60,width:16,height:140,rx:8,fill:'#9fb3c6'},g);S('rect',{x:w/2-50,y:-h*.62+40,width:16,height:180,rx:8,fill:'#9fb3c6'},g);return g;}
function badge(p,col,ch){const g=S('g',{},p);S('circle',{r:60,fill:col},g);
  if(ch==='ok')S('path',{d:'M-28 0 l20 22 l38 -44',stroke:'#0c192a','stroke-width':14,fill:'none','stroke-linecap':'round'},g);
  else TXT(g,ch,0,26,80,'#0c192a');return g;}

/* ================= DAPUR ================= */
const kiCam=$('#kiCam');
S('rect',{x:-300,y:1360,width:1700,height:700,fill:'#2a3c4f'},kiCam);S('rect',{x:-300,y:1340,width:1700,height:24,fill:'#9fb3c6'},kiCam);
const kPot=pot(kiCam);kPot.g.setAttribute('transform','translate(300 1340)');
const kFr=S('g',{transform:'translate(800 1340)'},kiCam);fridge(kFr,340,500);
const arr=S('path',{d:'M430 1050 Q560 900 650 1000',fill:'none',stroke:MNT,'stroke-width':12,'stroke-linecap':'round','stroke-dasharray':'24 18'},kiCam);
const qm=badge(kiCam,AMB,'?');
const crack=S('path',{d:'M770 900 l30 60 l-24 40 l34 60',fill:'none',stroke:RED,'stroke-width':10,'stroke-linecap':'round'},kiCam);
function renderKitchen(t){
  const end=t>=B.q;kPot.set(end?80:90,t);
  show(arr,end?seg(t,B.q+.2,B.q+.6):seg(t,B.pilih,B.pilih+.4)*(1-seg(t,B.adu-.3,B.adu)));arr.setAttribute('stroke-dashoffset',-t*60);
  const qb=end?bk(seg(t,B.tim,B.tim+.5)):bk(seg(t,B.pilih+.5,B.pilih+1))*(1-seg(t,B.adu-.3,B.adu));show(qm,qb>0?1:0);qm.setAttribute('transform',`translate(560 980) scale(${qb})`);
  show(crack,!end&&t>B.rusak+.6&&t<B.sesimpel?(Math.sin(R*8)>0?1:.4):0);
  cam(kiCam,540,1080,end?1:lerp(1.12,1,sm(seg(t,0,4))));}

/* ================= RONDE 1: kulkas kerja keras sebentar ================= */
const frCam=$('#frCam');
const FX=540,FB=1380,FW=500,FH=600;
S('rect',{x:FX-FW/2,y:FB-FH,width:FW,height:FH,rx:34,fill:'#dfe7ee'},frCam);
S('rect',{x:FX-FW/2+26,y:FB-FH+26,width:FW-52,height:FH-160,rx:18,fill:'#16324a'},frCam);
const cold=S('rect',{x:FX-FW/2+26,y:FB-FH+26,width:FW-52,height:FH-160,rx:18,fill:COLD,opacity:.25},frCam);
[FB-FH+220,FB-FH+400].forEach(y=>S('rect',{x:FX-FW/2+26,y,width:FW-52,height:10,fill:'#9fb3c6'},frCam));
const fPot=pot(frCam,180,120);fPot.g.setAttribute('transform',`translate(${FX} ${FB-FH+390})`);
[[FX-150,FB-FH+210],[FX+150,FB-FH+210]].forEach(([x,y],i)=>S('rect',{x:x-50,y:y-80,width:100,height:80,rx:12,fill:i?'#8fd0a8':'#f2c879'},frCam));
const comp=S('g',{},frCam);S('rect',{x:FX-90,y:FB-110,width:180,height:84,rx:14,fill:'#5d7286'},comp);LBL(comp,'kompresor',FX,FB-58,30,INK);
const heat=S('g',{},frCam);const HW=[];for(let i=0;i<6;i++)HW.push(S('path',{d:'M0 0 q16 -26 0 -52 q-16 -26 0 -52',fill:'none',stroke:RED,'stroke-width':9,'stroke-linecap':'round'},heat));
const th=S('g',{transform:`translate(${FX+FW/2+90} ${FB-150})`},frCam);S('rect',{x:-18,y:-420,width:36,height:420,rx:18,fill:'#1d2e40',stroke:INK,'stroke-width':5},th);const thF=S('rect',{x:-10,width:20,rx:10,fill:COLD},th);S('circle',{cy:10,r:34,fill:'#1d2e40',stroke:INK,'stroke-width':5},th);const thB=S('circle',{cy:10,r:24,fill:COLD},th);
const thT=TXT(th,'',0,90,52,INK);
const ok1=badge(frCam,MNT,'ok');
const pt=S('g',{},frCam);S('rect',{x:-150,y:-46,width:300,height:92,rx:20,fill:MNT},pt);TXT(pt,'+1 LANGSUNG',0,18,54,'#0c192a');
function renderFridge(t){
  const inside=seg(t,B.r1+.4,B.fda);fPot.g.setAttribute('transform',`translate(${FX} ${FB-FH+390+lerp(-500,0,eo(inside))})`);
  const pT=lerp(90,30,seg(t,B.keras,B.p1+1.5));fPot.set(pT,t);
  const work=t>B.keras-.2;const shake=work?Math.sin(R*50)*4:0;comp.setAttribute('transform',`translate(${shake} 0)`);
  HW.forEach((h,i)=>{const ph=mod(R*1.4+i/6,1);h.setAttribute('transform',`translate(${FX-150+i*60} ${FB-110-ph*60})`);show(h,work?(1-ph)*.9:0);});
  const fT=t<B.fda?4:t<B.keras?lerp(4,9,seg(t,B.fda,B.keras)):lerp(9,4,seg(t,B.keras+.6,B.p1));
  thF.setAttribute('y',-20-fT*14);thF.setAttribute('height',20+fT*14);const c=fT>6?AMB:COLD;thF.setAttribute('fill',c);thB.setAttribute('fill',c);thT.textContent=Math.round(fT)+'°';
  cold.setAttribute('opacity',.12+.15*(1-clamp((fT-4)/5)));
  const ob=bk(seg(t,B.fda+1.6,B.fda+2.1))*(1-seg(t,B.p1-.2,B.p1));show(ok1,ob>0?1:0);ok1.setAttribute('transform',`translate(${FX+150} ${FB-FH+330}) scale(${ob})`);
  const pb=bk(seg(t,B.p1+.3,B.p1+.8));show(pt,pb>0?1:0);pt.setAttribute('transform',`translate(${FX} ${FB-FH+330}) scale(${pb})`);
  cam(frCam,FX+40,1090,1);}

/* ================= RONDE 2: zona bahaya bakteri ================= */
const baCam=$('#baCam');
const TY=T=>1400-T*6.4;const TXc=330;
S('rect',{x:TXc-34,y:TY(100)-20,width:68,height:TY(0)-TY(100)+40,rx:34,fill:'#1d2e40',stroke:INK,'stroke-width':6},baCam);
const dz=S('rect',{x:TXc-34,y:TY(60),width:68,height:TY(4)-TY(60),fill:RED,opacity:.55},baCam);
const dzL=S('g',{},baCam);S('path',{d:`M${TXc-60} ${TY(60)} h-30 V${TY(4)} h30`,fill:'none',stroke:RED,'stroke-width':6},dzL);LBL(dzL,'60°',TXc-110,TY(60)+12,34,RED,'end');LBL(dzL,'4°',TXc-110,TY(4)+12,34,RED,'end');
[0,20,40,60,80,100].forEach(T=>{S('rect',{x:TXc+40,y:TY(T)-3,width:24,height:6,fill:GREY},baCam);LBL(baCam,T+'°',TXc+76,TY(T)+12,30,GREY,'start');});
const merc=S('rect',{x:TXc-14,width:28,rx:14,fill:AMB},baCam);S('circle',{cx:TXc,cy:TY(0)+40,r:52,fill:'#1d2e40',stroke:INK,'stroke-width':6},baCam);const bulbT=S('circle',{cx:TXc,cy:TY(0)+40,r:38,fill:AMB},baCam);
const room=S('g',{},baCam);S('path',{d:`M${TXc+150} ${TY(28)} h-60`,stroke:INK,'stroke-width':6},room);LBL(room,'suhu ruang',TXc+160,TY(28)+12,34,INK,'start');
const bac=S('g',{},baCam);const BAC=[];for(let i=0;i<64;i++){const a=i*2.4,r=12*Math.sqrt(i);BAC.push(S('ellipse',{cx:780+Math.cos(a)*r*1.6,cy:1060+Math.sin(a)*r*1.6,rx:13,ry:8,fill:'#9be36f',transform:`rotate(${i*37} ${780+Math.cos(a)*r*1.6} ${1060+Math.sin(a)*r*1.6})`},bac));}
const hud=S('g',{},$('#v_bact'));
const clk=S('g',{transform:'translate(540 1700)'},hud);S('circle',{r:120,fill:'rgba(6,16,28,.9)',stroke:INK,'stroke-width':8},clk);
const arc=S('path',{fill:AMB,opacity:.75},clk);const hnd=S('path',{d:'M0 0 L0 -95',stroke:INK,'stroke-width':10,'stroke-linecap':'round'},clk);
for(let i=0;i<12;i++)S('rect',{x:-3,y:-112,width:6,height:i%3?12:22,fill:INK,transform:`rotate(${i*30})`},clk);
const clkT=TXT(clk,'',190,22,70,AMB,'start');
const sun=S('g',{transform:'translate(250 1700)'},hud);S('circle',{r:50,fill:AMB},sun);for(let i=0;i<8;i++)S('rect',{x:-5,y:-86,width:10,height:24,rx:5,fill:AMB,transform:`rotate(${i*45})`},sun);
const okB=badge(baCam,MNT,'ok');
function renderBact(t){
  const T=t<B.zona?lerp(90,70,seg(t,B.r2,B.zona)):t<B.ruang?lerp(70,40,seg(t,B.zona,B.ruang)):t<B.boleh?28:lerp(28,4,eo(seg(t,B.boleh+.3,B.boleh+1.8)));
  merc.setAttribute('y',TY(T));merc.setAttribute('height',TY(0)+20-TY(T));const c=T>=4&&T<=60?RED:T>60?AMB:COLD;merc.setAttribute('fill',c);bulbT.setAttribute('fill',c);
  dz.setAttribute('opacity',t>B.zona?.45+.2*Math.sin(R*5):.15);show(dzL,seg(t,B.zona+.3,B.zona+.7));
  show(room,seg(t,B.ruang+.3,B.ruang+.7));
  const grow=T>=4&&T<=60?seg(t,B.zona+.5,B.dua):0;const n=Math.round(t>B.boleh+1.5?lerp(64,4,seg(t,B.boleh+1.5,B.r3-.5)):lerp(2,64,grow));
  BAC.forEach((b,i)=>show(b,i<n?1:0));bac.setAttribute('transform',`translate(${Math.sin(R*2)*6} 0)`);
  show(clk,seg(t,B.dua+.3,B.dua+.7)*(1-seg(t,B.boleh-.2,B.boleh)));
  const hrs=t<B.satu?2:1;const u=t<B.satu?seg(t,B.dua+.6,B.satu-.3):seg(t,B.satu+.4,B.boleh-.4);const a=u*hrs/12*Math.PI*2*6;
  hnd.setAttribute('transform',`rotate(${a*180/Math.PI})`);arc.setAttribute('d',u>.01?`M0 0 L0 -100 A100 100 0 ${a>Math.PI?1:0} 1 ${Math.sin(a)*100} ${-Math.cos(a)*100} Z`:'');
  clkT.textContent=hrs+' jam';
  const sb=bk(seg(t,B.satu+.2,B.satu+.7))*(1-seg(t,B.boleh-.2,B.boleh));show(sun,sb>0?1:0);sun.setAttribute('transform',`translate(230 1700) scale(${sb}) rotate(${t*20})`);
  const ob=bk(seg(t,B.boleh+.4,B.boleh+.9));show(okB,ob>0?1:0);okB.setAttribute('transform',`translate(780 1060) scale(${ob})`);
  cam(baCam,560,1120,1);}

/* ================= RONDE 3: panci besar vs wadah dangkal ================= */
const poCam=$('#poCam');
S('rect',{x:-200,y:1320,width:1500,height:16,fill:'#9fb3c6'},poCam);S('rect',{x:-200,y:1336,width:1500,height:600,fill:'#16324a'},poCam);
const big=S('g',{transform:'translate(420 1320)'},poCam);
S('path',{d:'M-210 -400 L210 -400 L196 0 L-196 0 Z',fill:'#c3cfda'},big);
const RINGS=[];for(let k=0;k<5;k++){const f=1-k*.19;RINGS.push(S('ellipse',{cy:-200,rx:180*f,ry:180*f,fill:AMB},big));}
LBL(big,'tengah',0,-188,34,'#0c192a');
const nb=S('g',{transform:'translate(790 1320)'},poCam);const nbB=S('rect',{x:-90,y:-150,width:180,height:150,rx:18,fill:'#8fd0a8'},nb);const nbH=S('g',{},nb);for(let i=0;i<3;i++)S('path',{d:'M0 0 q14 -22 0 -44 q-14 -22 0 -44',fill:'none',stroke:RED,'stroke-width':8,'stroke-linecap':'round',transform:`translate(${-50+i*50} -170)`},nbH);
const trays=S('g',{},poCam);const TR=[];for(let i=0;i<3;i++){const g=S('g',{},trays);S('rect',{x:-130,y:-70,width:260,height:70,rx:12,fill:'#c3cfda'},g);const s=S('rect',{x:-118,y:-62,width:236,height:36,rx:8,fill:AMB},g);const hs=S('g',{},g);for(let k=0;k<5;k++)S('path',{d:'M0 0 v-60 M-14 -44 L0 -60 L14 -44',stroke:RED,'stroke-width':8,fill:'none','stroke-linecap':'round',transform:`translate(${-100+k*50} -84)`},hs);TR.push({g,s,hs});}
const cmp=S('g',{},poCam);
function renderPot(t){
    RINGS.forEach((r,k)=>{r.setAttribute('fill',tcol(t<B.tengah?90:k===4?88:lerp(90,30+k*12,seg(t,B.tengah,B.anget))));});
  const split=sm(seg(t,B.wadah,B.wadah+1.2));
  big.setAttribute('transform',`translate(${lerp(420,-500,split)} 1320)`);
  const warm=t>B.anget?seg(t,B.anget,B.anget+1.4)*(1-split):0;nbB.setAttribute('fill',hex('#8fd0a8',AMB,warm));show(nbH,warm>.2?warm:0);
  nb.setAttribute('transform',`translate(${lerp(790,1600,split)} 1320)`);
  TR.forEach((tr,i)=>{const x=540,y=1320-i*0;tr.g.setAttribute('transform',`translate(${lerp(1500,[230,540,850][i],sm(seg(t,B.wadah+.3+i*.2,B.wadah+1.3+i*.2)))} 1320) scale(1.1)`);
    const cool=seg(t,B.luas,B.luas+2.6);tr.s.setAttribute('fill',tcol(lerp(85,8,cool)));show(tr.hs,t>B.luas&&cool<.9?.5+.5*Math.sin(R*6+i):0);tr.hs.setAttribute('transform',`translate(0 ${-mod(R*.8,1)*20})`);});
  show(trays,t>B.wadah?1:0);
  cam(poCam,540,1120,1);}

Object.assign(RENDER,{kitchen:renderKitchen,fridge:renderFridge,bact:renderBact,pot:renderPot});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tOpen',.1,B.pilih-.25,.1);say('#tPilih',B.pilih,B.sesimpel-.25);pop('#tRusak',B.rusak,B.sesimpel-.25);
slam('#tSimpel',B.sesimpel,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.fda,B.r2-.3);ronde(2,B.r2,B.zona,B.r3-.3);ronde(3,B.r3,B.tengah,B.q-.3);
say('#tFda',B.fda,B.keras-.25);say('#tKeras',B.keras,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tZona',B.zona,B.ruang-.25);say('#tRuang',B.ruang,B.dua-.25);say('#tDua',B.dua,B.satu-.25);say('#tSatu',B.satu,B.boleh-.25);say('#tBoleh',B.boleh,B.r3-.3);
say('#tTengah',B.tengah,B.anget-.25);say('#tAnget',B.anget,B.wadah-.25);say('#tWadah',B.wadah,B.luas-.25);say('#tLuas',B.luas,B.q-.3);
say('#tTim',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const p=pot(layer,120,80);
  return{update(pp){p.set(80,pp*20);p.g.setAttribute('transform',`translate(${lerp(-200,1300,pp)} 1395)`);}};}});
