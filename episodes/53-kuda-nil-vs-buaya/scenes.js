/* ===== 53 Kuda Nil vs Buaya ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const NIL='#8d7a86',NIL2='#75636f',BUA='#5f8a4e',BUA2='#46693a';
const nil=(p)=>{const g=G(p);[-150,-60,70,150].forEach(x=>B4(g,x-28,60,56,110,NIL2,{rx:16}));S('ellipse',{cx:0,cy:0,rx:215,ry:128,fill:NIL},g);LN(g,'M-208 -20 Q-240 10 -226 50',NIL2,12);const h=G(g);const jw=G(h);PA(jw,'M0 14 Q90 20 150 24 Q196 40 186 78 Q120 104 40 84 Q-10 70 0 14 Z','#a5909c');B4(jw,120,6,16,28,INK,{rx:6});B4(jw,154,8,16,26,INK,{rx:6});const up=G(h);PA(up,'M-40 -80 Q30 -110 90 -70 Q150 -60 196 -34 Q214 4 176 22 Q80 34 -10 30 Q-60 0 -40 -80 Z',NIL);C(up,40,-62,11,NAV);C(up,172,-30,8,NIL2);C(up,-8,-94,22,NIL2);return{g,set(x,y,s,b,f=1){g.setAttribute('transform',`translate(${x} ${y}) scale(${s*f} ${s})`);h.setAttribute('transform','translate(170 -30)');up.setAttribute('transform',`rotate(${-b*42} -20 20)`);jw.setAttribute('transform',`rotate(${b*26} 0 20)`);}};};
const buaya=(p)=>{const g=G(p);const ek=PA(g,'',BUA);S('ellipse',{cx:0,cy:0,rx:170,ry:56,fill:BUA},g);for(let i=0;i<8;i++)PA(g,`M${-150+i*38} -44 l18 -34 l18 34 Z`,BUA2);[-100,80].forEach(x=>B4(g,x-18,30,60,40,BUA2,{rx:14}));const h=G(g);const jw=G(h);PA(jw,'M0 6 L230 10 Q250 26 226 36 L0 46 Z',BUA2);for(let i=0;i<7;i++)PA(jw,`M${70+i*22} 12 l8 -18 l8 18 Z`,INK);const up=G(h);PA(up,'M-20 -44 Q30 -62 60 -36 L236 -14 Q258 0 236 12 L0 14 Z',BUA);for(let i=0;i<7;i++)PA(up,`M${80+i*22} 10 l8 18 l8 -18 Z`,INK);C(up,30,-44,18,BUA2);C(up,34,-46,8,AMB);return{g,set(x,y,s,b,f=1){g.setAttribute('transform',`translate(${x} ${y}) scale(${s*f} ${s})`);ek.setAttribute('d',`M-130 -40 Q-260 ${-20+Math.sin(R*5)*30} -380 ${10+Math.sin(R*5+1)*40} Q-260 40 -130 44 Z`);h.setAttribute('transform','translate(140 0)');up.setAttribute('transform',`rotate(${-b*32} 0 10)`);jw.setAttribute('transform',`rotate(${b*10} 0 10)`);}};};
const air=(p,c,o)=>{const e=PA(p,'',c,{opacity:o});return(y,k)=>{let d=`M-60 2000 L-60 ${y}`;for(let x=-60;x<=1140;x+=36)d+=` L${x} ${y+Math.sin(x*.018+R*2.4+k)*10}`;e.setAttribute('d',d+' L1140 2000 Z');};};
/* duel */
const du=$('#duelCam');const w1=air(du,'#2c6a63',1);const N1=nil(du),B1=buaya(du);const w2=air(du,'#1f4f4a',.9);const cip=[];for(let i=0;i<16;i++)cip.push(C(du,0,0,10+rnd(i)*10,'#a9e0d6'));TXT(du,'KUDA NIL',290,1400,72,'#c4adb9');TXT(du,'BUAYA NIL',800,1400,72,'#8cc27a');
function rDuel(t){w1(1130,0);w2(1240,2);const p=mod(R+.1,2);const h=p<.18?eo(p/.18):p<.7?1-sm((p-.18)/.52):0;N1.set(250+h*50,1110,1.05,.35+.65*h);B1.set(840-h*60,1180,1.05,.3+.7*Math.abs(Math.sin(R*2)),-1);cip.forEach((c,i)=>{const q=p/.8,a=-3.14*(.1+.8*rnd(i));c.setAttribute('cx',545+Math.cos(a)*260*q);c.setAttribute('cy',1230+Math.sin(a)*420*q+520*q*q);show(c,q<1?1-q:0);});}
/* berat: jungkat-jungkit */
const br=$('#beratCam');const N2=nil(br),B2=buaya(br);const pl=G(br);B4(pl,-430,-12,860,26,INK,{rx:12});PA(br,'M540 1190 L620 1340 L460 1340 Z',AMB);const ln=TXT(br,'3 ton',270,800,110,'#d8c3ce'),lb=TXT(br,'< 600 kg',800,860,96,'#8cc27a');
function rBerat(t){const u=t<B.b600?0:0;const g=bk(seg(t,B.r1+.2,B.r1+1));const a=-13*g+Math.sin(R*3)*.6;at(pl,540,1190,1,a);const y=Math.sin(a*Math.PI/180)*290;N2.set(270,1190-y-150,.85,.1);B2.set(850,1190+y-62,.6,.15,-1);show(ln,seg(t,B.ton,B.ton+.2));show(lb,seg(t,B.b600,B.b600+.2));ln.setAttribute('y',800);lb.setAttribute('y',830);}
/* gigitan */
const gg=$('#gigCam');const N3=nil(gg),B3=buaya(gg);const pb=[[1190,'#8cc27a',800,1],[1190,'#c4adb9',400,2]].map(([y,c,w,k],i)=>{const g=G(gg);B4(g,140,1170+i*120,800,80,'#13283d',{rx:20});const b=B4(g,140,1170+i*120,0,80,c,{rx:20});const l=TXT(g,'',170,1232+i*120,64,NAV,'start');return{b,l,w};});
function rGig(t){const b=Math.abs(Math.sin(R*3.4));B3.set(330,860,.85,b);N3.set(850,900,.62,Math.abs(Math.sin(R*2.4)),-1);const u=eo(seg(t,B.psi,B.psi+1)),v=eo(seg(t,B.dua,B.dua+.7));pb[0].b.setAttribute('width',800*u);pb[1].b.setAttribute('width',400*v);pb[0].l.textContent=u>.3?'buaya ±3.700 PSI':'';pb[1].l.textContent=v>.5?'kuda nil ½-nya':'';}
/* kedeketan */
const dk=$('#dekCam');const w3=air(dk,'#2c6a63',1);const B5=buaya(dk);const N4=nil(dk),N5=nil(dk);const w4=air(dk,'#1f4f4a',.85);const an=TXT(dk,'anaknya',830,960,80,AMB);const pn=LN(dk,'M0 -60 V20 M-26 -8 L0 24 L26 -8',AMB,14);
function rDek(t){w3(1150,0);w4(1290,2);const a=t>=B.anak;const g=!a?Math.abs(Math.sin(R*3)):.1;N4.set(a?250:260,1110,1.2,a?.1:.25+.6*g);B5.set(a?lerp(620,560,Math.sin(R)*.5+.5):690+Math.sin(R*14)*8,a?1230:1130,a?.7:.8,a?.7:.5,a?1:-1);show(N5.g,a?1:0);N5.set(850,1190,.42,.1,-1);show(an,a?1:0);at(pn,830,1040+Math.sin(R*6)*10);show(pn,a?1:0);}
Object.assign(RENDER,{duel:rDuel,berat:rBerat,gig:rGig,dek:rDek});

slam('#x0',0.,B.sama-.25,.05);say('#x1',B.sama,B.pilih-.25);slam('#x2',B.pilih,B.r1-.25);say('#x3',B.r1,B.p1-.25);slam('#x4',B.p1,B.r2-.25);say('#x5',B.r2,B.p2-.25);slam('#x6',B.p2,B.tapi-.25);say('#x7',B.tapi,B.anak-.25);say('#x8',B.anak,B.q-.25);slam('#x9',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);S('ellipse',{cx:0,cy:0,rx:60,ry:34,fill:NIL},g);C(g,58,-10,30,NIL);B4(g,-40,20,20,24,NIL2);B4(g,20,20,20,24,NIL2);C(g,62,-20,5,NAV);return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
