/* 42 Air panas atau dingin lebih cepat beku — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Air Panas atau Dingin Lebih Cepat Beku';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['frz',0],['graph',B.logika],['frz',B.r2],['lab',B.r3],['frz',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.katanya,'warm',540,1100],[B.adu,'navy',540,960],[B.r1,'navy',540,1000],[B.r2,'warm',540,1100],[B.r3,'navy',540,1000],[B.q,'navy',540,960]];
