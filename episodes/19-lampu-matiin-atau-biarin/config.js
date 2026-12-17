/* 19 Lampu: dimatiin atau dibiarin — semua waktu dari B (beats.json). Amber = pijar, mint = LED */
const TITLE='Rakit Sains — Lampu Dimatiin atau Dibiarin';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['room',0],['pijar',B.r1],['neon',B.r2],['led',B.r3],['room',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.r1,'navy',540,1000],[B.panas,'warm',540,1100],[B.r2,'navy',540,1000],[B.umur,'warm',540,1100],[B.doe,'navy',540,1000],[B.r3,'navy',540,1000],[B.q,'navy',540,960]];
