#!/usr/bin/env python3
"""paket.json -> naskah.md (siap ElevenLabs), caption.md, upload.json, thumbnail.html, dan sampul PNG.

  python scripts/paket.py episodes/62-nama-topik [--tanpa-sampul]

Contoh isian lengkap: episodes/47-king-cobra-vs-sanca-batik/paket.json
Jeda di "naskah" (satu item = satu paragraf):  |  = napas pendek,  ||  = 0,6 dtk sebelum pertanyaan penting.
Paragraf PERTAMA otomatis rapat (0,2 dtk, akhir 0,4) karena 10 detik awal paling banyak bikin orang swipe;
sesudahnya 0,4 dtk antar kalimat dan 0,8 dtk di akhir paragraf.
"""
import json, pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
SL = 'Sekarang kamu tahu cara rakitnya.'; FOL = 'Follow biar nggak ketinggalan.'
AB = 'Rakit Sains: sains & teknik di balik benda sehari-hari, dijelaskan dari masalah ke solusi.\nInstagram: @rakit.sains'
HARI = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
br = lambda s: f' <break time="{s}s" /> '


def vo(ps):
    out = []
    for i, p in enumerate(ps):
        p = ' '.join(p.split()).replace('||', br(0.6)).replace('|', br(0.2 if i == 0 else 0.4))
        akhir = '' if i == len(ps) - 1 else br(0.4 if i == 0 else 0.8).rstrip()
        out.append(re.sub(r' +', ' ', p).strip() + akhir)
    return '\n\n'.join(out)


def cek(e, V):
    from datetime import datetime
    w = []; teks = re.sub(r'<[^>]+>', ' ', V)
    if not teks.rstrip().endswith(SL): w.append(f'naskah harus ditutup "{SL}"')
    if FOL not in teks: w.append(f'belum ada ajakan "{FOL}"')
    if 'Berikutnya,' not in teks: w.append('belum ada teaser "Berikutnya, ..."')
    if not re.search(r'komentar', teks): w.append('belum ada ajakan komentar')
    if e['kategori'] not in ('Compare', 'Fisika', 'Infrastruktur', 'Lainnya'): w.append('kategori: Compare / Fisika / Infrastruktur / Lainnya')
    if len(e['judul_yt']) > 100 or '<' in e['judul_yt']: w.append('judul YouTube maksimal 100 huruf, tanpa <')
    if len(e['tagar']) > 4: w.append('tagar maksimal 4 (plus #rakitsains = 5, batas Instagram)')
    d = datetime.fromisoformat(e['tayang']); jam = d.strftime('%H:%M')
    if jam not in (('12:00', '17:00', '20:00') if d.weekday() < 5 else ('09:00', '12:00', '19:00')): w.append(f'jam {jam} di luar slot harian')
    return d, w


ep = pathlib.Path(sys.argv[1]).resolve(); e = json.loads((ep / 'paket.json').read_text(encoding='utf-8'))
nm = f"{e['n']} {e['nama']}"; V = vo(e['naskah']); d, w = cek(e, V)
T = e['judul_yt'].replace(' #Shorts', ''); tg = ['#' + x for x in e['tagar']]; q = e['ajakan']
pts = '\n'.join(f'{i+1}. {p}' for i, p in enumerate(e['poin'])); em = '\n'.join(f'{i+1}️⃣ {p}' for i, p in enumerate(e['poin']))
tt = f"{e['hook_tiktok']} {q} 👇 {FOL} {SL}\n#rakitsains {' '.join(tg[:3])} #fyp"
yt = f"{T}\n\n{pts}\n\n{q}.\n{SL}\n\n{AB}\n\n#Shorts {' '.join(tg)} #RakitSains"
mt = f"{T}\n\n{em}\n\n{q} 👇\n{SL}\n\n#rakitsains {' '.join(tg)}"
wr = lambda f, s: (ep / f).write_text(s, encoding='utf-8')
wr('naskah.md', f"# {nm} ({e['kategori']}, tayang {HARI[d.weekday()]} {d.day} {BLN[d.month-1]}, {d:%H.%M} WIB)\n\nSuara: Angga.\n\n```\n{V}\n```\n\n## Sumber fakta\n" + ''.join(f'- {s}\n' for s in e['sumber']))
wr('caption.md', f"# {nm}: caption & metadata\n\n## Instagram + Facebook (Reels)\n\n```\n{mt}\n```\n\n## YouTube Shorts\n\n**Judul:** {e['judul_yt']}\n\n**Deskripsi:**\n```\n{yt}\n```\n\n## TikTok\n\n```\n{tt}\n```\n")
lama = json.loads((ep / 'upload.json').read_text(encoding='utf-8')).get('status', {}) if (ep / 'upload.json').exists() else {}
wr('upload.json', json.dumps({'publish_at': e['tayang'] + ':00+07:00', 'kategori': e['kategori'], 'repo_ep': f'episodes/{ep.name}', 'video': nm + '.mp4',
   'cover': nm + ' cover.png', 'story': nm + ' story.mp4', 'tiktok': {'caption': tt}, 'youtube': {'title': e['judul_yt'], 'description': yt},
   'meta': {'caption': mt, 'fb_story': True, 'thumb_index': 2}, 'status': lama}, ensure_ascii=False, indent=2))

c = e['cover']; fs = min(190, int(1000 / max(len(c['a']), len(c['b'])) / .40)); ly = c.get('label_y', 1530)
z = lambda s: min(92, int(440 / len(s) / .44)); k1, k2 = ('#ffb547', '#78d3c4') if c.get('tukar_warna') else ('#78d3c4', '#ffb547')
if c.get('kiri'):
    lab = ''.join(f'<div class="side" style="{sisi}:40px;top:{ly}px"><div class="n" style="font-size:{z(s)}px;color:{k}">{s}</div></div>' for sisi, s, k in (('left', c['kiri'], k1), ('right', c['kanan'], k2)))
else:
    lab = f'<div class="disp" style="top:1530px;font-size:110px;color:#78d3c4">{c.get("tengah", "")}</div>'
css = (ROOT / 'episodes/_template/cover.css.html').read_text(encoding='utf-8')
wr('thumbnail.html', css + f'<div id="c"><svg id="s" viewBox="0 0 1080 1920">{c["svg"]}</svg>\n<div id="tag">{c["tag"]}</div>\n<div class="disp" style="top:450px;font-size:{fs}px">{c["a"]}</div>\n<div class="disp" style="top:{460+int(fs*.98)}px;font-size:{fs}px;color:#ffb547">{c["b"]}</div>\n<div id="logo"></div>{lab}</div>\n</body></html>\n')
if '--tanpa-sampul' not in sys.argv:
    subprocess.run([sys.executable, str(ROOT / 'scripts/thumbnail.py'), str(ep)], check=True)
n = len(re.sub(r'<[^>]+>', ' ', V).split()); jeda = sum(map(float, re.findall(r'time="([\d.]+)s"', V)))
print(f'{nm}: {n} kata, kira-kira {n*.43:.0f} dtk'); [print('PERIKSA:', x) for x in w]
