/* ===== Episode 02 — LRT Jabodebek tanpa masinis: konfigurasi waktu =====
   Didesain langsung di waktu VO (99,2 dtk), jadi ANCH identitas. */
const TITLE='Rakit Sains — LRT Jabodebek tanpa masinis';
const DUR=101.2;
const ENDCARD_AT=96.95;         /* kata "Sekarang" mulai 97,2 */
const SUB_HIDE_AFTER=96.95;
const ANCH=[[0,0],[DUR,DUR]];
/* urutan view: [id, mulai] */
const SCN=[['cab',0],['radio',7.7],['quest',11.9],['track',18.15],['plat',46.45],['curve',63.35],['girder',78.7],['curve',86.9],['radio',91.95],['logo',ENDCARD_AT]];
/* latar: warm saat "Masalah", navy saat "Solusi" */
const BGK=[[0,'navy',540,960],[18.28,'warm',540,230],[24.41,'navy',540,1150],[46.59,'warm',540,230],[53.21,'navy',540,1150],[63.48,'warm',540,230],[70.15,'navy',540,1150],[78.85,'warm',540,1000],[82.03,'navy',540,1000]];
