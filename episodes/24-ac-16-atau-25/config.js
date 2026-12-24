/* 24 AC 16 atau 25 — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — AC 16 atau 25 Derajat';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['rooms',0],['logo',ENDCARD_AT]];
const BGK=[[0,'warm',540,1000],[B.setel,'navy',540,960],[B.r1,'navy',540,1000],[B.r2,'navy',540,1000],[B.kompresor,'warm',540,1100],[B.r3,'navy',540,1000],[B.lupa,'warm',540,1100],[B.saran,'navy',540,1000],[B.q,'navy',540,960]];
