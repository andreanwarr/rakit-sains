/* ===== 35 Kenapa rute pesawat melengkung — Los Angeles → Tokyo ===== */
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SEA='#0f2a44',GRID='#2b4a66';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const D2R=Math.PI/180;const LA={lat:34,lon:-118},TK={lat:35.7,lon:139.7};
const v3=(p)=>[Math.cos(p.lat*D2R)*Math.cos(p.lon*D2R),Math.cos(p.lat*D2R)*Math.sin(p.lon*D2R),Math.sin(p.lat*D2R)];
const ll=(v)=>({lat:Math.asin(v[2])/D2R,lon:Math.atan2(v[1],v[0])/D2R});
function gcPts(a,b,n){const A=v3(a),Bv=v3(b);const om=Math.acos(A[0]*Bv[0]+A[1]*Bv[1]+A[2]*Bv[2]);const r=[];for(let i=0;i<=n;i++){const t=i/n,s1=Math.sin((1-t)*om)/Math.sin(om),s2=Math.sin(t*om)/Math.sin(om);r.push(ll([A[0]*s1+Bv[0]*s2,A[1]*s1+Bv[1]*s2,A[2]*s1+Bv[2]*s2]));}return r;}
const GC=gcPts(TK,LA,90);
/* ---------- map: Mercator berpusat di Pasifik ---------- */
const MX0=60,MW=960,MY0=700,MH=640;const L0=110,L1=270,LAT0=5,LAT1=72;
const merc=l=>Math.log(Math.tan(Math.PI/4+l*D2R/2));
const mp=(p)=>{let lon=p.lon<0?p.lon+360:p.lon;return[MX0+(lon-L0)/(L1-L0)*MW,MY0+MH-(merc(p.lat)-merc(LAT0))/(merc(LAT1)-merc(LAT0))*MH];};
const mc=$('#mpCam');S('rect',{x:MX0,y:MY0,width:MW,height:MH,rx:20,fill:SEA},mc);
const grid=S('g',{},mc);for(let lat=10;lat<=70;lat+=10){const y=mp({lat,lon:180})[1];S('path',{d:`M${MX0} ${y} H${MX0+MW}`,stroke:GRID,'stroke-width':2},grid);LBL(grid,lat+'°',MX0+8,y-6,20,GRID,'start');}
for(let lon=120;lon<=260;lon+=20){const x=mp({lat:0,lon})[0];S('path',{d:`M${x} ${MY0} V${MY0+MH}`,stroke:GRID,'stroke-width':2},grid);}
/* daratan sederhana (siluet kasar) */
const LAND=[[[ 60,-165],[66,-168],[71,-156],[70,-141],[60,-141],[58,-136],[55,-131],[49,-124],[40,-124],[34,-120],[32,-117],[25,-112],[22,-106],[30,-100],[40,-100],[60,-100],[72,-100],[72,-160]],
 [[55,-163],[52,-172],[52,-178],[53,-170]],[[31,130],[34,132],[35,136],[37,140],[41,141],[43,145],[45,142],[41,140],[38,138],[35,133],[33,130]],
 [[72,110],[72,180],[66,-170],[62,178],[60,165],[55,160],[51,156],[46,142],[43,131],[39,127],[35,126],[30,122],[22,114],[18,108],[10,105],[5,103],[5,110],[72,110]]];
[].forEach(poly=>{S('path',{d:poly.map((q,i)=>(i?'L':'M')+mp({lat:q[0],lon:q[1]}).join(' ')).join(' ')+'Z',fill:'#1f3d2e',stroke:'#2f5a44','stroke-width':3},mc);});
const cityA=mp(LA),cityT=mp(TK);
const rhumb=S('path',{d:`M${cityT[0]} ${cityT[1]} L${cityA[0]} ${cityA[1]}`,stroke:INK,'stroke-width':5,'stroke-dasharray':'14 12',fill:'none'},mc);
const route=S('path',{stroke:AMB,'stroke-width':9,fill:'none','stroke-linecap':'round'},mc);
[[cityA,'Los Angeles',1],[cityT,'Tokyo',-1]].forEach(([c,n,s])=>{S('circle',{cx:c[0],cy:c[1],r:13,fill:INK},mc);LBL(mc,n,c[0]+s*-0,c[1]+46,30,INK);});
const ak=mp({lat:64,lon:-152});const akL=LBL(mc,'Alaska',ak[0],ak[1],32,MNT);
const pl=S('g',{},mc);S('path',{d:'M26 0 L-14 -8 L-20 -24 L-28 -24 L-22 -6 L-32 -4 L-36 -12 L-40 -12 L-38 0 L-40 12 L-36 12 L-32 4 L-22 6 L-28 24 L-20 24 L-14 8 Z',fill:INK},pl);
/* tissot: lingkaran sama besar di bola */
const TIS=[18,40,55,65].map(lat=>({lat,c:S('ellipse',{fill:'none',stroke:AMB,'stroke-width':5},mc)}));
/* jet stream + zona terlarang */
const jet=S('g',{},mc);const JW=[];for(let i=0;i<3;i++)JW.push(S('path',{stroke:'#6fb8ff','stroke-width':6,fill:'none',opacity:.7,'stroke-dasharray':'40 20'},jet));LBL(jet,'jet stream →',MX0+20,mp({lat:40,lon:180})[1]-60,28,'#6fb8ff','start');
const nz=S('g',{},mc);const nzP=mp({lat:58,lon:175}),nzQ=mp({lat:50,lon:190});S('rect',{x:nzP[0],y:nzP[1],width:nzQ[0]-nzP[0],height:nzQ[1]-nzP[1],fill:'rgba(255,107,90,.25)',stroke:RED,'stroke-width':4,'stroke-dasharray':'10 8'},nz);LBL(nz,'terlarang',(nzP[0]+nzQ[0])/2,nzP[1]-10,24,RED);
function pathOf(pts,u){let d='';const n=Math.floor(pts.length*u);for(let i=0;i<=n&&i<pts.length;i++){const p=mp(pts[i]);d+=(i?' L':'M')+p.join(' ');}return d;}
function renderMap(t){const ph3=t>=B.a3;const u=t<B.melar?seg(t,.4,B.kok+.5):t<B.datar?1:seg(t,B.datar,B.datar+1.8);
  route.setAttribute('d',pathOf(GC,u));show(rhumb,(t<B.a1?seg(t,B.kok,B.kok+.4):0)+(t>=B.datar&&t<B.a3?.6:0));
  const i=Math.min(GC.length-1,Math.floor((GC.length-1)*(t>=B.datar?u:mod(t*.15,1)*u)));const p=mp(GC[i]),q=mp(GC[Math.min(GC.length-1,i+1)]);
  pl.setAttribute('transform',`translate(${p[0]} ${p[1]}) rotate(${Math.atan2(q[1]-p[1],q[0]-p[0])/D2R}) scale(1.4)`);show(pl,u>.02?1:0);
  const tis=t>=B.melar&&t<B.lurus?seg(t,B.melar,B.melar+1):0;TIS.forEach(o=>{const c=mp({lat:o.lat,lon:205});const r=22/Math.cos(o.lat*D2R)*1.2;o.c.setAttribute('cx',c[0]);o.c.setAttribute('cy',c[1]);o.c.setAttribute('rx',r*tis);o.c.setAttribute('ry',r*tis);show(o.c,tis);});
  show(akL,t>=B.alaska?seg(t,B.alaska,B.alaska+.4):0);akL.setAttribute('font-size',32+6*Math.sin(R*5)*(t>=B.alaska&&t<B.a3?1:0));
  show(jet,ph3?seg(t,B.jet,B.jet+.5):0);JW.forEach((w,k)=>{let d='';for(let x=MX0;x<=MX0+MW;x+=20){const y=mp({lat:38+k*4,lon:180})[1]+Math.sin(x/80+k)*20;d+=(d?' L':'M')+`${x} ${y}`;}w.setAttribute('d',d);w.setAttribute('stroke-dashoffset',-R*120);});
  show(nz,t>=B.aturan&&t<B.q?seg(t,B.aturan,B.aturan+.4):0);
  mc.setAttribute('transform',`translate(540 1020) scale(${t<B.a1?lerp(1.12,1,seg(t,0,B.tiga)):1}) translate(-540 -1020)`);}
/* ---------- globe: ortografis ---------- */
const gl=$('#glCam');const GX=540,GY=1030,GRr=330;S('circle',{cx:GX,cy:GY,r:GRr,fill:SEA,stroke:'#3c6a8c','stroke-width':6},gl);
const gGrid=S('g',{},gl);const gLand=S('g',{},gl);const gRoute=S('path',{stroke:AMB,'stroke-width':9,fill:'none','stroke-linecap':'round'},gl);
const pinA=S('circle',{r:12,fill:INK},gl),pinT=S('circle',{r:12,fill:INK},gl);const lA=LBL(gl,'Los Angeles',0,0,28,INK),lT=LBL(gl,'Tokyo',0,0,28,INK);
const hand=S('g',{},gl);S('circle',{r:24,fill:'#e8c39e'},hand);
function ortho(p,c){const la=p.lat*D2R,lo=p.lon*D2R,la0=c.lat*D2R,lo0=c.lon*D2R;const cosc=Math.sin(la0)*Math.sin(la)+Math.cos(la0)*Math.cos(la)*Math.cos(lo-lo0);
  return{x:GX+GRr*Math.cos(la)*Math.sin(lo-lo0),y:GY-GRr*(Math.cos(la0)*Math.sin(la)-Math.sin(la0)*Math.cos(la)*Math.cos(lo-lo0)),v:cosc>0};}
function poly(pts,c){let d='',pen=false;pts.forEach(p=>{const q=ortho(p,c);if(q.v){d+=(pen?' L':' M')+q.x.toFixed(1)+' '+q.y.toFixed(1);pen=true;}else pen=false;});return d;}
function renderGlobe(t){const c={lat:45+Math.sin(R*.3)*3,lon:-170+Math.sin(R*.25)*10};
  let d='';for(let lat=-60;lat<=80;lat+=20){const pts=[];for(let lo=-180;lo<=180;lo+=5)pts.push({lat,lon:lo});d+=poly(pts,c);}for(let lo=-180;lo<180;lo+=20){const pts=[];for(let la=-90;la<=90;la+=5)pts.push({lat:la,lon:lo});d+=poly(pts,c);}
  gGrid.innerHTML='';S('path',{d,stroke:GRID,'stroke-width':2,fill:'none'},gGrid);
  gLand.innerHTML='';[].forEach(pl=>{const dd=poly(pl.map(q=>({lat:q[0],lon:q[1]})).concat([{lat:pl[0][0],lon:pl[0][1]}]),c);S('path',{d:dd,fill:'#1f3d2e',stroke:'#2f5a44','stroke-width':3},gLand);});
  const u=t>=B.gc?seg(t,B.benang,B.benang+1.6):(t>=B.lurus?1:seg(t,B.gepeng+.5,B.gepeng+2));
  gRoute.setAttribute('d',poly(GC.slice(0,Math.max(2,Math.floor(GC.length*u))),c));gRoute.setAttribute('stroke',t>=B.gc?MNT:AMB);gRoute.setAttribute('stroke-dasharray',t>=B.benang?'4 10':'none');gRoute.setAttribute('stroke-width',t>=B.benang?7:9);
  const a=ortho(LA,c),k=ortho(TK,c);pinA.setAttribute('cx',a.x);pinA.setAttribute('cy',a.y);pinT.setAttribute('cx',k.x);pinT.setAttribute('cy',k.y);show(pinA,a.v);show(pinT,k.v);
  lA.setAttribute('x',a.x+20);lA.setAttribute('y',a.y+44);lT.setAttribute('x',k.x-10);lT.setAttribute('y',k.y+44);show(lA,a.v);show(lT,k.v);
  const hp=GC[Math.min(GC.length-1,Math.floor(GC.length*u))];const h=ortho(hp,c);hand.setAttribute('transform',`translate(${h.x} ${h.y})`);show(hand,t>=B.benang&&u<1?1:0);
  /* gepeng: bola menipis jadi datar */
  const fl=t<B.gc?seg(t,B.melar-1,B.melar-.05):0;gl.setAttribute('transform',`translate(${GX} ${GY}) scale(${1+fl*.5} ${1-fl*.6}) translate(${-GX} ${-GY})`);}
Object.assign(RENDER,{map:renderMap,globe:renderGlobe});
/* ================= teks ================= */
say('#tOpen',.1,B.pilot-.25,.1);say('#tPilot',B.pilot,B.tiga-.25);slam('#tTiga',B.tiga,B.a1-.3);
tag(1,B.a1,B.a2+5,B.a2-.3);tag(2,B.a2,B.a3+5,B.a3-.3);tag(3,B.a3,B.q+5,B.q-.3);
say('#tBola',B.gepeng,B.melar-.25);say('#tMelar',B.melar,B.lurus-.25);say('#tLurus',B.lurus,B.a2-.3);
say('#tGc',B.gc,B.benang-.25);say('#tBenang',B.benang,B.alaska-.25);say('#tAlaska',B.alaska,B.a3-.3);
say('#tJet',B.jet,B.aturan-.25);say('#tAturan',B.aturan,B.q-.3);say('#tQ',B.q,ENDCARD_AT-.3);pop('#tKom',B.kom,ENDCARD_AT-.3);
endcard({at:ENDCARD_AT,makeHero(layer){const g=S('g',{},layer);S('path',{d:'M26 0 L-14 -8 L-20 -24 L-28 -24 L-22 -6 L-32 -4 L-36 -12 L-40 -12 L-38 0 L-40 12 L-36 12 L-32 4 L-22 6 L-28 24 L-20 24 L-14 8 Z',fill:MNT},g);
  return{update(p){g.setAttribute('transform',`translate(${lerp(-200,1300,p)} ${1360-Math.sin(p*Math.PI)*60}) rotate(${-Math.cos(p*Math.PI)*20}) scale(2.2)`);}};}});
