/* 59 Keseret Arus Laut — semua waktu dari B (beats.json) */
const TITLE='Rakit Sains — Keseret Arus Laut';
const ENDCARD_AT=B.slogan-.25;
const DUR=Math.max(B._end+2.6,ENDCARD_AT+4.2);
const SUB_HIDE_AFTER=ENDCARD_AT;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['open',0],['ken',B.nama],['race',B.cepat],['ken',B.kabar],['cara',B.caranya],['open',B.q],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,1050]];
