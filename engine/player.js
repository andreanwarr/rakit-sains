/* ===== Rakit Sains engine: subtitle, render, kontrol ===== */
tl.to({},{duration:.01},DUR);
let subIdx=-2;
function renderSub(t){let k=-1;for(let i=0;i<SUBS.length;i++){const nx=SUBS[i+1];const end=nx&&nx[0]-SUBS[i][1]<.5?nx[0]:SUBS[i][1];if(t>=SUBS[i][0]&&t<end){k=i;break;}}
  const box=$('#sub');
  if(k!==subIdx){subIdx=k;box.innerHTML=k<0?'':'<span class="bx">'+SUBS[k][2].map(w=>`<span class="w">${w[1]}</span>`).join(' ')+'</span>';}
  if(k<0)return;const c=SUBS[k],ws=box.querySelectorAll('.w');
  c[2].forEach((w,i)=>{const nxt=c[2][i+1]?c[2][i+1][0]:c[1];const on=t>=w[0],cur=on&&t<nxt;ws[i].style.color=cur?'var(--acc)':'#f3f7f9';ws[i].style.opacity=on?1:.62;});
  const u=eo(seg(t,c[0],c[0]+.16));box.firstChild.style.transform=`translateY(${(1-u)*14}px) scale(${.94+.06*u})`;}
const VDUR=newOf(DUR);
const M=gsap.timeline({paused:true});M.to({},{duration:VDUR});
/* ================= render: fungsi murni dari waktu video ================= */
function render(){const tv=M.time();R=tv;tl.time(tv,false);const t=animOrig(tv),i=sceneAt(t),cur=SCN[i][0];renderBg(t);
  for(const k in VIEWS){VIEWS[k].style.display=k===cur?'':'none';VIEWS[k].style.transform='';VIEWS[k].style.filter='';}
  /* whip: blur berarah, arah bergantian */
  const el=VIEWS[cur],dir=i%2?1:-1;
  const next=SCN[i+1];if(next&&t>next[1]-.28){const e=ei(seg(t,next[1]-.28,next[1]));const ax=(i+1)%2?'X':'Y';el.style.transform=`translate${ax}(${-170*e*dir}px)`;el.style.filter=`blur(${16*e}px)`;}
  if(i>0&&t<SCN[i][1]+.38){const e=1-eo(seg(t,SCN[i][1],SCN[i][1]+.38));const ax=i%2?'X':'Y';el.style.transform=`translate${ax}(${170*e*dir}px)`;el.style.filter=`blur(${16*e}px)`;}
  RENDER[cur](t);
  if(cur!=='panto')$('#flash').style.opacity=0;renderSub(tv>=SUB_HIDE_AFTER?-1:tv);}
gsap.ticker.add(render);

/* ================= kontrol: autoplay + loop, tanpa player ================= */
const q=new URLSearchParams(location.search),vo=$('#vo'),hasVO=!!vo.getAttribute('src');let audioOn=false;
function start(){M.play(0);if(hasVO){vo.currentTime=0;vo.play().then(()=>audioOn=true).catch(()=>{});}}
M.eventCallback('onComplete',()=>start());
gsap.ticker.add(()=>{if(!audioOn||M.paused())return;if(Math.abs(vo.currentTime-M.time())>.12&&M.time()<vo.duration)vo.currentTime=M.time();});
window.OPENER={W,H,DURATION:VDUR,tl:M,ready:false,seek(t){M.pause(t,false);render();},play:start};
addEventListener('keydown',e=>{if(/^[rR]$/.test(e.key))start();if(e.code==='Space'){e.preventDefault();if(M.paused()){M.play();if(hasVO)vo.play();}else{M.pause();vo.pause();}}});
if(q.has('debug')){const dbg=$('#dbg');dbg.style.display='flex';const sc=$('#dScrub'),ck=$('#dClock');let drag=false;
  gsap.ticker.add(()=>{if(!drag)sc.value=String(M.time()/VDUR*1000);ck.textContent=M.time().toFixed(2)+'s';$('#dPlay').textContent=M.paused()?'Play':'Pause';});
  sc.addEventListener('pointerdown',()=>{drag=true;M.pause();vo.pause();});addEventListener('pointerup',()=>drag=false);
  sc.addEventListener('input',()=>{M.pause();M.time(sc.value/1000*VDUR);vo.currentTime=M.time();});$('#dPlay').onclick=()=>{if(M.paused()){M.play();vo.play();}else{M.pause();vo.pause();}};}
document.fonts.ready.then(()=>{render();window.OPENER.ready=true;if(q.has('clean'))return;
  if(!hasVO){start();return;}
  vo.play().then(()=>{audioOn=true;vo.currentTime=0;M.play(0);}).catch(()=>{const go=()=>{removeEventListener('pointerdown',go);removeEventListener('keydown',go);start();};addEventListener('pointerdown',go);addEventListener('keydown',go);});});
