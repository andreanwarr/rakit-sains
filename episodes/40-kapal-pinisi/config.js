/* 40 Kapal Pinisi — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Kapal Pinisi';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['sea',0],['wood',B.lapuk],['yard',B.m3],['sea',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.m1,'warm',540,1100],[B.sol1,'navy',540,1000],[B.m2,'warm',540,1100],[B.sol2,'navy',540,1000],[B.m3,'warm',540,1100],[B.ingatan,'navy',540,1000],[B.q,'navy',540,960]];
