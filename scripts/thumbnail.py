#!/usr/bin/env python3
"""thumbnail.html episode -> out/thumbnail.png (1080x1920, teks di tengah supaya aman dipotong 3:4 di grid IG).

  python scripts/thumbnail.py episodes/01-whoosh
"""
import pathlib, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
from build import font_css, b64
ep = pathlib.Path(sys.argv[1]).resolve(); (ep / 'out').mkdir(exist_ok=True)
html = (ep / 'thumbnail.html').read_text().replace('{{FONTS}}', font_css()).replace('{{LOGO}}', 'data:image/png;base64,' + b64(ROOT / 'brand' / 'logo.png'))
tmp = ep / 'out' / '_thumbnail.html'; tmp.write_text(html)
subprocess.run(['node', str(ROOT / 'scripts' / 'shot.mjs'), str(tmp), str(ep / 'out' / 'thumbnail.png')], check=True)
tmp.unlink()
