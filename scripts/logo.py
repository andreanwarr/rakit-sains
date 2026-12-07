#!/usr/bin/env python3
"""Logo JPG (mint di atas navy) -> brand/logo.png transparan.  python scripts/logo.py brand/logo-source.jpg"""
import pathlib, sys
import numpy as np
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
im = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
bg = np.median(im[:50, :50].reshape(-1, 3), 0)
a = np.clip((im[..., 1] - bg[1] - 10) / (200 - bg[1] - 10), 0, 1)
ys, xs = np.where(a > .3); pad = 20
y0, y1, x0, x1 = ys.min() - pad, ys.max() + pad, xs.min() - pad, xs.max() + pad
mint = np.median(im[a > .8].reshape(-1, 3), 0); sub = a[y0:y1, x0:x1]
out = np.zeros(sub.shape + (4,), np.uint8); out[..., :3] = mint; out[..., 3] = (sub * 255).astype(np.uint8)
img = Image.fromarray(out); img = img.resize((int(img.width * .6), int(img.height * .6)), Image.LANCZOS)
img.save(ROOT / 'brand' / 'logo.png', optimize=True); print('brand/logo.png', img.size)
