# Rakit Sains

> **AI/agent: mulai dari [`AGENTS.md`](AGENTS.md).** Cara bikin video ada di [`docs/PANDUAN-VIDEO.md`](docs/PANDUAN-VIDEO.md), upload dan jadwal di [`docs/OPERASIONAL.md`](docs/OPERASIONAL.md).

Mesin video explainer untuk channel **Rakit Sains** (YouTube [@rakit_sains](https://youtube.com/@rakit_sains) · Instagram [@rakit.sains](https://instagram.com/rakit.sains)).
Format 9:16 untuk Shorts, Reels, dan FB. Alurnya rantai **masalah → solusi**, narasi dari ElevenLabs, subtitle karaoke, lalu ending bermerek.

Video dibangun sebagai halaman HTML (SVG + GSAP), lalu dirender **frame demi frame** ke MP4. Setiap gambar adalah fungsi murni dari waktu, jadi hasil render selalu identik dan tidak ada frame yang hilang.

## Struktur

```
brand/            logo, logo-source.jpg, brand.md (kriteria & gaya), ejaan.json (koreksi subtitle)
  music/          musik latar orisinal + music.json (volume, ducking) + README (sumber & lisensi)
engine/           bagian yang sama di semua episode
  template.html   kerangka panggung 1080x1920
  base.css        gaya teks, tag MASALAH/SOLUSI, subtitle, ending
  util.js         helper, easing, peta waktu (ANCH), jarak dunia (makeD)
  stage.js        latar navy <-> hangat, pintu teks (say/slam/pop/count/tag), ending (endcard)
  player.js       subtitle, render loop, autoplay + loop, ?debug=1
episodes/
  _template/      titik awal episode baru
  01-whoosh/      Rahasia Whoosh 350 km/jam
    config.js     durasi, urutan view (SCN), latar (BGK), peta waktu ke VO (ANCH)
    views.html    <svg> per view
    ui.html       blok teks besar
    scenes.js     rig, adegan, ketukan teks
    naskah.md     naskah ElevenLabs (dengan <break>)
    caption.md    caption IG + judul/deskripsi/tag YouTube
    thumbnail.html, vo.mp3, transcript.json, subs.json
scripts/          paket, adegan (+ adegan_lib), cek, auto_episode, qc; di bawahnya align, beats, subs, build, snap, render, music, thumbnail
docs/             PANDUAN-VIDEO.md, OPERASIONAL.md
```

## Persiapan (sekali)

```bash
npm install                 # gsap, font, playwright
npx playwright install chromium
pip install -r requirements.txt
# ffmpeg harus ada di PATH (Windows: winget install Gyan.FFmpeg)
```

## Bikin episode baru

```bash
mkdir episodes/62-nama-topik                      # isi paket.json dan adegan.py, tiru episode 47
python scripts/paket.py  episodes/62-nama-topik   # naskah, caption, jadwal, sampul
# generate VO dari naskah.md, simpan sebagai episodes/62-nama-topik/vo.mp3
python scripts/adegan.py episodes/62-nama-topik   # adegan dari adegan.py
python scripts/cek.py    episodes/62-nama-topik   # lembar frame, lihat dan betulkan
python scripts/auto_episode.py episodes/62-nama-topik episodes/62-nama-topik/vo.mp3
python scripts/qc.py     episodes/62-nama-topik   # cek MP4 jadi
```

Episode 01–43 dibuat dengan cara lama (scenes.js ditulis tangan). Episode 44 ke atas memakai alur ini.

## Konsep penting

- **Musik latar.** `render.py` otomatis menambah musik pelan di bawah VO yang turun setiap narasi bicara (`scripts/music.py`).
  Default di `brand/music/music.json`; matikan atau atur per episode lewat `episodes/<ep>/music.json`, atau pakai `--no-music`.
  Sumber dan lisensi lagu ada di `brand/music/README.md`.

- **Dua jam waktu.** `t` adalah waktu adegan, dipakai untuk event dan keyframe. `R` adalah waktu video, dipakai untuk gerak ambien seperti roda, napas kamera, dan grain. `ANCH` di `config.js` memetakan waktu adegan ke waktu video. Episode baru yang didesain langsung di waktu VO cukup pakai `[[0,0],[DUR,DUR]]`.
- **Pintu teks** (`engine/stage.js`):
  - `say` membuat kata naik satu per satu.
  - `slam` menghantam teks dari samping.
  - `pop` menumbuhkan teks dengan efek pegas.
  - `count` menjalankan angka.
  - `tag(n, masuk, solusi, keluar)` memasang pelat MASALAH n yang kemudian berubah jadi SOLUSI n.
- **Latar.** `BGK` berisi titik pergantian latar: `warm` saat "Masalah", `navy` saat "Solusi". Pergantiannya berupa gelombang dari titik `x,y`.
- **Ending.** `endcard({at, makeHero})` membuat logo dirakit, slogan muncul, lalu handle, kemudian fade. `makeHero` bisa diisi objek episode yang lewat di rel bawah slogan, misalnya kereta di episode Whoosh.
- **Env opsional untuk script Node:** `PW` (path ke modul playwright) dan `CHROME` (path ke Chrome).

## Pola jadwal harian (mulai 18 Des 2026)

Berdasarkan data views 17 Nov–15 Des: video adu/perbandingan jauh di atas topik lain (Fischer vs Carlsen 12 rb YT, Messi vs Magnus 18 rb TikTok), sedangkan infrastruktur stabil di ±1–2 rb.

| Jam   | Jenis | Aturan |
|-------|-------|--------|
| 12:00 | Adu "siapa yang menang?" | Tokoh/hal yang sering diributin: atlet, catur, hewan, kendaraan. Tanpa vonis |
| 17:00 | Fisika sehari-hari "A atau B?" | Format seperti "kehujanan: lari atau jalan?" |
| 20:00 | Infrastruktur / teknik | Judul dibikin pertanyaan atau pilihan ("X atau Y?"), bukan "Rahasia X" |

Jam di atas untuk Senin–Jumat (mulai 17 Des 2026, dari data jam aktif penonton YouTube & TikTok: puncak 17–22, pagi hari kerja sepi). Sabtu–Minggu pakai 09:00 · 12:00 · 19:00.

Semua ditutup ajakan komentar + "Sekarang kamu tahu cara rakitnya."
