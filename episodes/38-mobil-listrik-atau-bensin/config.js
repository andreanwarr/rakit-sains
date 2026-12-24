/* 38 Mobil listrik atau bensin — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Mobil Listrik atau Mobil Bensin';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['road',0],['logo',ENDCARD_AT]];
const BGK=[[0,'warm',540,1100],[B.ev,'navy',540,960],[B.r1,'navy',540,1000],[B.panas,'warm',540,1100],[B.ev77,'navy',540,1000],[B.rem,'warm',540,1100],[B.regen,'navy',540,1000],[B.idle,'warm',540,1100],[B.diam,'navy',540,1000],[B.q,'navy',540,960]];
