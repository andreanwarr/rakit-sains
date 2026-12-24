# Brand & kriteria Rakit Sains

## Identitas
- **Nama:** Rakit Sains. Niche fisika, kimia, dan teknik, dengan format rantai masalah → solusi.
- **Slogan penutup:** "Sekarang kamu tahu cara rakitnya." Tepat sebelumnya: "Berikutnya, …" lalu "Follow biar nggak ketinggalan."
- **Akun:** YouTube @rakit_sains · Instagram @rakit.sains · TikTok @rakit_sains · Facebook Page Rakit Sains.
- **Logo:** `brand/logo.png`, mint di atas navy (`logo-source.jpg` adalah sumber aslinya). Kalau ganti logo, jalankan `python scripts/logo.py brand/logo-source.jpg`.

## Warna & huruf
| Peran | Nilai |
|---|---|
| Navy (latar, solusi) | `#0c192a` → `#18375a` |
| Mint (aksen, logo) | `#78d3c4` |
| Hangat (latar masalah) | `#4b2130` → `#12080f` |
| Amber (teks masalah) | `#ffb547` |
| Merah aksen | `#e5484d` |
| Display | Big Shoulders Display 800 |
| Teks & subtitle | Plus Jakarta Sans 700 |

## Naskah & VO
- Narasi dibuat di ElevenLabs dengan suara Angga (setelan persis di `docs/PANDUAN-VIDEO.md` bagian 2).
- Jeda `<break>`: 0,2 dtk di paragraf pembuka, 0,4 dtk antar kalimat, 0,8 dtk di akhir bagian. Ditulis otomatis oleh `scripts/paket.py`.
- Sebut subjeknya dengan jelas sejak awal, misalnya nama "Whoosh", lalu ulangi di tiap solusi.
- Tiap solusi harus menjelaskan kenapa masalahnya selesai, bukan sekadar menyebut apa solusinya.
- Cek fakta dulu sebelum generate VO.

## Video
- 1080×1920, 30 fps.
- Tiap masalah punya adegan dan sudut kamera sendiri. Kamera bergerak mengikuti isi, bukan sekadar teks yang di-fade.
- Teks besar maksimal dua tingkat per adegan, di area atas. Sentence case, tanpa titik.
- Pelat tag "MASALAH n" berubah jadi "SOLUSI n". Latar hangat saat masalah, navy saat solusi.
- Watermark logo kecil di kanan atas.
- Subtitle wajib: frasa pendek, kata yang sedang diucapkan disorot, kotak gelap, posisi y ≈ 1450 (di atas UI Shorts). Ejaannya dirapikan lewat `brand/ejaan.json`. Subtitle disembunyikan saat ending.
- Musik latar: otomatis dari engine, sekitar 14% volume di jeda dan turun ke ~7% saat VO bicara. Narasi harus selalu jelas di atas musik. Hanya pakai musik milik sendiri atau bebas royalti yang lisensinya dicatat di `brand/music/README.md`.
- Ending: logo dirakit dari dua baris, slogan, objek episode lewat di rel, handle YouTube + IG, lalu fade ke navy supaya mulus saat loop.

## Setiap video selesai, sertakan juga
1. **MP4** dari `scripts/render.py`.
2. **Thumbnail/cover** 1080×1920. Teks dan logo di area tengah supaya aman dipotong 3:4 di grid IG.
3. **Caption IG:** hook, ringkasan poin, slogan, ajakan komentar, maksimal 5 hashtag.
4. **YouTube:** judul (dengan #Shorts), deskripsi, dan tag.
