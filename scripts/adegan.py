#!/usr/bin/env python3
"""Jalankan episodes/<ep>/adegan.py -> config.js, beats.txt, views.html, ui.html, scenes.js.

  python scripts/adegan.py episodes/47-king-cobra-vs-sanca-batik [episode lain ...]
"""
import pathlib, runpy, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
for a in sys.argv[1:]:
    f = pathlib.Path(a).resolve() / 'adegan.py'
    if not f.exists():
        sys.exit(f'{f} belum ada. Contoh: episodes/47-king-cobra-vs-sanca-batik/adegan.py')
    runpy.run_path(str(f)); print('adegan ditulis:', a)
