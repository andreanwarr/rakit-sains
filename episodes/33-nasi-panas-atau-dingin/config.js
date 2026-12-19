/* 33 Nasi panas atau dingin — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Nasi Panas atau Nasi Dingin';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['bowls',0],['starch',B.pati],['graph',B.r2],['safe',B.r3],['bowls',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.katanya,'warm',540,1100],[B.adu,'navy',540,960],[B.r1,'navy',540,1000],[B.r2,'warm',540,1100],[B.porsi,'navy',540,1000],[B.r3,'warm',540,1100],[B.kulkas,'navy',540,1000],[B.q,'navy',540,960]];
