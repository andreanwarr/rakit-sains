/* 56 Lift Jatuh: Lompat atau Tiduran — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Lift Jatuh: Lompat atau Tiduran';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['open',0],['lomp',B.dulu],['tid',B.tidur],['rem',B.untung],['open',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'warm',540,1050],[B.tidur,'navy',540,1050],[B.untung,'navy',540,1050]];
