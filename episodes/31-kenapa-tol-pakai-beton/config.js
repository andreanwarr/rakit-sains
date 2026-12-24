/* 31 Kenapa jalan tol pakai beton — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Kenapa Jalan Tol Pakai Beton';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['slab',0],['gate',B.m1],['sect',B.lentur],['gate',B.makanya],['sect',B.m2],['cost',B.m3],['slab',B.dug],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.m1,'warm',540,1100],[B.sol1,'navy',540,1000],[B.m2,'warm',540,1100],[B.cocok,'navy',540,1000],[B.m3,'warm',540,1100],[B.rawat,'navy',540,1000],[B.q,'navy',540,960]];
