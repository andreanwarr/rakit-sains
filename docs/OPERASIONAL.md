# Operasional: upload, jadwal, laptop, Studio

## Laptop pemilik (Windows)
- Folder kerja: `Videos\Rakit Sains\<nn> <judul>\`, isinya MP4, versi FB, story, cover, `upload.json`, `caption.md`, `naskah.md`.
- Uploader: `Videos\Rakit Sains\_uploader\` (salinan folder `uploader/` repo ini). Task Scheduler "Rakit Sains Uploader" jalan tiap ±15 menit, log di `_uploader.log`.
- Ubah kode: edit di repo → salin ke `_uploader\` → cocokkan md5 → simpan cadangan versi lama di `_tmp\bak_<tanggal>\` → commit. Repo dan laptop harus selalu sama.
- Studio: `ui.bat` → http://127.0.0.1:8765. Sumbernya `uploader/ui-src/index.src.html`, dibangun dengan `uploader/ui-src/build.sh` ke `uploader/ui/index.html`. Jangan mengedit hasil build langsung.

## Slot harian (WIB)
| Hari | Jam |
|---|---|
| Senin–Jumat | 12.00 Compare, 17.00 Fisika, 20.00 Infrastruktur |
| Sabtu–Minggu | 09.00, 12.00, 19.00 |

Stok aman = minimal 7 hari ke depan. Cek episode terakhir dari `episodes/` dan `upload.json` sebelum menambah nomor baru.

## Cara kerja upload
- Uploader memakai penjadwal bawaan tiap platform, jadi laptop tidak perlu nyala saat jam tayang. Laptop harus nyala, login, dan online saat proses penjadwalan.
- Hanya episode yang tayang ≤ 9 hari lagi yang diproses. Sisanya masuk sendiri nanti.
- `status` di `upload.json` di laptop adalah kebenaran. `status` di repo tidak dipakai.
- Gagal dicoba lagi otomatis; ada screenshot `_gagal_*.png` di folder episode.
- **Mengganti jadwal video yang sudah terjadwal:** ubah di tiap platform satu per satu, lalu samakan `publish_at` di laptop dan repo. TikTok tidak bisa mengubah jam: hapus jadwal lama (minta izin) lalu unggah ulang. Cek juga Cerita Instagram.
- Meta Business Suite: pakai "Buat reel", bukan "Buat postingan". Jadwal minimal 20 menit ke depan. File FB ≤ ±9,5 MB.
- YouTube Studio Rakit Sains dibuka dengan `?authuser=1` di Chrome pemilik.
- CAPTCHA dan login dikerjakan pemilik.

## Balas komentar otomatis
- Jalan dari Task Scheduler walau Studio ditutup, tapi laptop harus nyala. Setelan dan kunci API di `_uploader\replies_cfg.json` (hanya di laptop).
- Tidak dibalas: link, promosi, kata kasar, topik sensitif, komentar cuma GIF/gambar, dan obrolan yang mengarah ke akun lain. Balasan TikTok maks 150 huruf.
- Mengubah hal publik di akun (bio, komentar tersemat, playlist) harus minta izin.

## Statistik
`stats.py` menulis `_stats.json`: views per video, pengikut, dan "tetap menonton" YouTube (`tahan`). Angka YouTube baru siap ±2 hari setelah tayang. Jangan bandingkan video yang umurnya beda jauh.
