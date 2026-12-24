/* 58 Kereta Ngerem Mendadak — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Kereta Ngerem Mendadak';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['open',0],['ber',B.m1],['lic',B.m2],['nb',B.m3],['per',B.maka],['logo',ENDCARD_AT]];
const BGK=[[0,'warm',540,1050],[B.maka,'navy',540,1050]];
