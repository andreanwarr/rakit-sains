#!/usr/bin/env python3
"""Lembar kontak dari hasil snap.mjs: python scripts/sheet.py <folder>  -> <folder>/sheet.jpg"""
import glob, sys
from PIL import Image, ImageDraw
fs = sorted(glob.glob(sys.argv[1] + '/t*.png')); cols = 6; rows = (len(fs) + cols - 1) // cols; w, h = 300, 533
S = Image.new('RGB', (cols * w, rows * h), 'black'); d = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    S.paste(Image.open(f).convert('RGB').resize((w, h)), ((i % cols) * w, (i // cols) * h))
    d.text(((i % cols) * w + 6, (i // cols) * h + 6), f.split('/t')[-1][:-4], fill='yellow')
S.save(sys.argv[1] + '/sheet.jpg', quality=85); print(sys.argv[1] + '/sheet.jpg')
