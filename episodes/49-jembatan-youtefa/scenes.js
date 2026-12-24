/* ===== 49 Jembatan Youtefa ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const MRH='#e0483e';
const busur=(p)=>{const g=G(p);LN(g,'M-280 0 Q0 -210 280 0',MRH,22);LN(g,'M-280 0 Q0 -165 280 0',MRH,10);for(let i=1;i<12;i++){const u=i/12,x=lerp(-280,280,u),y=-4*u*(1-u)*96;LN(g,`M${x} 0 V${y}`,MRH,6);}B4(g,-300,-10,600,28,MRH,{rx:6});return g;};
const kapal=(p)=>{const g=G(p);PA(g,'M-420 0 L430 0 Q440 60 350 110 L-370 110 Q-410 60 -420 0 Z','#24405c');B4(g,-420,-8,850,16,INK,{rx:6});B4(g,-400,-130,110,122,INK,{rx:8});B4(g,-386,-112,82,24,NAV);B4(g,-370,-176,26,50,AMB);return g;};
const laut=(p,y,c,o=1)=>{const e=PA(p,'',c,{opacity:o});return k=>{let d=`M-60 ${y}`;for(let i=0;i<=26;i++)d+=` L${i*48-60} ${y+Math.sin(i*.7+R*2.4+k)*14}`;e.setAttribute('d',d+' L1200 2000 L-60 2000 Z');};};
/* berlayar */
const lt=$('#lautCam');const aw=[0,1,2].map(i=>{const g=G(lt,{opacity:.25});C(g,0,0,60,INK);C(g,70,14,46,INK);C(g,-66,16,44,INK);return g;});const l1=laut(lt,1190,'#1b4a6b');const kp=kapal(lt);const bs=busur(kp);at(bs,60,-24,1.05);const l2=laut(lt,1270,'#123650',.96);
const pt=G(lt);B4(pt,110,690,860,150,'#13283d',{rx:30,opacity:.9});LN(pt,'M190 790 H890',GREY,6,{'stroke-dasharray':'4 22'});C(pt,190,790,16,AMB);C(pt,890,790,16,MNT);LBL(pt,'Surabaya',190,745,36,AMB);LBL(pt,'Jayapura',880,745,36,MNT);const dot=C(pt,190,790,20,RED);
function rLaut(t){l1(0);l2(2);at(kp,540+Math.sin(R*.8)*24,1160+Math.sin(R*1.9)*12,1,Math.sin(R*1.5)*1.6);aw.forEach((a,i)=>at(a,1300-mod(R*50+i*480,1500),[700,900,780][i]));const m2=t>=B.m2;show(pt,t>=B.kirim&&t<B.nama||m2?1:0);const u=m2?seg(t,B.m2,B.m3-.4):seg(t,B.kirim,B.udah);dot.setAttribute('cx',lerp(190,890,u));}
/* galangan */
const gl=$('#galCam');B4(gl,-60,1290,1200,300,'#2b3947');B4(gl,-60,1290,1200,14,AMB);const cr=G(gl);[110,970].forEach(x=>LN(cr,`M${x} 1290 V760`,STL,22));B4(cr,70,730,940,44,AMB);const trl=G(gl);B4(trl,-44,-20,88,34,INK,{rx:8});const kbl=LN(trl,'M0 14 V120',INK,6);const pot=[];const bg=G(gl);for(let i=0;i<9;i++){const u0=i/9,u1=(i+1)/9,P=u=>[lerp(-330,330,u),-4*u*(1-u)*230];const[a,b]=P(u0),[c,d]=P(u1);const g=G(bg);LN(g,`M${a} ${b} L${c} ${d}`,MRH,26);LN(g,`M${a} 0 L${c} 0`,MRH,22);LN(g,`M${c} 0 V${d}`,MRH,8);pot.push(g);}
const per=[];for(let i=0;i<8;i++)per.push(C(gl,0,0,7,'#ffe08a'));const uk=G(gl);LN(uk,'M-330 60 H330 M-330 40 V80 M330 40 V80',MNT,7);TXT(uk,'112 m',0,142,90,MNT);LN(uk,'M390 0 V-230 M370 0 H410 M370 -230 H410',MNT,7);TXT(uk,'20 m',380,-262,76,MNT);const pl=TXT(gl,'pabrik kapal',540,1450,80,AMB);
function rGal(t){at(bg,540,1230,1);at(uk,540,1230,1);const v=seg(t,B.m1,B.gal-1)*9;pot.forEach((p,i)=>show(p,i<=v?1:.12));const i=Math.min(8,Math.floor(v)),x=540-330+(i+.5)*73.3;at(trl,x+Math.sin(R*2)*10,790);kbl.setAttribute('d',`M0 14 V${1230-4*((i+.5)/9)*(1-(i+.5)/9)*230-800}`);per.forEach((e,k)=>{const p=mod(R*2+k/8,1);e.setAttribute('cx',x+(rnd(k)-.5)*180*p);e.setAttribute('cy',1230-4*((i+.5)/9)*(1-(i+.5)/9)*230+p*p*130-p*40);show(e,v<9?1-p:0);});show(uk,t>=B.leng&&t<B.gal?1:0);show(pl,0);}
/* angkat */
const ag=$('#angCam');const l3=laut(ag,1310,'#1b4a6b');const ti=G(ag);[150,930].forEach(x=>{B4(ti,x-44,960,88,420,'#aeb9c4',{rx:6});B4(ti,x-14,690,28,270,STL);});const kb=LN(ag,'',INK,7);const bb=busur(ag);const pnt=B4(ag,240,1290,600,60,'#24405c',{rx:14});const l4=laut(ag,1335,'#123650',.95);const tn=TXT(ag,'2.000 ton',540,0,96,INK);const up=[250,830].map(x=>LN(ag,'M-26 20 L0 -10 L26 20 M-26 56 L0 26 L26 56',MNT,12));
function rAng(t){l3(0);l4(2);const u=sm(seg(t,B.tarik,B.minggu+1.5));const y=lerp(1280,946,u);at(bb,540,y,1.18);kb.setAttribute('d',`M150 700 L226 ${y} M930 700 L854 ${y}`);tn.setAttribute('y',y+100);show(tn,t<B.minggu+1.5?1:1);up.forEach((e,i)=>{at(e,i?690:390,y+150-mod(R*70,40),1);show(e,u>0&&u<1?1:0);});}
/* jadi */
const jd=$('#jadiCam');[[-60,1010,300],[260,960,420],[640,990,360],[900,940,320]].forEach(([x,y,r])=>C(jd,x+r/2,y+r*.8,r,'#1f4a3a'));const l5=laut(jd,1240,'#1b4a6b');const dk=G(jd);B4(dk,-60,1096,1200,26,INK);for(let i=0;i<9;i++)B4(dk,i*140-10,1122,26,190,'#aeb9c4');const ba=busur(jd),bb2=busur(jd);at(ba,300,1100,.78);at(bb2,780,1100,.78);const mb=[0,1,2,3].map(i=>{const g=G(jd);B4(g,-34,-24,68,22,[AMB,SKY,INK,MNT][i],{rx:7});B4(g,-18,-40,36,18,[AMB,SKY,INK,MNT][i],{rx:6});C(g,-18,0,8,'#10161e');C(g,18,0,8,'#10161e');return g;});const l6=laut(jd,1300,'#123650',.95);const pj=TXT(jd,'732 m',540,1410,110,MNT);
function rJadi(t){l5(0);l6(2);mb.forEach((m,i)=>at(m,mod(R*150+i*300,1240)-70,1090));show(pj,t<B.q?1:0);}
Object.assign(RENDER,{laut:rLaut,gal:rGal,ang:rAng,jadi:rJadi});
tag(1,B.m1,B.gal,B.m2-.3);tag(2,B.m2,B.utuh,B.m3-.3);tag(3,B.m3,B.tarik,B.skr-.3);
slam('#x0',0.,B.kirim-.25,.05);slam('#x1',B.kirim,B.udah-.25);slam('#x2',B.udah,B.nama-.25);say('#x3',B.nama,B.ken-.25);say('#x4',B.ken,B.m1-.25);say('#x5',B.leng,B.gal-.25);say('#x6',B.gal,B.m2-.25);say('#x7',B.ton,B.utuh-.25);say('#x8',B.utuh,B.hari-.25);slam('#x9',B.hari,B.m3-.25);say('#x10',B.tarik,B.minggu-.25);say('#x11',B.minggu,B.skr-.25);say('#x12',B.skr,B.q-.25);slam('#x13',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);PA(g,'M-90 0 L90 0 L70 40 L-74 40 Z',INK);LN(g,'M-60 -6 Q0 -80 60 -6 Z',MRH,10);return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
