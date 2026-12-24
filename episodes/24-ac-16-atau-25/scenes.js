/* ===== 24 AC 16 atau 25 — adegan. Kiri = setel 16 (amber), kanan = setel 25 (mint) ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',COLD='#6fb8ff';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const hex=(a,b,u)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),Bc=p(b);return'#'+A.map((v,i)=>Math.round(lerp(v,Bc[i],clamp(u))).toString(16).padStart(2,'0')).join('');};
const tcol=T=>T>26?hex(AMB,RED,(T-26)/7):hex(COLD,MNT,(T-18)/7);

/* model suhu: dua AC sama-sama kerja penuh sampai 25; yang 16 lanjut turun tapi mentok ±21 */
const T0=33,TON=()=>B.setel+.6,T25=()=>B.sama+.4;
function temp(t,set){if(t<TON())return T0;const u=seg(t,TON(),T25());const T=lerp(T0,25,u);
  if(set===25||t<T25())return T;return lerp(25,21,eo(seg(t,T25(),B.sanggup)));}
function working(t,set){return t>=TON()&&(set===16||t<T25());}

const rm=$('#rmCam');const SIDES=[{x:0,set:16,col:AMB},{x:540,set:25,col:MNT}];
SIDES.forEach(sd=>{const g=S('g',{transform:`translate(${sd.x} 0)`},rm);sd.g=g;
  sd.wall=S('rect',{x:20,y:730,width:500,height:500,rx:26,fill:'#2a3f55'},g);
  sd.cool=S('rect',{x:20,y:730,width:500,height:500,rx:26,fill:COLD,opacity:0},g);
  S('rect',{x:20,y:1150,width:500,height:80,rx:0,fill:'#1e2f40'},g);
  const ac=S('g',{},g);S('rect',{x:120,y:760,width:300,height:76,rx:18,fill:'#e6edf3'},ac);S('rect',{x:140,y:818,width:260,height:8,rx:4,fill:'#9fb3c6'},ac);
  sd.led=S('circle',{cx:396,cy:784,r:7,fill:'#555'},ac);
  sd.air=S('g',{},g);sd.AIR=[];for(let i=0;i<5;i++)sd.AIR.push(S('path',{d:'M0 0 q20 20 0 40 q-20 20 0 40',stroke:COLD,'stroke-width':6,fill:'none','stroke-linecap':'round'},sd.air));
  sd.big=TXT(g,'33°',270,1075,170,INK);LBL(g,'suhu kamar',270,1120,30,GREY);
  const rem=S('g',{transform:'translate(270 1168)'},g);S('rect',{x:-110,y:-30,width:220,height:62,rx:16,fill:'#0c192a',stroke:sd.col,'stroke-width':4},rem);sd.rem=TXT(rem,'SET '+sd.set+'°',0,18,44,sd.col);
  sd.snow=S('g',{},g);for(let i=0;i<7;i++){const f=S('g',{},sd.snow);for(let k=0;k<3;k++)S('rect',{x:-2,y:-14,width:4,height:28,fill:INK,transform:`rotate(${k*60})`},f);}
  /* kompresor luar */
  const cp=S('g',{transform:'translate(270 1320)'},g);S('rect',{x:-150,y:-60,width:300,height:120,rx:14,fill:'#5d7286'},cp);S('circle',{cx:-55,cy:0,r:46,fill:'#2b3b4c'},cp);
  sd.fan=S('g',{transform:'translate(-55 0)'},cp);for(let k=0;k<3;k++)S('path',{d:'M0 0 Q14 -36 0 -42 Q-10 -30 0 0',fill:GREY,transform:`rotate(${k*120})`},sd.fan);
  sd.kwh=TXT(cp,'0,0',75,14,48,INK);LBL(cp,'kWh',75,44,22,GREY);
  sd.heat=S('g',{},g);sd.HW=[];for(let i=0;i<4;i++)sd.HW.push(S('path',{d:'M0 0 q12 -18 0 -36 q-12 -18 0 -36',stroke:RED,'stroke-width':7,fill:'none','stroke-linecap':'round'},sd.heat));
  sd.cp=cp;});
const shiver=S('g',{},rm);
const okB=S('g',{},rm);S('circle',{r:52,fill:MNT},okB);S('path',{d:'M-24 0 l16 18 l32 -36',stroke:'#0c192a','stroke-width':12,fill:'none','stroke-linecap':'round'},okB);
/* grafik di bawah subtitle */
const hud=S('g',{},$('#v_rooms'));
const gr=S('g',{transform:'translate(120 1560)'},hud);S('rect',{x:-40,y:-30,width:920,height:330,rx:22,fill:'rgba(6,16,28,.88)'},gr);
const GW=820,GH=240,gx=t=>(t-B.setel)/(B.r3-B.setel)*GW,gy=T=>(T0-T)/(T0-19)*GH;
S('path',{d:`M0 0 V${GH} H${GW}`,stroke:GREY,'stroke-width':3,fill:'none'},gr);
const l25=S('path',{d:`M0 ${gy(25)} H${GW}`,stroke:MNT,'stroke-width':2,'stroke-dasharray':'10 10',opacity:.6},gr);LBL(gr,'25°',-8,gy(25)+10,26,MNT,'end');LBL(gr,'33°',-8,10,26,GREY,'end');
const c16=S('path',{stroke:AMB,'stroke-width':8,fill:'none','stroke-linejoin':'round'},gr),c25=S('path',{stroke:MNT,'stroke-width':8,fill:'none','stroke-linejoin':'round'},gr);
LBL(gr,'suhu kamar ↓ seiring waktu →',GW,GH+40,26,GREY,'end');

function renderRooms(t){
  SIDES.forEach((sd,i)=>{const T=temp(t,sd.set),w=working(t,sd.set);
    sd.big.textContent=Math.round(T)+'°';sd.big.setAttribute('fill',tcol(T));
    sd.cool.setAttribute('opacity',clamp((T0-T)/14)*.35);
    sd.led.setAttribute('fill',t>=TON()?(w?RED:MNT):'#555');
    sd.AIR.forEach((a,k)=>{const ph=mod(R*(w?1.2:.4)+k/5,1);a.setAttribute('transform',`translate(${150+k*60} ${850+ph*120})`);show(a,t>=TON()?(1-ph)*(w?.9:.3):0);});
    sd.fan.setAttribute('transform',`translate(-55 0) rotate(${t>=TON()?R*(w?900:120):0})`);
    sd.HW.forEach((h,k)=>{const ph=mod(R*1.3+k/4,1);h.setAttribute('transform',`translate(${180+k*45} ${1262-ph*26}) scale(.7)`);show(h,w?(1-ph)*.9:0);});
    /* kWh: kerja penuh 1 unit/dtk-skala, idle kecil */
    const on=Math.max(0,t-TON()),hard=sd.set===16?on:Math.min(on,T25()-TON())+Math.max(0,t-T25())*.15;
    sd.kwh.textContent=(hard*.05).toFixed(1).replace('.',',');
    show(sd.rem.parentNode,seg(t,B.setel,B.setel+.3));
    const cold=sd.set===16&&t>=B.lupa&&t<B.saran;show(sd.snow,cold?1:0);
    [...sd.snow.children].forEach((f,k)=>{const ph=mod(R*.25+k/7,1);f.setAttribute('transform',`translate(${60+k*65} ${760+ph*440}) rotate(${R*60+k*20})`);});
    const hi=(t>=B.beda&&t<B.r3&&sd.set===16)||(t>=B.saran&&t<B.q&&sd.set===25);sd.wall.setAttribute('stroke',hi?sd.col:'none');sd.wall.setAttribute('stroke-width',hi?10:0);});
  const ok=bk(seg(t,B.saran+.4,B.saran+.9))*(1-seg(t,B.q-.2,B.q));show(okB,ok>0?1:0);okB.setAttribute('transform',`translate(${540+440} 790) scale(${ok})`);
  /* grafik */
  show(gr,seg(t,B.r1,B.r1+.4)*(1-seg(t,B.r3-.3,B.r3)));
  const now=clamp(t,B.setel,B.r3);let a='',b='';for(let s=B.setel;s<=now;s+=.2){const x=gx(s);a+=(a?' L':'M')+`${x} ${gy(temp(s,16))}`;b+=(b?' L':'M')+`${x} ${gy(temp(s,25))-4}`;}c16.setAttribute('d',a);c25.setAttribute('d',b);
  /* gempa pembuka: kamar panas = shimmer */
  SIDES.forEach(sd=>sd.g.setAttribute('transform',`translate(${sd.x+(t<B.setel?Math.sin(R*30+sd.x)*2:0)} 0)`));}

Object.assign(RENDER,{rooms:renderRooms});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tPanas',.1,B.setel-.25,.1);say('#tAB',B.setel,B.angka-.25);say('#tNgebut',B.angka,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.target,B.r2-.3);ronde(2,B.r2,B.beda,B.r3-.3);ronde(3,B.r3,B.sanggup,B.q-.3);
say('#tTarget',B.target,B.penuh-.25);say('#tPenuh',B.penuh,B.sama-.25);say('#tSama',B.sama,B.r2-.3);
say('#tBeda',B.beda,B.kompresor-.25);say('#tKomp',B.kompresor,B.boros-.25);slam('#tBoros',B.boros,B.r3-.3);
say('#tSanggup',B.sanggup,B.lupa-.25);say('#tLupa',B.lupa,B.saran-.25);say('#tSaran',B.saran,B.q-.3);
say('#tTim',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('rect',{x:-110,y:-34,width:220,height:68,rx:16,fill:'#e6edf3'},g);S('rect',{x:-90,y:16,width:180,height:7,rx:3,fill:'#9fb3c6'},g);TXT(g,'25°',0,10,40,'#0c192a');
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1380)`);}};}});
