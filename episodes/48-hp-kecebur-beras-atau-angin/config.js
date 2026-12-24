/* 48 HP Kecebur: Beras atau Angin — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — HP Kecebur: Beras atau Angin';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['open',0],['tes',B.r1],['ken',B.ken],['risk',B.r2],['cara',B.jadi],['open',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,1050],[B.apple,'warm',540,1050],[B.r1,'navy',540,1050],[B.r2,'warm',540,1050],[B.jadi,'navy',540,1050]];
