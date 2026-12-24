/* ===== 54 Rem Depan atau Belakang ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const motor=(p)=>{const g=G(p);const bd=G(g);const rod=[-110,110].map(x=>{const w=G(g);C(w,0,0,56,'#0f1720',{stroke:STL,'stroke-width':14});for(let i=0;i<5;i++)LN(w,'M0 0 V-44',GREY,5,{transform:`rotate(${i*72})`});return{w,x};});LN(bd,'M-110 0 L-50 -70 L50 -74 L110 0 M50 -74 L84 -150 L48 -160',MNT,18);PA(bd,'M-90 -78 Q-30 -112 60 -84 L40 -46 L-60 -44 Z',MNT);const o=G(bd);C(o,10,-232,34,AMB);PA(o,'M-40 -88 Q-46 -190 8 -196 Q40 -190 30 -150 L78 -152 L78 -130 L20 -126 L14 -84 Z',AMB);B4(o,-30,-96,70,24,AMB,{rx:10});return{g,set(x,y,s,tilt,sp){g.setAttribute('transform',`translate(${x} ${y}) scale(${s})`);bd.setAttribute('transform',`rotate(${tilt} 110 0)`);rod.forEach((r,i)=>r.w.setAttribute('transform',`translate(${r.x} ${i==0?Math.sin(-tilt*.0174)*220*-1*-1:0}) rotate(${R*sp})`));}};};
const jalan=(p,y)=>{B4(p,-60,y,1200,260,'#2b3541');const L=[];for(let i=0;i<8;i++)L.push(B4(p,0,y+110,110,14,INK));return v=>L.forEach((l,i)=>l.setAttribute('x',1140-mod(v+i*170,1360)));};
/* pembuka */
const op=$('#openCam');const jl=jalan(op,1230);const M1=motor(op);const og=orang(op,RED);const an=[];for(let i=0;i<9;i++)an.push(B4(op,0,0,190,8,GREY,{rx:4,opacity:.7}));const sr=TXT(op,'!',860,1010,200,RED);const qs=[TXT(op,'depan?',800,880,90,MNT),TXT(op,'belakang?',270,850,90,AMB)];const skd=B4(op,0,1222,0,10,'#0c1118');
function rOpen(t){const br=t<B.kom?t>=.9:1;const v=br?1200*.9+500*eo(seg(t,.9,2.2)):R*1200;jl(v);const x=300+Math.sin(R*2)*6;M1.set(x,1200,1.15,br&&t<2.4?5+Math.sin(R*40)*.8:0,t<2.2?900:0);an.forEach((a,i)=>{a.setAttribute('x',1140-mod(R*1700+rnd(i)*1500,1500));a.setAttribute('y',760+rnd(i+4)*400);show(a,t<1.6?.7:0);});const w=eo(seg(t,-.2,.8));at(og,lerp(1150,850,w),1200,1.25,Math.sin(R*8)*(t<1?5:0));show(sr,t<B.depan&&mod(R,.4)<.28?1:0);qs.forEach((q,i)=>show(q,(t>=B.depan&&t<B.beda)||t>=B.q?1:0));}
/* adu jarak */
const jr=$('#jarCam');const LJ=[['belakang doang',55,AMB,'bel'],['depan doang',40,SKY,'dep'],['dua-duanya',29,MNT,'dua']].map(([n,m,c,k],i)=>{const y=880+i*180;B4(jr,90,y,900,60,'#2b3541',{rx:12});const b=B4(jr,90,y,0,60,c,{rx:12});const M=motor(jr);LBL(jr,n,100,y+106,42,c,'start');const l=TXT(jr,'',980,y+118,64,c,'end');return{b,M,l,m,k,y};});
function rJar(t){LJ.forEach(o=>{const u=1-Math.pow(1-seg(t,B[o.k],B[o.k]+1.5),2);const x=90+u*o.m/55*880;o.b.setAttribute('width',Math.max(0,x-90));o.M.set(Math.max(130,x-40),o.y-2,.42,u>0&&u<1?6:0,u<1&&u>0?700:0);show(o.M.g,t>=B[o.k]-.3?1:.25);o.l.textContent=u>0?Math.round(o.m*u)+' m':'';});}
/* gaya */
const gy=$('#gayaCam');const jl2=jalan(gy,1230);const M3=motor(gy);const pd=LN(gy,'M0 0 H190 M140 -44 L192 0 L140 44',RED,20);const tk=LN(gy,'M0 -150 V0 M-36 -40 L0 4 L36 -40',RED,20);const tb=LBL(gy,'nempel',0,0,50,RED);const tu=B4(gy,170,700,740,64,'#13283d',{rx:32});const ti=B4(gy,170,700,0,64,MNT,{rx:32});const tl=LBL(gy,'tarikan rem',540,747,40,INK);
function rGaya(t){const j=t>=B.jangan;const u=j?seg(mod(t-B.jangan,2.6),0,2):0;jl2(600*(j?mod(t-B.jangan,2.6)-u*u*.8:R));const td=j?u*5:3+6*seg(t,B.dorong,B.dorong+.6)+Math.sin(R*5);M3.set(500,1202,1.45,td,j?500*(1-u):500);at(pd,690+Math.sin(R*6)*14,850);show(pd,!j&&t>=B.dorong?1:0);at(tk,660,1100+Math.sin(R*6)*10,1);show(tk,!j&&t>=B.nempel?1:0);tb.setAttribute('x',850);tb.setAttribute('y',1060);show(tb,!j&&t>=B.nempel?1:0);[tu,ti,tl].forEach(e=>show(e,j?1:0));ti.setAttribute('width',Math.max(60,740*u));}
Object.assign(RENDER,{open:rOpen,jar:rJar,gaya:rGaya});

slam('#x0',0.,B.depan-.25,.05);slam('#x1',B.depan,B.beda-.25);slam('#x2',B.beda,B.bel-.25);say('#x3',B.bel,B.dua-.25);slam('#x4',B.dua,B.ken-.25);say('#x5',B.ken,B.nempel-.25);say('#x6',B.nempel,B.jangan-.25);slam('#x7',B.jangan,B.barengan-.25);say('#x8',B.barengan,B.q-.25);slam('#x9',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);C(g,-50,14,26,'none',{stroke:STL,'stroke-width':9});C(g,50,14,26,'none',{stroke:STL,'stroke-width':9});LN(g,'M-50 14 L-14 -24 L30 -24 L50 14 M30 -24 L42 -56',MNT,10);return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
