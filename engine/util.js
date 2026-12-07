/* ===== Rakit Sains engine: util & waktu =====
   Semua visual = fungsi murni dari waktu. Dua jam:
   - t (waktu adegan) = animOrig(waktu video), untuk event/keyframe
   - R (waktu video), untuk gerak ambien (napas kamera, putaran roda, grain)
   ANCH (di config.js episode) memetakan waktu adegan -> waktu video supaya adegan pas dengan VO. */
const W=1080,H=1920;
const $=s=>document.querySelector(s),NS='http://www.w3.org/2000/svg';
function S(tag,attrs={},parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
const TX=(txt,x,y,attrs,parent)=>{const e=S('text',{x,y,...attrs},parent);e.textContent=txt;return e;};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(t,a,b)=>clamp((t-a)/(b-a)),lerp=(a,b,u)=>a+(b-a)*u;
const sm=x=>{x=clamp(x);return x*x*(3-2*x)},eo=x=>{x=clamp(x);return 1-Math.pow(1-x,3)},ei=x=>{x=clamp(x);return x*x*x};
const bk=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const mod=(a,n)=>((a%n)+n)%n,rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function kf(K,t){if(t<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(t<=K[i][0]){const A=K[i-1],B=K[i],u=sm((t-A[0])/(B[0]-A[0]));return A.slice(1).map((v,j)=>v+(B[j+1]-v)*u);}return K.at(-1).slice(1);}
let R=0;
function pw(x,a,b){if(x<=ANCH[0][a])return ANCH[0][b]+(x-ANCH[0][a]);for(let i=1;i<ANCH.length;i++)if(x<=ANCH[i][a]){const A=ANCH[i-1],B=ANCH[i];return A[b]+(x-A[a])*(B[b]-A[b])/(B[a]-A[a]);}const L=ANCH.at(-1);return L[b]+(x-L[a]);}
const animOrig=tn=>pw(tn,1,0),newOf=to=>pw(to,0,1);
/* jarak dunia dihitung di waktu video: kecepatan mengikuti adegan, tapi tidak ikut melambat saat adegan diregangkan */
function makeD(VK0){const VK=VK0;const t0=newOf(VK[0][0]),t1=newOf(VK.at(-1)[0]),dt=1/240,n=Math.ceil((t1-t0)/dt)+2,A=new Float64Array(n);
  const vo=t=>{if(t<=VK[0][0])return VK[0][1];for(let i=1;i<VK.length;i++)if(t<=VK[i][0]){const a=VK[i-1],b=VK[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]);}return VK.at(-1)[1];};const v=tn=>vo(animOrig(tn));
  for(let i=1;i<n;i++)A[i]=A[i-1]+v(t0+i*dt)*dt;
  const D=t=>{const f=clamp((t-t0)/dt,0,n-2),k=Math.floor(f);return A[k]+(A[k+1]-A[k])*(f-k);};D.v=v;return D;}
function fit(){const s=Math.min(innerWidth/W,innerHeight/H);$('#stage').style.transform=`translate(-50%,-50%) scale(${s})`;}
addEventListener('resize',fit);fit();
