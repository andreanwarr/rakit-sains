/* ===== 19 Lampu: dimatiin atau dibiarin — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',WARM='#ffcf6e',COOL='#e8f6ff';
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill)=>TX(t,x,y,{'text-anchor':'middle','font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const glowF=S('filter',{id:'gl',x:'-80%',y:'-80%',width:'260%',height:'260%'},defs);S('feGaussianBlur',{stdDeviation:28},glowF);

/* bohlam generik: kind = 'pijar' | 'neon' | 'led'. Pusat kaca di (0,0), fitting di bawah */
function bulb(p,kind,s=1){const g=S('g',{transform:`scale(${s})`},p);
  const col=kind==='pijar'?WARM:COOL;
  const halo=S('circle',{cy:-10,r:230,fill:col,filter:'url(#gl)'},g);
  let glass;
  if(kind==='neon'){glass=S('g',{},g);for(let i=0;i<5;i++)S('ellipse',{cy:-150+i*42,rx:95-i*4,ry:22,fill:'none',stroke:col,'stroke-width':26},glass);}
  else{glass=S('path',{d:'M-60 110 C-60 60 -140 20 -140 -60 A140 140 0 1 1 140 -60 C140 20 60 60 60 110 Z',fill:col},g);}
  if(kind==='pijar')S('path',{d:'M-30 90 L-30 0 q15 -40 30 0 q15 40 30 0 L30 90',fill:'none',stroke:'#c07a1e','stroke-width':8},g);
  if(kind==='led')[-50,0,50].forEach(x=>S('rect',{x:x-14,y:-40,width:28,height:28,rx:4,fill:'#c9e8f5'},g));
  const base=S('g',{},g);S('rect',{x:-70,y:110,width:140,height:110,rx:16,fill:'#9fb3c6'},base);for(let i=0;i<3;i++)S('rect',{x:-70,y:132+i*28,width:140,height:8,fill:'#5d7286'},base);S('path',{d:'M-30 220 h60 l-14 30 h-32z',fill:'#3b4b5a'},base);
  return{g,set(on){show(halo,on*.55);glass.setAttribute('opacity',.25+.75*on);}};}
function sw(p,x,y){const g=S('g',{transform:`translate(${x} ${y})`},p);S('rect',{x:-55,y:-85,width:110,height:170,rx:18,fill:'#e7edf2'},g);const k=S('rect',{x:-22,y:-50,width:44,height:50,rx:8,fill:'#9fb3c6'},g);return{g,set(on){k.setAttribute('y',on?-50:0);}};}
/* orang stick */
function person(p){const g=S('g',{},p);S('circle',{cy:-250,r:40,fill:INK},g);const st={stroke:INK,'stroke-width':22,'stroke-linecap':'round',fill:'none'};
  S('path',{d:'M0 -210 L0 -90',...st},g);const a1=S('path',{d:'M0 -180 L-50 -120',...st},g),a2=S('path',{d:'M0 -180 L50 -120',...st},g);
  const l1=S('path',{d:'M0 -90 L-35 0',...st},g),l2=S('path',{d:'M0 -90 L35 0',...st},g);
  return{g,walk(ph){const k=Math.sin(ph)*30;l1.setAttribute('d',`M0 -90 L${-k} 0`);l2.setAttribute('d',`M0 -90 L${k} 0`);a1.setAttribute('d',`M0 -180 L${k*1.2} -120`);a2.setAttribute('d',`M0 -180 L${-k*1.2} -120`);}};}

/* ================= ROOM ================= */
const roCam=$('#roCam');
S('rect',{x:-200,y:1750,width:1480,height:600,fill:'#22364a'},roCam);
const door=S('g',{},roCam);S('rect',{x:740,y:1200,width:240,height:550,fill:'#3b5875'},door);const leaf=S('rect',{x:740,y:1200,width:240,height:550,fill:'#6b8bab'},door);S('circle',{cx:950,cy:1490,r:12,fill:'#ffd56b'},door);
S('path',{d:'M380 1000 L380 1010',stroke:GREY,'stroke-width':6},roCam);
const rB=bulb(roCam,'pijar',.55);rB.g.setAttribute('transform','translate(380 1120) scale(.55) rotate(180)');
const rSw=sw(roCam,640,1400);
const ppl=person(roCam);
const timer=S('g',{},roCam);S('circle',{r:80,fill:'rgba(6,16,28,.85)',stroke:AMB,'stroke-width':8},timer);const hand=S('path',{d:'M0 0 L0 -58',stroke:AMB,'stroke-width':10,'stroke-linecap':'round'},timer);TXT(timer,'?',0,130,70,AMB);
const roomQ=S('g',{},roCam);
const qL=TXT(roomQ,'MATIIN',300,1400,90,MNT),qR=TXT(roomQ,'BIARIN',860,1150,90,AMB);
function renderRoom(t){
  const end=t>=B.q;
  const out=end?0:eo(seg(t,.2,2.2));
  ppl.walk(R*8);ppl.g.setAttribute('transform',`translate(${lerp(300,880,out)} 1750)`);show(ppl.g,end?0:1-seg(t,2.1,2.5));
  leaf.setAttribute('width',240*(t>1.6&&t<2.8&&!end?.25:1));
  const blink=t>B.pilih&&t<B.adu&&!end?(Math.floor((t-B.pilih)*2)%2):1;
  const on=end?(Math.sin((t-B.q)*4)>0?1:0):blink;rB.set(on);rSw.set(on);
  hand.setAttribute('transform',`rotate(${t*90})`);timer.setAttribute('transform',`translate(620 1050) scale(${end?0:bk(seg(t,1.2,1.7))})`);
  show(roomQ,end?seg(t,B.q+.3,B.q+.7):seg(t,B.pilih+.2,B.pilih+.6)*(1-seg(t,B.boros,B.boros+.3)));
  cam(roCam,540,1340,end?1:lerp(1.08,1,sm(seg(t,0,5))));}

/* ================= RONDE 1: pijar 10% / 90% ================= */
const piCam=$('#piCam');
const pB=bulb(piCam,'pijar',1.1);pB.g.setAttribute('transform','translate(540 1180) scale(1.1)');
const dots=S('g',{},piCam);const D=[];for(let i=0;i<100;i++){const c=i%20,r=Math.floor(i/20);D.push(S('circle',{cx:144+(i%25)*33,cy:1530+Math.floor(i/25)*34,r:12,fill:GREY},dots));}
const rays=S('g',{},piCam);for(let i=0;i<10;i++){const a=-Math.PI/2+(i-4.5)*.28;S('path',{d:`M${540+Math.cos(a)*230} ${1140+Math.sin(a)*230} L${540+Math.cos(a)*300} ${1140+Math.sin(a)*300}`,stroke:WARM,'stroke-width':14,'stroke-linecap':'round'},rays);}
const heat=S('g',{},piCam);const HW=[];for(let i=0;i<7;i++)HW.push(S('path',{d:'M0 0 q20 -30 0 -60 q-20 -30 0 -60',fill:'none',stroke:RED,'stroke-width':10,'stroke-linecap':'round'},heat));
const off1=S('g',{},piCam);const s1=sw(off1,880,1100);
function renderPijar(t){
  const n=Math.round(lerp(0,100,eo(seg(t,B.r1+.6,B.sepuluh))));
  D.forEach((d,i)=>{d.setAttribute('fill',i>=n?'#2b3c4e':t>=B.sepuluh+.4&&i<10?WARM:t>=B.panas&&i>=10?RED:GREY);});
  show(dots,1-seg(t,B.m1,B.m1+.4));
  const lit=t<B.m1+.6?1:0;pB.set(lit);
  show(rays,seg(t,B.sepuluh+.4,B.sepuluh+.8)*lit);
  HW.forEach((h,i)=>{const ph=(t*1.2+i/7)%1;h.setAttribute('transform',`translate(${300+i*80} ${1400-ph*200})`);show(h,t>=B.panas?(1-ph)*lit:0);});
  s1.set(lit);show(off1,seg(t,B.m1,B.m1+.4));
  cam(piCam,540,1180,1);}

/* ================= RONDE 2: neon, umur & 15 menit ================= */
const neCam=$('#neCam');
const nB=bulb(neCam,'neon',.9);nB.g.setAttribute('transform','translate(300 1060) scale(.9)');
const life=S('g',{transform:'translate(560 900)'},neCam);LBL(life,'umur lampu',210,-30,44,GREY);S('rect',{width:420,height:50,rx:25,fill:'#1d2e40'},life);const lifeBar=S('rect',{width:420,height:50,rx:25,fill:MNT},life);
const nSw=sw(neCam,770,1150);
const clock=S('g',{transform:'translate(540 1220)'},neCam);S('circle',{r:230,fill:'rgba(6,16,28,.85)',stroke:INK,'stroke-width':10},clock);
const arc=S('path',{fill:MNT,opacity:.6},clock);for(let i=0;i<12;i++){const a=i*Math.PI/6;S('rect',{x:-4,y:-215,width:8,height:i%3?20:36,fill:INK,transform:`rotate(${i*30})`},clock);}
const mh=S('path',{d:'M0 0 L0 -180',stroke:AMB,'stroke-width':14,'stroke-linecap':'round'},clock);TXT(clock,'15',110,-60,64,MNT);
const verdict=TXT(neCam,'',540,1530,90,MNT);
function renderNeon(t){
  const ph1=t<B.doe;show(nB.g,ph1?1:0);show(life,ph1?1:0);show(nSw.g,ph1?1:0);
  const k=Math.floor(Math.max(0,t-B.umur)*3);const on=ph1&&t>B.umur?k%2:1;nB.set(on);nSw.set(on);
  lifeBar.setAttribute('width',420*lerp(1,.35,seg(t,B.umur,B.doe-.2)));lifeBar.setAttribute('fill',t>B.umur+1.5?AMB:MNT);
  show(clock,ph1?0:seg(t,B.doe,B.doe+.5));
  const m=t<B.kurang?lerp(0,25,eo(seg(t,B.lima,B.lima+2))):lerp(0,8,eo(seg(t,B.kurang,B.kurang+1.2)));
  const a=m/60*Math.PI*2;mh.setAttribute('transform',`rotate(${m*6})`);
  arc.setAttribute('d',m>0?`M0 0 L0 -200 A200 200 0 ${m>30?1:0} 1 ${Math.sin(a)*200} ${-Math.cos(a)*200} Z`:'');arc.setAttribute('fill',m>15?MNT:AMB);
  verdict.textContent=t<B.kurang?'MATIIN':'BIARIN';verdict.setAttribute('fill',t<B.kurang?MNT:AMB);
  show(verdict,t<B.kurang?seg(t,B.lima+1.6,B.lima+2):seg(t,B.kurang+1,B.kurang+1.4));
  cam(neCam,540,1180,1);}

/* ================= RONDE 3: LED ================= */
const leCam=$('#leCam');
const lB=bulb(leCam,'led',.9);lB.g.setAttribute('transform','translate(300 1060) scale(.9)');
const life3=S('g',{transform:'translate(560 900)'},leCam);LBL(life3,'umur lampu',210,-30,44,GREY);S('rect',{width:420,height:50,rx:25,fill:'#1d2e40'},life3);S('rect',{width:420,height:50,rx:25,fill:MNT},life3);
const cnt=TXT(leCam,'',770,1060,70,INK);
const lSw=sw(leCam,770,1260);
const ok=S('g',{},leCam);S('circle',{cx:540,cy:1560,r:70,fill:MNT},ok);S('path',{d:'M505 1560 l25 25 l45 -50',stroke:'#0c192a','stroke-width':16,fill:'none','stroke-linecap':'round'},ok);
function renderLed(t){
  const fl=t<B.alasan;const k=Math.floor(Math.max(0,t-B.led)*4);
  const on=t<B.led?1:fl?k%2:t<B.m3+.5?1:0;lB.set(on);lSw.set(on);
  cnt.textContent=t>B.led?`${Math.min(k,99)}× nyala-mati`:'';show(cnt,fl?1:1-seg(t,B.alasan,B.alasan+.4));
  show(ok,seg(t,B.led+1.2,B.led+1.6)*(1-seg(t,B.m3,B.m3+.3)));
  cam(leCam,540,1180,1);}

Object.assign(RENDER,{room:renderRoom,pijar:renderPijar,neon:renderNeon,led:renderLed});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tKeluar',.1,B.pilih-.25,.1);say('#tPilih',B.pilih,B.tergantung-.25);pop('#tBoros',B.boros,B.tergantung-.25);
slam('#tTergantung',B.tergantung,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.sepuluh,B.r2-.3);ronde(2,B.r2,B.umur,B.r3-.3);ronde(3,B.r3,B.led,B.q-.3);
say('#tSepuluh',B.sepuluh,B.panas-.25);count('#nSep',B.sepuluh,1,10);slam('#tPanas',B.panas,B.m1-.25);say('#tM1',B.m1,B.r2-.3);
say('#tUmur',B.umur,B.doe-.25);say('#tLima',B.lima,B.kurang-.25);say('#tDoe',B.doe,B.kurang-.25);say('#tKurang',B.kurang,B.r3-.3);
say('#tLed',B.led,B.m3-.25);slam('#tM3',B.m3,B.q-.3);
say('#tTim',B.q,ENDCARD_AT-.3);say('#tRumah',B.rumah,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=bulb(layer,'pijar',.22),b=bulb(layer,'led',.22);a.set(1);b.set(1);
  return{update(p){const x=lerp(-300,1350,p);a.g.setAttribute('transform',`translate(${x-200} 1335) scale(.22)`);b.g.setAttribute('transform',`translate(${x} 1335) scale(.22)`);}};}});
