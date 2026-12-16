# Rakit Sains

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
scripts/          build, transcribe, subs, snap, render, music (VO + musik + ducking), music_gen, thumbnail, logo
```

## Persiapan (sekali)

```bash
npm install                 # gsap, font, playwright
npx playwright install chromium
pip install -r requirements.txt
# ffmpeg harus ada di PATH (Windows: winget install Gyan.FFmpeg)
```

## Bikin episode baru

1. **Naskah**: salin `episodes/_template` ke `episodes/02-nama-topik`, lalu tulis `naskah.md`. Ikuti aturan di `brand/brand.md`.
2. **VO**: generate di ElevenLabs (suara Angga), lalu simpan sebagai `vo.mp3` di folder episode.
3. **Transkrip & subtitle**:
   ```bash
   python scripts/transcribe.py episodes/02-x/vo.mp3 episodes/02-x/transcript.json
   python scripts/subs.py episodes/02-x/transcript.json episodes/02-x/subs.json
   ```
   Cek ejaan di subtitle. Kalau ada salah dengar, tambahkan ke `brand/ejaan.json`, lalu jalankan ulang.
4. **Adegan**: tulis `views.html`, `ui.html`, dan `scenes.js`, lalu atur `config.js`. Pakai waktu per kata dari `transcript.json` supaya animasi pas dengan VO. `episodes/01-whoosh` bisa dijadikan contoh lengkap.
5. **Cek**:
   ```bash
   python scripts/build.py episodes/02-x                 # out/index.html, buka di browser
   # buka out/index.html?debug=1 untuk scrub timeline
   python scripts/build.py episodes/02-x --novo
   node scripts/snap.mjs episodes/02-x/out/index_novo.html snaps 3 12.5 30
   python scripts/sheet.py snaps                          # lembar kontak
   ```
6. **Render & thumbnail**:
   ```bash
   python scripts/render.py episodes/02-x --jobs 4       # out/02-x.mp4
   python scripts/thumbnail.py episodes/02-x             # out/thumbnail.png
   ```
7. **Caption**: tulis `caption.md` untuk IG dan YouTube. Formatnya ikuti `episodes/01-whoosh/caption.md`.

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
