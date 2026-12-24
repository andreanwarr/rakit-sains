/* ===== 50 Kasparov vs Deep Blue ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const raja=(p,c)=>{const g=G(p);PA(g,'M-70 120 L70 120 L58 84 L-58 84 Z M-44 84 L44 84 L30 -30 L-30 -30 Z M-52 -30 L52 -30 L44 -58 L-44 -58 Z M-44 -58 Q-60 -110 0 -112 Q60 -110 44 -58 Z',c);B4(g,-7,-160,14,52,c,{rx:4});B4(g,-22,-146,44,14,c,{rx:4});return g;};
const robot=(p,c)=>{const g=G(p);B4(g,-70,-110,140,120,c,{rx:26});C(g,-30,-54,15,NAV);C(g,30,-54,15,NAV);B4(g,-34,-24,68,12,NAV,{rx:6});B4(g,-5,-146,10,38,c);C(g,0,-152,14,RED);B4(g,-54,20,108,100,c,{rx:20});B4(g,-96,30,30,72,c,{rx:14});B4(g,66,30,30,72,c,{rx:14});return g;};
const papan=(p,x,y,s,n=8)=>{const g=G(p);for(let i=0;i<n;i++)for(let j=0;j<n;j++)B4(g,x+i*s,y+j*s,s,s,(i+j)%2?'#1d3a55':'#35597c');return g;};

const mesin=(p)=>{const g=G(p);B4(g,-130,-330,260,460,'#10273d',{rx:18,stroke:AMB,'stroke-width':10});const l=[];for(let r=0;r<7;r++){B4(g,-104,-300+r*48,208,34,'#1d3a55',{rx:6});for(let i=0;i<5;i++)l.push(C(g,-80+i*40,-283+r*48,8,AMB));}TXT(g,'DEEP BLUE',0,96,52,AMB);return{g,l};};
const kedip=(m,v=4)=>m.l.forEach((e,i)=>show(e,rnd(i+Math.floor(R*v+rnd(i)*3)*17)>.45?1:.18));
const meja=(p,y)=>{for(let i=0;i<9;i++)for(let j=0;j<3;j++)B4(p,i*120,y+j*60,120,60,(i+j)%2?'#1d3a55':'#35597c');};
const du=$('#duelCam');meja(du,1260);const k1=raja(du,MNT),m1=mesin(du);const tg=G(m1.g);const n1=TXT(du,'KASPAROV',270,1340,64,MNT);TXT(du,'DEEP BLUE',800,1340,64,AMB);const vs=TXT(du,'VS',530,1040,130,INK);const zz=[0,1,2].map(i=>LN(du,'',AMB,7));
function rDuel(t){const h=Math.abs(Math.sin(R*3));at(k1,270+h*24,1130-h*16,1.12,h*5);at(m1.g,800-Math.sin(R*22)*2,1128,1);kedip(m1,7);vs.setAttribute('font-size',130+Math.sin(R*7)*9);zz.forEach((z,i)=>{const s=Math.floor(R*9+i);let d='M668 '+(900+i*70);for(let k=1;k<5;k++)d+=` L${660-k*13} ${900+i*70+(rnd(s+k*3)-.5)*46}`;z.setAttribute('d',d);show(z,rnd(s)>.4?1:0);});}
/* papan skor */
const sk=$('#skorCam');B4(sk,110,760,860,520,'#13283d',{rx:36,stroke:'#35506b','stroke-width':6});const yr=TXT(sk,'1996',540,860,96,GREY);const a1=TXT(sk,'0',320,1110,230,MNT),b1=TXT(sk,'0',760,1110,230,AMB);TXT(sk,'-',540,1090,150,GREY);LBL(sk,'Kasparov',320,1210,46,MNT);LBL(sk,'Deep Blue',760,1210,46,AMB);const gm=[];for(let i=0;i<6;i++)gm.push(C(sk,265+i*110,1350,30,'#13283d',{stroke:'#35506b','stroke-width':6}));const ck=TXT(sk,'',540,1410,60,INK);
function rSkor(t){const b=t>=B.y97;yr.textContent=b?'1997':'1996';const H=b?[1,0,2,2,2,0]:[0,1,2,2,1,1];/*1=Kasparov 0=DB 2=remis*/
 let n;if(!b)n=t<B.g1?0:t<B.bangkit?1:1+Math.floor(seg(t,B.bangkit,B.empat+.6)*5.01);else n=t<B.lima?0:t<B.nyerah?Math.floor(seg(t,B.lima,B.lima+1.4)*5.01):6;let k=0,d=0;for(let i=0;i<n;i++){H[i]==1?k++:H[i]==0?d++:(k+=.5,d+=.5);}const f=v=>v%1?(v>1?Math.floor(v):'')+'½':String(v);a1.textContent=f(k);b1.textContent=f(d);gm.forEach((c,i)=>{c.setAttribute('fill',i<n?[AMB,MNT,GREY][H[i]]:'#13283d');c.setAttribute('r',i==n-1?30+8*(1+Math.sin(R*6))/2:30);});const w=b?n==6:n>=6;a1.setAttribute('font-size',!b&&w?250+Math.sin(R*6)*10:230);b1.setAttribute('font-size',b&&w?250+Math.sin(R*6)*10:230);}
/* upgrade & hitungan */
const hi=$('#hitCam');const m2=mesin(hi);const pn=LN(hi,'M-40 40 L0 0 L40 40 M-40 90 L0 50 L40 90',MNT,18);const x2=TXT(hi,'2×',0,0,220,MNT);const k2=raja(hi,MNT);const tk=[];for(let i=0;i<90;i++)tk.push(B4(hi,0,0,12,12,AMB));const kt=[0,1,2].map(i=>B4(hi,0,0,44,44,MNT));const la=TXT(hi,'',760,1390,92,AMB),lb=TXT(hi,'3 / detik',290,1390,92,MNT);
function rHit(t){const u=t<B.r1;at(m2.g,u?360:760,u?1190:1130,u?1.1+.04*Math.sin(R*8):.95);kedip(m2,u?12:9);show(pn,u?1:0);show(x2,u?1:0);at(pn,760,1160-mod(R*60,30));x2.setAttribute('x',760);x2.setAttribute('y',1090);show(k2,u?0:1);at(k2,290,1150,1);tk.forEach((e,i)=>{const p=mod(R*1.6+rnd(i),1);e.setAttribute('x',540+rnd(i+7)*440);e.setAttribute('y',1000-p*330);show(e,!u&&t>B.r1+.5?1-p:0);});kt.forEach((e,i)=>{const p=mod(R*.5+i/3,1);e.setAttribute('x',200+i*66);e.setAttribute('y',990-p*110);show(e,t>=B.kas?1-p*.8:0);});la.textContent=u?'':Math.round(200*eo(seg(t,B.r1+.6,B.r1+2)))+' juta / detik';la.setAttribute('font-size',76);show(lb,t>=B.kas?1:0);}
/* 19 langkah */
const ny=$('#nyCam');meja(ny,1260);const k3=raja(ny,MNT);const m3=mesin(ny);const c19=TXT(ny,'',540,960,300,INK);const cl=LBL(ny,'langkah',540,1030,50,GREY);
function rNy(t){const u=seg(t,B.nyerah,B.pertama);c19.textContent=String(Math.max(1,Math.round(19*eo(seg(t,B.nyerah-.2,B.nyerah+1.8)))));const j=ei(seg(t,B.nyerah+1.5,B.nyerah+2.1));const g=k3;g.setAttribute('transform',`translate(${240} ${1260}) rotate(${88*j}) translate(0 -130) scale(1.05)`);at(m3.g,850,1130,.9);kedip(m3,8);}
Object.assign(RENDER,{duel:rDuel,skor:rSkor,hit:rHit,ny:rNy});

slam('#x0',0.,B.juara-.25,.05);say('#x1',B.juara,B.pilih-.25);slam('#x2',B.pilih,B.y96-.25);say('#x3',B.y96,B.g1-.25);slam('#x4',B.g1,B.bangkit-.25);say('#x5',B.bangkit,B.ibm-.25);say('#x6',B.ibm,B.r1-.25);say('#x7',B.r1,B.tiga-.25);slam('#x8',B.tiga,B.y97-.25);say('#x9',B.y97,B.satu-.25);say('#x10',B.satu,B.nyerah-.25);slam('#x11',B.nyerah,B.pertama-.25);say('#x12',B.pertama,B.inget-.25);say('#x13',B.inget,B.q-.25);slam('#x14',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);B4(g,-40,-90,80,130,'#10273d',{rx:8,stroke:AMB,'stroke-width':6});[0,1,2].forEach(i=>C(g,-20+i*20,-60,6,AMB));return{update(p){at(g,lerp(-220,1300,p),1362,0.7);}};}});
}
