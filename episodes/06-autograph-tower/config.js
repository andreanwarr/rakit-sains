/* 06 Autograph Tower — waktu dari B (beats.json) */
const TITLE='Rakit Sains — Autograph Tower';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['tower',0],['ground',B.m1],['quake',B.m2],['wind',B.m3],['tower',B.recap],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.m1,'warm',540,1200],[B.s1,'navy',540,1100],[B.m2,'warm',540,1100],[B.s2,'navy',540,1000],[B.m3,'warm',540,1000],[B.s3,'navy',540,1000]];
