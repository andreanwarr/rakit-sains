# Rakit Sains uploader

Upload otomatis tiap episode ke **TikTok**, **YouTube Shorts**, **Reel Facebook + Instagram** (plus Cerita Facebook), dan **Cerita Instagram** (teaser). Jalan di laptop Windows lewat Python + Playwright dengan browser khusus yang login-nya tersimpan, jadi tidak ada kotak pilih file dan tidak perlu klik apa pun.

## Setup sekali
1. Klik kanan `setup.ps1` → **Run with PowerShell**. Script ini memasang Python (kalau belum ada), Playwright, dan task Windows **"Rakit Sains Uploader"** yang mengecek antrean tiap 15 menit.
2. Di akhir setup, browser uploader terbuka dengan 4 tab. Login ke YouTube (channel Rakit Sains), TikTok, Meta Business Suite, dan Instagram, lalu tutup jendelanya. Password tidak disimpan di file mana pun; sesi login tersimpan di profil browser `%LOCALAPPDATA%\RakitSains\browser`.
3. Kalau suatu saat ke-logout, jalankan `login.bat`.

## Antrean
Setiap episode = satu folder di `Videos\Rakit Sains\` yang berisi `upload.json` (lihat `upload.example.json`), video, cover, dan teaser story:

```
Videos\Rakit Sains\
  03 Fischer vs Carlsen\
    upload.json                         ← jadwal + judul/caption per platform
    03 Fischer vs Carlsen.mp4           ← dihapus otomatis setelah semua tayang
    03 Fischer vs Carlsen story.mp4     ← teaser Cerita IG, ikut dihapus
    03 Fischer vs Carlsen cover.png     ← disimpan
    03 Fischer vs Carlsen caption.md    ← disimpan
```

Saat `publish_at` lewat, uploader memposting ke TikTok → YouTube → Reel FB+IG (+Cerita FB) → Cerita IG, lalu menulis hasilnya ke bagian `status` di `upload.json`. Platform yang gagal dicoba lagi di putaran berikutnya (maksimal 3 kali) dan screenshot `_gagal_<platform>_<jam>.png` disimpan di folder episode. Log ada di `Videos\Rakit Sains\_uploader.log`.

## Rakit Sains Studio (UI)
Klik dua kali `ui.bat`, lalu browser membuka `http://127.0.0.1:8765`. Di situ kamu bisa:
- lihat antrean dan status tiap platform (tayang / gagal / menunggu),
- bikin episode baru, seret video, cover, dan teaser story ke kotaknya,
- ubah jadwal (tombol cepat 08:00, 12:00, 18:30, besok), caption TikTok, judul + deskripsi YouTube, caption FB + IG,
- **Upload sekarang**, **Uji (dry run)**, **Ulang yang gagal**, set ulang status per platform,
- pantau log uploader secara langsung di bawah.

UI hanya bisa diakses dari laptop ini (127.0.0.1). Task Scheduler tetap jalan walau UI ditutup.

## Perintah
| File | Fungsi |
|---|---|
| `ui.bat` | buka Rakit Sains Studio (UI) |
| `status.bat` | lihat antrean dan status tiap platform |
| `run-now.bat` | jalankan antrean sekarang (`run-now.bat --dry-run` = berhenti tepat sebelum tombol publish, untuk uji) |
| `login.bat` | login ulang |
| `rs_upload.py retry "<folder>"` | ulang platform yang gagal untuk satu episode |

## Catatan
- Laptop harus menyala dan user Windows login saat jadwal tiba. Kalau terlewat, task jalan begitu laptop nyala lagi.
- Meta: reel langsung "Bagikan sekarang" di jam jadwal (penjadwal Meta minta minimal 20 menit dan sering error untuk video > 90 dtk). Gambar mini pakai saran otomatis ke-`thumb_index`, karena gambar yang diunggah sendiri sering ditolak.
- Teks tombol dicocokkan untuk UI Bahasa Indonesia dan Inggris. Kalau platform mengubah tampilannya, lihat screenshot gagal dan perbaiki selektor di `platforms.py`.
- Pengaturan di `config.json` (opsional): `root`, `platforms`, `dry_run`, `headless`, `cleanup_after_publish`, `max_attempts`.
