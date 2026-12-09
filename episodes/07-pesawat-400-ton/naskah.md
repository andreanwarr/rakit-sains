# 07 — Pesawat 400 ton vs gravitasi

VO: ElevenLabs, suara Angga (Multilingual v2). Perkiraan ±60–64 dtk (dari kecepatan baca Messi vs Magnus).
Pola "X vs Y", angka besar di kalimat pertama tanpa intro, jawaban mini di detik ±5–8, outro pendek supaya loop ("…itu udara" nyambung ke "Empat ratus ton, lawan gravitasi").
Fakta dan sumbernya ada di `sumber.md`.

## Teks siap tempel (Multilingual v2, dengan break)

```
Empat ratus ton, lawan gravitasi. <break time="0.4s" />
Boeing tujuh empat tujuh, seberat enam puluh gajah, dan dia menang. <break time="0.4s" />
Kuncinya bukan mesin, tapi udara yang didorong sayapnya ke bawah. <break time="1.0s" />

Masalah pertama: mesinnya kurang kuat. <break time="0.6s" />
Dorongan empat mesinnya digabung, nggak sampai sepertiga berat pesawat. <break time="0.7s" />
Solusinya, mesin cuma buat ngebut, sampai hampir tiga ratus kilometer per jam. <break time="0.4s" />
Sisanya urusan sayap. <break time="1.0s" />

Masalah kedua: udara itu ringan. <break time="0.6s" />
Satu meter kubik udara cuma sekitar satu koma dua kilo. <break time="0.7s" />
Solusinya, sayap Boeing tujuh empat tujuh dipasang agak mendongak, jadi udara dibelokkan ke bawah, berton-ton tiap detik. <break time="0.4s" />
Udara didorong ke bawah, sayap didorong ke atas. <break time="1.0s" />

Masalah ketiga: bebannya. <break time="0.6s" />
Tiap meter persegi sayap harus nahan sekitar tujuh ratus lima puluh kilo. <break time="0.7s" />
Solusinya, udara di atas sayap Boeing tujuh empat tujuh dibikin lebih renggang. <break time="0.4s" />
Selisih tekanannya cuma sekitar tujuh persen, tapi sayapnya lebih luas dari lapangan basket, jadi cukup buat ngangkat empat ratus ton. <break time="1.0s" />

Jadi yang ngalahin gravitasi itu udara. <break time="0.4s" />
Sekarang kamu tahu cara rakitnya.
```

Untuk Eleven v3: hapus tag `<break>`, ganti dengan baris baru atau "...".

## Catatan pelafalan
- "Boeing" biasanya dibaca "bo-ing" dengan benar. Kalau melenceng, tulis "Bo-ing".
- "tujuh empat tujuh" sengaja ditulis huruf supaya tidak dibaca "tujuh ratus empat puluh tujuh". Di subtitle diganti "747" lewat ejaan.
- "mendongak": kalau terdengar aneh, ganti "agak miring ke atas".

## Catatan adegan (satu baris per bagian)
- Hook (frame 0): siluet jumbo jet di landasan, angka "400 TON" di-slam sejak frame pertama, panah gravitasi besar ke bawah. Teks "vs gravitasi" pop di sebelahnya.
- "60 gajah": pesawat jadi timbangan, deretan 60 siluet gajah di piring sebelah, jarum seimbang.
- Jawaban mini (detik ±5–8): potongan sayap, garis-garis aliran udara dibelokkan ke bawah, panah angkat besar ke atas mengalahkan panah gravitasi.
- Masalah 1 (mesin, amber): pesawat diputar menghadap ke atas, empat mesin menyala, bar "dorongan" cuma naik sampai < ⅓ dari bar "berat"; pesawat nggak bergerak.
- Solusi 1 (navy): pesawat rebah lagi, ngebut di landasan, speedometer naik ke "≈ 300 km/j", lalu sorotan pindah ke sayap.
- Masalah 2 (udara ringan, amber): kubus transparan 1 m × 1 m × 1 m, di timbangan cuma "1,2 kg" (sebelahnya botol air 1,5 L buat perbandingan).
- Solusi 2 (navy): close-up sayap mendongak beberapa derajat, ratusan partikel udara datang lurus lalu dibelokkan ke bawah; counter "ton/detik" berputar; panah aksi-reaksi (udara ↓, sayap ↑).
- Masalah 3 (beban, amber): grid meter persegi di atas sayap, satu kotak menyala dengan beban "750 kg" (bisa 10 siluet orang berdiri di satu kotak).
- Solusi 3 (navy): partikel di atas sayap merenggang, di bawah merapat; dua bar tekanan hampir sama tinggi, selisihnya disorot "≈ 7%". Lalu tampak atas: sayap ditumpuk di atas lapangan basket dan lebih lebar.
- Penutup: pesawat lepas landas, panah angkat mengalahkan panah gravitasi, teks "400 ton vs udara". Potong cepat ke endcard pendek (≤2 dtk) supaya bisa loop ke frame pertama.

## Catatan penyederhanaan (biar jujur kalau ada yang komentar)
- "Empat ratus ton" = Boeing 747-400 berat lepas landas maksimum 397 ton (varian ER 413 ton).
- "Udara di atas sayap dibikin lebih renggang" = tekanan di atas sayap lebih rendah. Bernoulli (selisih tekanan) dan Newton (udara dibelokkan ke bawah) itu dua cara melihat hal yang sama, bukan dua teori yang saling lawan (NASA).
- Naskah sengaja tidak memakai penjelasan "udara di atas harus nyusul udara di bawah" karena itu keliru (NASA menyebutnya teori yang salah). Kalau ada yang nanya di komentar, itu bahan bagus buat dibalas.
- "750 kg per meter persegi" dan "7 persen" adalah hitungan rata-rata saat berat maksimum (lihat `sumber.md`), bukan angka resmi Boeing. Badan pesawat dan ekor juga ikut menyumbang sedikit gaya angkat; diabaikan.
