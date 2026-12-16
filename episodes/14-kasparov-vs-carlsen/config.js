/* 14 Kasparov vs Carlsen — semua waktu dari B (beats.json). Amber = Kasparov, mint = Carlsen */
const TITLE='Rakit Sains — Kasparov vs Carlsen';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['duel',0],['rating',B.r1],['reign',B.r2],['machine',B.r3],['duel',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.r1,'navy',540,1000],[B.k2800,'warm',300,1100],[B.c2882,'navy',780,1100],[B.r2,'navy',540,1000],[B.k255,'warm',300,1000],[B.putus,'navy',780,1100],[B.r3,'navy',540,1000],[B.deep,'warm',300,1000],[B.era,'navy',780,1000],[B.q,'navy',540,960]];
