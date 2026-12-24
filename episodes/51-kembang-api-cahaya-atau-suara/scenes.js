/* ===== 51 Kembang Api: Cahaya atau Suara ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const WR=[RED,MNT,'#6fa8ff',AMB];
const bunga=(p,n=44)=>{const g=G(p);const A=[];for(let i=0;i<n;i++)A.push(LN(g,'',INK,7));return{g,set(x,y,u,c,s=1,sd=0){A.forEach((l,i)=>{const a=i/n*6.283+rnd(sd)*2,rr=(.55+.45*rnd(i+sd))*300*s,r1=rr*eo(u),r0=rr*eo(Math.max(0,u-.22)),gy=u*u*90*s;l.setAttribute('d',`M${x+Math.cos(a)*r0} ${y+Math.sin(a)*r0+gy*.7} L${x+Math.cos(a)*r1} ${y+Math.sin(a)*r1+gy}`);l.setAttribute('stroke',c);l.setAttribute('stroke-width',8*(1-u*.6));});show(g,u>0&&u<1?1-u*u:0);}};};
const kota=(p,y=1330)=>{B4(p,-60,y,1200,700,'#08121e');for(let i=0;i<14;i++){const h=60+rnd(i)*170;B4(p,i*82-20,y-h,74,h+10,'#0d1c2c');for(let k=0;k<3;k++)if(rnd(i*5+k)>.45)B4(p,i*82+(k%2)*28,y-h+18+k*34,14,18,'#ffe08a',{opacity:.7});}};
const org2=(p)=>orang(p,SKY);
/* pembuka */
const op=$('#openCam');const F=[0,1,2,3].map(()=>bunga(op));kota(op);const o1=org2(op),o2=orang(op,AMB);const fl=B4(op,-60,0,1200,1400,'#fff');const gb=[0,1,2].map(i=>C(op,540,960,10,'none',{stroke:AMB,'stroke-width':8}));
function rOpen(t){F.forEach((f,i)=>{const per=2.4,q=R+.35+i*.6,k=Math.floor(q/per),u=mod(q,per)/1.7;f.set(260+rnd(i*7+k)*560,820+rnd(i*3+k+5)*230,clamp(u),WR[(i+k)%4],.85+rnd(k+i)*.35,i+k*4);});const v=mod(R+.35,2.4);show(fl,v<.5?.14*(1-v/.5):0);at(o1,470,1290,1);at(o2,610,1290,.95);const d=t>=B.denger&&t<B.cahaya;gb.forEach((c,i)=>{const p=mod(R*.7+i/3,1);c.setAttribute('r',40+p*420);show(c,d?(1-p)*.8:0);});}
/* balapan cahaya vs suara */
const rc=$('#raceCam');const F2=bunga(rc);kota(rc);const o3=org2(rc);at(o3,900,1290,1.1);const lj=LN(rc,'',"#fff6d0",16),ls=LN(rc,'',AMB,16);const cl=TXT(rc,'cahaya',540,820,84,'#fff6d0'),cs=TXT(rc,'suara',330,1240,84,AMB);const gl=[0,1,2,3].map(()=>LN(rc,'',AMB,9));
function rRace(t){const p=mod(R-B.cahaya,3);F2.set(230,930,clamp(p/2),RED,.75,3);const u=clamp(p/.25);lj.setAttribute('d',`M270 940 L${lerp(270,860,u)} ${lerp(940,1190,u)}`);show(lj,p<1.4?1-p/1.6:0);const s=clamp(p/2.8);gl.forEach((g,i)=>{const d=lerp(60,640,s)-i*34;if(d<50){show(g,0);return;}const a0=.12,a1=.72;g.setAttribute('d',`M${230+Math.cos(a0)*d} ${930+Math.sin(a0)*d} A${d} ${d} 0 0 1 ${230+Math.cos(a1)*d} ${930+Math.sin(a1)*d}`);show(g,1-i*.22);});show(ls,0);show(cl,p>.05?1:.3);show(cs,p>1?1:.3);}
/* hitung */
const ht=$('#hitCam');const F3=bunga(ht);kota(ht);const o4=org2(ht);at(o4,540,1290,1.2);const sw=TXT(ht,'0',540,1110,270,INK);const eq=TXT(ht,'',540,1080,150,MNT);const dr=TXT(ht,'DUAR!',540,800,150,AMB);
function rHit(t){const c0=B.mulai,c1=B.duar;const u=clamp((t-c0+.6)/1.6);F3.set(540,860,u,MNT,.85,8);const n=Math.floor(clamp(seg(t,c0,c1))*6.01);sw.textContent=String(n);sw.setAttribute('font-size',270+24*(1-mod(seg(t,c0,c1)*6,1)));show(sw,t<B.bagi?1:0);show(dr,t>=c1&&t<B.bagi?1:0);dr.setAttribute('font-size',150+Math.sin(R*30)*8);eq.textContent=t>=B.enam+1.4?'6 ÷ 3 = 2 km':t>=B.bagi?'detik ÷ 3 = km':'';}
/* warna */
const wn=$('#warCam');const F4=[0,1,2].map(()=>bunga(wn,34));kota(wn);const W=[['strontium','merah',RED,250,B.merah],['barium','hijau','#6fd66f',540,B.hijau],['tembaga','biru','#6fa8ff',830,B.biru]].map(([a,b,c,x,s])=>{const g=G(wn);TXT(g,b,x,1120,90,c);LBL(g,a,x,1180,44,INK);return{g,c,x,s};});const ss=TXT(wn,'paling susah',830,1255,62,AMB);
function rWar(t){W.forEach((w,i)=>{const u=seg(t,w.s,w.s+.3);show(w.g,u);const p=mod(R-w.s,1.9)/1.7;F4[i].set(w.x,860,t>=w.s?clamp(p):clamp(mod(R-B.warna+i*.25,1.6)/1.4),t>=w.s?w.c:GREY,.5,i+11);});show(ss,t>=B.susah?1:0);}
/* dekat */
const dk=$('#dekCam');const F5=bunga(dk,60);kota(dk);const o5=org2(dk);const pr=LN(dk,'M60 -50 H190 M150 -90 L194 -50 L150 -10',RED,18);const fl2=B4(dk,-60,0,1200,1400,'#fff');
function rDek(t){const p=mod(R,1.3);F5.set(380,1060,clamp(p/1.2),AMB,1.25,Math.floor(R/1.3));show(fl2,p<.3?.25*(1-p/.3):0);const m=t>=B.mundur;const x=m?lerp(560,900,eo(seg(t,B.mundur,B.mundur+.7))):560+Math.sin(R*40)*(p<.4?7:0);at(o5,x,1290,1.3,m?6:0);show(pr,m?0:t>=B.dekat?1:0);at(pr,620,1290,1);}
Object.assign(RENDER,{open:rOpen,race:rRace,hit:rHit,war:rWar,dek:rDek});

slam('#x0',0.,B.dulu-.25,.05);slam('#x1',B.dulu,B.tahu-.25);say('#x2',B.tahu,B.cahaya-.25);say('#x3',B.cahaya,B.juta-.25);slam('#x4',B.juta,B.cara-.25);say('#x5',B.cara,B.bagi-.25);say('#x6',B.bagi,B.warna-.25);say('#x7',B.warna,B.lagi-.25);say('#x8',B.lagi,B.mundur-.25);slam('#x9',B.mundur,B.q-.25);slam('#x10',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);for(let i=0;i<10;i++)LN(g,'M0 -18 V-48',[RED,MNT,AMB][i%3],7,{transform:`rotate(${i*36})`});return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
