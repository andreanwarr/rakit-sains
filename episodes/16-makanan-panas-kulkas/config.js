/* 16 Makanan panas: langsung kulkas atau tunggu dingin — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Makanan Panas ke Kulkas';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['kitchen',0],['fridge',B.r1],['bact',B.r2],['pot',B.r3],['kitchen',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960],[B.rusak,'warm',540,1100],[B.adu,'navy',540,1000],[B.r1,'navy',540,1000],[B.r2,'navy',540,1000],[B.zona,'warm',540,1100],[B.boleh,'navy',540,1000],[B.r3,'navy',540,1000],[B.tengah,'warm',540,1100],[B.wadah,'navy',540,1000],[B.q,'navy',540,960]];
