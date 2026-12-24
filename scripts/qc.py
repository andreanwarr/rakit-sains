#!/usr/bin/env python3
"""Cek MP4 yang sudah jadi: python scripts/qc.py episodes/47-x [...]  -> <ep>/out/qc.jpg + durasi & volume puncak.
Lihat gambarnya: frame pertama harus sudah ada aksi + teks besar, subtitle nggak kepotong, sampul terbaca."""
import json, pathlib, subprocess, sys
from PIL import Image
for a in sys.argv[1:]:
    ep = pathlib.Path(a).resolve(); k = ep / 'kirim'; nama = json.loads((ep / 'upload.json').read_text(encoding='utf-8'))['video'][:-4]
    f = k / f'{nama}.mp4'
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)], capture_output=True, text=True, check=True).stdout)
    ims = []
    for i, p in enumerate((.012, .15, .3, .45, .6, .75, .9)):
        o = ep / 'out' / f'_qc{i}.png'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(d * p), '-i', str(f), '-frames:v', '1', '-vf', 'scale=270:480', str(o)], check=True)
        ims.append(Image.open(o).convert('RGB')); o.unlink()
    ims.append(Image.open(k / f'{nama} cover.png').convert('RGB').resize((270, 480)))
    S = Image.new('RGB', (278 * len(ims), 480))
    for i, im in enumerate(ims): S.paste(im, (i * 278, 0))
    S.save(ep / 'out' / 'qc.jpg', quality=88)
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(f), '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    vol = next((x.split('max_volume:')[1].strip() for x in e.splitlines() if 'max_volume' in x), '?')
    kurang = [x for x in (f'{nama}.mp4', f'{nama} FB.mp4', f'{nama} story.mp4', f'{nama} cover.png') if not (k / x).exists()]
    print(f'{nama}: {d:.1f} dtk, puncak {vol}, file kurang: {kurang or "tidak ada"} -> {ep/"out"/"qc.jpg"}')
