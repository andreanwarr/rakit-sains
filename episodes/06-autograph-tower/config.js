/* ===== Episode baru: konfigurasi waktu =====
   Desain adegan langsung di waktu VO (pakai timing per kata dari transcript.json),
   jadi ANCH cukup identitas. DUR = durasi VO + ±2,5 dtk untuk ending. */
const TITLE='Rakit Sains — Judul Episode';
const DUR=40;
const ENDCARD_AT=36;            /* = detik kata "Sekarang" di slogan, minus ±0,25 */
const SUB_HIDE_AFTER=36;
const ANCH=[[0,0],[DUR,DUR]];
const SCN=[['intro',0],['logo',ENDCARD_AT]];
const BGK=[[0,'navy',540,960]];   /* tambah [detik,'warm',x,y] tiap "Masalah", [detik,'navy',x,y] tiap "Solusi" */
