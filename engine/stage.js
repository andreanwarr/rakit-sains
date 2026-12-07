/* ===== Rakit Sains engine: panggung bersama ===== */
/* ================= defs bersama ================= */
const defsHost=S('svg',{width:0,height:0,style:'position:absolute'},document.body);const defs=S('defs',{},defsHost);
function lg(id,stops,x2=0,y2=1){const g=S('linearGradient',{id,x1:0,y1:0,x2,y2},defs);stops.forEach(([o,c])=>S('stop',{offset:o,'stop-color':c},g));}
lg('gBody',[[0,'#ffffff'],[.55,'#e9eff3'],[1,'#b9c7d3']]);
lg('gSteel',[[0,'#e6eef4'],[.35,'#b4c3d0'],[1,'#7d91a5']]);
lg('gConc',[[0,'#b4c1cc'],[1,'#7c8d9d']]);
lg('gSky',[[0,'rgba(120,211,196,0)'],[1,'rgba(120,211,196,.10)']]);
{const f=S('filter',{id:'glowF',x:'-50%',y:'-50%',width:'200%',height:'200%'},defs);S('feGaussianBlur',{stdDeviation:6,result:'b'},f);const m=S('feMerge',{},f);S('feMergeNode',{in:'b'},m);S('feMergeNode',{in:'SourceGraphic'},m);}

/* ---------- adegan & whip: SCN dari config.js ---------- */
const VIEWS={};new Set(SCN.map(s=>s[0])).forEach(k=>VIEWS[k]=$('#v_'+k));
function sceneAt(t){let i=0;for(let k=0;k<SCN.length;k++)if(t>=SCN[k][1])i=k;return i;}
const RENDER={};

/* ---------- latar brand: navy (normal/solusi) <-> hangat (masalah); BGK dari config.js ---------- */
const TH={navy:'radial-gradient(110% 70% at 50% 38%,#18375a 0%,#0c192a 52%,#060e19 100%)',
          warm:'radial-gradient(110% 70% at 50% 38%,#4b2130 0%,#25121d 52%,#12080f 100%)'};
const ACC={navy:'#78d3c4',warm:'#ffb547'};
function renderBg(t){let j=0;for(let k=0;k<BGK.length;k++)if(t>=BGK[k][0])j=k;const [T0,th,x,y]=BGK[j];const u=seg(t,T0,T0+.75);
  const base=$('#bgBase'),wash=$('#bgWash');
  if(j>0&&u<1){base.style.background=TH[BGK[j-1][1]];wash.style.background=TH[th];wash.style.clipPath=`circle(${eo(u)*2300}px at ${x}px ${y}px)`;wash.style.display='block';}
  else{base.style.background=TH[th];wash.style.display='none';}
  document.documentElement.style.setProperty('--acc',(u<.4&&j>0)?ACC[BGK[j-1][1]]:ACC[th]);
  const gr=$('#grid');gr.style.opacity=.075+.035*Math.sin(R*.9);gr.style.transform=`translate(${(R*9)%90}px,${(R*5)%90}px)`;
  const gi=Math.floor(R*12);$('#grain').style.transform=`translate(${rnd(gi)*240-120}px,${rnd(gi+7)*240-120}px)`;
  $('#glow').style.background=`radial-gradient(40% 25% at ${50+Math.sin(R*.31)*18}% ${40+Math.cos(R*.23)*12}%,${th==='warm'?'rgba(255,140,80,.10)':'rgba(120,211,196,.09)'},transparent 70%)`;}

/* ---------- timeline teks: posisi ditulis di waktu adegan, otomatis dipetakan ke waktu video ---------- */
const tl=gsap.timeline({paused:true});let RAW=false;['to','from','fromTo','set'].forEach(m=>{const f=tl[m].bind(tl);tl[m]=(...a)=>{const p=a[a.length-1];if(!RAW&&typeof p==='number')a[a.length-1]=newOf(p);return f(...a);};});
function split(sel){const el=$(sel);if(el.dataset.split)return el.querySelectorAll('.wd');el.dataset.split=1;
  const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(' '));return;}const s=document.createElement('span');s.className='wd';s.textContent=p;f.appendChild(s);});c.replaceWith(f);}else if(c.nodeType===1&&c.tagName!=='BR'&&!c.classList.contains('wd'))walk(c);});};walk(el);return el.querySelectorAll('.wd');}
/* pintu teks 1: kata naik dengan blur vertikal */
function say(sel,at,out,st=.08){const w=split(sel);tl.set(sel,{opacity:1},at);tl.fromTo(w,{opacity:0,yPercent:70,scaleY:1.35,filter:'blur(10px)'},{opacity:1,yPercent:0,scaleY:1,filter:'blur(0px)',duration:.55,stagger:st,ease:'power3.out'},at);
  if(out)tl.to(sel,{opacity:0,y:-60,filter:'blur(12px)',duration:.35,ease:'power2.in'},out);}
/* pintu teks 2: dihantam dari samping dengan blur horizontal */
function slam(sel,at,out,from=1){tl.fromTo(sel,{opacity:0,x:420*from,skewX:-14*from,filter:'blur(18px)'},{opacity:1,x:0,skewX:0,filter:'blur(0px)',duration:.5,ease:'expo.out'},at);
  if(out)tl.to(sel,{opacity:0,x:-300*from,filter:'blur(14px)',duration:.32,ease:'power2.in'},out);}
/* pintu teks 3: tumbuh dari kecil dengan pegas */
function pop(sel,at,out){tl.fromTo(sel,{opacity:0,scale:.55,filter:'blur(10px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.6,ease:'back.out(1.8)'},at);
  if(out)tl.to(sel,{opacity:0,scale:1.15,filter:'blur(12px)',duration:.3,ease:'power2.in'},out);}
function count(sel,at,dur,to,fmt=v=>String(Math.round(v))){const o={v:0};tl.fromTo(o,{v:0},{v:to,duration:dur,ease:'power2.out',onUpdate:()=>{$(sel).textContent=fmt(o.v);}},at);}
/* tag MASALAH n -> SOLUSI: pelat dibaut, lalu kata diganti dengan putaran */
function tag(n,at,sol,out){const s=`#tag${n}`;tl.fromTo(s,{opacity:0,clipPath:'inset(0 100% 0 0 round 16px)',x:-60},{opacity:1,clipPath:'inset(0 0% 0 0 round 16px)',x:0,duration:.5,ease:'power3.out'},at);
  tl.fromTo(`${s} .bolt`,{scale:0},{scale:1,duration:.3,ease:'back.out(3)',stagger:.08},at+.35);
  tl.set(`${s} .k2`,{yPercent:100},0);tl.to(`${s} .k1`,{yPercent:-100,duration:.35,ease:'power3.inOut'},sol);tl.to(`${s} .k2`,{yPercent:0,duration:.35,ease:'power3.inOut'},sol);
  tl.fromTo(s,{scale:1},{scale:1.08,duration:.18,yoyo:true,repeat:1,ease:'power2.out'},sol);
  tl.to(s,{opacity:0,y:-40,filter:'blur(10px)',duration:.3,ease:'power2.in'},out);}
/* tag dibuat otomatis kalau belum ada di ui.html */
const _tag=tag;tag=function(n,...a){if(!$('#tag'+n)){const d=document.createElement('div');d.className='tag';d.id='tag'+n;
  d.innerHTML=`<i class="bolt"></i><span class="wsw"><span class="k1">MASALAH</span><span class="k2" style="color:var(--mint)">SOLUSI</span></span><span class="n">${n}</span><i class="bolt"></i>`;$('#sub').before(d);}return _tag(n,...a);};

/* ---------- ending: logo dirakit, slogan, handle, objek episode lewat, fade ----------
   endcard({at, makeHero}) — at = waktu adegan mulai ending; makeHero(layer) -> {update(p)} opsional */
function endcard({at:T0,makeHero}){
  const logoArt=$('#logoArt');
  const lTrack=S('g',{},logoArt);const lRail=S('rect',{x:0,y:1398,width:1080,height:6,rx:3,fill:'#78d3c4'},lTrack);
  const lSleep=S('g',{},lTrack);for(let x=10;x<1080;x+=44)S('rect',{x,y:1406,width:24,height:10,rx:2,fill:'#2b4a66'},lSleep);
  const hero=makeHero?makeHero(logoArt):null;const bolts=[];for(let i=0;i<16;i++)bolts.push(S('circle',{r:5+rnd(i+900)*6,fill:'#78d3c4'},logoArt));
  const ringL=S('circle',{cx:540,cy:810,r:10,fill:'none',stroke:'#78d3c4','stroke-width':4},logoArt);
  RENDER.logo=t=>{const u=seg(t,T0+.35,T0+1.05);bolts.forEach((b,i)=>{const a=-Math.PI*rnd(i+3)*2,v=180+rnd(i+5)*380;b.setAttribute('cx',540+Math.cos(a)*v*eo(u));b.setAttribute('cy',810+Math.sin(a)*v*eo(u)*.6);b.setAttribute('opacity',u>0&&u<1?1-u:0);});
    ringL.setAttribute('r',40+eo(u)*700);ringL.setAttribute('opacity',u>0&&u<1?(1-u)*.8:0);
    const r=eo(seg(t,T0+.6,T0+1.3));lRail.setAttribute('x',540-540*r);lRail.setAttribute('width',1080*r);lSleep.setAttribute('opacity',r);
    if(hero)hero.update(seg(t,T0+1.0,T0+3.6));};
  tl.fromTo('#wm',{opacity:0},{opacity:.6,duration:.6},.4);tl.to('#wm',{opacity:0,duration:.3},T0-.3);
  tl.fromTo('#logoWrap',{opacity:0},{opacity:1,duration:.01},T0+.05);
  tl.fromTo('#lgTop',{y:-420,filter:'blur(20px)'},{y:0,filter:'blur(0px)',duration:.45,ease:'power3.in'},T0+.05);
  tl.fromTo('#lgBot',{y:420,filter:'blur(20px)'},{y:0,filter:'blur(0px)',duration:.45,ease:'power3.in'},T0+.05);
  tl.fromTo('#logoWrap',{scale:1.06},{scale:1,duration:.6,ease:'elastic.out(1,.45)'},T0+.5);
  say('#tSlogan',T0+.65,null,.09);tl.fromTo('#tHandle',{opacity:0,y:20},{opacity:1,y:0,duration:.5,ease:'power3.out'},T0+1.6);tl.fromTo('#fade',{opacity:0},{opacity:1,duration:.45,ease:'power1.in'},T0+3.35);
  tl.to('#logoWrap',{scale:1.03,y:-8,duration:2.8,ease:'sine.inOut'},T0+1.1);}
