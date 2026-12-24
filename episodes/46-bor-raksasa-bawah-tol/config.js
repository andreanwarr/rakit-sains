/* 46 Bor Raksasa di Bawah Tol — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Bor Raksasa di Bawah Tol';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['cut',0],['face',B.ini],['cut',B.kok],['prog',B.m3],['cut',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,1050],[B.m1,'warm',540,1050],[B.muka,'navy',540,1050],[B.m2,'warm',540,1050],[B.cincin,'navy',540,1050],[B.m3,'warm',540,1050],[B.q,'navy',540,1050]];
