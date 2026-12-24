/* 54 Rem Depan atau Belakang — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Rem Depan atau Belakang';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['open',0],['jar',B.bel],['gaya',B.ken],['open',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'warm',540,1050],[B.bel,'navy',540,1050],[B.ken,'warm',540,1050],[B.jangan,'navy',540,1050]];
