/* 03 Fischer vs Carlsen — semua waktu dari B (beats.json, dibuat scripts/beats.py dari transcript) */
const TITLE='Rakit Sains — Fischer vs Carlsen';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['duel',0],['rating',B.r72],['streak',B.r1],['study',B.r2],['legacy',B.r3],['duel',B.q],['logo',ENDCARD_AT]];
/* hangat = kubu Fischer (amber), navy = kubu Carlsen (mint) */
const BGK=[[0,'navy',540,960],[B.r72,'warm',300,1100],[B.c2882,'navy',780,1100],
  [B.f20,'warm',300,1000],[B.cbeda,'navy',780,1000],[B.fbuku,'warm',300,1000],[B.ckomp,'navy',780,1000],
  [B.fjuara,'warm',300,1000],[B.cjuara,'navy',780,1000]];
