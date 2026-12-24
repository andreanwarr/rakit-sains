/* 21 Tol Bali Mandara — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Tol Bali Mandara';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['bay',0],['sect',B.m2],['deck',B.m3],['bay',B.req],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.m1,'warm',540,1100],[B.pindah,'navy',540,1000],[B.m2,'warm',540,1100],[B.tiang,'navy',540,1000],[B.m3,'warm',540,1100],[B.kebut,'navy',540,1000],[B.req,'navy',540,960]];
