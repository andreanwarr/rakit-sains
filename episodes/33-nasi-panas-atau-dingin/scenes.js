/* ===== 33 Nasi panas (amber, kiri) atau dingin (mint, kanan) ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',COLD='#6fb8ff',RICE='#f4f1e8';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
function bowl(p,col){const g=S('g',{},p);S('path',{d:'M-170 -60 Q-100 -150 0 -150 Q100 -150 170 -60 Z',fill:RICE},g);
  for(let i=0;i<26;i++){const cx=-110+rnd(i)*220,cy=-75-rnd(i+40)*55*(1-Math.abs(cx)/170);S('ellipse',{cx,cy,rx:9,ry:5,fill:'#e2dccb',transform:`rotate(${rnd(i+9)*180} ${cx} ${cy})`},g);}
  S('path',{d:'M-190 -60 H190 Q180 60 60 80 H-60 Q-180 60 -190 -60 Z',fill:col},g);S('rect',{x:-70,y:78,width:140,height:20,rx:8,fill:col},g);return g;}
/* ---------- bowls ---------- */
const bw=$('#bwCam');const L=bowl(bw,'#c86e3c'),Rb=bowl(bw,'#3d7f8c');
const steam=[];for(let i=0;i<5;i++)steam.push(S('path',{d:'M0 0 q20 -30 0 -60 q-20 -30 0 -60',stroke:INK,'stroke-width':9,fill:'none','stroke-linecap':'round'},bw));
const frost=S('g',{},bw);for(let i=0;i<6;i++){const f=S('g',{transform:`translate(${640+i*60} ${820+(i%2)*40})`},frost);for(let k=0;k<3;k++)S('rect',{x:-2,y:-16,width:4,height:32,fill:COLD,transform:`rotate(${k*60})`},f);}
const tL=TXT(bw,'90°C',290,1300,80,AMB),tR=TXT(bw,'4°C',790,1300,80,MNT);
function renderBowls(t){const fin=t>=B.q;const s=fin?.95+.05*Math.sin(R*4):1;
  L.setAttribute('transform',`translate(290 ${1120+(fin?Math.sin(R*3)*8:0)}) scale(${s})`);Rb.setAttribute('transform',`translate(790 ${1120+(fin?Math.sin(R*3+2)*8:0)}) scale(${fin?1.95-s:1})`);
  steam.forEach((p,i)=>{const ph=mod(R*.7+i/5,1);p.setAttribute('transform',`translate(${210+i*40} ${950-ph*140})`);show(p,(1-ph)*.7);});
  frost.setAttribute('opacity',.7+.3*Math.sin(R*2));show(tL,seg(t,.3,.8));show(tR,seg(t,1,1.5));
  bw.setAttribute('transform',`translate(540 1100) scale(${t<B.adu?lerp(1.12,1,seg(t,0,B.adu)):1}) translate(-540 -1100)`);}
/* ---------- starch: rantai pati ---------- */
const st=$('#stCam');S('rect',{x:90,y:660,width:900,height:520,rx:30,fill:'#0f2234',stroke:'#2b4a66','stroke-width':6},st);
const chains=[];for(let i=0;i<7;i++)chains.push(S('path',{stroke:RICE,'stroke-width':12,fill:'none','stroke-linecap':'round'},st));
const stLab=LBL(st,'',540,710,32,GREY);
const enz=S('g',{},st);const enzM=S('path',{fill:AMB},enz);const enzE=S('circle',{cx:10,cy:-14,r:5,fill:'#0c192a'},enz);
const bars=S('g',{},st);const BV=[[.64,'baru mateng'],[1.30,'dingin 10 jam'],[1.65,'kulkas 24 jam\n+ dihangatkan']];
const BR=BV.map((v,i)=>{const x=180+i*260;S('rect',{x,y:1260,width:200,height:2,fill:GREY},bars);const r=S('rect',{x:x+20,y:1260,width:160,height:0,rx:10,fill:i?MNT:AMB},bars);
  const tv=TXT(bars,'',x+100,1240,54,INK);v[1].split('\n').forEach((s,k)=>LBL(bars,s,x+100,1300+k*30,24,GREY));return{r,tv,v:v[0]};});
LBL(bars,'pati resisten (g/100 g)',540,1400,26,GREY);
function renderStarch(t){const al=seg(t,B.pati+.8,B.pati+3);
  chains.forEach((c,i)=>{let d='';for(let x=0;x<=1;x+=.05){const X=170+x*740,y0=760+i*60;const wav=(1-al)*Math.sin(x*12+i*2+R*1.5)*40*(1+i%3*.3);const Y=y0+wav*(1-al)+al*(0);d+=(d?' L':'M')+`${X} ${Y}`;}c.setAttribute('d',d);c.setAttribute('stroke',al>.9?MNT:RICE);});
  stLab.textContent=al<.5?'pati nasi panas: acak, gampang dicerna':'didinginkan: rapat, susah dicerna';
  const ex=lerp(-80,960,mod((t-B.pati)*.35,1)),ey=740+180;enz.setAttribute('transform',`translate(${ex} ${ey})`);const m=Math.abs(Math.sin(R*10))*.5;
  enzM.setAttribute('d',`M0 0 L${40*Math.cos(m)} ${-40*Math.sin(m)} A40 40 0 1 0 ${40*Math.cos(m)} ${40*Math.sin(m)} Z`);show(enz,t<B.riset?1:0);
  show(bars,seg(t,B.riset,B.riset+.4));BR.forEach((b,i)=>{const u=eo(seg(t,B.riset+.6+i*.9,B.riset+1.6+i*.9));b.r.setAttribute('height',b.v*200*u);b.r.setAttribute('y',1260-b.v*200*u);b.tv.setAttribute('y',1240-b.v*200*u);b.tv.textContent=u>.05?(b.v*u).toFixed(2).replace('.',','):'';});
  const up=t>=B.riset?1:0;[...st.children].slice(0,9).forEach(e=>{if(e!==bars)e.style.opacity=1-seg(t,B.riset,B.riset+.5)*.85;});st.setAttribute('transform',`translate(0 ${up?lerp(0,-60,seg(t,B.riset,B.riset+.5)):0})`);}
/* ---------- graph: gula darah ---------- */
const gr=$('#grCam');const gx0=170,gy0=1300,GW=780,GH=520;S('path',{d:`M${gx0} ${gy0-GH} V${gy0} H${gx0+GW}`,stroke:GREY,'stroke-width':4,fill:'none'},gr);
LBL(gr,'gula darah',gx0-10,gy0-GH-20,30,GREY,'start');LBL(gr,'jam setelah makan →',gx0+GW,gy0+50,28,GREY,'end');
const cH=S('path',{stroke:AMB,'stroke-width':10,fill:'none'},gr),cC=S('path',{stroke:MNT,'stroke-width':10,fill:'none'},gr);
const lH=LBL(gr,'nasi panas',0,0,30,AMB,'start'),lC=LBL(gr,'nasi dingin',0,0,30,MNT,'start');const dlt=TXT(gr,'−10–15%',0,0,60,MNT);
const curve=(x,k)=>{const u=x*6;return gy0-GH*.95*(k*Math.pow(u,2)*Math.exp(-u)/0.5413+ (1-k)*0)*1;};
const big=S('g',{},gr);const BB0=0;const BB=bowl(big,'#c86e3c'),BS=bowl(big,'#3d7f8c');
function renderGraph(t){const p=seg(t,B.r2+.3,B.respon+1.2);let a='',b='';for(let i=0;i<=80;i++){const x=i/80;if(x>p)break;const X=gx0+x*GW;a+=(a?' L':'M')+`${X} ${curve(x,1)}`;b+=(b?' L':'M')+`${X} ${curve(x,.87)}`;}
  cH.setAttribute('d',a);cC.setAttribute('d',b);const xp=.36,X=gx0+xp*GW;lH.setAttribute('x',X+30);lH.setAttribute('y',curve(xp,1)-10);lC.setAttribute('x',X+40);lC.setAttribute('y',curve(xp,.87)+44);show(lH,p>.4?1:0);show(lC,p>.4?1:0);
  show(dlt,seg(t,B.respon+.6,B.respon+1));dlt.setAttribute('x',gx0+GW*.8);dlt.setAttribute('y',gy0-GH*.62);
  const po=seg(t,B.porsi,B.porsi+.5);show(gr.firstChild,1);[cH,cC,lH,lC,dlt].forEach(e=>e.style.opacity=1-po*.85);show(big,po);
  BB.setAttribute('transform',`translate(330 1120) scale(${1.3})`);BS.setAttribute('transform',`translate(790 1160) scale(.7)`);}
/* ---------- safe: bakteri vs kulkas ---------- */
const sf=$('#sfCam');const plate=bowl(sf,'#8a96a3');plate.setAttribute('transform','translate(540 1180) scale(1.2)');
const clk=S('g',{transform:'translate(860 780)'},sf);S('circle',{r:80,fill:'#0f2234',stroke:INK,'stroke-width':6},clk);const hh=S('rect',{x:-4,y:-55,width:8,height:55,rx:4,fill:INK},clk),mm=S('rect',{x:-3,y:-70,width:6,height:70,rx:3,fill:AMB},clk);const clkT=LBL(clk,'',0,120,28,GREY);
const BAC=[];for(let i=0;i<40;i++){const g=S('g',{},sf);S('ellipse',{rx:14,ry:8,fill:'#8bd34a'},g);S('ellipse',{rx:6,ry:3,fill:'#4e8a25'},g);BAC.push({g,x:540+(rnd(i)-.5)*360,y:1060-rnd(i+7)*120,a:rnd(i+3)*180});}
const fr=S('g',{},sf);S('rect',{x:-190,y:-330,width:380,height:560,rx:30,fill:'#dde6ee',opacity:.18,stroke:COLD,'stroke-width':8},fr);LBL(fr,'KULKAS 4°C',0,-280,36,COLD);
for(let i=0;i<5;i++){const f=S('g',{transform:`translate(${-150+i*75} ${-220+(i%2)*30})`},fr);for(let k=0;k<3;k++)S('rect',{x:-2,y:-14,width:4,height:28,fill:COLD,transform:`rotate(${k*60})`},f);}
const ok=S('g',{},sf);S('circle',{r:56,fill:MNT},ok);S('path',{d:'M-26 0 l18 20 l34 -40',stroke:'#0c192a','stroke-width':12,fill:'none','stroke-linecap':'round'},ok);
function renderSafe(t){const kul=t>=B.kulkas,baru=t>=B.baru;const hrs=kul?0:lerp(0,8,seg(t,B.sisa,B.kulkas-.2));
  hh.setAttribute('transform',`rotate(${hrs*30})`);mm.setAttribute('transform',`rotate(${hrs*360})`);clkT.textContent=kul?'':Math.round(hrs)+' jam di meja';show(clk,kul?0:1);
  const n=kul?Math.round(lerp(40,4,seg(t,B.kulkas,B.kulkas+1))):Math.round(lerp(2,40,Math.pow(seg(t,B.sisa+.5,B.kulkas-.3),1.5)));if(baru){}
  BAC.forEach((b,i)=>{const on=i<n&&!baru;b.g.setAttribute('transform',`translate(${b.x+Math.sin(R*2+i)*6} ${b.y+Math.cos(R*2+i)*4}) rotate(${b.a}) scale(${on?1:0})`);});
  show(fr,kul&&!baru?seg(t,B.kulkas,B.kulkas+.4):0);fr.setAttribute('transform',`translate(540 1100) scale(${lerp(1.3,1,eo(seg(t,B.kulkas,B.kulkas+.5)))})`);
  const o=baru?bk(seg(t,B.baru+.3,B.baru+.8)):0;show(ok,o>0?1:0);ok.setAttribute('transform',`translate(820 820) scale(${o})`);}
Object.assign(RENDER,{bowls:renderBowls,starch:renderStarch,graph:renderGraph,safe:renderSafe});
/* ================= teks ================= */
function ronde(n,at,mv,out){const s='#rd'+n;
  tl.fromTo(s,{opacity:0,y:520,scale:.6},{opacity:1,y:520,scale:1.6,duration:.45,ease:'back.out(2)'},at);
  tl.to(s,{y:0,scale:1,duration:.5,ease:'power3.inOut'},Math.max(at+.9,mv-.45));tl.to(s,{opacity:0,y:-30,duration:.3},out);}
say('#tAB',.1,B.katanya-.25,.1);say('#tKata',B.katanya,B.adu-.25);slam('#tAdu',B.adu,B.r1-.3);
ronde(1,B.r1,B.pati,B.r2-.3);ronde(2,B.r2,B.jangan,B.r3-.3);ronde(3,B.r3,B.sisa,B.q-.3);
say('#tPati',B.pati,B.riset-.25);say('#tRiset',B.riset,B.pd-.25);slam('#tPd',B.pd,B.r2-.3);
say('#tJangan',B.jangan,B.respon-.25);say('#tRespon',B.respon,B.porsi-.25);slam('#tPorsi',B.porsi,B.r3-.3);
say('#tSisa',B.sisa,B.kulkas-.25);say('#tKulkas',B.kulkas,B.baru-.25);say('#tBaru',B.baru,B.q-.3);
say('#tTim',B.q,ENDCARD_AT-.3);pop('#tKomen',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=bowl(layer,'#3d7f8c');return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} 1370) scale(.45)`);}};}});
