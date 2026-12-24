# Panduan bikin video

Contoh jadi: `episodes/44-*` sampai `episodes/61-*`. Baca `paket.json` dan `adegan.py` episode 47 sambil membaca panduan ini.

## 1. Topik dan naskah (`paket.json` → `python scripts/paket.py <ep>`)

**Pilih topik**
- Compare: tokoh/hewan/benda yang sering diributkan orang (bola, catur, hewan, mesin). Catur paling kuat, 2–3 kali seminggu.
- Fisika: pilihan sehari-hari "A atau B?" yang pernah dialami semua orang.
- Infrastruktur: benda nyata di Indonesia, diawali fakta yang bikin nggak percaya ("Jembatan di Papua ini dirakitnya di Surabaya").

**Kerangka**
1. **Pembuka, maks ±10 detik, 3–4 frasa pendek.** Kalimat pertama langsung menyebut subjek dan konfliknya. Kalimat kedua fakta mengejutkan. Lalu pertanyaan atau taruhan. Tanpa "halo", tanpa logo, tanpa "tahan dulu jawabannya", tanpa "kita adu tiga ronde".
2. **Tiga bagian isi.**
   - Compare/Fisika: "Soal ukuran." / "Soal senjata." lalu fakta tiap kubu, ditutup "Poin buat …".
   - Infrastruktur: "Masalah pertama: …", kenapa itu masalah, solusinya, kenapa solusi itu menyelesaikan.
3. **Bayar janji pembuka** (contoh 47: kenapa dua-duanya mati).
4. **Penutup, urutannya tetap:** pertanyaan → "Tulis di komentar." → "Berikutnya, <topik berikutnya>." → "Follow biar nggak ketinggalan." → "Sekarang kamu tahu cara rakitnya."

**Aturan pembuka per kategori** (data YouTube 24 Nov–21 Des 2026, angka = "tetap menonton")
- Compare: sebut dua nama di kalimat pertama, "X lawan Y." (Fischer 76%, Harimau 62%, Komodo 61%). Jangan buka dengan julukan lalu "Lawannya: …" (Cheetah 48%, Orca 46%).
- Infrastruktur: kalimat pertama berisi benda yang bergerak atau angka yang aneh; nama objeknya paling lambat di kalimat kedua.
- Fisika: buka dengan kejadian yang ada taruhannya, lalu dua pilihan.
- Setelah pembuka langsung masuk fakta atau angka pertama. Jeda maksimal 0,6 detik di 10 detik pertama.

**Bahasa**
- Ngobrol, kalimat pendek, "nggak/udah/bikin/kamu". Bukan bahasa artikel. Satu frasa = satu gagasan.
- Angka secukupnya, selalu dengan pembanding yang bisa dibayangkan ("setinggi gedung empat lantai").
- Compare tidak pernah diberi vonis. Kalau datanya perkiraan, bilang "sekitar".
- Teaser "Berikutnya" harus cocok dengan jadwal. Kalau jadwal mungkin ditukar, pakai kalimat umum.

**Panjang** (Angga v4, dari 18 episode): ±80 kata = 33–37 detik, ±130–150 kata = 54–67 detik. Default ±60 detik. Versi 35–40 detik sedang dites di 53, 54, 58; cek hasilnya sebelum memutuskan.

**Jeda** ditulis `|` dan `||` di `paket.json`; `paket.py` yang mengubahnya jadi `<break>`. Paragraf pertama otomatis lebih rapat.

`paket.py` juga memeriksa penutup, slot jam, panjang judul, dan jumlah tagar. Baris `PERIKSA:` harus dibereskan.

## 2. VO (ElevenLabs)
| Setelan | Nilai |
|---|---|
| Suara | Angga - Authentic Indonesian, `voice_id` `Aw7qttNp8aSAczVs9nwb` |
| Model | `eleven_v4` |
| Stability / Similarity | 0,50 / 0,75 |
| Teks | isi code block `naskah.md` apa adanya, termasuk `<break>` |

- Ada dua suara lain bernama "Angga". Jangan tertukar, cek `voice_id`.
- **Cocokkan isi VO dengan naskah episodenya dulu** (dengarkan atau `scripts/transcribe.py`), supaya MP3 tidak tertukar: angka dan nama asing sering salah ucap. "rel" kadang terucap "rail"; tulis "rèl" di naskah.
- Simpan sebagai `episodes/<ep>/vo.mp3` (diabaikan Git).
- Kalau tidak punya akses ElevenLabs: kirim naskah dalam code block ke pemilik, dia yang generate.

## 3. Adegan (`adegan.py` → `python scripts/adegan.py <ep>`)

Satu file Python yang memanggil `tulis(...)` dari `scripts/adegan_lib.py`. Kanvas 1080×1920, 30 fps.

```python
from adegan_lib import *
js = """ ...kode gambar SVG... """
tulis('47', 'King Cobra vs Sanca Batik',
  [('lawan', 0), ('ukur', 'B.r1'), ...],              # view mana mulai kapan
  [(0, 'warm'), ('B.r1', 'navy'), ...],               # latar
  [('open', 'King cobra lawan'), ('r1', 'Soal ukuran'), ...] + END,   # kunci waktu | frasa
  [('slam', '0.', 'nyata', 150, '[king cobra]|vs {sanca batik}'), ...],  # teks besar
  js, "…gambar hero ending…")
```

**Ketukan (`beats`)**
- Frasa harus persis dengan naskah, cukup 2–3 kata, berurutan. Di kode dipakai sebagai `B.r1`, `B.kg`, dan seterusnya.
- Semua kejadian di gambar diikat ke `B.<kunci>`, jangan ke angka detik. Dengan begitu VO boleh diganti tanpa mengubah adegan.
- `END` menambahkan `kom`, `next`, `fol`, `slogan`.

**Teks besar (`texts`)**
- Jenis: `slam` (menghantam, untuk hook dan poin), `say` (kata naik, untuk penjelasan), `pop`.
- `[kata]` = amber, `{kata}` = mint, `|` = ganti baris. Maksimal dua baris, huruf kecil, tanpa titik.
- Posisi atas bawaan 330 px. Ukuran 120–160; makin panjang teksnya makin kecil. Teks pertama mulai di `'0.'`.

**Kode gambar (`js`)**
- Tiap view: buat objek SVG sekali di `$('#<view>Cam')`, lalu `function rX(t){...}`, daftarkan di `Object.assign(RENDER,{...})`.
- Fungsi harus murni dari waktu: `t` untuk kejadian, `R` untuk gerak terus-menerus. Dilarang `Math.random`, `Date`, `setTimeout`. Acak yang tetap: `rnd(i)`.
- Pembuat bentuk: `G` grup, `C` lingkaran, `B4` kotak, `PA` path, `LN` garis, `TXT` teks besar, `LBL` label, `orang` figur sederhana.
- Pengatur: `at(e,x,y,skala,rotasi)`, `show(e,0..1)`.
- Waktu: `seg(t,a,b)` 0→1, `eo` melambat, `sm` halus, `bk` memantul, `lerp`, `mod`, `clamp`.
- Warna siap pakai: `MNT AMB INK GREY RED SKY NAV GRN SOIL STL`. Bidak catur: awali `js` dengan `BIDAK+`, lalu `raja(...)`.

**Tata letak**
| Area y | Isi |
|---|---|
| 0–300 | kosong, watermark logo kanan atas |
| 330–700 | teks besar |
| 760–1400 | gambar utama |
| 1390–1510 | subtitle otomatis. Jangan taruh label di sini |
| 1550+ | kosong (tertutup UI Shorts/TikTok) |

**Yang bikin hasilnya bagus**
- Detik 0 sudah ada aksi (menggigit, menyambar, mengebor) dan teks besar. Bukan judul diam.
- 5–6 view per video, tiap bagian punya gambar dan komposisi sendiri. Bukan slide dengan teks.
- Selalu ada yang bergerak: napas, getar, putaran, denyut. Objek harus berubah saat kalimat yang menyebutnya diucapkan.
- Gambarkan mekanismenya (lengkungan memuai, listrik muter di luar mobil), jangan cuma ikon.
- Objek besar mengisi lebar layar dan langsung dikenali. Kalau ragu bentuknya terbaca, perbaiki bentuknya, jangan ditempeli label.
- Latar `warm` saat masalah/tegang, `navy` saat solusi/tenang, bergantian tiap bagian.

## 4. Cek, render, cek lagi
```bash
python scripts/cek.py episodes/62-x            # semua ketukan
python scripts/cek.py episodes/62-x 0.1 1 3    # detik tertentu
python scripts/auto_episode.py episodes/62-x episodes/62-x/vo.mp3 --jobs 2
python scripts/qc.py episodes/62-x
```
Buka `out/cek/sheet.jpg` dan pastikan:
- [ ] frame 0,1 detik: ada aksi dan teks besar
- [ ] tidak ada teks/label yang saling tumpuk atau keluar layar, subtitle tidak tertutup
- [ ] bentuk benda dikenali tanpa membaca labelnya
- [ ] tidak ada view kosong; gambar sesuai kalimatnya
- [ ] tidak ada pesan `PERIKSA (cocok longgar)`
- [ ] **subtitle pas dengan suara.** Penyelaras memakai deteksi diam, jadi pernah geser satu frasa (episode 46). Bandingkan beberapa titik di `transcript.json` dengan audionya
- [ ] VO memang milik episode ini
- [ ] ending: tombol follow, logo, slogan, handle

Render ±3–5 menit per video dengan 2 proses. Durasi, volume, dan sampul dicek lagi lewat `qc.py`.

## 5. Sampul
Diisi di `paket.json` bagian `cover`: `tag` (pelat atas), `a` putih dan `b` amber (maks ±12 huruf per baris), `svg` ilustrasi besar di y 860–1430, `kiri`/`kanan` untuk Compare atau `tengah` untuk satu kata. Semua di tengah supaya aman dipotong 3:4 di grid Instagram.

## 6. Pelajaran dari data (sampai 24 Des 2026)
- Orang paling banyak pergi di 0–10 detik dan di penutup.
- Tidak ada jam tayang yang jelas paling bagus. Jangan menukar jadwal hanya karena jam.
- **"Tetap menonton" (orang yang tidak langsung swipe) sejalan dengan views.** 40 video YouTube sampai 22 Des: korelasi peringkat 0,68. Fischer 76,2% → 38,9 rb views; AC 16 atau 25 cuma 27,1% → 203 views.
- Angkanya terus turun: median 60% (14–17 Des) → 54% (18–20) → 48% (21–22) → 43% (23–24 Des), dan views ikut turun dari ±1.400 ke ±200. Sejak 22 Des, video di bawah ±47% rata-rata berhenti di 100–550 views.
- Yang sudah lewat detik pertama sebetulnya betah (AC: 59% masih menonton di detik 30). Masalahnya di 1–3 detik pertama, bukan di isi.
- Compare yang menyebut dua nama di kalimat pertama: 59–76%. Yang dibuka "X, <julukan>. Lawannya: Y": 33–48%.
- Target: minimal 55%. Di bawah 45% = pembukanya harus dibongkar.
- Catatan: angka `tahan` yang dicatat sebelum 25 Des 2026 sempat kebalik (yang tercatat % melewati). Sudah dibetulkan di `stats.py`.
- Patokan "tetap menonton" YouTube 10 Des 2026: Whoosh 75%, MRT part 2 71%, part 1 64%, Messi 59%, kapal 58%, pesawat 54%, Ronaldo 45%, Tol MBZ 21% (pembukanya lemah, jangan ditiru). Benda nyata di Indonesia paling kuat.
- Instagram rata-rata ditonton 28 detik–1:10, Facebook 13–29 detik. Baris crosspost FB+IG di Meta menggabungkan dua platform, jangan dibandingkan dengan baris IG saja.
