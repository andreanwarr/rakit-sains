/* 15 Minum Es vs Minum Panas — semua waktu dari B (beats.json). Mint = tim es, amber = tim panas */
const TITLE='Rakit Sains — Minum Es vs Minum Panas';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['duel',0],['taste',B.r1],['sweat',B.r2],['air',B.r3],['duel',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'warm',540,960],[B.r1,'navy',540,1000],[B.r2,'warm',540,1100],[B.r3,'navy',540,1000],[B.lembap,'warm',540,1100],[B.q,'navy',540,960]];
