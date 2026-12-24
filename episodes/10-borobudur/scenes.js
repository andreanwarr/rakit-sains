/* ===== 10 Borobudur — adegan. Waktu dari B ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#e5484d',WAT='#4aa3df',DROP='#8fd0ff';
const ST='#8f8a80',SD='#77726a',SL='#4a463f',SOIL='#7a5533',SOILd='#5e3f24';
const glowF=S('filter',{id:'gl',x:'-60%',y:'-60%',width:'220%',height:'220%'},defs);S('feGaussianBlur',{stdDeviation:10},glowF);
function cam(g,cx,cy,z){g.setAttribute('transform',`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`);}
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);

/* candi tampak samping: alas lebar W di (cx, base) */
function candi(p,cx,base,k){const g=S('g',{},p);
  for(let i=0;i<6;i++){const w=(900-i*120)*k,h=70*k,y=base-(i+1)*h;S('rect',{x:cx-w/2,y,width:w,height:h,fill:i%2?SD:ST,stroke:SL,'stroke-width':4*k},g);
    for(let x=cx-w/2+20*k;x<cx+w/2-50*k;x+=60*k)S('rect',{x,y:y+14*k,width:40*k,height:h-28*k,fill:'none',stroke:SL,'stroke-width':3*k,opacity:.55},g);}
  const top=base-6*70*k;
  for(let r=0;r<3;r++){const n=[7,5,3][r],y=top-r*70*k;for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*(120-r*14)*k;S('path',{d:`M${x-34*k} ${y} Q${x} ${y-70*k} ${x+34*k} ${y} Z`,fill:ST,stroke:SL,'stroke-width':3*k},g);}}
  const ty=top-3*70*k;S('path',{d:`M${cx-60*k} ${ty+20*k} Q${cx} ${ty-130*k} ${cx+60*k} ${ty+20*k} Z`,fill:ST,stroke:SL,'stroke-width':4*k},g);S('rect',{x:cx-6*k,y:ty-170*k,width:12*k,height:60*k,fill:ST},g);
  return g;}
/* pasangan batu bersambungan: tipe 0 ekor burung, 1 takik, 2 tonjolan. Sambungan di x=0, ukuran 150x100 */
const JL=['M-150 -50 H0 V-20 L34 -32 V32 L0 20 V50 H-150 Z','M-150 -50 H34 V0 H0 V50 H-150 Z','M-150 -50 H0 V-16 H34 V16 H0 V50 H-150 Z'];
const JR=['M0 -50 H150 V50 H0 V20 L34 32 V-32 L0 -20 Z','M34 -50 H150 V50 H0 V0 H34 Z','M0 -50 H150 V50 H0 V16 H34 V-16 H0 Z'];
function pair(p,type){const g=S('g',{},p);const L=S('path',{d:JL[type],fill:ST,stroke:SL,'stroke-width':5},g);const Rg=S('g',{},g);S('path',{d:JR[type],fill:SD,stroke:SL,'stroke-width':5},Rg);
  const glow=S('path',{d:JR[type],fill:'none',stroke:MNT,'stroke-width':6,filter:'url(#gl)',opacity:0},Rg);return{g,L,R:Rg,glow};}

/* ================= TEMPLE (pembuka + recap) ================= */
const tmpCam=$('#tmpCam');
const TG=1560;
S('rect',{x:-600,y:TG,width:2300,height:600,fill:'#173d31'},tmpCam);
for(let i=0;i<16;i++){const x=-400+i*130;if(Math.abs(x-540)<520)continue;S('circle',{cx:x,cy:TG-20,r:34+(i%3)*10,fill:'#1f4d3c'},tmpCam);}
const tc=candi(tmpCam,540,TG,1);
const sack=S('g',{},tmpCam);S('path',{d:'M-70 -100 L70 -100 L86 90 L-86 90 Z',fill:'#cbbf9f',stroke:'#8b8063','stroke-width':5},sack);TXT(sack,'SEMEN',0,10,40,'#5a523d');
S('circle',{r:115,fill:'none',stroke:RED,'stroke-width':14},sack);S('line',{x1:-80,y1:80,x2:80,y2:-80,stroke:RED,'stroke-width':14},sack);
const lens=S('g',{},tmpCam);S('circle',{r:210,fill:'#0b1622',stroke:MNT,'stroke-width':8},lens);const lp=pair(lens,0);lp.g.setAttribute('transform','scale(.9)');
function renderTemple(t){
  const rec=t>=B.recap;
  const sb=rec?0:bk(seg(t,B.semen,B.semen+.5))*(1-seg(t,B.kunci-.3,B.kunci));show(sack,sb>0?1:0);sack.setAttribute('transform',`translate(860 1200) scale(${sb})`);
  const lu=rec?0:eo(seg(t,B.kunci,B.kunci+.5))*(1-seg(t,B.tiga,B.tiga+.4));show(lens,lu);lens.setAttribute('transform',`translate(540 1180) scale(${lu})`);
  const gap=60*(1-eo(seg(t,B.kunci+.4,B.kunci+1.4)));lp.R.setAttribute('transform',`translate(${gap} 0)`);lp.glow.setAttribute('opacity',gap<2?.6+.4*Math.sin(R*6):0);
  const z=rec?.75:kf([[0,1.6],[B.semen,1.6],[B.semen+1.4,.75]],t)[0];
  const cy=rec?1150:kf([[0,TG-140],[B.semen,TG-140],[B.semen+1.4,1150]],t)[0];
  cam(tmpCam,540+Math.sin(R*.5)*6,cy,z);}

/* ================= JOINT: batu geser -> sambungan ================= */
const jntCam=$('#jntCam');
const JG=1400;
const ground=S('rect',{x:-300,y:JG,width:1700,height:600,fill:'#2a2620'},jntCam);
/* tumpukan batu polos */
const stack=S('g',{},jntCam);const plain=[];
[[540,JG-60],[540,JG-170],[540,JG-280]].forEach(([x,y],i)=>{const g=S('g',{},stack);S('rect',{x:-150,y:-50,width:300,height:100,fill:i%2?SD:ST,stroke:SL,'stroke-width':5},g);plain.push({g,x,y});});
const shake=S('g',{},jntCam);[0,1,2].forEach(i=>S('path',{d:`M${150+i*30} ${JG+40} q20 -20 40 0 t40 0`,fill:'none',stroke:AMB,'stroke-width':6},shake));[0,1,2].forEach(i=>S('path',{d:`M${930-i*30} ${JG+40} q-20 -20 -40 0 t-40 0`,fill:'none',stroke:AMB,'stroke-width':6},shake));
/* 3 jenis sambungan kecil */
const mini=[0,1,2].map(i=>{const p=pair(jntCam,i);TXT(p.g,['ekor burung','takik','tonjolan'][i],0,120,58,'#cfdbe6');return p;});
/* sambungan besar */
const big=pair(jntCam,0);
const chisel=S('g',{},jntCam);S('rect',{x:-10,y:-120,width:20,height:110,fill:GREY},chisel);S('path',{d:'M-10 -10 L10 -10 L0 14 Z',fill:INK},chisel);S('rect',{x:-16,y:-170,width:32,height:56,rx:6,fill:'#8b5a2b'},chisel);
const topBlock=S('g',{},jntCam);S('rect',{x:-150,y:-50,width:300,height:100,fill:ST,stroke:SL,'stroke-width':5},topBlock);
const arrows=S('g',{},jntCam);[-90,0,90].forEach(x=>S('path',{d:`M${x} -70 v70 M${x-22} -22 L${x} 0 L${x+22} -22`,stroke:AMB,'stroke-width':10,fill:'none','stroke-linecap':'round'},arrows));
function renderJoint(t){
  const ph1=t<B.s1;
  /* geser */
  show(stack,1-seg(t,B.s1-.2,B.s1+.2));show(ground,1);
  const vib=t>B.geser&&t<B.s1?Math.sin(R*55)*6:0;
  const sl=eo(seg(t,B.geser+1,B.geser+2.6));
  plain.forEach((b,i)=>{const dx=i===2?sl*380:i===1?sl*60:0,rot=i===2?sl*14:0;b.g.setAttribute('transform',`translate(${b.x+dx+vib*(i/2)} ${b.y+(i===2?sl*sl*120:0)}) rotate(${rot})`);});
  show(shake,t>B.geser&&t<B.s1?.5+.5*Math.sin(R*10):0);
  /* pahat: sambungan besar muncul, pahat mengetuk */
  const bu=eo(seg(t,B.pahat,B.pahat+.6))*(1-seg(t,B.ekor-.3,B.ekor));
  const bm=t>=B.masuk;
  show(big.g,bm?1:bu);
  const bgap=bm?260*(1-eo(seg(t,B.masuk+.3,B.masuk+1.6))):260;
  big.g.setAttribute('transform',`translate(540 ${bm?1180:1150}) scale(1.6)`);big.R.setAttribute('transform',`translate(${bgap/1.6} 0)`);
  big.glow.setAttribute('opacity',bm&&bgap<3?.5+.4*Math.sin(R*5):0);
  const ch=t>B.pahat&&t<B.ekor;show(chisel,ch?1:0);chisel.setAttribute('transform',`translate(${540+40} ${1150-80-Math.abs(Math.sin(R*9))*30}) rotate(-20)`);
  /* tiga jenis */
  const mu=seg(t,B.ekor,B.ekor+.5)*(1-seg(t,B.masuk-.3,B.masuk));
  mini.forEach((m,i)=>{const b=bk(seg(t,B.ekor+i*.35,B.ekor+i*.35+.45));show(m.g,mu>0&&b>0?mu:0);m.g.setAttribute('transform',`translate(${250+i*290} 980) scale(${.72*Math.max(.001,b)})`);
    const gg=70*(1-eo(seg(t,B.ekor+1+i*.35,B.ekor+1.8+i*.35)));m.R.setAttribute('transform',`translate(${gg} 0)`);m.glow.setAttribute('opacity',gg<2?.6:0);});
  /* nekan: batu atas turun + panah */
  const nk=t>=B.nekan;const td=eo(seg(t,B.nekan,B.nekan+.8));show(topBlock,nk?1:0);topBlock.setAttribute('transform',`translate(540 ${lerp(700,1180-160,td)}) scale(1.6 1.6)`);
  show(arrows,nk&&td>.95?.6+.4*Math.sin(R*6):0);arrows.setAttribute('transform',`translate(540 ${1180-160-90+Math.sin(R*6)*6})`);
  cam(jntCam,540+vib*.3,1120,1.25);}

/* ================= RAIN: genangan -> 100 pancuran ================= */
const rnCam=$('#rnCam');
const RG=1520;
S('rect',{x:-300,y:RG,width:1700,height:600,fill:'#173d31'},rnCam);
const levels=[0,1,2].map(i=>({y:RG-i*170,hw:500-i*130}));
const pools=[],spouts=[],streams=[];
levels.forEach((L,i)=>{const yb=L.y,yt=L.y-170;
  S('rect',{x:540-L.hw,y:yt,width:L.hw*2,height:170,fill:i%2?SD:ST,stroke:SL,'stroke-width':4},rnCam);
  for(let x=540-L.hw+20;x<540+L.hw-40;x+=60)S('rect',{x,y:yt+40,width:40,height:100,fill:'none',stroke:SL,'stroke-width':3,opacity:.5},rnCam);
  if(i<2){/* lantai teras + pagar */const nx=levels[i+1].hw;
    [-1,1].forEach(sd=>{const xo=540+sd*L.hw,xi=540+sd*nx;
      S('rect',{x:Math.min(xo,xo-sd*28),y:yt-40,width:28,height:40,fill:ST,stroke:SL,'stroke-width':3},rnCam);
      pools.push(S('rect',{x:Math.min(xi,xo-sd*28),width:Math.abs(xo-sd*28-xi),fill:WAT,opacity:.75},rnCam));pools[pools.length-1].yt=yt;
      const sp=S('g',{transform:`translate(${xo} ${yt-14}) scale(${sd} 1)`},rnCam);
      S('path',{d:'M0 -26 h36 q22 0 22 20 q0 20 -22 20 h-36 z',fill:'#6f6a62',stroke:SL,'stroke-width':3},sp);S('circle',{cx:30,cy:-10,r:5,fill:'#111'},sp);S('path',{d:'M40 4 h18',stroke:'#111','stroke-width':4},sp);
      spouts.push(sp);
      const st=S('path',{fill:'none',stroke:DROP,'stroke-width':10,'stroke-linecap':'round','stroke-dasharray':'26 16'},rnCam);st.d0={x:xo+sd*56,y:yt-10,sd};streams.push(st);});}
});
const crack=S('path',{d:'M420 1250 l20 30 l-14 20 l24 36 M660 1080 l-16 26 l18 24 l-20 30',fill:'none',stroke:RED,'stroke-width':6},rnCam);
const drops=[];for(let i=0;i<60;i++)drops.push({el:S('line',{stroke:DROP,'stroke-width':4,opacity:.6,'stroke-linecap':'round'},rnCam),x:((i*137.5)%1180)-50,o:(i*.618)%1});
/* kepala kala besar (close-up) */
const kala=S('g',{},rnCam);
S('circle',{r:170,fill:'#7c766d',stroke:SL,'stroke-width':8},kala);
[-70,70].forEach(x=>{S('circle',{cx:x,cy:-50,r:34,fill:INK},kala);S('circle',{cx:x,cy:-50,r:16,fill:'#111'},kala);S('path',{d:`M${x-40} -100 q40 -30 80 0`,stroke:SL,'stroke-width':10,fill:'none'},kala);});
S('path',{d:'M-90 40 q90 90 180 0 z',fill:'#2a2620'},kala);[-60,-20,20,60].forEach(x=>S('path',{d:`M${x-12} 46 l12 22 l12 -22 z`,fill:INK},kala));
const kStream=S('path',{d:'M0 80 C 30 200 90 300 120 420',fill:'none',stroke:DROP,'stroke-width':34,'stroke-linecap':'round','stroke-dasharray':'60 30'},kala);
function renderRain(t){
  const rainOn=t<B.kepala+.3;drops.forEach(d=>{const y=420+mod(R*1.3+d.o,1)*1150;d.el.setAttribute('x1',d.x);d.el.setAttribute('x2',d.x-10);d.el.setAttribute('y1',y);d.el.setAttribute('y2',y+44);show(d.el,rainOn?.6:0);});
  const pg=t<B.s2?eo(seg(t,B.genang,B.genang+2)):1-eo(seg(t,B.pancur,B.pancur+1.2));
  pools.forEach(p=>{const h=6+pg*34;p.setAttribute('y',p.yt-h);p.setAttribute('height',h);});
  show(crack,t>B.genang+1.2&&t<B.s2?.6+.4*Math.sin(R*7):0);
  const so=t>=B.pancur;spouts.forEach((s,i)=>{const b=bk(seg(t,B.pancur+i*.12,B.pancur+i*.12+.4));s.setAttribute('opacity',so?1:.25);});
  streams.forEach(st=>{const {x,y,sd}=st.d0;st.setAttribute('d',`M${x} ${y} q${sd*60} 10 ${sd*90} 130`);st.setAttribute('stroke-dashoffset',-R*120);show(st,so?.9:0);});
  const ku=eo(seg(t,B.kepala,B.kepala+.6));show(kala,ku);kala.setAttribute('transform',`translate(540 1150) scale(${.3+.7*ku})`);kStream.setAttribute('stroke-dashoffset',-R*200);
  const z=lerp(.95,1,ku);cam(rnCam,540,1180,z);}

/* ================= HILL: bukit mengembang -> restorasi ================= */
const hlCam=$('#hlCam');
const HG=1480;
S('rect',{x:-300,y:HG,width:1700,height:600,fill:'#2a2620'},hlCam);
function stepPoly(x0,x1,base,steps,h,inset){const Lp=[[x0,base]],Rp=[[x1,base]];let l=x0,r=x1,y=base;
  for(let i=0;i<steps;i++){Lp.push([l,y-h]);Rp.push([r,y-h]);l+=inset;r-=inset;y-=h;Lp.push([l,y]);Rp.push([r,y]);}
  Lp.pop();Rp.pop();return 'M'+Lp.concat(Rp.reverse()).map(q=>q.join(' ')).join(' L')+' Z';}
const shell=S('g',{},hlCam);const shellP=S('path',{d:stepPoly(140,940,HG,5,80,80),fill:ST,stroke:SL,'stroke-width':5},shell);
const hillG=S('g',{},hlCam);S('path',{d:stepPoly(200,880,HG,5,72,72).replace(/ Z$/,' Z'),fill:SOIL,stroke:SOILd,'stroke-width':4},hillG);
const layer=S('path',{d:stepPoly(196,884,HG,5,73,72),fill:'none',stroke:DROP,'stroke-width':10,opacity:0},hlCam);
const pipes=S('g',{opacity:0},hlCam);[[260,HG-20,80,HG+30],[820,HG-20,1000,HG+30],[540,HG-40,540,HG+60]].forEach(([a,b,c,d])=>S('line',{x1:a,y1:b,x2:c,y2:d,stroke:DROP,'stroke-width':14,'stroke-dasharray':'20 12'},pipes));
const seep=[];for(let i=0;i<16;i++)seep.push(S('circle',{r:9,fill:DROP},hlCam));
const pushA=S('g',{},hlCam);[[-1,1180],[1,1180],[-1,1340],[1,1340]].forEach(([sd,y])=>S('path',{d:`M${540+sd*240} ${y} h${sd*90} m${-sd*24} -22 l${sd*24} 22 l${-sd*24} 22`,stroke:RED,'stroke-width':10,fill:'none','stroke-linecap':'round'},pushA));
const hCrack=S('path',{d:'M260 1340 l16 30 l-12 24 l20 30 M820 1300 l-16 26 l18 24',fill:'none',stroke:RED,'stroke-width':6},hlCam);
/* batu-batu kecil yang dibongkar */
const blocks=[];{let id=0;for(let i=0;i<5;i++){const y=HG-80*i-40,l=140+80*i,r=940-80*i;for(let x=l+20;x<r-10;x+=56){if(i<4&&x>l+90&&x<r-130)continue;const g=S('g',{},hlCam);S('rect',{x:-24,y:-30,width:48,height:60,fill:ST,stroke:SL,'stroke-width':3},g);const tx=TXT(g,String(++id),0,12,24,'#2a2620');blocks.push({g,hx:x+4,hy:y});}}}
blocks.forEach((b,i)=>{const sd=i%2?1:-1,k=Math.floor(i/2);b.ax=540+sd*(200+(k%4)*56);b.ay=975+Math.floor(k/4)*64;});
const yrTag=S("g",{},hlCam);S("rect",{x:-120,y:-40,width:240,height:80,rx:16,fill:"#0b1622",stroke:MNT,"stroke-width":5},yrTag);TXT(yrTag,'1975–1982',0,18,52,MNT);
function renderHill(t){
  const sw=t<B.s3?eo(seg(t,B.mengembang,B.mengembang+2.5)):1-eo(seg(t,B.susun,B.susun+1.5));
  hillG.setAttribute('transform',`translate(540 ${HG}) scale(${1+.05*sw} ${1+.1*sw}) translate(-540 ${-HG})`);
  shell.setAttribute('transform',`translate(540 ${HG}) scale(${1+.04*sw} ${1+.06*sw}) translate(-540 ${-HG})`);
  show(pushA,t>B.mengembang+.8&&t<B.s3?.6+.4*Math.sin(R*6):0);show(hCrack,t>B.mengembang+1.6&&t<B.s3?1:0);
  seep.forEach((s,i)=>{const u=mod(R*.6+i/16,1);s.setAttribute('cx',300+(i*61)%480);s.setAttribute('cy',lerp(1000,1420,u));show(s,t>B.mengembang&&t<B.s3?(1-u)*.9:0);});
  const out=eo(seg(t,B.bongkar,B.bongkar+1.8)),back=eo(seg(t,B.susun,B.susun+2));
  show(shellP,t<B.bongkar?1:t>=B.susun?back:1-out*.85);
  blocks.forEach((b,i)=>{const d=i*.012;const o=eo(seg(t,B.bongkar+d,B.bongkar+d+1.2)),bb=eo(seg(t,B.susun+d,B.susun+d+1.4));const u=o*(1-bb);
    b.g.setAttribute('transform',`translate(${lerp(b.hx,b.ax,u)} ${lerp(b.hy,b.ay,u)})`);show(b.g,t<B.bongkar?0:t>=B.susun&&bb>=1?0:1);});
  const lay=t>=B.bongkar+2?eo(seg(t,B.bongkar+2,B.bongkar+3)):0;show(layer,lay*.9);show(pipes,lay);
  const tg=bk(seg(t,B.restor,B.restor+.5))*(1-seg(t,B.bongkar-.3,B.bongkar));show(yrTag,0);yrTag.setAttribute('transform',`translate(540 760) scale(${tg})`);
  cam(hlCam,540,1210,1.15);}

Object.assign(RENDER,{temple:renderTemple,joint:renderJoint,rain:renderRain,hill:renderHill});

/* ================= teks ================= */
say('#tVol',.1,B.semen-.2,.1);count('#nVol',.1,1.8,55000,v=>Math.round(v).toLocaleString('id-ID'));say('#tBatu',.6,B.semen-.2);
pop('#tSemen',B.semen,B.kunci-.25);say('#tRuntuh',B.runtuh,B.kunci-.25);
say('#tKunci',B.kunci,B.tiga-.25);slam('#tTiga',B.tiga,B.m1-.3);
tag(1,B.m1,B.s1,B.m2-.3);tag(2,B.m2,B.s2,B.m3-.3);tag(3,B.m3,B.s3,B.recap-.3);
say('#tGeser',B.geser,B.s1-.25);say('#tPahat',B.pahat,B.masuk-.25);
say('#tMasuk',B.masuk,B.nekan-.25);say('#tNekan',B.nekan,B.m2-.3);
say('#tHujan',B.hujan,B.genang-.25);say('#tGenang',B.genang,B.s2-.25);
say('#tPancur',B.pancur,B.m3-.3);count('#nPancur',B.pancur+.1,1.2,100);say('#tKepala',B.kepala,B.m3-.3);
say('#tBukit',B.bukit,B.mengembang-.25);say('#tMiring',B.mengembang,B.s3-.25);
say('#tRestor',B.restor,B.bongkar-.25);say('#tSejuta',B.bongkar,B.susun-.25);
say('#tSusun',B.susun,B.recap-.3);
tl.set('#tRecap',{opacity:1},B.recap);['#r1','#r2','#r3'].forEach((r,i)=>tl.fromTo(r,{opacity:0,x:-60},{opacity:1,x:0,duration:.45,ease:'power3.out'},B.recap+[0,1.1,2.2][i]));tl.to('#tRecap',{opacity:0,duration:.3},B.req-.25);
say('#tReq',B.req,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);candi(g,0,0,.18);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-150,1250,p)} 1396)`);}};}});
