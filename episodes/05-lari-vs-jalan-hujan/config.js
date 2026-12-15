/* 05 Lari vs Jalan di Hujan — waktu dari B (beats.json) */
const TITLE='Rakit Sains — Lari atau Jalan di Hujan';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['duel',0],['top',B.r1],['front',B.r2],['wind',B.r3],['duel',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.r1,'navy',540,1000],[B.p1,'warm',780,1100],[B.r2,'navy',540,1000],[B.r3,'navy',540,1000],[B.p3,'warm',540,1100],[B.q,'navy',540,960]];
