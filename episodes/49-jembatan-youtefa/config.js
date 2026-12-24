/* 49 Jembatan Youtefa — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Jembatan Youtefa';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['laut',0],['jadi',B.nama],['gal',B.m1],['laut',B.m2],['ang',B.m3],['jadi',B.skr],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,1050],[B.m1,'warm',540,1050],[B.gal,'navy',540,1050],[B.m2,'warm',540,1050],[B.m3,'warm',540,1050],[B.tarik,'navy',540,1050]];
