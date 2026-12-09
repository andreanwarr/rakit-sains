# 08 — Ronaldo vs Usain Bolt

VO: ElevenLabs, suara Angga (Multilingual v2). Perkiraan ±63–65 dtk (156 kata, dihitung dari kecepatan baca Messi vs Magnus: ±2,9 kata per detik + total jeda).
Pola "X vs Y" seperti Messi vs Magnus: angka besar di kalimat pertama tanpa intro, jawaban mini di detik ±5–8, penutup nyambung ke pembuka supaya loop ("…empat puluh empat belum tentu menang" balik ke "Usain Bolt, empat puluh empat kilometer per jam").
Fakta dan sumbernya ada di `sumber.md`.

## Teks siap tempel (Multilingual v2, dengan break)

```
Usain Bolt, empat puluh empat kilometer per jam. <break time="0.4s" />
Ronaldo, kecepatan tertingginya di pertandingan, tiga puluh empat. <break time="0.4s" />
Adu lari lurus, Bolt menang jauh. <break time="0.4s" />
Tapi kasih tikungan, ceritanya beda. <break time="1.0s" />

Masalah pertama: lari lurus. <break time="0.6s" />
Kecepatan itu panjang langkah dikali jumlah langkah tiap detik. <break time="0.4s" />
Masalahnya, pelari juara dan pelari biasa ngayun kaki hampir sama cepat. <break time="0.7s" />
Solusinya, Bolt menghantam tanah lebih keras. <break time="0.4s" />
Pelari elit menekan tanah sampai lima kali berat badannya. <break time="0.4s" />
Hasilnya, satu langkah Bolt hampir tiga meter. <break time="0.4s" />
Seratus meter, cuma empat puluh satu langkah. <break time="1.0s" />

Masalah kedua: bola nggak pernah lari lurus. <break time="0.6s" />
Kamu cuma bisa belok waktu kaki napak tanah. <break time="0.4s" />
Makin panjang langkahnya, makin lama melayang, makin susah belok. <break time="0.7s" />
Solusinya, Ronaldo dilatih ngerem, belok, lalu ngegas lagi. <break time="0.4s" />
Ronaldo pernah dites lawan sprinter seratus meter Spanyol. <break time="0.4s" />
Lurus dua puluh lima meter, Ronaldo kalah tiga per sepuluh detik. <break time="0.4s" />
Jalur zig-zag, Ronaldo menang setengah detik. <break time="1.0s" />

Jadi di lintasan, Bolt rajanya. <break time="0.4s" />
Di lapangan bola, empat puluh empat belum tentu menang. <break time="0.4s" />
Sekarang kamu tahu cara rakitnya.
```

Untuk Eleven v3: hapus tag `<break>`, ganti dengan baris baru atau "...".

## Catatan pelafalan
- "Usain Bolt" biasanya dibaca benar ("yu-sein"). Kalau melenceng, tulis "Yusein Bolt".
- "zig-zag" kalau dibaca aneh, ganti "jalur belok-belok".
- Angka sengaja ditulis huruf. Di subtitle ganti jadi angka (44 km/jam, 34, 41 langkah, 0,3 detik, 0,5 detik).

## Saran visual per adegan
- Hook (frame 0): layar dibelah dua. Kiri siluet sprinter, angka "44 km/jam" di-slam sejak frame pertama. Kanan siluet pemain bola dengan bola, "34" muncul 1 detik kemudian. Tanpa foto, wajah, logo atau jersey asli (sama seperti Messi vs Magnus).
- "Adu lari lurus": dua siluet di lintasan lurus 100 m, siluet sprinter langsung jauh di depan.
- "Kasih tikungan" (jawaban mini, detik ±6–8): lintasan tiba-tiba patah jadi zig-zag, kedua siluet nge-rem; teks "?" atau "tikungan" pop.
- Masalah 1 (amber): rumus besar "kecepatan = panjang langkah × langkah/detik", dua faktor menyala bergantian. Lalu dua kaki (juara vs biasa) mengayun berdampingan dengan stopwatch, ayunannya hampir sama.
- Solusi 1 (navy): kaki sprinter menghantam tanah, panah gaya ke atas besar dengan label "≈ 5× berat badan", badan terlempar maju. Lalu tampak samping 100 m: 41 jejak kaki muncul satu per satu dengan counter "41 langkah". Satu jejak di tengah disorot dengan penggaris "≈ 2,9 m".
- Masalah 2 (amber): siluet sprinter melayang di udara di atas jalur yang berbelok; panah belok berkedip merah karena kaki tidak napak. Opsional: penggaris di bawah langkahnya buat skala.
- Solusi 2 (navy): siluet pemain bola dengan langkah pendek-pendek, jejak kaki rapat di tikungan, panah belok hijau di tiap jejak.
- Tes 2011: papan skor dua baris. "Lurus 25 m: pelari 3,31 · Ronaldo 3,61 (−0,3 dtk)" lalu "Zig-zag: pelari 6,86 · Ronaldo 6,35 (+0,5 dtk)", baris kedua menang dengan kilatan mint. Sebut sumbernya kecil di pojok: "Tes Castrol, 2011".
- Penutup: kembali ke layar belah dua pembuka, angka "44" goyang lalu tanda tanya di atasnya, potong cepat ke endcard pendek (≤2 dtk) supaya loop ke frame pertama.

## Catatan penyederhanaan (biar jujur kalau ada yang komentar)
- "Empat puluh empat kilometer per jam" = kecepatan puncak Bolt waktu rekor 9,58 detik di Berlin 2009, dari pengukuran laser: sekitar 12,3 m/detik = ±44,4 km/jam (Graubner & Nixdorf; Štuhec dkk. 2023). Angka 44,7 km/jam yang sering beredar adalah rata-rata 60–80 m dari analisis lain, jadi dibulatkan ke 44 biar aman.
- "Tiga puluh empat" = kecepatan tertinggi Ronaldo yang tercatat di pertandingan resmi (FIFA, Piala Dunia 2018 vs Spanyol: 34 km/jam; Opta, MU vs Newcastle 2021: 34,2 km/jam). Ini kecepatan di tengah laga, bukan tes lari maksimal, jadi kecepatan puncak Ronaldo yang sebenarnya mungkin sedikit lebih tinggi. Klaim 38,6 km/jam yang beredar di medsos tidak ditemukan sumber resminya, jadi tidak dipakai.
- "Bolt menang jauh" = tidak pernah ada lomba 100 m Bolt vs Ronaldo. Perkiraan dari sprinter di tes 2011: Ronaldo mungkin bisa 11,6 detik (cuma tebakan di wawancara), Bolt 9,58.
- "Sprinter seratus meter Spanyol" = Ángel David Rodríguez, rekor pribadi 10,23 detik. Bukan Bolt. Tidak ada tes zig-zag Bolt vs Ronaldo, jadi naskah tidak bilang Ronaldo bisa ngalahin Bolt.
- "Hampir tiga meter" = rata-rata panjang langkah Bolt di segmen 60–80 m 2,86 m (Štuhec dkk. 2023). Rata-rata seluruh lomba 2,45 m.
- "Ngayun kaki hampir sama cepat" = penelitian Weyand dkk. (2000): waktu ayunan kaki di udara hampir sama untuk pelari lambat dan cepat; yang beda adalah gaya ke tanah.
- "Lima kali berat badan" = gaya puncak pelari elit saat kaki mendarat (Weyand, lewat Scientific American). Rata-rata selama kaki napak lebih kecil.
- "Cuma bisa belok waktu kaki napak tanah" = fisika dasar: di udara tidak ada yang bisa didorong, jadi arah cuma bisa diubah lewat gaya dari tanah. "Makin panjang langkah, makin susah belok" adalah kesimpulan dari situ, bukan hasil studi tertentu.
