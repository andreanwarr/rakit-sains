/* ===== Episode 08 — Ronaldo vs Usain Bolt: rig & adegan ===== */
const OX=540,OY=1000;
const cam=(el,cx,cy,z,rot=0,ox=OX,oy=OY)=>el.setAttribute('transform',`translate(${ox} ${oy}) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`);
const fadeIn=(t,a,d=.35)=>sm(seg(t,a,a+d));
const win=(t,a,b,d=.3)=>sm(seg(t,a,a+d))*(1-sm(seg(t,b-d,b)));
const LBL={'font-family':'Plus Jakarta Sans','font-weight':700,'text-anchor':'middle'};
const MINT='#78d3c4',AMB='#ffb547',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d';
const fr=x=>x-Math.floor(x),D2R=Math.PI/180;

/* ---------- pelari siluet tampak samping (piktogram, tanpa wajah/logo) ----------
   (0,0) lokal = tanah di bawah pinggul. pose(x, tanahY, fase, skala). Fase 0..1 = satu siklus (dua langkah). */
const LB={th:52,sh:52,ua:34,fa:30,to:62};
function legPts(p){const a=2*Math.PI*p,th=20+50*Math.sin(a),fl=15+100*Math.pow(Math.max(0,Math.cos(a)),1.2);
  const kx=LB.th*Math.sin(th*D2R),ky=LB.th*Math.cos(th*D2R),s=(th-fl)*D2R;return [[kx,ky],[kx+LB.sh*Math.sin(s),ky+LB.sh*Math.cos(s)]];}
function makeRunner(p,col,{ball=false,lean=12}={}){const g=S('g',{},p);const b=S('g',{},g);
  const mk=(par,w)=>S('path',{fill:'none',stroke:col,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},par);
  const far=S('g',{opacity:.5},b);const fLeg=mk(far,20),fArm=mk(far,15);
  const torso=mk(b,30),head=S('circle',{r:19,fill:col},b),nLeg=mk(b,23),nArm=mk(b,17);
  let bl=null;if(ball){bl=S('g',{},g);const bb=S('g',{},bl);S('circle',{r:19,fill:INK,stroke:'#0c192a','stroke-width':3},bb);S('path',{d:'M-7 -6 L0 -11 L7 -6 L5 3 L-5 3 Z',fill:'#0c192a'},bb);
    [[0,-16],[13,6],[-13,6]].forEach(([x,y])=>S('circle',{cx:x,cy:y,r:4,fill:'#0c192a'},bb));bl.bb=bb;}
  const o={g,feet:null,
    feetAt(ph){const L0=legPts(ph),L1=legPts(ph+.5);return [L0[1],L1[1]];},
    pose(x,gy,ph,k=1,op=1){const L0=legPts(ph),L1=legPts(ph+.5);const low=Math.max(L0[1][1],L1[1][1]);const hy=-low;
      const ln=lean*D2R,sx=LB.to*Math.sin(ln),sy=hy-LB.to*Math.cos(ln);
      const leg=(L,e)=>e.setAttribute('d',`M0 ${hy} L${L[0][0]} ${hy+L[0][1]} L${L[1][0]} ${hy+L[1][1]} l${10} 0`);
      leg(L0,nLeg);leg(L1,fLeg);
      const arm=(pp,e)=>{const a=-55*Math.sin(2*Math.PI*pp)*D2R,ex=sx+LB.ua*Math.sin(a),ey=sy+8+LB.ua*Math.cos(a),f=a+85*D2R;e.setAttribute('d',`M${sx} ${sy+8} L${ex} ${ey} L${ex+LB.fa*Math.sin(f)} ${ey+LB.fa*Math.cos(f)}`);};
      arm(ph+.5,nArm);arm(ph,fArm);torso.setAttribute('d',`M0 ${hy} L${sx} ${sy}`);head.setAttribute('cx',sx+5);head.setAttribute('cy',sy-27);
      g.setAttribute('transform',`translate(${x} ${gy}) scale(${k})`);g.setAttribute('opacity',op);
      if(bl){const bx=58+14*Math.sin(2*Math.PI*ph);bl.setAttribute('transform',`translate(${bx} -19)`);bl.bb.setAttribute('transform',`rotate(${(R*420)%360})`);}
      o.feet=[[x+L0[1][0]*k,gy+(hy+L0[1][1])*k],[x+L1[1][0]*k,gy+(hy+L1[1][1])*k]];return o;}};return o;}
/* tampak atas: bahu + kepala, heading 0 = ke atas, searah jarum jam */
function makeTop(p,col,ball=false){const g=S('g',{},p);const sh=S('ellipse',{rx:26,ry:16,fill:'#000',opacity:.35},g);const b=S('g',{},g);
  S('ellipse',{rx:32,ry:15,fill:col},b);S('circle',{r:15,cy:-2,fill:col,stroke:'#0c192a','stroke-width':3},b);S('path',{d:'M-6 -16 L0 -26 L6 -16 Z',fill:col},b);
  let bl=null;if(ball){bl=S('circle',{r:13,fill:INK,stroke:'#0c192a','stroke-width':3},g);}
  return {g,set(x,y,hd,lift=0,op=1){g.setAttribute('opacity',op);sh.setAttribute('transform',`translate(${x+6+lift*14} ${y+8+lift*14}) rotate(${hd}) scale(${1-.3*lift})`);
    b.setAttribute('transform',`translate(${x} ${y}) rotate(${hd}) scale(${1+.18*lift})`);
    if(bl){const a=hd*D2R;bl.setAttribute('cx',x+Math.sin(a)*44);bl.setAttribute('cy',y-Math.cos(a)*44);}}};}
function arrow(p,col,w=14){const g=S('g',{},p);const l=S('rect',{x:0,y:-w/2,width:0,height:w,rx:w/2,fill:col},g);const h=S('path',{d:`M0 ${-w*1.7} L${w*2.5} 0 L0 ${w*1.7} Z`,fill:col},g);
  return {g,set(x,y,len,ang,o=1){g.setAttribute('transform',`translate(${x} ${y}) rotate(${ang})`);l.setAttribute('width',Math.max(0,len));h.setAttribute('transform',`translate(${Math.max(0,len)} 0)`);g.setAttribute('opacity',o);}};}
function cone(p,x,y,k=1){const c=S('g',{},p);S('path',{d:'M-20 0 L-6 -52 L6 -52 L20 0 Z',fill:AMB},c);S('rect',{x:-12,y:-34,width:24,height:9,fill:INK},c);S('rect',{x:-24,y:-4,width:48,height:6,rx:2,fill:'#e09a2c'},c);c.setAttribute('transform',`translate(${x} ${y}) scale(${k})`);return c;}
function coneTop(p,x,y){const c=S('g',{transform:`translate(${x} ${y})`},p);S('circle',{r:24,fill:'#e09a2c'},c);S('circle',{r:15,fill:AMB},c);S('circle',{r:6,fill:INK},c);return c;}

/* ================= VIEW race: lintasan tampak samping (hook + penutup) ================= */
const raceCam=$('#raceCam');const PXM=55;const rc={};
rc.stand=S('g',{},raceCam);for(let i=0;i<60;i++){const x=i*70-300;S('rect',{x,y:700+(i%3)*12,width:62,height:260-(i%3)*12,fill:i%2?'#132a40':'#10243a'},rc.stand);
  for(let r=0;r<6;r++)S('circle',{cx:x+12+(r%3)*20,cy:730+(i%3)*12+Math.floor(r/3)*40+rnd(i*7+r)*30,r:6,fill:'#2a4a66',opacity:.7},rc.stand);}
S('rect',{x:-600,y:955,width:2300,height:470,fill:'#1a2c40'},raceCam);
rc.grass=S('rect',{x:-600,y:1172,width:2300,height:253,fill:'#174034',opacity:0},raceCam);
rc.stripes=S('g',{opacity:0},raceCam);for(let i=0;i<40;i++)S('rect',{x:i*120-600,y:1172,width:60,height:253,fill:'#1d4b3d'},rc.stripes);
[960,1170,1420].forEach(y=>S('rect',{x:-600,y,width:2300,height:6,fill:INK,opacity:.55},raceCam));
rc.ticks=S('g',{},raceCam);rc.tk=[];for(let i=0;i<4;i++){const g=S('g',{},rc.ticks);S('rect',{x:-3,y:960,width:6,height:460,fill:INK,opacity:.25},g);rc.tk.push([g,TX('',0,1460,{...LBL,'font-size':34,fill:GREY},g)]);}
rc.speed=S('g',{},raceCam);rc.sl=[];for(let i=0;i<14;i++)rc.sl.push(S('rect',{x:0,y:840+rnd(i+40)*500,width:90+rnd(i)*160,height:5,rx:3,fill:MINT,opacity:.25},rc.speed));
rc.cones=S('g',{},raceCam);rc.cn=[];for(let i=0;i<6;i++)rc.cn.push({c:cone(rc.cones,0,0,1.2),lane:i%2,w:i});
rc.B=makeRunner(raceCam,MINT,{lean:14});rc.R=makeRunner(raceCam,INK,{ball:true,lean:8});
rc.nB=TX('Bolt',0,0,{...LBL,'font-size':40,fill:MINT},raceCam);rc.nR=TX('Ronaldo',0,0,{...LBL,'font-size':40,fill:INK},raceCam);
const Dr=makeD([[0,9.4],[9.7,9.4],[11.2,2.2],[12.4,2.2],[58.3,9.4],[DUR,9.4]]);
function renderRace(t){const d=Dr(t),fin=t>58;
  rc.stand.setAttribute('transform',`translate(${-mod(d*PXM*.25,140)} 0)`);
  rc.tk.forEach(([g,tx],i)=>{const m=(Math.floor(d/10)+i)*10;const x=540+(m-d)*PXM;g.setAttribute('transform',`translate(${x} 0)`);tx.textContent=m+' m';});
  rc.sl.forEach((s,i)=>{const sp=1+rnd(i+3);s.setAttribute('x',1200-mod(d*PXM*sp+i*170,1500));});rc.speed.setAttribute('opacity',(t<9.7||fin)?1:.3);
  /* posisi layar: hook berdampingan, lalu Bolt menjauh */
  let xB,xR,opR;
  if(!fin){xR=t<7.05?lerp(-200,540,eo(seg(t,3.05,3.7))):lerp(540,380,sm(seg(t,7.05,7.8)));
    xB=t<7.05?540:380+lerp(160,0,1-sm(seg(t,7.05,7.8)))*0+ (12.2-9.4)*PXM*Math.max(0,Math.min(t,9.7)-7.05)+lerp(0,0,0);
    xB=t<7.05?540:lerp(540,380,sm(seg(t,7.05,7.8)))+2.8*PXM*clamp(t-7.05,0,2.65);opR=t<3.05?0:1;}
  else{xB=760;xR=360;opR=1;}
  const grass=fin?sm(seg(t,60.71,61.2)):0;rc.grass.setAttribute('opacity',grass);rc.stripes.setAttribute('opacity',grass);rc.stripes.setAttribute('transform',`translate(${-mod(d*PXM,120)} 0)`);
  /* cone: tikungan muncul (9,65) dan lapangan bola (60,7) */
  rc.cn.forEach(o=>{let x,on;if(!fin){const w0=Dr(9.65)+(1250-540)/PXM;x=540+(w0+o.w*2.2-d)*PXM;on=t>9.6;}
    else{const w0=Dr(60.71)+(1150-540)/PXM;x=540+(w0+o.w*3.2-d)*PXM;on=t>60.7&&o.lane===1||t>60.7&&o.w%2===1;}
    const y=(fin?1:o.lane)?1395:1185;o.c.setAttribute('transform',`translate(${x} ${y-(fin?0:0)}) scale(1.2)`);o.c.setAttribute('opacity',on?1:0);});
  const slow=fin?1:1-.55*sm(seg(t,9.8,11.2));
  rc.B.pose(xB,1150,Dr(t)*1.3/4.9,1.55);rc.R.pose(xR,1340,Dr(t)/4.0,1.6,opR);
  rc.nB.setAttribute('x',xB+10);rc.nB.setAttribute('y',820);rc.nR.setAttribute('x',xR+10);rc.nR.setAttribute('y',1005);rc.nR.setAttribute('opacity',opR);
  const k=fin?kf([[58.37,540,1080,1.02],[63.5,560,1060,1.06]],t):kf([[0,540,1090,1.12],[3,540,1090,1.04],[7.05,540,1080,1],[9.65,580,1080,.98],[12.2,620,1100,1.05]],t);
  cam(raceCam,k[0],k[1],k[2]);}

/* ================= VIEW form: rumus kecepatan + ayunan kaki ================= */
const formCam=$('#formCam');const fm={};
S('rect',{x:-600,y:1330,width:2300,height:8,fill:INK,opacity:.5},formCam);
fm.ticks=S('g',{},formCam);for(let i=0;i<30;i++)S('rect',{x:i*90-600,y:1342,width:40,height:6,fill:INK,opacity:.25},fm.ticks);
fm.rule=S('g',{opacity:0},formCam);S('path',{d:'M330 1380 L330 1410 L750 1410 L750 1380',fill:'none',stroke:AMB,'stroke-width':6},fm.rule);
TX('panjang langkah',540,1460,{...LBL,'font-size':42,fill:AMB},fm.rule);
fm.p1=S('ellipse',{cx:330,cy:1336,rx:26,ry:8,fill:AMB},fm.rule);fm.p2=S('ellipse',{cx:750,cy:1336,rx:26,ry:8,fill:AMB},fm.rule);
fm.met=S('g',{opacity:0,transform:'translate(900 960)'},formCam);S('circle',{r:78,fill:'rgba(5,12,22,.6)',stroke:AMB,'stroke-width':5},fm.met);
fm.metHand=S('rect',{x:-4,y:-66,width:8,height:66,rx:4,fill:AMB},fm.met);fm.metDot=S('circle',{r:16,fill:AMB},fm.met);
TX('langkah/detik',0,130,{...LBL,'font-size':36,fill:AMB},fm.met);
fm.A=makeRunner(formCam,MINT,{lean:14});fm.Bb=makeRunner(formCam,GREY,{lean:10});
fm.la=TX('juara',0,1420,{...LBL,'font-size':44,fill:MINT},formCam);fm.lb=TX('biasa',0,1420,{...LBL,'font-size':44,fill:GREY},formCam);
fm.arcA=S('path',{fill:'none',stroke:AMB,'stroke-width':6,'stroke-dasharray':'14 12',opacity:0},formCam);fm.arcB=S('path',{fill:'none',stroke:AMB,'stroke-width':6,'stroke-dasharray':'14 12',opacity:0},formCam);
fm.eq=TX('=',540,1180,{...LBL,'font-size':170,fill:AMB,'font-family':'Big Shoulders Display','font-weight':800,opacity:0},formCam);
function renderForm(t){const ph=R*2.2;const two=sm(seg(t,18.28,19.1));
  fm.ticks.setAttribute('transform',`translate(${-mod(R*620,90)} 0)`);
  const xA=lerp(540,760,two),kA=lerp(2.45,1.65,two);fm.A.pose(xA,1330,ph,kA);fm.Bb.pose(320,1330,ph,1.65,two);
  fm.la.setAttribute('x',xA);fm.la.setAttribute('opacity',two);fm.lb.setAttribute('x',320);fm.lb.setAttribute('opacity',two);
  fm.rule.setAttribute('opacity',win(t,14.43,18.2));fm.met.setAttribute('opacity',win(t,16.0,18.2));
  const hit=Math.pow(1-fr(ph*2+.25),6);fm.metHand.setAttribute('transform',`rotate(${Math.sin(ph*2*Math.PI)*40})`);fm.metDot.setAttribute('r',10+16*hit);
  /* busur ayunan paha di kedua pelari: sama lebar, sama waktu */
  const arc=(x,k)=>{const r=LB.th*k*.9,hy=1330-k*104;const a0=-30*D2R,a1=70*D2R;return `M${x+r*Math.sin(a0)} ${hy+r*Math.cos(a0)} A${r} ${r} 0 0 0 ${x+r*Math.sin(a1)} ${hy+r*Math.cos(a1)}`;};
  fm.arcA.setAttribute('d',arc(760,1.65));fm.arcB.setAttribute('d',arc(320,1.65));const ao=win(t,20.6,22.95);fm.arcA.setAttribute('opacity',ao);fm.arcB.setAttribute('opacity',ao);
  fm.arcA.setAttribute('stroke-dashoffset',-R*80);fm.arcB.setAttribute('stroke-dashoffset',-R*80);fm.eq.setAttribute('opacity',fadeIn(t,21.83));
  const k=kf([[12.26,540,1080,1.08],[14.4,540,1060,1],[18.2,540,1060,1],[19.2,540,1110,1.05],[22.95,540,1110,1.1]],t);cam(formCam,k[0],k[1],k[2]);}

/* ================= VIEW stomp: hentakan, langkah 3 m, 41 langkah ================= */
const stompCam=$('#stompCam');const st={};const PXS=170;
st.ground=S('g',{},stompCam);S('rect',{x:-800,y:1300,width:2700,height:12,fill:INK,opacity:.6},st.ground);S('rect',{x:-800,y:1312,width:2700,height:400,fill:'#0a1624',opacity:.6},st.ground);
st.ring=S('ellipse',{cx:0,cy:1302,rx:20,ry:6,fill:'none',stroke:MINT,'stroke-width':6,opacity:0},stompCam);
st.dust=S('g',{},stompCam);st.du=[];for(let i=0;i<10;i++)st.du.push(S('circle',{r:4+rnd(i+70)*6,fill:GREY,opacity:0},st.dust));
st.arr=arrow(stompCam,MINT,22);
st.prints=S('g',{opacity:0},stompCam);st.pA=S('ellipse',{rx:30,ry:9,fill:MINT},st.prints);st.pB=S('ellipse',{rx:30,ry:9,fill:MINT},st.prints);
st.ruler=S('path',{fill:'none',stroke:MINT,'stroke-width':7},st.prints);st.rl=TX('2,86 m',0,0,{...LBL,'font-size':46,fill:MINT},st.prints);
st.arc=S('path',{fill:'none',stroke:MINT,'stroke-width':5,'stroke-dasharray':'12 12',opacity:.7},st.prints);
st.run=makeRunner(stompCam,MINT,{lean:14});
st.over=S('g',{opacity:0},stompCam);S('rect',{x:90,y:1146,width:900,height:8,rx:4,fill:INK,opacity:.6},st.over);
[[90,'0'],[990,'100 m']].forEach(([x,s])=>{S('rect',{x:x-3,y:1110,width:6,height:80,fill:INK},st.over);TX(s,x,1240,{...LBL,'font-size':40,fill:GREY},st.over);});
st.dots=[];for(let i=0;i<41;i++)st.dots.push(S('ellipse',{cx:90+(i+.5)*900/41,cy:1150+(i%2?12:-12),rx:7,ry:4,fill:MINT,opacity:0},st.over));
st.mini=makeRunner(st.over,MINT,{lean:14});
function renderStomp(t){const zoomOut=sm(seg(t,29.43,30.1)),over=sm(seg(t,32.5,33.2));
  let ph=R*2.2,x=540;
  if(t>=29.43){const u=sm(seg(t,29.9,31.9));ph=.25+.5*u+.0;x=lerp(300,780,u);}
  st.run.pose(x,1300,ph,1.9,1-over);
  /* hentakan: kaki menapak tiap fase .25 / .75 */
  const f=fr(ph*2),imp=t<29.43?Math.exp(-f*9):0;const big=sm(seg(t,26.0,27.8))*(1-sm(seg(t,29.2,29.5)));
  const fx=st.run.feet?Math.max(st.run.feet[0][0],st.run.feet[1][0]):540;const stance=st.run.feet?(st.run.feet[0][1]>st.run.feet[1][1]?st.run.feet[0][0]:st.run.feet[1][0]):540;
  st.ring.setAttribute('cx',stance);st.ring.setAttribute('rx',20+120*(1-imp));st.ring.setAttribute('ry',6+30*(1-imp));st.ring.setAttribute('opacity',t<29.43?imp*.9:0);
  st.du.forEach((d,i)=>{const a=-Math.PI*(.1+.8*rnd(i)),v=(1-imp)*(60+rnd(i+5)*90);d.setAttribute('cx',stance+Math.cos(a)*v);d.setAttribute('cy',1298+Math.sin(a)*v*.6);d.setAttribute('opacity',t<29.43?imp*.8:0);});
  const len=lerp(60+200*imp,520,big);st.arr.set(stance,1290,len,-90,t<29.43?Math.max(imp,big)*(t>22.97?1:0):0);
  /* langkah hampir 3 m: dua jejak + penggaris */
  const p0=st.run.feetAt(.25),p1=st.run.feetAt(.75);const a0=300+Math.max(p0[0][0],p0[1][0])*1.9,a1=780+Math.max(p1[0][0],p1[1][0])*1.9;
  st.pA.setAttribute('cx',a0);st.pA.setAttribute('cy',1304);st.pB.setAttribute('cx',a1);st.pB.setAttribute('cy',1304);st.pB.setAttribute('opacity',t>31.85?1:0);
  st.ruler.setAttribute('d',`M${a0} 1350 L${a0} 1380 L${a1} 1380 L${a1} 1350`);st.rl.setAttribute('x',(a0+a1)/2);st.rl.setAttribute('y',1440);
  st.arc.setAttribute('d',`M${a0} 1290 Q${(a0+a1)/2} 1150 ${a1} 1290`);st.prints.setAttribute('opacity',win(t,29.6,32.6));
  /* 100 meter: 41 jejak */
  st.over.setAttribute('opacity',over);const u=seg(t,33.45,34.65);const mx=90+900*u;st.mini.pose(mx,1146,u*20.5,.5);
  st.dots.forEach((d,i)=>d.setAttribute('opacity',u*41>i+.5?1:0));
  const k=t<29.43?kf([[22.97,540,1150,1.9],[25.6,560,1170,2.1],[26.1,540,1120,1.25],[29.4,540,1100,1.2]],t):kf([[29.43,540,1100,1.2],[30.2,540,1060,.95],[32.4,540,1060,.95],[33.2,540,1040,1],[35.15,540,1040,1.03]],t);
  cam(stompCam,k[0],k[1],k[2]);}

/* ================= VIEW turn: tampak atas, langkah panjang susah belok ================= */
const turnCam=$('#turnCam');const tu={};const L1=750,RB=440,LA=Math.PI/2*RB,STEP=114;
function wide(s){if(s<L1)return [540,1900-s,0];if(s<L1+LA){const a=(s-L1)/RB;return [980-RB*Math.cos(a),1150-RB*Math.sin(a),a/D2R];}return [980+(s-L1-LA),1150-RB,90];}
const L1b=750,RS=180,LAs=Math.PI/2*RS;
function tight(s){if(s<L1b)return [540,1900-s,0];if(s<L1b+LAs){const a=(s-L1b)/RS;return [720-RS*Math.cos(a),1150-RS*Math.sin(a),a/D2R];}return [720+(s-L1b-LAs),970,90];}
S('rect',{x:-600,y:-200,width:2300,height:2600,fill:'#0f2236',opacity:.55},turnCam);
const lanePath='M540 2100 L540 1150 A180 180 0 0 1 720 970 L1500 970';
S('path',{d:lanePath,fill:'none',stroke:'#203349','stroke-width':150,'stroke-linecap':'butt'},turnCam);
S('path',{d:lanePath,fill:'none',stroke:INK,'stroke-width':5,'stroke-dasharray':'26 22',opacity:.5},turnCam);
tu.widePath=S('path',{d:`M540 2100 L540 1150 A${RB} ${RB} 0 0 1 980 710 L1500 710`,fill:'none',stroke:RED,'stroke-width':8,'stroke-dasharray':'2 20','stroke-linecap':'round',opacity:0},turnCam);
tu.out=S('path',{d:`M560 1050 A${RB} ${RB} 0 0 1 900 718`,fill:'none',stroke:RED,'stroke-width':40,opacity:0,'stroke-linecap':'round'},turnCam);
tu.pW=[];for(let i=0;i<22;i++){const s=i*STEP+40,[x,y,h]=wide(s),sd=i%2?1:-1,a=h*D2R;tu.pW.push({s,e:S('ellipse',{cx:x+Math.cos(a)*14*sd,cy:y+Math.sin(a)*14*sd,rx:9,ry:16,fill:MINT,opacity:0,transform:`rotate(${h} ${x+Math.cos(a)*14*sd} ${y+Math.sin(a)*14*sd})`},turnCam)});}
tu.pT=[];for(let i=0;i<40;i++){const s=i*64+30,[x,y,h]=tight(s),sd=i%2?1:-1,a=h*D2R;tu.pT.push({s,e:S('ellipse',{cx:x+Math.cos(a)*12*sd,cy:y+Math.sin(a)*12*sd,rx:7,ry:12,fill:INK,opacity:0,transform:`rotate(${h} ${x+Math.cos(a)*12*sd} ${y+Math.sin(a)*12*sd})`},turnCam)});}
tu.ok=arrow(turnCam,MINT,12);tu.no=S('g',{opacity:0},turnCam);S('circle',{r:34,fill:'rgba(229,72,77,.2)',stroke:RED,'stroke-width':6},tu.no);S('path',{d:'M-14 -14 L14 14 M14 -14 L-14 14',stroke:RED,'stroke-width':8,'stroke-linecap':'round'},tu.no);
tu.lbl=TX('',0,0,{...LBL,'font-size':42},turnCam);
tu.A=makeTop(turnCam,MINT);tu.Bt=makeTop(turnCam,INK,true);
function renderTurn(t){let s;
  if(t<38.22)s=kf([[35.15,-60],[38.0,1180]],t)[0];else if(t<40.81)s=kf([[38.22,700],[38.5,700],[40.6,1000]],t)[0];else s=kf([[40.81,0],[43.4,1200],[44.67,1500]],t)[0];
  const [x,y,h]=wide(s);const ph=mod(s-40,STEP)/STEP;const contact=ph<.22||ph>.92;const lift=contact?0:Math.sin(Math.PI*clamp((ph-.22)/.7));
  const showA=t<40.81||t>40.81;tu.A.set(x,y,h,lift,1);
  const maxS=t<38.22?s:(t<40.81?1180:s);tu.pW.forEach(p=>p.e.setAttribute('opacity',p.s<=maxS?.85:0));
  /* jalur ideal pemain bola (langkah pendek) */
  const sB=t>40.81?kf([[40.81,0],[43.6,1350],[44.67,1700]],t)[0]:-999;const b=tight(Math.max(0,sB));tu.Bt.set(b[0]+(t>40.81?0:0),b[1],b[2],0,t>40.81?1:0);
  tu.pT.forEach(p=>p.e.setAttribute('opacity',t>40.81&&p.s<=sB?.9:0));
  const rep=t>=38.22&&t<40.81;const ha=h*D2R;
  tu.ok.set(x,y,70,h-90+(contact?35:0),rep&&contact?1:0);tu.no.setAttribute('transform',`translate(${x+Math.cos(ha)*80} ${y+Math.sin(ha)*80})`);tu.no.setAttribute('opacity',rep&&!contact?1:0);
  tu.lbl.textContent=contact?'napak: bisa belok':'melayang';tu.lbl.setAttribute('fill',contact?MINT:RED);tu.lbl.setAttribute('x',x+85);tu.lbl.setAttribute('y',y-75);tu.lbl.setAttribute('text-anchor','start');tu.lbl.setAttribute('opacity',rep?1:0);
  tu.widePath.setAttribute('opacity',t>40.81?.9:0);tu.out.setAttribute('opacity',(t>37.4&&t<38.22?.35*sm(seg(t,37.4,37.7)):0)+(t>42.0?.3*sm(seg(t,42.0,42.5)):0));
  let k;if(t<38.22)k=kf([[35.15,540,1650,1.05],[36.6,560,1350,.95],[38.0,700,1100,.9]],t);else if(t<40.81)k=kf([[38.22,650,1060,1.55],[40.6,700,1000,1.6]],t);else k=kf([[40.81,700,1080,.82],[44.67,720,1060,.86]],t);
  cam(turnCam,k[0],k[1]+ -0,k[2],0,540,1080);}

/* ================= VIEW zig: slalom, rem-belok-gas, papan tes 2011 ================= */
const zigCam=$('#zigCam');const zg={};const zx=y=>540+170*Math.sin(Math.PI*(1880-y)/440);
S('rect',{x:-600,y:-1200,width:2300,height:3600,fill:'#123a30',opacity:.55},zigCam);
for(let i=0;i<14;i++)S('rect',{x:-600,y:-1200+i*260,width:2300,height:130,fill:'#164537',opacity:.5},zigCam);
const ZP=[];{let L=0,px=zx(2000),py=2000;for(let y=2000;y>=-200;y-=4){const x=zx(y);L+=Math.hypot(x-px,y-py);ZP.push([x,y,L]);px=x;py=y;}}
const zAt=s=>{let i=0;while(i<ZP.length-2&&ZP[i+1][2]<s)i++;const A=ZP[i],B=ZP[i+1],u=clamp((s-A[2])/(B[2]-A[2]));const h=Math.atan2(B[0]-A[0],A[1]-B[1])/D2R;return [lerp(A[0],B[0],u),lerp(A[1],B[1],u),h];};
S('path',{d:'M'+ZP.filter((_,i)=>i%3===0).map(p=>p[0].toFixed(1)+' '+p[1]).join(' L'),fill:'none',stroke:INK,'stroke-width':4,'stroke-dasharray':'8 18',opacity:.3},zigCam);
[1660,1220,780,340].forEach(y=>coneTop(zigCam,540,y));
zg.pr=[];for(let i=0;i<70;i++){const s=i*52+20,[x,y,h]=zAt(s),sd=i%2?1:-1,a=h*D2R,px=x+Math.cos(a)*11*sd,py=y+Math.sin(a)*11*sd;
  const turn=Math.abs(Math.cos(Math.PI*(1880-y)/440))<.45;zg.pr.push({s,turn,x,y,h,e:S('ellipse',{cx:px,cy:py,rx:7,ry:12,fill:turn?MINT:INK,opacity:0,transform:`rotate(${h} ${px} ${py})`},zigCam)});}
zg.ar=[0,1,2].map(()=>arrow(zigCam,MINT,10));
zg.P=makeTop(zigCam,INK,true);
function renderZig(t){const s=kf([[44.67,0],[49.0,2450],[58.4,2900]],t)[0];const [x,y,h]=zAt(s);zg.P.set(x,y,h,0,1);
  zg.pr.forEach(p=>p.e.setAttribute('opacity',p.s<=s?(p.turn?1:.6):0));
  const tp=zg.pr.filter(p=>p.turn&&p.s<=s).slice(-3);zg.ar.forEach((a,i)=>{const p=tp[i];if(!p){a.set(0,0,0,0,0);return;}const pu=1-sm(seg(s-p.s,0,500));a.set(p.x,p.y,50,p.h-90+(p.x>540?-40:40),pu);});
  const dim=1-.62*sm(seg(t,49.0,49.6));zigCam.setAttribute('opacity',dim);
  const k=kf([[44.67,540,1500,1.0],[49.0,540,700,1.0],[58.37,540,560,.9]],t);cam(zigCam,k[0],y-150,k[2],0,540,1100);}

Object.assign(RENDER,{race:renderRace,form:renderForm,stomp:renderStomp,turn:renderTurn,zig:renderZig});

/* hero ending: pelari + bola lewat di rel */
function runHero(layer){const r=makeRunner(layer,MINT,{lean:14});const f=makeRunner(layer,INK,{ball:true,lean:8});
  return {update(p){const on=p>0&&p<1;r.pose(lerp(-120,1300,p),1398,p*9,.62,on?1:0);f.pose(lerp(-320,1100,p),1398,p*10,.6,on?1:0);}};}

/* ---------- ketukan teks ---------- */
tl.fromTo('#tB44',{scale:1.25,filter:'blur(0px)'},{scale:1,duration:.4,ease:'expo.out'},0);
tl.fromTo('#n44',{color:'#78d3c4'},{color:'#f3f7f9',duration:.5},1.1);
tl.fromTo('#tR34',{opacity:0,x:300,filter:'blur(16px)'},{opacity:1,x:0,filter:'blur(0px)',duration:.5,ease:'expo.out'},3.08);
count('#n34',3.2,2.8,34);pop('#tVs',3.4,6.85);
tl.to(['#tB44','#tR34'],{opacity:0,y:-60,filter:'blur(12px)',duration:.32,ease:'power2.in'},6.85);
say('#tLurus',7.1,9.5,.07);pop('#tTikung',9.92,12.05);
tag(1,12.26,22.97,34.9);slam('#tLariLurus',13.34,14.25);say('#tRumus',14.43,18.1,.06);slam('#tSama',19.36,22.8);
say('#tHantam',23.82,25.95);pop('#tLima',27.6,29.3);pop('#tTiga',30.23,32.35);pop('#t41',33.4,35.0);count('#n41',33.45,1.2,41);
tag(2,35.15,44.67,48.9);slam('#tBola',36.13,38.1);say('#tNapak',38.48,40.7,.07);say('#tMelayang',41.13,44.55,.07);
tl.set('#tRem',{opacity:1},46.5);['#r1','#r2','#r3'].forEach((s,i)=>tl.fromTo(s,{opacity:0,scale:.5,filter:'blur(10px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.45,ease:'back.out(2)'},[46.58,47.09,47.88][i]));
tl.set('#r1',{display:'inline-block'},0);tl.set('#r2',{display:'inline-block'},0);tl.set('#r3',{display:'inline-block'},0);
tl.to('#tRem',{opacity:0,y:-60,filter:'blur(12px)',duration:.3},48.9);
say('#tTes',49.06,58.15,.06);tl.fromTo('#board',{opacity:0,y:80},{opacity:1,y:0,duration:.5,ease:'power3.out'},49.6);
tl.fromTo('#row1',{opacity:0,x:-60},{opacity:1,x:0,duration:.4,ease:'power3.out'},52.25);tl.fromTo('#row2',{opacity:0,x:-60},{opacity:1,x:0,duration:.4,ease:'power3.out'},55.84);
tl.fromTo('#c22',{backgroundColor:'rgba(120,211,196,0)',color:'#f3f7f9'},{backgroundColor:'rgba(120,211,196,1)',color:'#0c192a',duration:.3},56.84);
tl.fromTo('#c22',{scale:1},{scale:1.15,duration:.18,yoyo:true,repeat:1},56.84);
tl.to('#board',{opacity:0,y:60,filter:'blur(10px)',duration:.3},58.1);
say('#tLintas',58.37,60.55,.07);pop('#t44q',60.75,63.35);
endcard({at:ENDCARD_AT,makeHero:runHero});

/* ---------- light leak: pembuka + tiap ganti Masalah/Solusi ---------- */
const LEAKS=[[-0.15,1.4,.6,1]].concat([12.26,22.97,35.15,44.67,58.37,ENDCARD_AT].map((T,i)=>[T-.5,1.4,.5,i%2?1:-1]));
const lkEl=$('#leak'),lkA=$('#lkA'),lkR=$('#lkR'),lkG=$('#lkG');
const sio=u=>.5-.5*Math.cos(Math.PI*clamp(u,0,1));
function leakUpd(t){const L=LEAKS.find(l=>t>=l[0]&&t<l[0]+l[1]);if(!L){lkEl.style.opacity=0;return;}
  const p=(t-L[0])/L[1],k=L[2];let o;
  if(p<.08)o=0;else if(p<.32)o=.9*Math.sin(Math.PI/2*(p-.08)/.24);else if(p<.42)o=.9;else if(p<.62)o=lerp(.9,.46,sio((p-.42)/.2));else if(p<.68)o=.46;else o=.46*(1-(1-Math.cos(Math.PI/2*clamp((p-.68)/.26,0,1))));
  lkEl.style.opacity=o*k;lkEl.style.transform=`scaleX(${L[3]})`;const e=sio(p);
  lkA.style.transform=`translateX(${lerp(-20,18,e)}%) scale(${lerp(.92,1.1,e)}) rotate(${lerp(-4,2,e)}deg)`;
  lkR.style.transform=`translate(${lerp(20,-16,e)}%,${lerp(-8,8,e)}%) scale(${lerp(1.08,.94,e)})`;
  lkG.style.transform=`translateX(${lerp(-28,24,e)}%) rotate(${lerp(-6,4,e)}deg)`;}
for(const k in RENDER){const f=RENDER[k];RENDER[k]=t=>{f(t);leakUpd(t);};}
