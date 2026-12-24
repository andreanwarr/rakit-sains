/* ===== 58 Kereta Ngerem Mendadak ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const lok=(p)=>{const g=G(p);PA(g,'M-300 -150 L190 -150 Q270 -140 300 -30 L300 10 L-300 10 Z',INK);B4(g,-300,-60,596,26,RED);PA(g,'M180 -134 Q240 -128 264 -70 L180 -70 Z',NAV);for(let i=0;i<5;i++)B4(g,-280+i*88,-128,60,48,NAV,{rx:8});const w=[];for(const x of[-230,-150,150,230]){const r=G(g);C(r,0,0,34,'#10161e',{stroke:STL,'stroke-width':9});LN(r,'M0 0 V-26',GREY,7);w.push([r,x]);}return{g,rot(a){w.forEach(([r,x])=>r.setAttribute('transform',`translate(${x} 34) rotate(${a})`));}};};
const ger=(p,n)=>{const g=G(p);for(let i=0;i<n;i++){const x=-840-i*560;B4(g,x-0,-150,520,160,'#d5dde4',{rx:12});B4(g,x,-60,520,26,RED);for(let k=0;k<5;k++)B4(g,x+30+k*96,-128,64,48,NAV,{rx:8});[70,150,370,450].forEach(q=>C(g,x+q,34,34,'#10161e',{stroke:STL,'stroke-width':9}));B4(g,x+516,-20,30,14,STL);}return g;};
const rel=(p,y)=>{B4(p,-60,y+22,1200,200,'#3a332b');const b=[];for(let i=0;i<14;i++)b.push(B4(p,0,y+14,54,24,'#5d4a38'));B4(p,-60,y,1200,14,'#c9d3dc');return v=>b.forEach((e,i)=>e.setAttribute('x',1140-mod(v+i*90,1260)));};
const tiang=(p,y)=>{const T=[0,1,2].map(()=>{const g=G(p);B4(g,-7,-460,14,460,'#35506b');LN(g,'M0 -430 H90','#35506b',10);return g;});return v=>T.forEach((g,i)=>at(g,1240-mod(v*.7+i*480,1440),y));};
const perc=(p,n=40)=>{const A=[];for(let i=0;i<n;i++)A.push(LN(p,'M0 0 L-34 -8','#ffd36b',7));return(xs,y,o)=>A.forEach((e,i)=>{const q=mod(R*3.4+rnd(i),1);at(e,xs[i%xs.length]-q*220*(.4+rnd(i+3)),y-Math.sin(q*3.1)*110*rnd(i+9),1);show(e,o*(1-q));});};
/* pembuka */
const op=$('#openCam');const td=tiang(op,1300);const rl=rel(op,1300);const gb=ger(op,1);const L=lok(op);const pc=perc(op);const sp=TXT(op,'',270,850,170,RED);const js=TXT(op,'',810,850,120,AMB);LBL(op,'km/jam',270,905,42,GREY);const jl=LBL(op,'udah jalan',810,905,42,GREY);
function rOpen(t){const T0=1.0,T1=B.berhenti+1.4;const u=t>=B.kok?1:seg(t,T0,T1);const v=1-u;const d=t<T0?1500*(R):1500*T0+1500*(T1-T0)*(u-u*u/2);td(d);rl(d);at(L.g,700+(v>0?Math.sin(R*40)*3:0),1264,1);at(gb,700+(v>0?Math.sin(R*40)*3:0),1264,1);L.rot(d*.8);pc([470,550,850,930],1296,t>=T0&&v>.02?1:0);sp.textContent=String(Math.round(120*v));js.textContent=Math.round(800*(2*u-u*u))+' m';}
/* berat */
const br=$('#berCam');const Lb=G(br);const tb=lok(Lb),gg=ger(Lb,3);at(gg,0,0);const st=TXT(br,'',540,1130,210,AMB);const gj=[];for(let i=0;i<20;i++){const g=G(br);S('ellipse',{cx:0,cy:0,rx:34,ry:22,fill:GREY},g);C(g,34,-10,14,GREY);LN(g,'M46 -4 Q58 10 50 22',GREY,7);[-18,14].forEach(x=>B4(g,x,14,11,20,GREY));at(g,130+(i%10)*92,1230+Math.floor(i/10)*86,1);gj.push(g);}const gl=LBL(br,'',540,1405,44,GREY);
function rBer(t){at(Lb,lerp(800,900,mod(R*.12,1)),860,.42);st.textContent=Math.round(600*eo(seg(t,B.ton,B.ton+1.4)))+' ton';gj.forEach((g,i)=>show(g,seg(t,B.ton+.6+i*.05,B.ton+.7+i*.05)));gl.textContent=t>B.ton+.6?'setara ±120 gajah':'';}
/* licin */
const lc=$('#licCam');const rd=G(lc);C(rd,0,0,300,'#7d8a96',{stroke:'#c9d3dc','stroke-width':30});C(rd,0,0,90,'#35506b');for(let i=0;i<5;i++)B4(rd,-16,-280,32,190,'#93a3b1',{transform:`rotate(${i*72})`});B4(lc,-60,1312,1200,60,'#c9d3dc');B4(lc,-60,1372,1200,30,'#93a3b1');const kn=LN(lc,'M-60 0 H60',RED,14);const kl=LBL(lc,'nempelnya cuma seuprit',540,1290,44,RED);const kl2=[0,1,2].map(i=>LN(lc,'',SKY,9));const lg=[];
function rLic(t){at(rd,540+Math.sin(R*2)*20,985,1,t<B.baja?R*200:-R*20);at(kn,540,1318);show(kl,0);kl2.forEach((e,i)=>{const p=mod(R*1.5+i/3,1);e.setAttribute('d',`M${300-p*160} ${1240+i*22} H${200-p*160}`);show(e,1-p);});}
/* nggak barengan */
const nb=$('#nbCam');const rl2=rel(nb,1240);const GB=[0,1,2,3].map(i=>{const g=G(nb);B4(g,-120,-120,240,120,i==3?INK:'#d5dde4',{rx:12});B4(g,-120,-52,240,20,RED);for(let k=0;k<3;k++)B4(g,-96+k*70,-102,48,36,NAV,{rx:6});[-70,70].forEach(x=>C(g,x,14,24,'#10161e',{stroke:STL,'stroke-width':7}));return g;});const wr=G(nb);PA(wr,'M0 -80 L84 66 L-84 66 Z',RED);TXT(wr,'!',0,50,110,INK);at(wr,540,900);
function rNb(t){const u=seg(t,B.gelin-.9,B.gelin+.3);rl2(700*(R-B.m3)*(1-u*.6));GB.forEach((g,i)=>{const s=[1,-1,1,0][i];at(g,140+i*262+(i<3?u*[46,24,8][i]:0),1204-Math.abs(s)*u*[26,60,34,0][i],1,s*u*[9,17,13,0][i]+(u?0:Math.sin(R*20+i)*.4));});show(wr,u>.5&&mod(R,.5)<.35?1:0);}
/* perlintasan */
const pl=$('#perCam');const td3=tiang(pl,1160);const rl3=rel(pl,1160);const g3=ger(pl,2);const L3=lok(pl);B4(pl,-60,1220,1200,300,'#2b3541');const pt=G(pl);B4(pt,-16,-330,32,330,INK);const lp=[-46,46].map(x=>C(pt,x,-350,34,RED));LN(pt,'M-70 -470 L70 -400 M70 -470 L-70 -400',INK,20);at(pt,930,1300);const pal=G(pl);for(let i=0;i<9;i++)B4(pal,-i*96-96,-14,96,28,i%2?RED:INK);at(pal,930,1190);const mt=G(pl);C(mt,-60,0,34,'#10161e',{stroke:STL,'stroke-width':9});C(mt,60,0,34,'#10161e',{stroke:STL,'stroke-width':9});LN(mt,'M-60 0 L-20 -44 L36 -44 L60 0 M36 -44 L52 -92',MNT,14);const om=orang(mt,AMB);at(om,-6,-84,.8);at(mt,420,1345,1.15);
function rPer(t){td3(1500*R);rl3(1500*R);const x=mod((R-B.maka)*1100+600,2900);at(L3.g,x,1124,1);at(g3,x,1124,1);L3.rot(R*900);lp.forEach((l,i)=>show(l,mod(R*2+i*.5,1)<.5?1:.25));}
Object.assign(RENDER,{open:rOpen,ber:rBer,lic:rLic,nb:rNb,per:rPer});
tag(1,B.m1,9999,B.m2-.3);tag(2,B.m2,9999,B.m3-.3);tag(3,B.m3,9999,B.maka-.3);
slam('#x0',0.,B.rem-.25,.05);slam('#x1',B.rem,B.berhenti-.25);slam('#x2',B.berhenti,B.kok-.25);slam('#x3',B.kok,B.m1-.25);say('#x4',B.ton,B.m2-.25);say('#x5',B.baja,B.m3-.25);say('#x6',B.m3+1.2,B.maka-.25);slam('#x7',B.maka,B.q-.25);slam('#x8',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);PA(g,'M-90 -40 L50 -40 Q86 -34 92 20 L-90 20 Z',INK);B4(g,-90,-8,180,10,RED);[-56,46].forEach(x=>C(g,x,26,13,'#10161e',{stroke:STL,'stroke-width':5}));return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
