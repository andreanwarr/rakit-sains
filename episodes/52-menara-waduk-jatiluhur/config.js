/* 52 Menara Raksasa Waduk Jatiluhur — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Menara Raksasa Waduk Jatiluhur';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['open',0],['bend',B.m1],['men',B.m2],['lis',B.m3],['wad',B.waduk],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,1050],[B.m1,'warm',540,1050],[B.buang,'navy',540,1050],[B.m2,'warm',540,1050],[B.pintu,'navy',540,1050],[B.m3,'warm',540,1050],[B.listrik,'navy',540,1050]];
