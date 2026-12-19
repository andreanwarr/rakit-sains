/* ===== 23 Senna vs Hamilton — adegan. Waktu dari B. Mint = Senna, amber = Hamilton ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const LX=290,RX=790;
/* mobil F1 tampak samping, generik; titik (0,0) = tanah tengah mobil, menghadap kanan */
function f1(p,col){const g=S('g',{},p);
  S('path',{d:'M-210 -40 L-200 -88 L-170 -88 L-160 -52 L-60 -58 L-20 -84 L40 -84 L70 -58 L170 -48 L215 -30 L215 -18 L-210 -18 Z',fill:col},g);
  S('path',{d:'M-215 -100 L-160 -100 L-160 -88 L-215 -88 Z',fill:col},g);S('rect',{x:180,y:-30,width:50,height:10,fill:col},g);
  S('ellipse',{cx:10,cy:-90,rx:26,ry:20,fill:'#0c192a'},g);S('path',{d:'M-20 -84 Q10 -112 40 -84',stroke:'#cfdbe6','stroke-width':6,fill:'none'},g);
  const W=[-130,130].map(x=>{const w=S('g',{transform:`translate(${x} -30)`},g);S('circle',{r:42,fill:'#111'},w);S('circle',{r:20,fill:GREY},w);S('rect',{x:-4,y:-20,width:8,height:40,fill:'#111'},w);return w;});
  return{g,spin(a){W.forEach((w,i)=>w.setAttribute('transform',`translate(${[-130,130][i]} -30) rotate(${a})`));}};}
function trophy(p,col){const g=S('g',{},p);S('path',{d:'M-30 -70 L30 -70 Q30 -20 0 -10 Q-30 -20 -30 -70 Z',fill:col},g);S('path',{d:'M-30 -60 q-22 2 -18 22 q4 14 22 10 M30 -60 q22 2 18 22 q-4 14 -22 10',stroke:col,'stroke-width':6,fill:'none'},g);S('rect',{x:-6,y:-12,width:12,height:16,fill:col},g);S('rect',{x:-22,y:4,width:44,height:12,rx:3,fill:col},g);return g;}

const gd=$('#gdCam');
S('rect',{x:-100,y:1330,width:1300,height:700,fill:'#1d2630'},gd);
const kerb=S('g',{},gd);for(let i=0;i<14;i++)S('rect',{x:i*90-60,y:1330,width:45,height:16,fill:i%2?INK:RED},kerb);
const lane=S('g',{},gd);for(let i=0;i<9;i++)S('rect',{x:i*160,y:1420,width:80,height:8,fill:INK,opacity:.5},lane);
const cS=f1(gd,MNT),cH=f1(gd,AMB);
const vs=TXT(gd,'VS',540,1260,130,INK);
const head=S('g',{},gd);TXT(head,'SENNA',LX,800,70,MNT);TXT(head,'HAMILTON',RX,800,70,AMB);S('rect',{x:538,y:760,width:4,height:470,fill:'#2b4157'},head);
/* ronde 1: piala */
const r1=S('g',{},gd);const TRS=[],TRH=[];
for(let i=0;i<3;i++){const t=trophy(r1,MNT);TRS.push(t);}
for(let i=0;i<7;i++){const t=trophy(r1,AMB);TRH.push(t);}
const schu=S('g',{},r1);S('rect',{x:600,y:1150,width:380,height:64,rx:14,fill:'rgba(6,16,28,.85)',stroke:GREY,'stroke-width':3},schu);LBL(schu,'Schumacher juga 7×',790,1192,32,INK);
/* ronde 2: angka */
const r2=S('g',{},gd);
function stat(p,x,y,lbl,col){const g=S('g',{},p);LBL(g,lbl,x,y,34,GREY);const v=TXT(g,'0',x,y+120,110,col);return{g,v};}
const sW=stat(r2,LX-110,860,'menang',MNT),sP=stat(r2,LX+110,860,'pole',MNT),hW=stat(r2,RX-110,860,'menang',AMB),hP=stat(r2,RX+110,860,'pole',AMB);
const races=S('g',{},r2);LBL(races,'jumlah balapan',110,1040,34,GREY,'start');
S('rect',{x:110,y:1066,width:860,height:40,rx:20,fill:'#1d2e40'},races);const rbS=S('rect',{x:110,y:1066,height:40,rx:20,fill:MNT},races);const rvS=TXT(races,'',120,1150,54,MNT,'start');
S('rect',{x:110,y:1170,width:860,height:40,rx:20,fill:'#1d2e40'},races);const rbH=S('rect',{x:110,y:1170,height:40,rx:20,fill:AMB},races);const rvH=TXT(races,'',960,1150,54,AMB,'end');
const stop94=S('g',{},races);S('path',{d:'M0 -20 V60',stroke:RED,'stroke-width':8},stop94);S('rect',{x:12,y:-8,width:130,height:50,rx:12,fill:RED},stop94);TXT(stop94,'1994',77,31,40,'#0c192a');
/* ronde 3: persentase + Monaco */
const r3=S('g',{},gd);
function donut(x,col){const g=S('g',{transform:`translate(${x} 1000)`},r3);S('circle',{r:150,fill:'none',stroke:'#1d2e40','stroke-width':40},g);const a=S('path',{fill:'none',stroke:col,'stroke-width':40,'stroke-linecap':'butt'},g);const v=TXT(g,'',0,30,96,col);LBL(g,'start terdepan',0,90,28,GREY);return{g,a,v};}
const dS=donut(LX,MNT),dH=donut(RX,AMB);
function arcD(p){const a=p*Math.PI*2;return p<=0?'':`M0 -150 A150 150 0 ${a>Math.PI?1:0} 1 ${Math.sin(a)*150} ${-Math.cos(a)*150}`;}
const mon=S('g',{},r3);const MO=[];for(let i=0;i<6;i++)MO.push(trophy(mon,MNT));
const monL=LBL(mon,'Monaco',LX,1235,34,MNT);
const p1=S('g',{},gd);S('rect',{x:-210,y:-50,width:420,height:100,rx:22,fill:AMB},p1);TXT(p1,'+1 HAMILTON',0,22,62,'#0c192a');

function renderGrid(t){
  const duel=t<B.r1||t>=B.q;
  const drive=duel?0:1;
  cS.spin(R*(duel?40:600));cH.spin(R*(duel?40:600));
  if(duel){const u=t<B.r1?eo(seg(t,0,1.2)):eo(seg(t,B.q,B.q+1));
    cS.g.setAttribute('transform',`translate(${lerp(-300,300,u)} 1335) scale(1.05)`);cH.g.setAttribute('transform',`translate(${lerp(1380,780,u)} 1335) scale(-1.05 1.05)`);}
  else{cS.g.setAttribute('transform',`translate(${300+Math.sin(R*1.3)*30} 1335) scale(.85)`);cH.g.setAttribute('transform',`translate(${780+Math.sin(R*1.1+1)*30} 1335) scale(.85)`);}
  lane.setAttribute('transform',`translate(${-mod(R*900*drive,160)} 0)`);kerb.setAttribute('transform',`translate(${-mod(R*900*drive,180)} 0)`);
  show(vs,duel?seg(t,.6,1):0);
  show(head,duel?0:seg(t,B.r1+.6,B.r1+1));
  /* r1 */
  const on1=t>=B.r1&&t<B.r2;show(r1,on1?1:0);
  TRS.forEach((tr,i)=>{const k=bk(seg(t,B.s3+.2+i*.18,B.s3+.6+i*.18));show(tr,k>0?1:0);tr.setAttribute('transform',`translate(${LX-110+i*110} 1000) scale(${1.3*k})`);});
  TRH.forEach((tr,i)=>{const k=bk(seg(t,B.h7+.2+i*.14,B.h7+.6+i*.14));show(tr,k>0?1:0);tr.setAttribute('transform',`translate(${RX-165+(i%4)*110} ${i<4?960:1100}) scale(${1.1*k})`);});
  show(schu,seg(t,B.h7+1.6,B.h7+2));
  const pb=bk(seg(t,B.p1+.2,B.p1+.7))*(1-seg(t,B.r2-.2,B.r2));show(p1,pb>0?1:0);p1.setAttribute('transform',`translate(540 1250) scale(${pb})`);
  /* r2 */
  const on2=t>=B.r2&&t<B.r3;show(r2,on2?1:0);
  show(sW.g,seg(t,B.s41,B.s41+.3));show(sP.g,seg(t,B.s41,B.s41+.3));show(hW.g,seg(t,B.h100,B.h100+.3));show(hP.g,seg(t,B.h100,B.h100+.3));
  sW.v.textContent=Math.round(lerp(0,41,eo(seg(t,B.s41+.2,B.s41+1.4))));sP.v.textContent=Math.round(lerp(0,65,eo(seg(t,B.s41+.8,B.s41+2))));
  const hw=lerp(0,100,eo(seg(t,B.h100+.2,B.h100+1.4))),hp=lerp(0,100,eo(seg(t,B.h100+.8,B.h100+2)));hW.v.textContent=Math.round(hw)+(hw>99?'+':'');hP.v.textContent=Math.round(hp)+(hp>99?'+':'');
  show(races,seg(t,B.h400,B.h400+.3));
  const rh=lerp(0,400,eo(seg(t,B.h400+.2,B.h400+1.6))),rs=lerp(0,162,eo(seg(t,B.s160,B.s160+1.2)));
  rbH.setAttribute('width',860*rh/420);rvH.textContent='Hamilton '+Math.round(rh)+(rh>399?'+':'');rbS.setAttribute('width',Math.max(0,860*rs/420));rvS.textContent=rs>1?'Senna ±'+Math.round(rs/10)*10:'';
  show(stop94,t>B.s160+1.2&&on2?1:0);stop94.setAttribute('transform',`translate(${110+860*162/420} 1046)`);
  /* r3 */
  const on3=t>=B.r3&&t<B.q;show(r3,on3?1:0);
  const ps=lerp(0,.40,eo(seg(t,B.s40+.2,B.s40+1.4))),ph=lerp(0,.25,eo(seg(t,B.h25+.2,B.h25+1.4)));
  const mono=t>=B.monaco;show(dS.g,seg(t,B.s40,B.s40+.3)*(1-seg(t,B.monaco-.2,B.monaco+.2)));show(dH.g,seg(t,B.h25,B.h25+.3));
  dS.a.setAttribute('d',arcD(ps));dS.v.textContent=Math.round(ps*100)+'%';dH.a.setAttribute('d',arcD(ph));dH.v.textContent=Math.round(ph*100)+'%';
  MO.forEach((tr,i)=>{const k=bk(seg(t,B.monaco+.3+i*.15,B.monaco+.7+i*.15));show(tr,mono&&k>0?1:0);tr.setAttribute('transform',`translate(${LX-110+(i%3)*110} ${i<3?960:1110}) scale(${1.1*k})`);});
  show(monL,mono?seg(t,B.monaco+.8,B.monaco+1.2):0);}

Object.assign(RENDER,{grid:renderGrid});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.siapa-.25,.1);say('#tFan',B.lawan+.6,B.siapa-.25);
say('#tSiapa',B.siapa,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.s3,B.r2-.3);ronde(2,B.r2,B.s41,B.r3-.3);ronde(3,B.r3,B.s40,B.q-.3);
say('#tS3',B.s3,B.h7-.25);say('#tH7',B.h7,B.p1-.25);pop('#tSchu',B.h7+1.2,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tS41',B.s41,B.h100-.25);say('#tH100',B.h100,B.h400-.25);say('#tH400',B.h400,B.s160-.25);say('#tS160',B.s160,B.r3-.3);
say('#tS40',B.s40,B.h25-.25);say('#tH25',B.h25,B.monaco-.25);say('#tMonaco',B.monaco,B.q-.3);pop('#tSempit',B.monaco+1.4,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=f1(layer,MNT),b=f1(layer,AMB);
  return{update(p){const x=lerp(-300,1500,p);a.spin(p*3000);b.spin(p*3000);a.g.setAttribute('transform',`translate(${x} 1400) scale(.45)`);b.g.setAttribute('transform',`translate(${x-230} 1400) scale(.45)`);}};}});
