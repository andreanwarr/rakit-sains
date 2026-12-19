/* 32 Gorila vs Grizzly — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Gorila vs Grizzly';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['arena',0],['scale',B.r1],['bite',B.r2],['arena',B.r3],['logo',ENDCARD_AT]];
const BGK=[[0,'warm',540,1100],[B.adu,'navy',540,960],[B.r1,'navy',540,1000],[B.r2,'warm',540,1100],[B.r3,'navy',540,1000],[B.q,'navy',540,960]];
