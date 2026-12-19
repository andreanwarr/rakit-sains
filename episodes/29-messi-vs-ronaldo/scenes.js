/* ===== 29 Messi vs Ronaldo — adegan. Mint = Messi, amber = Ronaldo. Tanpa wajah/logo: jersey bernomor ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',GOLD='#f2c14e';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const LX=290,RX=790;
function jersey(p,base,stripe,num,numCol){const g=S('g',{},p);const d='M-90 -150 L-40 -175 Q0 -150 40 -175 L90 -150 L140 -95 L100 -60 L80 -80 L80 30 L-80 30 L-80 -80 L-100 -60 L-140 -95 Z';
  S('path',{d,fill:base},g);if(stripe){const cp='jc'+Math.round(Math.random()*1e7);const c=S('clipPath',{id:cp},defs);S('path',{d},c);const st=S('g',{'clip-path':`url(#${cp})`},g);[-60,0,60].forEach(x=>S('rect',{x:x-14,y:-180,width:28,height:220,fill:stripe},st));}
  S('path',{d,fill:'none',stroke:'#0c192a','stroke-width':5},g);TXT(g,String(num),0,0,110,numCol);return g;}
function cup(p,col){const g=S('g',{},p);S('path',{d:'M-30 -80 Q-50 -40 -14 -14 L-10 10 L10 10 L14 -14 Q50 -40 30 -80 Z',fill:col},g);S('rect',{x:-26,y:10,width:52,height:14,rx:4,fill:col},g);return g;}
function bdo(p){const g=S('g',{},p);S('circle',{r:28,fill:GOLD},g);S('path',{d:'M-28 0 H28 M0 -28 V28',stroke:'#b8902d','stroke-width':4},g);S('rect',{x:-20,y:28,width:40,height:14,rx:3,fill:'#b8902d'},g);return g;}

const pt=$('#ptCam');
S('rect',{x:-100,y:1310,width:1300,height:700,fill:'#2f6b45'},pt);for(let i=0;i<8;i++)S('rect',{x:i*160-80,y:1310,width:80,height:700,fill:'#2a6140'},pt);
S('rect',{x:-100,y:1310,width:1300,height:8,fill:INK,opacity:.8},pt);
const jM=jersey(pt,'#8fd0f0','#f3f7f9',10,'#0c192a'),jR=jersey(pt,'#c0392b',null,7,INK);
const vs=TXT(pt,'VS',540,1180,130,INK);
const head=S('g',{},pt);TXT(head,'MESSI',LX,790,70,MNT);TXT(head,'RONALDO',RX,790,70,AMB);S('rect',{x:538,y:750,width:4,height:470,fill:'#2b4157'},head);
/* ronde 1 */
const r1=S('g',{},pt);
function ring(x,col){const g=S('g',{transform:`translate(${x} 1000)`},r1);S('circle',{r:150,fill:'none',stroke:'#1d2e40','stroke-width':36},g);const a=S('path',{fill:'none',stroke:col,'stroke-width':36},g);const v=TXT(g,'0',0,30,100,col);LBL(g,'gol resmi',0,80,28,GREY);return{g,a,v};}
const gM=ring(LX,MNT),gR=ring(RX,AMB);const k1000=LBL(r1,'target 1.000',RX,820,28,GREY);
const tn=S('g',{},r1);S('rect',{x:RX-160,y:1160,width:320,height:70,rx:16,fill:'rgba(6,16,28,.9)',stroke:AMB,'stroke-width':4},tn);LBL(tn,'146 gol timnas 🏆',RX,1206,34,AMB);
function arcD(p){const a=p*Math.PI*2;return p<=0?'':`M0 -150 A150 150 0 ${a>Math.PI?1:0} 1 ${Math.sin(a)*150} ${-Math.cos(a)*150}`;}
/* ronde 2 */
const r2=S('g',{},pt);
function pair(y,lbl,vm,vr,max,fmt){const g=S('g',{},r2);LBL(g,lbl,540,y,34,GREY);
  const bm=S('rect',{x:110,y:y+24,height:40,rx:20,fill:MNT},g),br=S('rect',{x:110,y:y+80,height:40,rx:20,fill:AMB},g);
  const tm=TXT(g,'',128,y+57,36,'#0c192a','start'),tr=TXT(g,'',128,y+113,36,'#0c192a','start');return{g,bm,br,tm,tr,vm,vr,max,fmt};}
const P1=pair(850,'gol per pertandingan',.79,.74,.85,v=>v.toFixed(2).replace('.',',')),P2=pair(1060,'assist',468,309,500,v=>'±'+Math.round(v));
/* ronde 3 */
const r3=S('g',{},pt);const BM=[],BR=[];for(let i=0;i<8;i++)BM.push(bdo(r3));for(let i=0;i<5;i++)BR.push(bdo(r3));
const wc=S('g',{},r3);const wcM=cup(wc,GOLD);LBL(wc,'2022 ✓',LX,1235,34,MNT);const noR=S('g',{},wc);S('circle',{cx:RX,cy:1110,r:60,fill:'none',stroke:RED,'stroke-width':8},noR);S('path',{d:`M${RX-40} ${1070} L${RX+40} ${1150}`,stroke:RED,'stroke-width':8},noR);LBL(noR,'belum pernah',RX,1235,34,RED);
const fin=S('g',{},r3);S('rect',{x:LX-170,y:860,width:340,height:80,rx:16,fill:'rgba(6,16,28,.92)',stroke:RED,'stroke-width':4},fin);LBL(fin,'final 2026: 0–1',LX,912,38,RED);
function badge(col,txt){const g=S('g',{},pt);S('rect',{x:-210,y:-50,width:420,height:100,rx:22,fill:col},g);TXT(g,txt,0,22,62,'#0c192a');return g;}
const p1=badge(AMB,'+1 RONALDO'),p2=badge(MNT,'+1 MESSI');

function renderPitch(t){
  const duel=t<B.r1||t>=B.q, R1=t>=B.r1&&t<B.r2, R2=t>=B.r2&&t<B.r3, R3=t>=B.r3&&t<B.q;
  if(duel){const u=t<B.r1?eo(seg(t,0,1.2)):eo(seg(t,B.q,B.q+1));jM.setAttribute('transform',`translate(${lerp(-300,300,u)} ${1180+Math.sin(R*2)*6}) scale(1.25)`);jR.setAttribute('transform',`translate(${lerp(1380,780,u)} ${1180+Math.sin(R*2+1)*6}) scale(1.25)`);}
  else{jM.setAttribute('transform',`translate(${LX} 1380) scale(.55)`);jR.setAttribute('transform',`translate(${RX} 1380) scale(.55)`);}
  show(vs,duel?seg(t,.6,1):0);show(head,duel?0:seg(t,B.r1+.6,B.r1+1));
  show(r1,R1?1:0);
  const vr=lerp(0,990,eo(seg(t,B.r1000+.2,B.r1000+1.6))),vm=lerp(0,937,eo(seg(t,B.m930+.2,B.m930+1.6)));
  show(gR.g,seg(t,B.r1000,B.r1000+.3));gR.a.setAttribute('d',arcD(vr/1000*.999));gR.v.textContent=Math.round(vr);show(k1000,seg(t,B.r1000+1.6,B.r1000+2));
  show(gM.g,seg(t,B.m930,B.m930+.3));gM.a.setAttribute('d',arcD(vm/1000));gM.v.textContent=Math.round(vm);
  show(tn,seg(t,B.timnas+.3,B.timnas+.7));
  show(r2,R2?1:0);[[P1,B.rata],[P2,B.assist]].forEach(([p,a])=>{show(p.g,seg(t,a,a+.3));const u=eo(seg(t,a+.3,a+1.5));p.bm.setAttribute('width',860*p.vm/p.max*u);p.br.setAttribute('width',860*p.vr/p.max*u);p.tm.textContent='Messi '+p.fmt(p.vm*u);p.tr.textContent='Ronaldo '+p.fmt(p.vr*u);});
  show(r3,R3?1:0);const bOn=t<B.wc;
  BM.forEach((b,i)=>{const k=bk(seg(t,B.ballon+.3+i*.12,B.ballon+.7+i*.12));show(b,bOn&&k>0?1:0);b.setAttribute('transform',`translate(${LX-150+(i%4)*100} ${i<4?940:1070}) scale(${1.3*k})`);});
  BR.forEach((b,i)=>{const k=bk(seg(t,B.ballon+1.4+i*.12,B.ballon+1.8+i*.12));show(b,bOn&&k>0?1:0);b.setAttribute('transform',`translate(${RX-100+(i%3)*100} ${i<3?940:1070}) scale(${1.3*k})`);});
  show(wc,t>=B.wc?seg(t,B.wc,B.wc+.3):0);wcM.setAttribute('transform',`translate(${LX} 1150) scale(${1.6*bk(seg(t,B.wc+.2,B.wc+.7))})`);show(noR,seg(t,B.wc+1.6,B.wc+2));
  show(fin,t>=B.final?seg(t,B.final+.6,B.final+1):0);
  [[p1,B.p1,B.r2-.3],[p2,B.p2,B.r3-.3]].forEach(([b,a0,a1])=>{const k=bk(seg(t,a0+.2,a0+.7))*(1-seg(t,a1-.2,a1));show(b,k>0?1:0);b.setAttribute('transform',`translate(540 1250) scale(${k})`);});}

Object.assign(RENDER,{pitch:renderPitch});

/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tVs',.1,B.angka-.25,.1);say('#tDebat',B.debat,B.angka-.25);
say('#tAngka',B.angka,B.adu-.25);pop('#tTahan',B.tahan,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.r1000,B.r2-.3);ronde(2,B.r2,B.rata,B.r3-.3);ronde(3,B.r3,B.ballon,B.q-.3);
say('#tR1000',B.r1000,B.timnas-.25);say('#tTimnas',B.timnas,B.m930-.25);say('#tM930',B.m930,B.p1-.25);slam('#tP1',B.p1,B.r2-.3);
say('#tRata',B.rata,B.assist-.25);say('#tAssist',B.assist,B.p2-.25);slam('#tP2',B.p2,B.r3-.3);
say('#tBallon',B.ballon,B.wc-.25);say('#tWc',B.wc,B.final-.25);say('#tFinal',B.final,B.q-.3);
say('#tMenang',B.q,ENDCARD_AT-.3);pop('#tRame',B.rame,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);

endcard({at:ENDCARD_AT,makeHero(layer){const a=jersey(layer,'#8fd0f0','#f3f7f9',10,'#0c192a'),b=jersey(layer,'#c0392b',null,7,INK);
  return{update(p){const x=lerp(-300,1500,p);a.setAttribute('transform',`translate(${x} 1420) scale(.32)`);b.setAttribute('transform',`translate(${x-150} 1420) scale(.32)`);}};}});
