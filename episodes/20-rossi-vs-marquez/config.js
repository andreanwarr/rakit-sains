/* 20 Rossi vs Márquez — semua waktu dari B (beats.json). Kuning = Rossi, merah = Márquez */
const TITLE='Rakit Sains — Rossi vs Márquez';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['duel',0],['troph',B.r1],['wins',B.r2],['time',B.r3],['duel',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.r1,'navy',540,1000],[B.ago,'warm',540,1100],[B.r2,'navy',540,1000],[B.belum,'warm',540,1100],[B.r3,'navy',540,1000],[B.jatuh,'warm',540,1100],[B.balik,'navy',540,1000],[B.q,'navy',540,960]];
