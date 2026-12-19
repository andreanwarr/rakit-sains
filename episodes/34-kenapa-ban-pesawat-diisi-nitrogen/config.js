/* 34 Kenapa ban pesawat diisi nitrogen — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Kenapa Ban Pesawat Diisi Nitrogen';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['land',0],['tire',B.isi],['land',B.darat],['tire',B.sol1],['land',B.rem],['tire',B.ledak+.6],['sky',B.m3],['tire',B.kering],['land',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.m1,'warm',540,1100],[B.sol1,'navy',540,1000],[B.m2,'warm',540,1100],[B.aturan,'navy',540,1000],[B.m3,'warm',540,1100],[B.kering,'navy',540,1000],[B.q,'navy',540,960]];
