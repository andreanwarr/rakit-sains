/* 44 Carlsen vs Stockfish — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Carlsen vs Stockfish';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['duel',0],['rate',B.rate],['hit',B.hit],['salah',B.salah],['nyali',B.nyali],['duel',B.ratu],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,1050],[B.rate,'navy',540,1050],[B.salah,'warm',540,1050],[B.nyali,'navy',540,1050],[B.ratu,'warm',540,1050]];
