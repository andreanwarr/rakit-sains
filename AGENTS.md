# Rakit Sains: baca ini dulu (untuk AI apa pun yang mengerjakan repo ini)

Repo ini membuat dan mengunggah video explainer 9:16 "Rakit Sains" (YouTube @rakit_sains, Instagram @rakit.sains, TikTok @rakit_sains, Facebook Page Rakit Sains). Tujuannya: siapa pun yang mengikuti berkas ini menghasilkan video dengan gaya, struktur, dan kualitas yang sama dengan episode 44–61.

Balas pemilik channel (Andre) dalam bahasa Indonesia santai (gua/lu), singkat, langsung ke hasil.

| Mau ngapain | Baca |
|---|---|
| Bikin episode (naskah, adegan, render) | `docs/PANDUAN-VIDEO.md` |
| Upload, jadwal, laptop, Studio, balas komentar | `docs/OPERASIONAL.md` |
| Warna, font, identitas | `brand/brand.md` |
| Contoh paling lengkap untuk ditiru | `episodes/47-king-cobra-vs-sanca-batik/` (paket.json + adegan.py) |

## Alur satu episode
```
paket.json  --scripts/paket.py-->     naskah.md, caption.md, upload.json, thumbnail.html, sampul
            VO: ElevenLabs, suara Angga (setelan di PANDUAN-VIDEO bagian 2)
adegan.py   --scripts/adegan.py-->    config.js, beats.txt, views.html, ui.html, scenes.js
vo.mp3      --scripts/cek.py-->       out/cek/sheet.jpg   <- WAJIB dilihat dengan mata, betulkan, ulangi
            --scripts/auto_episode.py--> kirim/ (MP4, versi FB, story, cover)
            --scripts/qc.py-->        out/qc.jpg          <- WAJIB dilihat sebelum diserahkan
kirim/ + upload.json --> Videos\Rakit Sains\<nn> <judul>\ --> uploader menjadwalkan sendiri
```

## Aturan yang tidak boleh dilanggar
1. Jangan pernah mengetik password. Kalau ada akun yang ke-logout, bilang ke pemilik. Jangan pernah logout dari YouTube Studio Rakit Sains.
2. Cek dulu sebelum posting supaya tidak dobel. Menghapus file atau konten yang sudah tayang/terjadwal harus minta izin.
3. Video (MP4/MP3) tidak masuk Git. Kunci API balasan komentar hanya ada di `_uploader/replies_cfg.json` di laptop: jangan ditampilkan, jangan di-commit.
4. Fakta wajib dicek ke sumber sebelum naskah jadi, dan sumbernya ditulis di `paket.json`.
5. Episode "Autograph Tower" jangan pernah dibuat lagi.
6. Tidak ada wajah/kemiripan orang asli, logo klub, atau logo merek di gambar. Tokoh diwakili benda (bidak, bola, nama).
7. Generate VO memotong kredit setiap dipanggil. Jangan mengulang panggilan hanya karena hasilnya belum muncul.
8. Tampilan Studio jangan diubah tanpa diminta. Rombakan (Prism/minimalis) sudah pernah dibuat mockup-nya dan pemilik memilih tampilan yang sekarang.

## Keputusan gaya yang sudah final
- Video 2D motion graphic (SVG + GSAP) dari repo ini. Pilot 3D di `experiments/` ditolak; jangan dipakai kecuali diminta lagi.
- Video perbandingan tidak pernah memberi vonis pemenang.
- Kategori: Compare (dulu "Adu"), Fisika, Infrastruktur, Lainnya.
- Topik, naskah, dan jadwal ditentukan AI. Pemilik tidak perlu memilihkan.

## Persiapan mesin
```bash
npm install && npx playwright install chromium
pip install -r requirements.txt        # ffmpeg harus ada di PATH
```
Kalau Chromium atau Playwright ada di tempat lain, isi env `CHROME` (path chrome) dan `PW` (path `playwright/index.mjs`).
Uji mesin tanpa VO: `python scripts/cek.py episodes/47-king-cobra-vs-sanca-batik` harus menghasilkan lembar frame.
