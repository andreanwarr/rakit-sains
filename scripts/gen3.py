import json, os
ROOT='/home/claude/rakit-sains/episodes'
B4='<break time="0.4s" />';B6='<break time="0.6s" />';B10='<break time="1.0s" />'
def nas(parts):
    return '\n\n'.join(parts)
EP=[]
def add(**k): EP.append(k)


def AB(t):return t
add(n=30,slug='30-hp-cas-100-atau-80',name='HP Dicas 100 atau 80 Persen',kind='ab',when='2026-12-24T17:00:00+07:00',hari='Kam 24 Des, 17:00',
 tag=('BATERAI HP','100% ATAU 80%'),head=('dicas sampai','100 atau 80?'),
 text=[f"Hp kamu biasanya dicas sampai 100 persen? {B4} Atau cukup sampai 80? {B4} Ternyata bedanya kejadian di dalam baterai. {B10}",
 f"Kita adu tiga ronde. {B10}",
 f"{B6} Ronde pertama: kapasitas. {B4} Dicas sampai 100, hp kuat paling lama hari ini. {B4} Itu jelas. {B4} Poin buat tim 100. {B10}",
 f"{B6} Ronde kedua: umur baterai. {B4} Makin penuh baterai lithium-ion, makin sempit ruang buat ion lithium di dalamnya, jadi baterainya kerja lebih keras. {B4} Ion yang nggak kebagian tempat bisa numpuk jadi lapisan logam litium, dan kapasitasnya berkurang permanen. {B4} Poin buat tim 80. {B10}",
 f"{B6} Ronde ketiga: panas. {B4} Baterai paling cepat rusak kalau penuh dan panas sekaligus. {B4} Misalnya dicas sampai penuh sambil main game, atau ditaruh di dasbor mobil. {B4} Makanya sekarang banyak hp punya fitur pembatas pengisian, misalnya berhenti di 80 persen. {B10}",
 f"Jadi kamu tim mana? {B4} Tim 100 persen, atau tim 80? {B4} Tulis di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Mendekati 100%, ruang di anoda makin sempit; ion berlebih bisa jadi endapan logam litium (plating) yang mengurangi kapasitas: Engadget (80-20 charging rule); iFixit",
      "Suhu tinggi & level muatan tinggi mempercepat reaksi parasit di elektrolit (Prof. Jeff Dahn): Electrek",
      "Studi Frontiers 2023: kapasitas bisa turun 2× lebih cepat saat suhu >45°C dan muatan dijaga >90%: Jalopnik",
      "Fitur pembatas pengisian (mis. 80%) ada di banyak hp modern (iOS 'Batas 80%', Samsung 'Lindungi baterai')"],
 ig=["Kapasitas → dicas 100% jelas paling awet buat hari ini","Umur baterai → makin penuh, makin stres; ion lithium bisa numpuk jadi lapisan logam","Panas → penuh + panas = paling cepat rusak; makanya ada fitur batas 80%"],
 tags=['baterai','hp','tips'])

add(n=31,slug='31-jembatan-youtefa',name='Jembatan Youtefa',kind='infra',when='2026-12-24T20:00:00+07:00',hari='Kam 24 Des, 20:00',
 tag=('JEMBATAN','YOUTEFA'),head=('dikirim kapal','3.200 km'),
 text=[f"Bagian tengah jembatan ini beratnya 2.000 ton, dan dikirim pakai kapal sejauh 3.200 kilometer. {B4} Namanya Jembatan Youtefa, di Jayapura, Papua. {B4} Kenapa nggak dibangun di tempat aja? {B10}",
 f"Ini tiga masalahnya. {B10}",
 f"{B6} Masalah pertama: muter teluk. {B4} Dari pusat kota Jayapura ke Distrik Muara Tami, orang harus muter sekitar 35 kilometer, kira-kira satu jam. {B4} Solusinya jembatan sepanjang 732 meter yang motong Teluk Youtefa. {B4} Jaraknya jadi sekitar 12 kilometer, kira-kira 15 menit. {B10}",
 f"{B6} Masalah kedua: lokasinya sempit. {B4} Rencana awalnya jembatan kabel, tapi lahan kerja di lokasi terbatas, alatnya juga terbatas. {B4} Solusinya: dua lengkung baja utamanya dirakit utuh di PT PAL, Surabaya. {B4} Masing-masing panjangnya sekitar 112 meter, tingginya 20 meter. {B10}",
 f"{B6} Masalah ketiga: ngirimnya gimana? {B4} Tiap lengkung diangkut kapal sejauh 3.200 kilometer, sekitar 17 sampai 19 hari di laut. {B4} Sampai Jayapura, lengkungnya diangkat utuh ke atas tiang pakai kabel baja, metodenya disebut strand lifting. {B4} Diresmikan 28 Oktober 2019. {B10}",
 f"Mau dibahas jembatan apa lagi? {B4} Request di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Sebelumnya pusat pemerintahan–Muara Tami 35 km ±1 jam; lewat jembatan ±12 km ±15 menit; panjang 732 m, lebar 21 m: detikFinance (foto)",
      "Rencana awal cable stay diubah karena lahan & peralatan terbatas; bentang tengah 112 m dibuat di PT PAL Surabaya, dikirim lewat laut 3.200 km 19 hari: Setkab (Feb 2018); Bina Marga",
      "Bentang tengah ke-2 tiba setelah 17 hari; berat 2.000 ton; metode center span strand lifting: Setkab (4 Jan 2018)",
      "Tinggi 20 m, lebar 26 m, panjang 112,5 m, 2.000 ton tiap bentang: detikFinance (17 Mar 2018)",
      "Diresmikan Presiden Jokowi 28 Oktober 2019: Setkab"],
 ig=["Muter teluk → dulu 35 km ±1 jam, sekarang ±12 km ±15 menit","Lokasi sempit → 2 lengkung baja dirakit utuh di PT PAL Surabaya, ±112 m & tinggi 20 m","Pengiriman → 3.200 km lewat laut, lalu diangkat utuh pakai strand lifting"],
 tags=['jembatan','papua','infrastruktur'])

add(n=32,slug='32-gorila-vs-grizzly',name='Gorila vs Grizzly',kind='adu',when='2026-12-25T12:00:00+07:00',hari='Jum 25 Des, 12:00',
 tag=('GORILA','GRIZZLY'),head=('siapa yang','menang?'),
 text=[f"Gorila silverback, kuatnya bikin merinding. {B4} Lawannya: beruang grizzly. {B4} Kalau adu, siapa yang menang? {B4} Tahan dulu jawabannya. {B10}",
 f"Kita adu tiga ronde. {B10}",
 f"{B6} Ronde pertama: berat. {B4} Gorila jantan biasanya sekitar 140 sampai 220 kilo. {B4} Grizzly jantan dewasa bisa sampai 300 kilo lebih. {B4} Poin buat grizzly. {B10}",
 f"{B6} Ronde kedua: gigitan. {B4} Gigitan gorila diperkirakan sekitar 1.300 PSI. {B4} Grizzly diperkirakan sekitar seribu sampai 1.200. {B4} Gorila memang pemakan tumbuhan, tapi rahangnya dipakai buat ngunyah batang yang keras. {B4} Poin tipis buat gorila. {B10}",
 f"{B6} Ronde ketiga: senjata. {B4} Grizzly punya cakar lebih dari 10 sentimeter, dan memang pemburu. {B4} Gorila lebih sering pamer: mukul dada dan teriak, biar lawan mundur sebelum berantem. {B10}",
 f"Jadi menurut kamu, siapa yang menang? {B4} Gorila atau grizzly? {B4} Tulis di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Berat gorila jantan rata-rata 310–500 lb (±140–227 kg); grizzly 200–720 lb: Rogue Scholar (2023); tabel berat lain: Tapatalk/XavierNews",
      "Gigitan gorila ±1.300 PSI, grizzly ±975–1.250 PSI: A-Z Animals; Wildlife Informer; Biology Insights",
      "Cakar grizzly ±5 inci (±12 cm), karnivor/pemburu; gorila herbivora (97% tumbuhan): Strange Animals; HowStuffWorks"],
 ig=["Berat → grizzly jauh lebih berat","Gigitan → gorila ±1.300 PSI, grizzly ±1.000–1.200 PSI","Senjata → grizzly punya cakar 10 cm+ dan naluri pemburu; gorila lebih sering menggertak"],
 tags=['gorila','beruang','hewan'])

add(n=33,slug='33-nasi-panas-atau-dingin',name='Nasi Panas atau Nasi Dingin',kind='ab',when='2026-12-25T17:00:00+07:00',hari='Jum 25 Des, 17:00',
 tag=('NASI','PANAS ATAU DINGIN?'),head=('mana yang','lebih sehat?'),
 text=[f"Nasi baru mateng yang masih ngebul, atau nasi semalam dari kulkas? {B4} Katanya nasi dingin lebih sehat. {B4} Kita cek. {B10}",
 f"Kita adu tiga ronde. {B10}",
 f"{B6} Ronde pertama: gula darah. {B4} Waktu nasi didinginkan, sebagian patinya berubah jadi pati resisten, pati yang susah dicerna. {B4} Penelitian di Indonesia tahun 2015: nasi yang didinginkan 24 jam di suhu 4 derajat lalu dihangatkan, pati resistennya naik dari 0,64 jadi 1,65 gram per 100 gram. {B4} Poin buat nasi dingin. {B10}",
 f"{B6} Ronde kedua: seberapa besar efeknya. {B4} Jangan berharap berlebihan. {B4} Respons gula darah setelah makan nasi dingin yang dihangatkan cuma lebih rendah sekitar 10 sampai 15 persen. {B4} Jadi porsi tetap yang paling ngaruh. {B10}",
 f"{B6} Ronde ketiga: keamanan. {B4} Nasi sisa yang didiamkan lama di suhu ruang bisa ditumbuhi bakteri. {B4} Jadi kalau mau nasi dingin, simpan di kulkas, jangan dibiarin di meja seharian. {B4} Nasi baru mateng nggak punya masalah ini. {B10}",
 f"Jadi kamu tim mana? {B4} Tim nasi panas, atau tim nasi dingin? {B4} Tulis di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Sonia, Witjaksono & Ridwan (2015), Asia Pacific Journal of Clinical Nutrition: pati resisten 0,64 g/100 g (segar) → 1,65 g/100 g (didinginkan 24 jam 4°C lalu dihangatkan): GNFI (Okt 2025); Fimela",
      "Retrogradasi pati; respons glukosa nasi dingin-dihangatkan ±10–15% lebih rendah; efeknya tidak terlalu besar; risiko penyimpanan: detikHealth (24 Apr 2026)",
      "Nasi putih ber-IG tinggi: CNBC Indonesia (Des 2025)"],
 ig=["Gula darah → didinginkan 24 jam di kulkas, pati resisten naik 0,64 → 1,65 g/100 g","Efeknya → respons gula darah cuma turun ±10–15%, porsi tetap paling ngaruh","Keamanan → simpan di kulkas, jangan dibiarin di suhu ruang"],
 tags=['nasi','gizi','sains'])

add(n=34,slug='34-jembatan-barelang',name='Jembatan Barelang',kind='infra',when='2026-12-25T20:00:00+07:00',hari='Jum 25 Des, 20:00',
 tag=('JEMBATAN','BARELANG'),head=('kenapa','harus enam?'),
 text=[f"Bukan satu, tapi enam jembatan yang nyambungin pulau-pulau di Batam. {B4} Namanya Jembatan Barelang, singkatan dari Batam, Rempang, Galang. {B4} Kenapa harus enam? {B10}",
 f"Ini tiga masalahnya. {B10}",
 f"{B6} Masalah pertama: pulaunya kepisah laut. {B4} Batam mau dikembangkan, dan Rempang sama Galang mau dijadikan kawasan industri juga. {B4} Tapi di antaranya ada pulau-pulau kecil dan selat. {B4} Solusinya rangkaian enam jembatan: dari Batam lewat Pulau Tonton, Nipah, Rempang, Galang, sampai Galang Baru. {B10}",
 f"{B6} Masalah kedua: selatnya beda-beda. {B4} Ada yang lebar, ada yang pendek. {B4} Jadi tipe tiap jembatan dibikin beda. {B4} Jembatan pertama, Tengku Fisabilillah, panjangnya 642 meter, digantung kabel dari dua tiang utama. {B10}",
 f"{B6} Masalah ketiga: dikerjain sendiri. {B4} Proyek ini digagas BJ Habibie, waktu itu Ketua Otorita Batam. {B4} Dibangun 1992 sampai 1998, dikerjakan ratusan insinyur Indonesia tanpa tenaga ahli asing. {B4} Makanya warga sering nyebutnya Jembatan Habibie. {B10}",
 f"Mau dibahas jembatan apa lagi? {B4} Request di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Barelang = Batam, Rempang, Galang; 6 jembatan menghubungkan Pulau Tonton, Nipah, Rempang, Galang, Galang Baru; digagas Habibie sebagai Ketua Otorita Batam: detikSumut (Okt 2024; Feb 2023)",
      "Rangkaian 6 jembatan berbagai tipe; tujuan menjadikan Rempang–Galang kawasan industri seperti Batam: Wikipedia (Barelang Bridge)",
      "Jembatan I Tengku Fisabilillah 642 m: GNFI (Agu 2025); dua tiang utama: Jawa Pos (2018)",
      "Dibangun 1992–1998 oleh ratusan insinyur Indonesia tanpa tenaga ahli luar negeri; disebut Jembatan Habibie: Kumparan; Merdeka.com"],
 ig=["Pulau kepisah laut → 6 jembatan sambung Batam–Tonton–Nipah–Rempang–Galang–Galang Baru","Selat beda-beda → tipe jembatan beda; Jembatan I 642 m digantung kabel","Dikerjain sendiri → digagas Habibie, 1992–1998, ratusan insinyur Indonesia"],
 tags=['jembatan','batam','infrastruktur'])

add(n=35,slug='35-kenapa-rute-pesawat-melengkung',name='Kenapa Rute Pesawat Melengkung',kind='infra',when='2026-12-26T09:00:00+07:00',hari='Sab 26 Des, 09:00',
 q='Mau dibahas apa lagi soal pesawat? Request di komentar 👇',
 tag=('RUTE PESAWAT','DI PETA'),head=('kok','melengkung?'),
 text=[f"Pernah lihat rute pesawat di peta? {B4} Kok melengkung, bukan garis lurus? {B4} Padahal pilotnya nggak nyasar. {B4} Ini tiga alasannya. {B10}",
 f"{B6} Alasan pertama: bumi bulat, petanya datar. {B4} Peta dunia yang biasa kita lihat itu bola yang digepengin. {B4} Waktu digepengin, bentuknya melar, makin dekat ke kutub makin melar. {B4} Jadi garis yang lurus di bola, kelihatan melengkung di peta. {B10}",
 f"{B6} Alasan kedua: lengkungan itu justru jalur terpendek. {B4} Jarak terpendek di permukaan bola namanya lingkaran besar, atau great circle. {B4} Coba ambil bola dunia dan benang, tarik kencang di antara dua kota. {B4} Kalau digambar di peta datar, benangnya kelihatan melengkung. {B4} Makanya penerbangan dari Amerika ke Asia sering lewat dekat Alaska. {B10}",
 f"{B6} Alasan ketiga: angin dan aturan. {B4} Pesawat juga numpang angin kencang di ketinggian, namanya jet stream, biar lebih cepat dan hemat bahan bakar. {B4} Ditambah aturan lalu lintas udara, dan wilayah yang nggak boleh dilewati. {B10}",
 f"Mau dibahas apa lagi soal pesawat? {B4} Request di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Rute melengkung di peta = great circle/geodesik, jalur terpendek di bola; distorsi proyeksi peta: GIS Geography; Smithsonian Time & Navigation",
      "Proyeksi Mercator membuat rute terpendek tampak melengkung; uji dengan bola dunia & benang: OAG; AeroSavvy",
      "Penerbangan AS–Asia melengkung lewat Alaska: GlobalAir",
      "Rute juga menyesuaikan jet stream, aturan lalu lintas udara, dan wilayah udara terlarang: Yahoo/Telegraph; AeroSavvy; Science Times (Nov 2026)"],
 ig=["Bumi bulat, peta datar → bola digepengin bikin garis lurus kelihatan melengkung","Jalur terpendek → great circle; makanya rute AS–Asia lewat dekat Alaska","Angin & aturan → numpang jet stream, ikut aturan lalu lintas udara"],
 tags=['pesawat','peta','sains'])

add(n=36,slug='36-pele-vs-maradona',name='Pele vs Maradona',kind='adu',when='2026-12-26T12:00:00+07:00',hari='Sab 26 Des, 12:00',
 tag=('PELE','MARADONA'),head=('siapa yang','GOAT?'),
 text=[f"Pele atau Maradona? {B4} Sebelum ada Messi dan Ronaldo, ini debat paling panas di sepak bola. {B4} Tahan dulu jawabannya. {B10}",
 f"Kita adu tiga ronde. {B10}",
 f"{B6} Ronde pertama: Piala Dunia. {B4} Pele juara tiga kali: 1958, 1962, dan 1970. {B4} Rekor yang belum pernah disamai pemain mana pun. {B4} Maradona juara sekali, tahun 1986. {B4} Poin buat Pele. {B10}",
 f"{B6} Ronde kedua: gol buat timnas. {B4} Pele cetak 77 gol dari 92 laga buat Brasil. {B4} Maradona 34 gol dari 91 laga buat Argentina. {B4} Tapi posisinya beda: Pele lebih ke penyerang, Maradona pengatur serangan. {B4} Poin buat Pele. {B10}",
 f"{B6} Ronde ketiga: gelar terbaik. {B4} Tahun 2000, FIFA milih Pemain Terbaik Abad Ini. {B4} Hasilnya? {B4} Dibagi dua. {B4} Maradona menang voting internet, Pele dipilih pakar. {B10}",
 f"Jadi menurut kamu, siapa yang menang? {B4} Pele atau Maradona? {B4} Tulis di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Pele juara Piala Dunia 1958, 1962, 1970 (rekor belum terpecahkan); Maradona juara 1986: Goal.com; AFP via The Standard; Guinness World Records",
      "Timnas: Pele 77 gol/92 laga, Maradona 34 gol/91 laga; beda posisi (penyerang vs playmaker): Goal.com; Khel Now",
      "Pemain Terbaik Abad Ini FIFA 2000 dibagi dua; Maradona menang voting internet: ESPN; Goal.com"],
 ig=["Piala Dunia → Pele 3× (rekor), Maradona 1×","Gol timnas → Pele 77 dari 92 laga, Maradona 34 dari 91 (beda posisi)","Gelar terbaik → Pemain Terbaik Abad Ini FIFA dibagi dua"],
 tags=['pele','maradona','sepakbola'])

add(n=37,slug='37-kenapa-kabel-listrik-melengkung',name='Kenapa Kabel Listrik Melengkung',kind='infra',when='2026-12-26T19:00:00+07:00',hari='Sab 26 Des, 19:00',
 q='Mau dibahas benda apa lagi? Request di komentar 👇',
 tag=('KABEL LISTRIK','TEGANGAN TINGGI'),head=('kok dibiarin','melengkung?'),
 text=[f"Pernah perhatiin kabel listrik tegangan tinggi? {B4} Kok dibiarin melengkung, nggak ditarik lurus? {B4} Ternyata lengkungan itu sengaja. {B4} Ini tiga masalahnya. {B10}",
 f"{B6} Masalah pertama: tarikan. {B4} Kalau kabel ditarik lurus, gaya tariknya jadi sangat besar, dan kabelnya bisa putus. {B4} Kabel yang menggantung di antara dua menara otomatis membentuk lengkung yang namanya catenary. {B4} Lengkungan ini disebut andongan, dan andongan inilah yang ngurangin tegangan tarik di kabel. {B10}",
 f"{B6} Masalah kedua: panas dan dingin. {B4} Waktu panas, apalagi kabelnya ikut panas karena dialiri arus, logamnya memuai. {B4} Kabel jadi lebih panjang, lengkungnya makin dalam. {B4} Waktu dingin, kabel menyusut dan tarikannya naik. {B4} Kalau dipasang terlalu kencang, kabel bisa putus waktu menyusut. {B10}",
 f"{B6} Masalah ketiga: jarak aman. {B4} Tapi lengkungnya juga nggak boleh terlalu dalam, nanti terlalu dekat ke tanah atau pohon. {B4} Jadi insinyur ngitung andongan dan tarikan buat segala kondisi: suhu, angin, sampai beban tambahan. {B10}",
 f"Mau dibahas benda apa lagi? {B4} Request di komentar. {B6} Sekarang kamu tahu cara rakitnya."],
 src=["Konduktor membentuk catenary antar menara; sag (andongan) diberikan untuk mengurangi tegangan mekanis; terlalu sedikit sag → tegangan terlalu besar, kabel bisa patah: paten USPTO 11835570 & 10948531 (power line monitoring)",
      "Suhu tinggi memperpanjang kabel → sag naik, tegangan turun; suhu dingin → kabel menyusut, tegangan naik; kabel ikut panas karena rugi I²R: arXiv 2407.18857; 2406.19603",
      "Perhitungan sag-tension untuk menjamin jarak bebas vertikal/horizontal di semua kondisi suhu, es, angin: Taylor & Francis (Electric Power Generation, Transmission & Distribution); CIGRE WG B2.12"],
 ig=["Tarikan → kabel lurus = tarikan raksasa; lengkung (andongan) ngurangin tegangan","Panas & dingin → memuai pas panas, menyusut pas dingin","Jarak aman → andongan dihitung biar nggak kedekatan ke tanah/pohon"],
 tags=['listrik','kabel','sains'])

BALL='''<svg viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs><clipPath id="bc"><circle r="224"/></clipPath></defs><g transform="translate(540 1220)"><circle r="230" fill="#f3f7f9"/><g clip-path="url(#bc)"><polygon points="0,-80 76,-25 47,65 -47,65 -76,-25" fill="#0c192a"/><g fill="#0c192a"><polygon points="0,-230 40,-200 0,-160 -40,-200" /><polygon points="200,-110 225,-40 175,-10 150,-70"/><polygon points="-200,-110 -150,-70 -175,-10 -225,-40"/><polygon points="125,185 160,150 190,175 150,205"/><polygon points="-125,185 -150,205 -190,175 -160,150"/></g><g stroke="#0c192a" stroke-width="10" fill="none"><path d="M0 -80 L0 -160 M76 -25 L150 -70 M47 65 L125 185 M-47 65 L-125 185 M-76 -25 L-150 -70"/></g></g><circle r="230" fill="none" stroke="#78d3c4" stroke-width="12"/></g></svg>'''
THUMB=open(ROOT+'/17-orca-vs-hiu-putih/thumbnail.html').read()
head_end=THUMB.index('<div id="tag">')
tpl_head=THUMB[:head_end]
for e in [x for x in EP if x['n']>=30]:
    d=f"{ROOT}/{e['slug']}";os.makedirs(d,exist_ok=True)
    body=nas(e['text'])
    kindtxt={'adu':'adu "siapa yang menang?"','ab':'fisika "A atau B?"','infra':'infrastruktur masalah→solusi'}[e['kind']]
    ending={'adu':'Perbandingan, ditutup ajakan komentar.','ab':'A atau B, ditutup ajakan pilih tim di komentar.','infra':'Masalah→solusi, ditutup request di komentar.'}[e['kind']]
    md=f"# {e['n']} — {e['name']} ({kindtxt}, tayang {e['hari']})\n\nSuara: Angga. {ending}\n\n```\n{body}\n```\n\n## Sumber fakta\n"+'\n'.join('- '+s for s in e['src'])+'\n'
    open(d+'/naskah.md','w').write(md)
    q=e.get('q') or {'adu':'Menurut kamu siapa yang menang? Tulis di komentar 👇','ab':'Kamu tim yang mana? Tulis di komentar 👇','infra':'Mau dibahas apa lagi? Request di komentar 👇'}[e['kind']]
    em=['1️⃣','2️⃣','3️⃣']
    hook=e.get('hook') or f"{e['name']} — {e['head'][0]} {e['head'][1]}"
    ig=f"{hook}\n\n"+'\n'.join(f"{em[i]} {x}" for i,x in enumerate(e['ig']))+f"\n\n{q}\nSekarang kamu tahu cara rakitnya.\n\n#rakitsains "+' '.join('#'+t.replace(' ','') for t in e['tags'])+" #sains"
    ytt=e.get('title') or f"{e['name']}: {e['head'][0][0].upper()+e['head'][0][1:]} {e['head'][1]} #Shorts"
    ytd=f"{e['name']} — kita bedah 3 poin:\n\n"+'\n'.join(f"{i+1}. {x}" for i,x in enumerate(e['ig']))+f"\n\n{q.replace(' 👇','')}\nSekarang kamu tahu cara rakitnya.\n\nRakit Sains — sains & teknik di balik benda sehari-hari, dijelaskan dari masalah ke solusi.\nInstagram: @rakit.sains\n\n#Shorts "+' '.join('#'+t.title().replace(' ','') for t in e['tags'])+" #RakitSains"
    tt=f"{hook} 🤔 {q} Sekarang kamu tahu cara rakitnya.\n#rakitsains "+' '.join('#'+t.replace(' ','') for t in e['tags'])+" #fyp"
    cap=f"# {e['n']} {e['name']}: caption & metadata\n\n## Instagram + Facebook (Reels)\n\n```\n{ig}\n```\n\n## YouTube Shorts\n\n**Judul:** {ytt}\n\n**Deskripsi:**\n```\n{ytd}\n```\n\n## TikTok\n\n```\n{tt}\n```\n"
    open(d+'/caption.md','w').write(cap)
    nm=f"{e['n']} {e['name']}"
    up={"publish_at":e['when'],"repo_ep":f"episodes/{e['slug']}","video":nm+".mp4","cover":nm+" cover.png","story":nm+" story.mp4",
        "tiktok":{"caption":tt},"youtube":{"title":ytt,"description":ytd},"meta":{"caption":ig,"fb_story":True,"thumb_index":2},"status":{}}
    json.dump(up,open(d+'/upload.json','w'),ensure_ascii=False,indent=2)
    a,b=e['tag']
    th=tpl_head+f'<div id="tag">{a} <b>{"VS" if e["kind"]=="adu" else "·"}</b> {b}</div>\n<div class="disp" style="top:450px;font-size:190px">{e["head"][0]}</div>\n<div class="disp" style="top:640px;font-size:190px;color:#ffb547">{e["head"][1]}</div>\n<div id="logo"></div></div>\n'
    if e['kind']=='adu':
        th+=f'<div class="disp" style="top:1250px;font-size:150px;color:#78d3c4">VS</div><div class="side" style="left:40px"><div class="n" style="color:#78d3c4">{a}</div></div><div class="side" style="right:40px"><div class="n" style="color:#ffb547">{b}</div></div>\n'
    elif e.get('sub'):
        th+=BALL+f'<div class="disp" style="top:1560px;font-size:88px">{e["sub"].replace("<b>","<span style=color:#ffb547>").replace("</b>","</span>")}</div>\n'
    else:
        th+=f'<div class="disp" style="top:1300px;font-size:110px;color:#78d3c4">{a.lower()}</div><div class="disp" style="top:1420px;font-size:110px;color:#ffb547">{b.lower()}</div>\n'
    th+='</body></html>\n'
    open(d+'/thumbnail.html','w').write(th)
    print(d, len(body.split()))
