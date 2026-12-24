/* 30 HP dicas 100 atau 80 — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — HP Dicas 100 atau 80 Persen';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['ph',0],['cell',B.r2],['heat',B.r3],['ph',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.ternyata,'warm',540,1100],[B.adu,'navy',540,960],[B.r1,'navy',540,1000],[B.r2,'navy',540,1000],[B.ion,'warm',540,1100],[B.p80,'navy',540,1000],[B.r3,'warm',540,1100],[B.fitur,'navy',540,1000],[B.q,'navy',540,960]];
