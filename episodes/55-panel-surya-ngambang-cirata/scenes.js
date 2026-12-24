/* ===== 55 PLTS Terapung Cirata ===== */
{
const AMB='#ffb547',MNT='#78d3c4',INK='#f3f7f9',GREY='#9fb1c2',RED='#ff6b5a',SKY='#8fd0ff',NAV='#0c192a',GRN='#4f9d5b',SOIL='#4a3a2b',STL='#7d8a96';
function show(e,o){e.setAttribute('opacity',clamp(o));}
const at=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const TXT=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Big Shoulders Display'",'font-weight':800,'font-size':sz,fill},p);
const LBL=(p,t,x,y,sz,fill,anchor='middle')=>TX(t,x,y,{'text-anchor':anchor,'font-family':"'Plus Jakarta Sans'",'font-weight':700,'font-size':sz,fill},p);
const C=(p,x,y,r,f,o={})=>S('circle',{cx:x,cy:y,r,fill:f,...o},p),B4=(p,x,y,w,h,f,o={})=>S('rect',{x,y,width:w,height:h,fill:f,...o},p),PA=(p,d,f,o={})=>S('path',{d,fill:f,...o},p),LN=(p,d,c,w,o={})=>S('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o},p),G=(p,o={})=>S('g',o,p);
const orang=(p,c=AMB)=>{const g=G(p);C(g,0,-86,24,c);B4(g,-26,-58,52,74,c,{rx:18});B4(g,-22,8,18,58,c,{rx:8});B4(g,4,8,18,58,c,{rx:8});return g;};

const panel=(p,s=1)=>{const g=G(p);PA(g,'M-80 -30 L60 -30 L90 20 L-60 20 Z','#1f4f8f',{stroke:'#bcd6ee','stroke-width':5});LN(g,'M-34 -30 L-10 20 M13 -30 L40 20 M-70 -6 L74 -6','#bcd6ee',3);B4(g,-60,24,40,20,AMB,{rx:8});B4(g,44,24,40,20,AMB,{rx:8});return g;};
const air=(p,c,o=1)=>{const e=PA(p,'',c,{opacity:o});return(y,k=0,am=8)=>{let d=`M-60 2000 L-60 ${y}`;for(let x=-60;x<=1140;x+=36)d+=` L${x} ${y+Math.sin(x*.018+R*2+k)*am}`;e.setAttribute('d',d+' L1140 2000 Z');};};
const bukit=(p,y)=>[[40,300],[400,250],[760,320],[1060,260]].forEach(([x,r],i)=>C(p,x,y+r*.55,r,i%2?'#1c4436':'#235442'));
/* pembuka: hamparan panel */
const op=$('#openCam');bukit(op,960);const w1=air(op,'#1f5f86');const PN=[];for(let r=0;r<5;r++)for(let c=0;c<7;c++){const g=panel(op);PN.push({g,r,c});}const sun=G(op);C(sun,0,0,62,'#ffd36b');for(let i=0;i<10;i++)LN(sun,'M0 -84 V-112','#ffd36b',10,{transform:`rotate(${i*36})`});const kil=PA(op,'M0 -34 L200 -34 L120 420 L-80 420 Z','#fff',{opacity:.18});const ct=TXT(op,'',540,1405,110,AMB);
function rOpen(t){w1(1000,0);at(sun,960,730,1,R*20);PN.forEach(o=>{const s=.5+o.r*.13;const x=540+(o.c-3)*186*s+Math.sin(R*1.2+o.r)*4,y=1030+o.r*62+Math.sin(R*2+o.c*.7+o.r)*7;const u=bk(seg(t,-.4+o.r*.05+o.c*.04,.1+o.r*.05+o.c*.04));at(o.g,x,y,s*Math.max(.3,u));});kil.setAttribute('transform',`translate(${mod(R*420,1700)-300} 1000)`);const u=eo(seg(t,-.1,1.4));ct.textContent=t<B.ngambang?Math.round(340*u)+' ribu':'';}
/* kedalaman */
const dl=$('#dalCam');const w2=air(dl,'#1f5f86');const DP=[0,1,2,3].map(()=>panel(dl));PA(dl,'M-60 1420 Q200 1370 540 1400 Q860 1430 1140 1390 L1140 2000 L-60 2000 Z',SOIL);const uk=LN(dl,'M930 900 V1390 M900 900 H960 M900 1390 H960',MNT,8);const ut=TXT(dl,'100 m',765,1160,110,MNT);const tg=[0,1,2,3].map(i=>B4(dl,0,900,22,500,STL,{rx:4}));const xx=LN(dl,'M200 980 L760 1330 M760 980 L200 1330',RED,26);const pl=[0,1,2,3].map(i=>LN(dl,'',GREY,5,{'stroke-dasharray':'14 12'}));
function rDal(t){w2(890,0);const tiang=t>=B.m2&&t<B.gak;DP.forEach((d,i)=>{const x=170+i*190,y=870+Math.sin(R*2+i)*8;at(d,x,y,1.05);tg[i].setAttribute('x',x-11);show(tg[i],tiang?eo(seg(t,B.m2+i*.15,B.m2+.6+i*.15)):0);pl[i].setAttribute('d',`M${x} ${y+40} Q${x+30} 1150 ${x+(i-1.5)*40} 1400`);show(pl[i],t>=B.gak&&t<B.pulau?.8:0);});show(xx,tiang&&t>B.m2+1.8?1:0);show(uk,t<B.gak?1:0);show(ut,t<B.m2?1:0);}
/* lahan */
const lh=$('#lahCam');const da=G(lh);B4(da,90,760,900,560,'#4f7f3f',{rx:24});for(let i=0;i<5;i++)B4(da,110+i*176,780,156,240,i%2?'#8fbf4d':'#74a83f',{rx:10});for(let i=0;i<9;i++){const x=160+(i%5)*180+(i>4?80:0),y=1130+Math.floor(i/5)*110;B4(da,x-34,y-20,68,54,'#e9dcc3');PA(da,`M${x-48} ${y-20} L${x} ${y-64} L${x+48} ${y-20} Z`,'#b5523b');}const wd=G(lh);PA(wd,'M160 860 Q300 720 520 800 Q760 700 900 860 Q1010 1010 860 1160 Q760 1330 520 1270 Q260 1340 170 1160 Q80 1010 160 860 Z','#1f6f9f');const PL=[];for(let i=0;i<13;i++){const g=G(wd);for(let k=0;k<6;k++)B4(g,(k%3)*17,Math.floor(k/3)*17,15,15,'#0f3566',{stroke:'#9cc6ee','stroke-width':2});PL.push(g);}const l4=TXT(wd,'4%',760,1110,190,AMB);const ha=TXT(lh,'200 hektare',540,1420,100,MNT);const p13=TXT(lh,'13 pulau',540,1420,110,AMB);
function rLah(t){const w=t>=B.waduk;show(da,w?0:1);show(wd,w?1:0);PL.forEach((g,i)=>{at(g,260+(i%4)*76+(i>7?20:0),880+Math.floor(i/4)*70+Math.sin(R*2+i)*3,1);const s0=t>=B.pulau?B.pulau:B.waduk;show(g,seg(t,s0+i*.07,s0+.2+i*.07));});const m2=t>=B.m2;show(l4,w&&!m2&&t>=B.pers?1:0);show(p13,m2?1:0);show(ha,m2?0:1);}
/* naik turun */
const nt=$('#naikCam');B4(nt,830,760,250,640,SOIL);for(let i=0;i<8;i++){B4(nt,790,780+i*72,40,6,GREY);}const w4=air(nt,'#1f5f86');const NP=[0,1,2].map(()=>panel(nt));const dn=PA(nt,'M790 700 L1140 700 L1140 2000 L700 2000 Z',SOIL);const kb=LN(nt,'',AMB,10);const gd=G(nt);B4(gd,-70,-540,140,540,'#35506b');for(let i=0;i<4;i++)for(let k=0;k<2;k++)B4(gd,-50+k*56,-510+i*132,40,70,'#ffe08a',{rx:4});at(gd,970,1330);const uk2=LN(nt,'M60 830 V1350 M34 830 H86 M34 1350 H86',MNT,8);const u15=TXT(nt,'15 m',150,1110,110,MNT);u15.setAttribute('text-anchor','start');
function rNaik(t){const y=1090+Math.sin(R*1.5)*230;w4(y,0);NP.forEach((p,i)=>at(p,230+i*200,y-22+Math.sin(R*2+i)*5,1.1));kb.setAttribute('d',`M690 ${y+16} Q760 ${y+170} 800 ${(y+800)/2} T880 760`);show(kb,t>=B.kabel?1:.0);show(gd,t<B.ngambang2?1:0);}
/* rumah */
const rm=$('#rumCam');const RM=[];for(let i=0;i<24;i++){const x=130+(i%6)*164,y=850+Math.floor(i/6)*140;const g=G(rm);B4(g,-46,-30,92,74,'#e9dcc3');PA(g,'M-62 -30 L0 -84 L62 -30 Z','#b5523b');const j=B4(g,-20,-10,40,34,'#24323f',{rx:4});at(g,x,y);RM.push(j);}
function rRum(t){RM.forEach((j,i)=>j.setAttribute('fill',t>B.hasil+.2+i*.06?(rnd(i+Math.floor(R*2))>.04?'#ffd36b':'#fff3c9'):'#24323f'));}
Object.assign(RENDER,{open:rOpen,dal:rDal,lah:rLah,naik:rNaik,rum:rRum});
tag(1,B.m1,B.waduk,B.m2-.3);tag(2,B.m2,B.gak,B.m3-.3);tag(3,B.m3,B.ngambang2,B.hasil-.3);
slam('#x0',0.,B.ngambang-.25,.05);slam('#x1',B.ngambang,B.dalam-.25);say('#x2',B.dalam,B.nama-.25);say('#x3',B.nama,B.asia-.25);say('#x4',B.asia,B.ken-.25);slam('#x5',B.ken,B.m1-.25);say('#x6',B.darat,B.waduk-.25);say('#x7',B.waduk,B.m2-.25);say('#x8',B.m2+1,B.gak-.25);say('#x9',B.gak,B.pulau-.25);say('#x10',B.pulau,B.m3-.25);say('#x11',B.m3+1,B.ngambang2-.25);say('#x12',B.ngambang2,B.hasil-.25);slam('#x13',B.hasil,B.q-.25);slam('#x14',B.q,B.fol-.25);
pop('#tKom',B.kom,(B.next||B.fol)-.2);pop('#tFol',B.fol,ENDCARD_AT-.25);
endcard({at:ENDCARD_AT,makeHero(layer){const g=G(layer);PA(g,'M-80 -20 L60 -20 L90 30 L-60 30 Z','#1f4f8f',{stroke:'#bcd6ee','stroke-width':5});LN(g,'M-10 -20 L14 30 M-70 4 L74 4','#bcd6ee',3);return{update(p){at(g,lerp(-220,1300,p),1350);}};}});
}
