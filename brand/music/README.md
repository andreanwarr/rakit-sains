# Musik latar Rakit Sains

## Lagu: `rakit-bed-01.flac`
- **Sumber:** komposisi orisinal, disintesis langsung oleh `scripts/music_gen.py` (seed 1) di repo ini.
  Tidak memakai sampel, loop, atau rekaman pihak ketiga.
- **Lisensi:** milik channel Rakit Sains sendiri. Bebas dipakai di video yang dimonetisasi di YouTube,
  Instagram, Facebook, dan TikTok. Tidak perlu atribusi, dan tidak terdaftar di Content ID mana pun.
- **Isi:** 96 BPM, A minor (Am-F-C-G), pad lembut, bass, arpeggio, kick & hat pelan. 40 detik, nyambung mulus
  saat diulang. Frekuensi 1,5-4 kHz sengaja diturunkan supaya tidak bentrok dengan suara narasi.
- **Bikin ulang / variasi:** `python scripts/music_gen.py --seed 2 --out brand/music/rakit-bed-02.flac`.

Mau pakai lagu lain (misalnya dari YouTube Audio Library)? Taruh filenya di folder ini, catat sumber dan
lisensinya di sini, lalu tunjuk lewat `"track"` di `music.json`. Simpan sebagai FLAC/WAV kalau lagunya
di-loop, karena MP3/AAC punya jeda kecil di awal file yang bikin sambungan loop terdengar.

## Cara kerja (`scripts/music.py`, dipanggil otomatis oleh `render.py`)
1. Lagu diulang sepanjang video, fade in di awal dan fade out di akhir (ikut fade ending ke navy).
2. Volume diukur dengan loudness (EBU R128), jadi tidak tergantung keras-pelannya file lagu.
3. Musik turun otomatis setiap VO bicara (ducking) dan naik lagi di jeda panjang serta di ending.

## Pengaturan (`music.json`)
Default ada di `brand/music/music.json`. Satu episode bisa menimpa sebagian kunci lewat `episodes/<ep>/music.json`.

| Kunci | Default | Arti |
|---|---|---|
| `on` | `true` | `false` = tanpa musik (sama dengan `render.py --no-music`) |
| `track` | `brand/music/rakit-bed-01.flac` | path lagu, relatif ke root repo |
| `level_db` | `-17` | volume musik saat jeda, relatif ke loudness VO (-17 dB ≈ 14%) |
| `duck_db` | `6` | turun tambahan saat VO bicara (jadi -23 dB ≈ 7%) |
| `speech_threshold_db` | `24` | suara di atas (puncak VO - nilai ini) dianggap bicara |
| `hold` | `0.25` | jeda antar kata lebih pendek dari ini tidak membuat musik naik (detik) |
| `lookahead` | `0.08` | musik mulai turun sedikit sebelum kata pertama (detik) |
| `attack` / `release` | `0.06` / `0.45` | kecepatan turun / naik (detik) |
| `fade_in` / `fade_out` | `0.6` / `2.0` | fade awal / akhir video (detik) |

Tambah musik ke MP4 yang sudah jadi tanpa render ulang:
```bash
python scripts/music.py episodes/02-x --video lama.mp4 --out baru.mp4
```
