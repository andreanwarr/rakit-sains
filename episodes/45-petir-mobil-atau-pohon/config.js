/* 45 Petir Mobil atau Pohon — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Petir Mobil atau Pohon';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['open',0],['tree',B.pohon],['car',B.mobil],['aman',B.aman],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,1050],[B.pohon,'warm',540,1050],[B.mobil,'navy',540,1050],[B.aman,'navy',540,1050]];
