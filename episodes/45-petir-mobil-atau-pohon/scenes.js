/* ===== 45 Petir Mobil atau Pohon ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const pohon=(p)=>{const g=G(p);B4(g,-22,-170,44,170,'#6b4a2f',{rx:8});C(g,0,-250,110,GRN);C(g,-80,-190,78,'#438a4f');C(g,80,-190,78,'#438a4f');C(g,0,-330,74,'#5fb06c');return g;};
const mobil=(p,buka)=>{const g=G(p);PA(g,'M-190 0 Q-196 -70 -120 -78 L-70 -142 Q-60 -152 -44 -152 L60 -152 Q76 -152 86 -142 L128 -80 Q196 -72 190 0 Z',AMB);PA(g,'M-92 -80 L-56 -132 L4 -132 L4 -80 Z M20 -80 L20 -132 L62 -132 L100 -80 Z',buka?'#16324d':'#22435f');[-112,112].forEach(x=>{C(g,x,0,42,'#141c26');C(g,x,0,18,STL);});return g;};
const zig=(x1,y1,x2,y2,sd,n=9)=>{let d=`M${x1} ${y1}`;for(let i=1;i<n;i++){const u=i/n;d+=` L${lerp(x1,x2,u)+(rnd(sd+i)-.5)*90} ${lerp(y1,y2,u)+(rnd(sd*2+i)-.5)*20}`;}return d+` L${x2} ${y2}`;};
const kilat=p=>{const g=G(p);const a=LN(g,'','#fff3c9',26,{opacity:.35}),b=LN(g,'','#fff8de',10);return{g,set(x1,y1,x2,y2,k){const d=zig(x1,y1,x2,y2,k);a.setAttribute('d',d);b.setAttribute('d',d);}};};
const nyala=(t,t0,per=1.5)=>{const ph=mod(t-t0,per);return ph<.09?1:ph<.15?.2:ph<.26?.9:ph<.42?.35*(1-(ph-.26)/.16):0;};
const awan=(p,y=640)=>{const g=G(p);for(let i=0;i<11;i++)C(g,i*112-20,y+(i%2)*26,96,i%3?'#33475c':'#2a3d50');return g;};
const hujan=(p,n=46)=>{const A=[];for(let i=0;i<n;i++)A.push(LN(p,'M0 0 L-10 44','#7fb4dc',4,{opacity:.55}));return()=>A.forEach((e,i)=>at(e,rnd(i)*1160-20-mod(R*1.7+rnd(i+40),1)*120,700+mod(R*1.7+rnd(i+40),1)*620));};
const tanah=(p,y=1300,c='#24402f')=>B4(p,-60,y,1200,700,c);
/* pembuka */
const op=$('#openCam');awan(op,700);tanah(op);const hj=hujan(op);const oM=mobil(op),oT=pohon(op);const oO=orang(op,SKY);const oK=kilat(op);const fl=B4(op,-60,0,1200,1920,'#fff');const tn1=TXT(op,'?',0,0,150,INK),tn2=TXT(op,'?',0,0,150,INK);
function rOpen(t){hj();at(oM,270,1258,1.05);at(oT,810,1300,1.1+.01*Math.sin(R*3));const r=R*9;at(oO,540+Math.sin(R*2.2)*70,1240-Math.abs(Math.sin(r))*14,1);const k=nyala(R,-.02,1.35);show(oK.g,k);oK.set(540+Math.sin(Math.floor(R/1.35)*7)*300,700,540+Math.sin(Math.floor(R/1.35)*7)*340,1300,Math.floor(R/1.35)+3);show(fl,k*.22);[tn1,tn2].forEach((q,i)=>{at(q,[270,810][i],i?900:1060,1+.1*Math.sin(R*6+i));show(q,t>=B.pilih&&t<B.salah?1:0);});}
/* pohon */
const tr=$('#treeCam');awan(tr,660);tanah(tr,1240,SOIL);B4(tr,-60,1240,1200,16,'#4f7a4c');const hj2=hujan(tr,36);const T1=pohon(tr);at(T1,430,1244,1.35);const p1=orang(tr,SKY);const tK=kilat(tr);const akar=[];for(let i=0;i<9;i++){const x=430+(i-4)*150;akar.push(LN(tr,zig(430,1244,x,1290+rnd(i)*110,i+20,6),'#ffe08a',7));}const kena=G(tr);for(let i=0;i<8;i++)LN(kena,'M0 -70 V-100',RED,8,{transform:`rotate(${i*45})`});
function rTree(t){hj2();at(p1,690,1168,1.05,t>=B.nyebar+1?Math.sin(R*40)*3:0);const k=t<B.tinggi?0:nyala(R,B.tinggi,1.7);show(tK.g,k);tK.set(500,690,432,790,Math.floor(R)+5);const u=t>=B.nyebar?mod((t-B.nyebar)/1.7,1):0;akar.forEach((a,i)=>{a.setAttribute('stroke-dasharray',`${u*900} 1400`);show(a,t>=B.nyebar?1-u*.6:0);});at(kena,690,1120,1+u*.5);show(kena,t>=B.nyebar?(u>.35?1-u:0)*1.4:0);}
/* mobil */
const cr=$('#carCam');awan(cr,660);tanah(cr,1290);const hj3=hujan(cr,36);const c1=mobil(cr,1);at(c1,540,1200,2.05);const p2=G(cr);C(p2,0,-40,34,SKY);PA(p2,'M-42 40 Q-42 -6 0 -6 Q42 -6 42 40 Z',SKY);at(p2,470,1010,.95);const cK=kilat(cr);const kul=[LN(cr,'M540 888 L450 888 L400 960 L300 1040 L160 1060 L150 1200 L190 1290','#ffe08a',12),LN(cr,'M540 888 L660 888 L720 960 L800 1040 L920 1060 L930 1200 L890 1290','#ffe08a',12)];const xb=[310,770].map(x=>LN(cr,`M${x-70} 1130 L${x+70} 1270 M${x+70} 1130 L${x-70} 1270`,RED,18));const kc=G(cr);LBL(kc,'kaca ditutup',290,820,44,MNT);LBL(kc,'jangan pegang logam',770,820,44,RED);
function rCar(t){hj3();const b=t>=B.badan;const k=nyala(R,B.mobil+.1,1.6);show(cK.g,b?Math.max(k,.25):k);cK.set(560,690,540,886,Math.floor(R*1.2)+9);xb.forEach(x=>show(x,t>=B.tembus&&!b?1:0));kul.forEach(p=>{const u=b?mod((R-B.badan)/1.1,1.25):0;p.setAttribute('stroke-dasharray',`${u*1100} 1600`);show(p,b?1:0);});show(kc,t>=B.syarat?seg(t,B.syarat,B.syarat+.4):0);at(p2,470,1010+Math.sin(R*2)*3,.95);}
/* aman */
const am=$('#amanCam');awan(am,680);tanah(am,1290);const hj4=hujan(am,30);const rm=G(am);PA(rm,'M-230 0 L-230 -230 L0 -390 L230 -230 L230 0 Z','#e9dcc3');PA(rm,'M-280 -210 L0 -410 L280 -210 L252 -180 L0 -356 L-252 -180 Z','#b5523b');B4(rm,-52,-150,104,150,'#6b4a2f',{rx:8});B4(rm,-180,-180,84,84,'#ffe08a',{rx:8});B4(rm,96,-180,84,84,'#ffe08a',{rx:8});at(rm,350,1292,1);const jm=G(am);C(jm,0,0,150,'#13283d',{stroke:INK,'stroke-width':10});const bus=PA(jm,'',MNT);const ang=TXT(jm,'0',0,36,110,INK);LBL(jm,'menit',0,84,34,GREY);const mt=G(am);C(mt,-90,0,50,'#141c26',{stroke:STL,'stroke-width':12});C(mt,90,0,50,'#141c26',{stroke:STL,'stroke-width':12});LN(mt,'M-90 0 L-30 -60 L50 -60 L90 0 M50 -60 L74 -120 L40 -128',AMB,16);PA(mt,'M-70 -74 Q-20 -104 40 -70 Z',AMB);const mo=orang(mt,SKY);at(mo,-16,-92,.8);
function rAman(t){hj4();const q=t>=B.q;show(rm,q?0:1);show(jm,q?0:seg(t,B.tunggu-.3,B.tunggu+.1));at(jm,790,1030,1);const u=eo(seg(t,B.tunggu,B.tunggu+1.6)),a=u*3.1415;bus.setAttribute('d',`M0 0 L0 -138 A138 138 0 0 1 ${138*Math.sin(a)} ${-138*Math.cos(a)} Z`);bus.setAttribute('opacity',.45);ang.textContent=Math.round(30*u);show(mt,q?1:0);at(mt,540+Math.sin(R*1.4)*30,1240,1.7,Math.sin(R*12)*.8);}
Object.assign(RENDER,{open:rOpen,tree:rTree,car:rCar,aman:rAman});

slam('#x0',0.,B.pilih-.25,.05);slam('#x1',B.pilih,B.salah-.25);slam('#x2',B.salah,B.pohon-.25);say('#x3',B.pohon,B.nyebar-.25);say('#x4',B.nyebar,B.korban-.25);slam('#x5',B.korban,B.mobil-.25);say('#x6',B.mobil,B.tembus-.25);slam('#x7',B.tembus,B.badan-.25);say('#x8',B.badan,B.syarat-.25);say('#x9',B.syarat,B.aman-.25);say('#x10',B.aman,B.q-.25);slam('#x11',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);PA(g,'M-10 -70 L40 -70 L10 -20 L46 -20 L-26 60 L-2 0 L-36 0 Z',AMB);return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
