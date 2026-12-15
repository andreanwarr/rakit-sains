/* 10 Borobudur — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Borobudur';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['temple',0],['joint',B.m1],['rain',B.m2],['hill',B.m3],['temple',B.recap],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.m1,'warm',540,1100],[B.s1,'navy',540,1000],[B.m2,'warm',540,1100],[B.s2,'navy',540,1000],[B.m3,'warm',540,1100],[B.s3,'navy',540,1000],[B.recap,'navy',540,960]];
