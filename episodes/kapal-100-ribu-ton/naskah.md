# Kapal 100 ribu ton vs air

VO: ElevenLabs, suara Angga (Multilingual v2). Perkiraan ±60–64 dtk (157 kata + 11,5 dtk jeda; dihitung dari kecepatan baca Messi vs Magnus, sama dengan naskah pesawat).
Pola "X vs Y", angka besar di kalimat pertama tanpa intro, jawaban mini di detik ±5–8 ("bedanya cuma satu: ruang kosong"), penutup "…ruang kosongnya" nyambung ke "Seratus ribu ton baja, ngapung di laut" supaya loop.
Nomor episode belum dikasih (urutan tayang belum diputuskan). Fakta dan sumbernya ada di `sumber.md`.

## Teks siap tempel (Multilingual v2, dengan break)

```
Seratus ribu ton baja, ngapung di laut. <break time="0.4s" />
Itu kapal induk Gerald Ford. <break time="0.4s" />
Sebatang paku baja, langsung tenggelam. <break time="0.4s" />
Bedanya cuma satu: ruang kosong. <break time="1.0s" />

Masalah pertama: baja lebih berat dari air. <break time="0.6s" />
Satu meter kubik baja hampir delapan ton, air laut cuma sekitar satu ton. <break time="0.7s" />
Solusinya, baja Gerald Ford dibentuk jadi lambung raksasa yang isinya kebanyakan udara. <break time="0.4s" />
Rata-rata, kapalnya jadi lebih ringan dari air laut. <break time="0.4s" />
Paku nggak punya rongga. <break time="1.0s" />

Masalah kedua: siapa yang nahan seratus ribu ton? <break time="0.6s" />
Nggak ada tali, nggak ada tiang. <break time="0.7s" />
Solusinya, air yang disingkirin. <break time="0.4s" />
Lambung Gerald Ford nyelup dua belas meter, nyingkirin air laut hampir empat puluh kolam renang olimpiade. <break time="0.4s" />
Air itu dorong balik ke atas, sama persis dengan berat kapalnya. <break time="1.0s" />

Masalah ketiga: lambungnya bocor. <break time="0.6s" />
Air gantiin udara, dan kapal bisa tenggelam kayak paku. <break time="0.7s" />
Solusinya, lambung Gerald Ford dibagi jadi banyak ruang kedap air. <break time="0.4s" />
Satu ruang bocor, pintunya ditutup, ruang lainnya tetap nahan kapal. <break time="1.0s" />

Jadi yang bikin baja ngapung itu ruang kosongnya. <break time="0.4s" />
Sekarang kamu tahu cara rakitnya.
```

Untuk Eleven v3: hapus tag `<break>`, ganti dengan baris baru atau "...".

## Catatan pelafalan
- "Gerald Ford": kalau Angga membaca "Ge-ral", tulis "Jérald Ford".
- "kedap air" dan "olimpiade" biasanya aman.

## Catatan adegan (satu baris per bagian)
- Hook (frame 0): kapal induk dari samping di laut, teks "100.000 TON" di-slam sejak frame pertama. Potong cepat: paku jatuh ke gelas air, "plung", langsung ke dasar. Teks "vs air" pop.
- Jawaban mini (detik ±5–8): kapal dipotong melintang (cutaway), isinya kebanyakan ruang kosong menyala mint; paku dipotong juga, padat semua. Teks "ruang kosong".
- Masalah 1 (baja lebih berat, amber): dua kubus 1 m³ di timbangan, kubus baja "7,85 t" vs kubus air laut "1,03 t", jarum timbangan njomplang ke baja.
- Solusi 1 (navy): kubus baja "dipipihkan" jadi pelat, lalu dilipat jadi lambung; ruang di dalamnya terisi udara. Bar "massa jenis rata-rata" turun di bawah garis air laut. Paku di samping: bar-nya tetap tinggi.
- Masalah 2 (siapa yang nahan, amber): kapal melayang di atas laut, panah berat besar ke bawah, tanda tanya; tidak ada tali atau tiang.
- Solusi 2 (navy): kapal turun ke air sampai garis "12 m"; air yang tersingkir terangkat jadi balok transparan, lalu dipecah jadi deretan kolam renang olimpiade, counter naik sampai "≈ 39". Panah apung ke atas tumbuh sampai sama panjang dengan panah berat, tanda "=".
- Masalah 3 (bocor, amber): lubang di lambung, air masuk, ruang kosong mengecil, kapal mulai miring dan turun.
- Solusi 3 (navy): cutaway lambung dengan banyak sekat; satu ruang bocor, pintu kedap air menutup (klik), air hanya di ruang itu, kapal tegak lagi.
- Penutup: kapal lewat di laut, paku di dasar gelas, teks "baja + ruang kosong = ngapung". Endcard pendek (≤2 dtk) supaya loop ke frame pertama.
- Visual kapal: siluet/ilustrasi kapal induk generik bergaya flat, tanpa logo, nomor lambung, atau foto asli.

## Catatan penyederhanaan (biar jujur kalau ada yang komentar)
- "Seratus ribu ton" = bobot benaman (displacement) muatan penuh USS Gerald R. Ford sekitar 100.000 long ton (≈101.600 ton metrik). Dibulatkan.
- "Hampir delapan ton" = baja ±7,85 t/m³. "Air laut sekitar satu ton" = ±1,025 t/m³.
- "Rata-rata lebih ringan dari air laut" = massa jenis rata-rata kapal (berat total dibagi volume luar lambung yang tercelup) lebih kecil dari air laut. Bukan bajanya yang jadi ringan.
- "Sama persis dengan berat kapalnya" = hukum Archimedes untuk benda yang mengapung: gaya apung sama dengan berat air yang dipindahkan, dan saat mengapung tenang itu sama dengan berat benda.
- "Hampir empat puluh kolam renang olimpiade" = hitungan sendiri (lihat `sumber.md`), pakai kolam 50 × 25 × 2 m = 2.500 m³. Kalau kolamnya sedalam 3 m, jadi ±26 kolam.
- "Dibagi jadi banyak ruang kedap air": berlaku umum untuk kapal (Britannica) dan disebut untuk kapal induk AS, tapi jumlah ruang di Gerald Ford tidak ditemukan di sumber resmi, jadi naskah tidak menyebut angka.
- Paku memang tenggelam karena padat, tapi kalau baja paku dibentuk jadi mangkuk kecil, dia juga bisa ngapung. Bahan bagus buat balasan komentar.
