/* ===== Episode baru: adegan & ketukan =====
   Pola tiap view: buat objek SVG sekali, lalu fungsi render(t) yang MURNI dari waktu
   (t = waktu adegan untuk event, R = waktu video untuk gerak ambien). Daftarkan di RENDER. */
const introCam=$('#introCam');
const bola=S('circle',{cx:540,cy:1100,r:160,fill:'#78d3c4'},introCam);
function renderIntro(t){
  bola.setAttribute('cy',1100+Math.sin(R*2)*40);
  const z=lerp(1.1,1,eo(seg(t,0,1.2)));
  introCam.setAttribute('transform',`translate(540 960) scale(${z}) translate(-540 -960)`);}
Object.assign(RENDER,{intro:renderIntro});

/* ketukan teks: say / slam / pop / count / tag(n, masuk, solusi, keluar) */
say('#tJudul',.5,ENDCARD_AT-.5);
endcard({at:ENDCARD_AT});
